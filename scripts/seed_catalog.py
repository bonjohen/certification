"""Seed data/catalog.json from the provider pages, the Azure manifest and the exam JSON, plus the
December 2026 catalog review (docs/catalog-review-2026-12.md).

Input:   <provider>.html exam rows, data/azure/manifest.js, data/<provider>/<id>.json, REVIEW below
Process: one entry per exam file: code, title, desc, level from the page (or the JSON), then the
         review's status, dates, replacement and source URL
Output:  data/catalog.json (refuses to overwrite an existing file unless --force)

Run once to create the catalog; after that, edit data/catalog.json directly.
Usage:   python scripts/seed_catalog.py [--force]
"""
import json, re, sys, pathlib, warnings
from bs4 import BeautifulSoup
warnings.filterwarnings("ignore")
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "catalog.json"
CHECKED = "2026-12-21"
PROVIDERS = ["azure", "aws", "gcp", "anthropic", "comptia", "isc2", "github", "databricks", "nvidia", "cisco"]

MS = "https://techcommunity.microsoft.com/blog/skills-hub-blog/microsoft-credentials-roundup-june-2026/4528350"
AWS = "https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/"
REVIEW = {  # id: editorial fields from the Dec 2026 review
  "ai-102": dict(status="retired", retireDate="2026-06-30", replacedBy="ai-103", source=MS),
  "ai-900": dict(status="retired", retireDate="2026-06-30", replacedBy="ai-901", source=MS,
                 note="The Azure AI Fundamentals certification continues; AI-901 is now the exam for it."),
  "az-204": dict(status="retired", retireDate="2026-07-31", replacedBy="ai-200", source=MS),
  "az-500": dict(status="retired", retireDate="2026-08-31", replacedBy="sc-500", source=MS),
  "ai-103": dict(status="active", gaDate="2026-06-30", source=MS),
  "ai-901": dict(status="active", gaDate="2026-06-30", source=MS),
  "ai-200": dict(status="active", gaDate="2026-07-31", source=MS),
  "ai-300": dict(status="active", gaDate="2026-06-01", source=MS),
  "sc-500": dict(status="active", gaDate="2026-08-31", source=MS),
  "soa-c02": dict(status="retired", retireDate="2025-09-29", replacedBy="soa-c03", source="https://aws.amazon.com/certification/coming-soon/"),
  "soa-c03": dict(status="active", gaDate="2025-09-30", source="https://aws.amazon.com/certification/coming-soon/"),
  "sap-c02": dict(status="retired", retireDate="2026-11-16", note="Replaced by SAP-C03 (GA Nov 17, 2026); no SAP-C03 bank here yet.", source=AWS),
  "dva-c02": dict(status="retired", retireDate="2026-11-30", note="Replaced by DVA-C03 (GA Dec 1, 2026); no DVA-C03 bank here yet.", source=AWS),
  "mla-c01": dict(status="retiring", retireDate="2027-01-14", note="English ended Sep 28, 2026; other languages until MLA-C02 GA on Jan 14, 2027.",
                  source="https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/"),
  "aip-c01": dict(status="active", gaDate="2026-04-01", source="https://aws.amazon.com/blogs/training-and-certification/big-news-aws-expands-ai-certification-portfolio-and-updates-security-certification"),
  "cca-f": dict(status="active", code="CCAR-F", gaDate="2026-03-12", source="https://anthropic-partners.skilljar.com/page/faq-certifications",
                note="Anthropic now lists this exam as CCAR-F."),
  "sy0-701": dict(status="retiring", retireDate="2027-06-11", note="SY0-801 (Security+ V8) launched Nov 17, 2026.",
                  source="https://www.comptia.org/en/certifications/security/v8/"),
  "cissp": dict(status="updating", note="New exam outline takes effect Apr 15, 2027; this bank follows the current outline.",
                source="https://www.isc2.org/Insights/2026/11/cissp-exam-outline-update"),
  "gh-200": dict(status="active", source="https://trainingcamp.com/articles/github-certification-track-2026-what-each-exam-tests-now/"),
  "gh-300": dict(status="active", source="https://trainingcamp.com/articles/github-certification-track-2026-what-each-exam-tests-now/"),
  "810-110": dict(status="active", source="https://www.cisco.com/site/us/en/learn/training-certifications/exams/aitech.html"),
  "nv-genai": dict(status="active", source="https://www.nvidia.com/en-us/learn/certification/"),
}
# GCP entries that are courses, not certification exams; and the duplicate prep entries
GCP_COURSES = {"gcp-cloud-fnd", "gcp-fund-core", "gcp-db-stor", "gcp-gk-compute", "gcp-networks", "gcp-data-eng-ml", "gcp-db-devops",
               "gcp-exam-prep-ace", "gcp-cloud-arch"}

