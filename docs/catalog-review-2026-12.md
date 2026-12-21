# Catalog review, December 2026

Checked 2026-12-21 against provider pages and announcements (sources at the end). The site's last catalog pass was May 2026. Status words below are the proposed values for the new `status` field (see Part A).

## Part A. Site changes (status, hiding, sorting, filtering)

1. **One catalog file.** `data/catalog.json` holds editorial metadata for every exam: `code`, `provider`, `status`, `gaDate`, `retireDate`, `replacedBy`, `note`, `source` (URL), `checked` (date). Replaces the hard-coded state badges in each provider page and `data/azure/manifest.js`. Question JSON stays as is.
2. **Status values.** `active`, `updating` (a new version is announced; old one still sits), `retiring` (retirement date set, still bookable), `retired` (can't be booked), `beta`. "New" is not stored: a card shows NEW for 180 days after `gaDate`, so the label can't go stale again.
3. **Retired is hidden by default.** A "Show retired" switch (remembered per browser) brings retired cards back as ghosts: faded, struck code, "Retired <date> · replaced by <code>" line, still clickable for practice.
4. **Sort and filter on every provider page and the index:** sort by name, code, level, status or newest; filter by level and status. One shared module (`js/catalog.js`); no provider-specific logic (CLAUDE.md invariant).
5. **Index counts** (providers, guides, questions) computed from the catalog, not typed in; retired exams don't count unless shown.
6. **Exam code fix:** Anthropic renamed CCA-F to **CCAR-F**. Keep the file `cca-f.json` (saved progress is keyed by code) and show CCAR-F, with an alias.
7. **"Source needed" badge** on CCA-F goes; every catalog row carries its source URL and check date instead.
8. **Quiz banner** shows the status line too ("Retired Jun 30, 2026 · replaced by AI-103") so a direct link to a retired exam is honest.

## Part B. Status changes to existing entries

Microsoft (Azure)
- AI-102: **retired** Jun 30, 2026 → replaced by AI-103.
- AI-900: **retired** Jun 30, 2026 → replaced by AI-901 (same Azure AI Fundamentals certification).
- AZ-204: **retired** Jul 31, 2026 → replaced by AI-200.
- AZ-500: **retired** Aug 31, 2026 → replaced by SC-500.
- AI-103, AI-901: **active** (GA June 2026).
- AI-200, AI-300, SC-500: **active** (verify GA dates when the catalog row is written).
- AZ-104, AZ-305, AZ-400, AZ-700, AZ-900, DP-600, DP-900: **active** (no change found).

AWS
- SOA-C02: **retired** (Sep 2025) → SOA-C03 CloudOps Engineer. Already shown retired.
- SAP-C02: **retired** Nov 16, 2026 → SAP-C03 (GA Nov 17, 2026).
- DVA-C02: **retired** Nov 30, 2026 → DVA-C03 (GA Dec 1, 2026).
- MLA-C01: **retiring** (English ended Sep 28, 2026; other languages until Jan 14, 2027) → MLA-C02, **beta** now, GA Jan 14, 2027.
- AIF-C01, AIP-C01, CLF-C02, DEA-C01, SAA-C03, SOA-C03: **active**.

Google Cloud
- The seven "Training" and "Exam Prep" course entries (gcp-cloud-fnd, gcp-fund-core, gcp-db-stor, gcp-gk-compute, gcp-networks, gcp-data-eng-ml, gcp-db-devops, gcp-exam-prep-ace) aren't certifications. Proposal: new status `course`, shown under their own filter, not counted as certifications.
- gcp-cloud-eng and gcp-exam-prep-ace both cover Associate Cloud Engineer; gcp-cloud-arch and gcp-pca both cover Professional Cloud Architect. Keep the newer one of each as the exam entry, mark the other `course`.
- cloud-data-engineer is titled "Professional Cloud Database Engineer" but its code reads like Data Engineer. Fix the title/code pair.
- Google exams were refreshed for Next '26 products; existing entries stay **active** with a note to re-check content.

Anthropic
- CCA-F → show as **CCAR-F**, **active** (unchanged in the Dec 7, 2026 update).

CompTIA
- SY0-701: **retiring** Jun 11, 2027 → SY0-801 (GA Nov 17, 2026).

ISC2
- CISSP: **updating** — new outline effective Apr 15, 2027. Current bank stays valid until then.

GitHub
- GH-200, GH-300: **active** (GH-200 rewritten Jan 2026; check content).

Databricks
- db-genai, db-ml: **active**; no retirement found. Check exam guides when rows are written.

NVIDIA
- nv-genai (NCA-GENL): **active**.

Cisco
- 810-110 AITECH: **active**.

## Part C. Entries to add (new question banks)

Highest value first (AI focus of the site, GA now):
1. AWS **SAP-C03** Solutions Architect Professional (replaces SAP-C02).
2. AWS **DVA-C03** Developer Associate (replaces DVA-C02).
3. CompTIA **SY0-801** Security+ V8.
4. Anthropic **CCAR-P** Claude Certified Architect – Professional.
5. Anthropic **CCDV-F** Claude Certified Developer – Foundations.
6. Anthropic **CCAO-F** Claude Certified Associate – Foundations.
7. Google Cloud **Professional Agentic Architect** (GA Nov 2026).
8. GitHub **GH-600** Agentic AI Developer (GA Jul 2026).
9. NVIDIA **NCP-AAI** Agentic AI Professional.
10. Microsoft **DP-750** Azure Databricks Data Engineer Associate.
11. Microsoft **DP-800** SQL AI Developer Associate.
12. Databricks **Context Engineer Associate** (first exams Jul 29, 2026).
13. AWS **AI Business Strategist** (beta; add as `beta`).
14. AWS **MLA-C02** (beta; GA Jan 14, 2027; add as `beta`).

Second wave (fills gaps in existing providers):
15. GitHub GH-900 Foundations, GH-100 Administration, GH-500 Advanced Security.
16. NVIDIA NCA-AIIO, NCA-GENM, NCP-GENL.
17. Microsoft AZ-802 Windows Server Hybrid, SC-730, AB-100 Agentic AI Business Solutions Architect.
18. Databricks Data Engineer Associate and Professional (updated May and Oct 2026).
19. AWS SCS-C03 Security Specialty.

Watch list (not yet takeable; add as `beta` when they open):
- ISC2 AI security certification (pilot exam Dec 2026, launch 2027).
- Cisco CCNA v2.0 with the AI module (exam Feb 3, 2027).
- ISC2 CISSP 2027 outline (Apr 15, 2027): refresh the CISSP bank then.
- New providers already in the token palette but with no page: ISACA (AAISM), PMI (PMI-CPMAI). Adding a provider is John's call.

## Part D. Entries to remove

None deleted (CLAUDE.md: never delete user data). Retired exams stay as hidden ghosts with their question banks, so past progress and certificates still open.

## Sources

- Microsoft retirements and replacements: https://techcommunity.microsoft.com/blog/skills-hub-blog/microsoft-credentials-roundup-june-2026/4528350 · https://www.whizlabs.com/blog/microsofts-next-generation-ai-certifications/ · https://techcommunity.microsoft.com/blog/skills-hub-blog/new-microsoft-certified-azure-ai-fundamentals-certification/4494127
- AWS: https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/ · https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/ · https://aws.amazon.com/certification/certified-ai-business-strategist/ · https://aws.amazon.com/blogs/training-and-certification/big-news-aws-expands-ai-certification-portfolio-and-updates-security-certification
- Google Cloud: https://cloud.google.com/learn/certification/agentic-architect/ · https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/professional-agentic-architect
- Anthropic: https://anthropic-partners.skilljar.com/page/faq-certifications · https://www.claude.com/blog/four-role-based-claude-certifications
- CompTIA: https://www.comptia.org/en/certifications/security/v8/
- ISC2: https://www.isc2.org/Insights/2026/11/cissp-exam-outline-update · https://www.isc2.org/insights/2026/10/isc2-releases-ai-security-certification-pilot-exam-outline
- GitHub: https://learn.microsoft.com/credentials/certifications/agentic-ai-developer/ · https://trainingcamp.com/articles/github-certification-track-2026-what-each-exam-tests-now/
- Databricks: https://www.databricks.com/blog/skills-gap-behind-agentic-ai-and-how-databricks-closing-it-new-context-engineer-certification
- NVIDIA: https://www.nvidia.com/en-us/learn/certification/ · https://nvidia.com/en-us/learn/certification/agentic-ai-professional
- Cisco: https://www.cisco.com/site/us/en/learn/training-certifications/exams/aitech.html · https://blogs.cisco.com/learning/ai-updates-ccna-ccie-automation
