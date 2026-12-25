#!/usr/bin/env python3
"""A second model answers a bank without seeing the key, and says which questions are unclear.

  python3 scripts/blind_check.py <exam id> [model] [effort]     default: sonnet low

Input:   the questions as `refresh.py blind` prints them, no key and no explanations
Process: one `claude -p` call per 25 questions, without tools, started in an empty folder
Output:  differences to the key and doubts, on the screen. Changes nothing.
A difference is a question to look at, not a wrong key. Needs the claude command and a sign-in.
Runs on the Claude subscription, never on an API key.
"""
import json, os, pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SCHEMA = {"type": "object", "required": ["answers"], "properties": {"answers": {"type": "array", "items": {
    "type": "object", "required": ["id", "letter", "doubt"],
    "properties": {"id": {"type": "integer"}, "letter": {"type": "string", "pattern": "^[A-F]{1,3}$"}, "doubt": {"type": "string"}}}}}}
PROMPT = """Answer these certification practice questions. Pick the one best letter for each,
or as many letters as the question says, in alphabetical order, for example BD.
In "doubt", name in one short sentence a second choice that is just as defensible, or a fact in the question that you
believe is wrong. Leave it empty if there is none. Judge the content, not the length or form of a choice.

"""

# Any of these left in the environment moves the run off the subscription, with no message.
# ANTHROPIC_BASE_URL stays: it is not a credential, and cloud sessions need it.
METERED = ("ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN", "CLAUDE_CODE_USE_BEDROCK", "CLAUDE_CODE_USE_VERTEX", "CLAUDE_CODE_USE_FOUNDRY")


def main(exam, model="sonnet", effort="low"):
    text = subprocess.run([sys.executable, str(ROOT / "scripts/refresh.py"), "blind", exam], check=True, capture_output=True, text=True).stdout
    items = re.split(r"\n(?=\d+\. )", text.strip())
    bank = json.loads(next(ROOT.glob(f"data/*/{exam}.json")).read_text(encoding="utf-8"))
    key = {q["id"]: q for q in bank["questions"]}
    got, cost = {}, 0
    env = {k: v for k, v in os.environ.items() if k.upper() not in METERED}
    for start in range(0, len(items), 25):
        with tempfile.TemporaryDirectory() as empty:
            run = subprocess.run(["claude", "-p", "--model", model, "--effort", effort, "--tools", "", "--safe-mode", "--output-format", "json",
                                  "--json-schema", json.dumps(SCHEMA)], input=PROMPT + "\n".join(items[start:start + 25]),
                                 cwd=empty, env=env, capture_output=True, text=True, timeout=900)
        try:
            reply = json.loads(run.stdout)
            got.update({a["id"]: a for a in reply["structured_output"]["answers"]})
        except (ValueError, KeyError, TypeError):
            sys.exit(f"blind_check: no usable answer: {run.stdout[:400]} {run.stderr[:400]}")
        for a in got.values():
            a["letter"] = "".join(sorted(a["letter"]))
        cost += reply.get("total_cost_usd", 0)
    missing = [i for i in key if i not in got]
    if missing:
        sys.exit(f"blind_check: no answer for {missing}")
    same = sum(got[i]["letter"] == q["correctAnswer"] for i, q in key.items())
    print(f"{exam}: {same} of {len(key)} agree ({model}, {effort}, {cost:.2f} dollars)")
    for i, q in key.items():
        if got[i]["letter"] != q["correctAnswer"]:
            print(f"DIFFERS {i} {q['title']}: model {got[i]['letter']}, key {q['correctAnswer']}. {got[i]['doubt']}")
        elif got[i]["doubt"]:
            print(f"doubt {i} {q['title']}: {got[i]['doubt']}")


if __name__ == "__main__":
    if not 2 <= len(sys.argv) <= 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])