def azure_level(code):
    c = code.upper()
    if re.search(r"-9\d{2}$", c): return "Beginner"
    if c in ("AZ-104", "AZ-204", "AI-200"): return "Intermediate"
    if c in ("AI-102", "AI-103", "AI-300", "AZ-700", "DP-600"): return "Associate"
    return "Advanced"

def page_rows(provider):
    s = BeautifulSoup((ROOT / f"{provider}.html").read_text(encoding="utf-8"), "html.parser")
    rows = {}
    for a in s.select('a[href^="quiz.html?exam="]'):
        rid = a["href"].split("=", 1)[1]
        lv = a.get("data-level") or (a.select_one(".level b").get_text(strip=True) if a.select_one(".level b") else "")
        rows[rid] = dict(code=(a.select_one(".code").get_text(strip=True) if a.select_one(".code") else rid.upper()),
                         title=(a.select_one(".name").get_text(" ", strip=True) if a.select_one(".name") else ""),
                         desc=(a.select_one(".desc").get_text(" ", strip=True) if a.select_one(".desc") else ""), level=lv)
    return rows

def azure_rows():
    txt = (ROOT / "data/azure/manifest.js").read_text(encoding="utf-8")
    out = {}
    for m in re.finditer(r'slug:\s*"([^"]+)".*?desc:\s*"([^"]*)"', txt, re.S):
        out[m.group(1)] = dict(desc=m.group(2))
    return out

def main():
    if OUT.exists() and "--force" not in sys.argv:
        sys.exit(f"{OUT} exists; edit it directly or pass --force")
    exams = []
    for p in PROVIDERS:
        rows = azure_rows() if p == "azure" else page_rows(p)
        for f in sorted((ROOT / "data" / p).glob("*.json")):
            rid = f.stem
            meta = json.loads(f.read_text(encoding="utf-8"))["metadata"]
            r = rows.get(rid, {})
            e = dict(id=rid, provider=p, code=r.get("code") or meta.get("examCode", rid.upper()),
                     title=(r.get("title") or meta.get("examTitle", "")), desc=r.get("desc") or meta.get("description", ""),
                     level=r.get("level") or (azure_level(meta.get("examCode", rid)) if p == "azure" else ""),
                     questions=meta.get("totalQuestions") or len(json.loads(f.read_text(encoding="utf-8")).get("questions", [])),
                     status="active", checked=CHECKED)
            if p == "gcp" and rid in GCP_COURSES:
                e["status"] = "course"
            if rid == "cloud-data-engineer":
                e["code"] = "PCDBE"; e["note"] = "Professional Cloud Database Engineer."
            e.update(REVIEW.get(rid, {}))
            exams.append(e)
    doc = {"version": 1, "checked": CHECKED,
           "statuses": {"active": "Bookable now", "beta": "Beta exam", "updating": "New version announced",
                        "retiring": "Retirement date set", "retired": "Can't be booked", "course": "Training course, not an exam"},
           "newDays": 180, "exams": exams}
    OUT.write_text(json.dumps(doc, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote {len(exams)} exams to {OUT}")

if __name__ == "__main__":
    main()
