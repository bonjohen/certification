#!/usr/bin/env python3
"""Refresh question banks one at a time. The method is in docs/refresh/PRIMER.md.

  status                 what is open, claimed, done and reviewed
  next                   claim the next bank, and name the bank to review first
  show <id>              the current bank in outline
  build <draft.json>     check a draft, then write the bank, its catalog row and its ceiling
  check <id>             guessing scores and letters of a bank
  blind <id>             the questions without key, hints or category, for a review
  grade <id> <file>      compare answers {"1": "B", ...} with the key
  seal <id|all>          store fingerprints of the right answers, after a deliberate change to them
  set <id> <status>      open | claimed | done | reviewed | skipped

Input:   docs/refresh/queue.json, data/<provider>/<id>.json, a draft (format in the primer)
Process: letters are dealt from the exam id, so the same draft always gives the same bank
Output:  the files named above; nothing is written when a check fails
No dependencies. Run from the repo root.
"""
import datetime, hashlib, json, pathlib, random, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUEUE = ROOT / "docs/refresh/queue.json"
CATALOG = ROOT / "data/catalog.json"
CEILINGS = ROOT / "tests/fixtures/guessing-ceilings.json"
PRINTS = ROOT / "tests/fixtures/answer-fingerprints.json"
LIMIT = {"longest": 36, "shortest": 36, "letter": 36, "absolutes": 34}  # as in tests/unit/guessing.test.js
ABSOLUTE = re.compile(r"\b(?:always|never|only|all|none|every|completely)\b", re.I)
STATUSES = ("open", "claimed", "done", "reviewed", "skipped")
STALE_HOURS = 3


def die(msg):
    sys.exit(f"refresh: {msg}")


def now():
    return datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0)


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def save(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def save_queue(rows):
    # One row per line keeps merges between agents simple.
    body = ",\n".join("  " + json.dumps(r, ensure_ascii=False) for r in rows)
    QUEUE.write_text(f"[\n{body}\n]\n", encoding="utf-8")


def bank_path(exam):
    row = next((e for e in load(CATALOG)["exams"] if e["id"] == exam), None)
    if row is None:
        die(f"{exam} is not in data/catalog.json")
    return ROOT / "data" / row["provider"] / f"{exam}.json"


def scores(questions):
    n = len(questions)
    total = dict.fromkeys(("longest", "shortest", "absolutes"), 0.0)
    for q in questions:
        size = {c["letter"]: len(c["text"].encode("utf-16-le")) // 2 for c in q["choices"]}
        plain = [c["letter"] for c in q["choices"] if not ABSOLUTE.search(c["text"])]
        picks = {
            "longest": [l for l, s in size.items() if s == max(size.values())],
            "shortest": [l for l, s in size.items() if s == min(size.values())],
            "absolutes": plain or list(size),
        }
        for rule, picked in picks.items():
            total[rule] += (q["correctAnswer"] in picked) / len(picked)
    out = {rule: int(100 * v / n + 0.5 + 1e-9) for rule, v in total.items()}
    out["letter"] = int(100 * max(sum(q["correctAnswer"] == l for q in questions) for l in "ABCD") / n + 0.5)
    return out


def cmd_status():
    rows = load(QUEUE)
    for s in STATUSES:
        ids = [r["id"] for r in rows if r["status"] == s]
        print(f"{s:9}{len(ids):3}  {' '.join(ids)}")


def cmd_next():
    rows = load(QUEUE)
    for r in rows:
        if r["status"] == "claimed":
            age = now() - datetime.datetime.fromisoformat(r["at"])
            if age < datetime.timedelta(hours=STALE_HOURS):
                print(f"BUSY {r['id']} was claimed at {r['at']}. Another agent is working: stop here.")
                return
            r["status"] = r.pop("was", "open")
            print(f"note: the claim on {r['id']} from {r['at']} is stale, so it is {r['status']} again")
    task = next((r for r in rows if r["status"] == "open"), None)
    # One vendor per session: another vendor's products must not color the answers (John, 2026-12-24).
    # Banks without a later exam from their vendor get a review-only session at the end.
    vendor = lambda r: bank_path(r["id"]).parent.name
    row = next((r for r in rows if r["status"] == "done" and (not task or vendor(r) == vendor(task))), None)
    review = row and row["id"]
    print(f"REVIEW {review or 'nothing'}")
    if row and not task:
        row.update(status="claimed", was="done", at=now().isoformat())
    if task:
        task.update(status="claimed", at=now().isoformat())
        print(f"WORK {task['id']} ({task['kind']}){' · ' + task['note'] if task.get('note') else ''}")
    else:
        print("WORK nothing" if review else "WORK nothing · ALL DONE, write the summary")
    save_queue(rows)


def cmd_set(exam, status):
    if status not in STATUSES:
        die(f"status must be one of {', '.join(STATUSES)}")
    rows = load(QUEUE)
    row = next((r for r in rows if r["id"] == exam), None) or die(f"{exam} is not in the queue")
    row.pop("was", None)
    row.update(status=status, at=now().isoformat())
    save_queue(rows)
    print(f"{exam}: {status}")
    left = {s: [r["id"] for r in rows if r["status"] == s] for s in STATUSES}
    if left["claimed"]:
        print(f"NEXT finish {' '.join(left['claimed'])}")
    elif left["open"] or left["done"]:
        print(f"NEXT push, then start the next agent: {len(left['open'])} to refresh, {len(left['done'])} to review")
    else:
        print("NEXT all done: write the summary now, and start no agent")


def cmd_show(exam):
    bank = load(bank_path(exam))
    print(json.dumps(bank["metadata"], indent=1, ensure_ascii=False))
    for q in bank["questions"]:
        right = next(c["text"] for c in q["choices"] if c["letter"] == q["correctAnswer"])
        print(f"{q['id']:3} {q['categoryRef']} {q['difficulty'][:3]} | {q['title']} | {q['questionText'][:130]} => {right[:110]}")


def cmd_check(exam):
    s = scores(load(bank_path(exam))["questions"])
    print(exam, s, "OK" if all(s[k] <= LIMIT[k] for k in LIMIT) else f"over the limit {LIMIT}")


def fingerprint(q):
    # The same rule is in tests/unit/answer-keys.test.js.
    right = next(c["text"] for c in q["choices"] if c["letter"] == q["correctAnswer"])
    return hashlib.sha256(f"{q['id']}|{right}".encode("utf-8")).hexdigest()[:12]


def cmd_seal(exam):
    prints = load(PRINTS) if PRINTS.exists() else {}
    for e in load(CATALOG)["exams"] if exam == "all" else [{"id": exam}]:
        path = bank_path(e["id"])
        key, questions = f"{path.parent.name}/{path.name}", load(path)["questions"]
        new, old = {str(q["id"]): fingerprint(q) for q in questions}, prints.get(key, {})
        for q in questions:
            if str(q["id"]) in old and old[str(q["id"])] != new[str(q["id"])]:
                right = next(c["text"] for c in q["choices"] if c["letter"] == q["correctAnswer"])
                print(f"{key} {q['id']}: right answer is now {q['correctAnswer']}  {right}")
        prints[key] = new
    PRINTS.write_text("{\n" + ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in sorted(prints.items())) + "\n}\n", encoding="utf-8")


def cmd_blind(exam):
    for q in load(bank_path(exam))["questions"]:
        print(f"\n{q['id']}. {q['scenario']}\n   {q['questionText']}")
        for c in q["choices"]:
            print(f"   {c['letter']}  {c['text']}")


def cmd_grade(exam, path):
    mine = json.loads(pathlib.Path(path).read_text(encoding="utf-8"))
    questions = load(bank_path(exam))["questions"]
    missing = [q["id"] for q in questions if str(q["id"]) not in mine]
    if missing:
        die(f"no answer for {missing}")
    differ = [q for q in questions if mine[str(q["id"])] != q["correctAnswer"]]
    print(f"{exam}: {len(questions) - len(differ)} of {len(questions)} agree")
    for q in differ:
        print(f"\n{q['id']}. {q['title']}: you {mine[str(q['id'])]}, key {q['correctAnswer']}\n   {q['hints'][1]['content']}")


def problems(draft):
    bad = []
    for key in ("exam", "description", "source", "categories", "questions"):
        if not draft.get(key):
            bad.append(f"draft has no {key}")
    if bad:
        return bad
    qs, cats = draft["questions"], draft["categories"]
    for cid, cat in cats.items():
        have = sum(q.get("category") == cid for q in qs)
        if have != cat["count"]:
            bad.append(f"category {cid}: {have} questions, planned {cat['count']}")
    if [q.get("id") for q in qs] != list(range(1, len(qs) + 1)):
        bad.append("ids must run from 1 without gaps, in order")
    for q in qs:
        where = f"question {q.get('id')}"
        for key in ("category", "difficulty", "title", "scenario", "question", "correct", "wrong", "hint", "explanation", "deep", "tags"):
            if not q.get(key):
                bad.append(f"{where}: no {key}")
                break
        else:
            texts = [q["correct"], *q["wrong"]]
            if q["category"] not in cats:
                bad.append(f"{where}: unknown category {q['category']}")
            if q["difficulty"] not in ("basic", "intermediate", "advanced"):
                bad.append(f"{where}: difficulty {q['difficulty']}")
            if len(q["wrong"]) != 3 or len(set(texts)) != 4:
                bad.append(f"{where}: needs three different wrong choices")
            if len(q["deep"]) != 3:
                bad.append(f"{where}: needs three deep points")
            if len(set(q["tags"])) != len(q["tags"]):
                bad.append(f"{where}: repeated tag")
            prose = " ".join([q["hint"], q["explanation"], *q["deep"]])
            if re.search(r"\b[Oo]ptions?\s+[A-D]\b|\([A-D]\)", prose):
                bad.append(f"{where}: names a choice by its letter")
            if re.search(r"<(?!/?(?:code|em|strong)>)[a-zA-Z/]", " ".join([*texts, prose, q["scenario"], q["question"]])):
                bad.append(f"{where}: contains HTML, write &lt; for a literal <")
    return bad


def cmd_build(path):
    draft = json.loads(pathlib.Path(path).read_text(encoding="utf-8"))
    bad = problems(draft)
    if bad:
        die("nothing written\n  " + "\n  ".join(bad))
    exam = draft["exam"]
    target = bank_path(exam)
    bank = load(target)
    rng = random.Random(exam)
    letters = []
    while len(letters) < len(draft["questions"]):
        four = list("ABCD")
        rng.shuffle(four)
        letters += four
    questions = []
    for q, letter in zip(draft["questions"], letters):
        wrong = q["wrong"][:]
        rng.shuffle(wrong)
        questions.append({
            "id": q["id"], "categoryRef": q["category"], "difficulty": q["difficulty"], "title": q["title"],
            "scenario": q["scenario"], "questionText": q["question"],
            "choices": [{"letter": l, "text": q["correct"] if l == letter else wrong.pop()} for l in "ABCD"],
            "correctAnswer": letter,
            "hints": [
                {"level": 1, "label": "Brief Hint", "content": q["hint"]},
                {"level": 2, "label": "Complete Explanation", "content": q["explanation"]},
                {"level": 3, "label": "Deep Knowledge", "content": "<ul>" + "".join(f"<li>{d}</li>" for d in q["deep"]) + "</ul>"},
            ],
            "tags": q["tags"],
        })
    s = scores(questions)
    over = {k: v for k, v in s.items() if v > LIMIT[k]}
    if over:
        long = [q["id"] for q in draft["questions"] if len(q["correct"]) > max(map(len, q["wrong"]))]
        die(f"nothing written: too easy to guess {over}, limits {LIMIT}\n  right answer is the longest in {long}")
    today = now().date().isoformat()
    bank["questions"] = questions
    bank["metadata"].update(description=draft["description"], totalQuestions=len(questions),
                            lastModified=f"{today}T00:00:00Z",
                            categories={cid: cat["name"] for cid, cat in draft["categories"].items()})
    save(target, bank)
    catalog = load(CATALOG)
    row = next(e for e in catalog["exams"] if e["id"] == exam)
    row.update(desc=draft["description"], source=draft["source"], checked=today, questions=len(questions))
    save(CATALOG, catalog)
    ceilings = load(CEILINGS)
    if ceilings.pop(f"{target.parent.name}/{exam}.json", None):
        save(CEILINGS, ceilings)
    cmd_seal(exam)
    print(f"wrote {target.relative_to(ROOT)}: {len(questions)} questions, guessing scores {s}")


COMMANDS = {"status": (cmd_status, 0), "next": (cmd_next, 0), "show": (cmd_show, 1), "build": (cmd_build, 1),
            "check": (cmd_check, 1), "blind": (cmd_blind, 1), "grade": (cmd_grade, 2), "seal": (cmd_seal, 1), "set": (cmd_set, 2)}

if __name__ == "__main__":
    name, args = (sys.argv[1] if len(sys.argv) > 1 else ""), sys.argv[2:]
    if name not in COMMANDS or len(args) != COMMANDS[name][1]:
        sys.exit(__doc__)
    COMMANDS[name][0](*args)
