# GCP-CLOUD-FND, course on cloud computing fundamentals

Guide: this is a course. The bank never said which one. The closest is "Google Cloud Computing Foundations: Cloud Computing Fundamentals" by Google Cloud, https://www.skills.google/course_templates/153, introductory, 8 hours, updated about seven months ago. It still exists. Its three modules come from Google's certificate overview of 2025: what the cloud is, first steps with the platform, and building apps (compute).
Result: 0 kept, 0 corrected, 50 replaced. 17, 17 and 16 questions. The topics of about 30 old questions were used again with a situation.

## What was wrong
- 50 bare definitions ("What is a GCP zone?"), many with wrong choices that nobody would pick, such as "Using only free and open-source software".
- Little on the third part of the course. Cloud Run, containers, autoscaling and machine types were missing.
- Old names and facts: Cloud Functions as a right answer, App Engine as the usual platform, preemptible VMs, gsutil. Google now recommends Cloud Run to new customers.
- Almost the same list of topics as gcp-fund-core.

## Names and dates
- Cloud Shell has no Terraform by default since June 20, 2026.
- Budgets with a spend cap are generally available since October 2026, for the Gemini API, Agent Platform, Cloud Run and Cloud Run functions. They don't cover Compute Engine.
- gsutil will no longer be part of the gcloud CLI after March 2027.
- App Engine flexible has a default minimum of two instances, and can't go below one.
- The notice for a Spot VM is best effort, up to 30 seconds. 120 seconds can be set.

## Not checked
- The live page: see the last line of this section.
- The course and the documentation were read through a fetch tool that returns summaries, not the original pages. The course page shows no list of lessons. The videos and quizzes weren't seen. The module contents come from the certificate overview and from a course directory (Class Central).
- Checked in the documentation: NIST definition (1, 11), shared responsibility (6, 7), regions and zones (9), carbon data (15), VM billing and transfer prices (17), project ID and name (19), restoring a project (20), enabling APIs (21), folders and organization (22, 23), billing account (24), budgets (25), free trial (27), Cloud Shell (28), gcloud configurations (30), local sign-in (31), mobile app (32), quotas (34), stopped VMs (37), Spot VMs (38), autoscaling (39), GKE modes and fee (42), Cloud Run (43 to 45, 47, 50), App Engine (46), committed and sustained use discounts (48), live migration (49).
- Written from knowledge: Cloud CDN (14), portability of containers (16), labels (26), the command shown by the console (29), deny policies and Policy Analyzer (33), changing a machine type (36), autohealing (40), container basics (41), time limit of Cloud Run jobs (47), price of idle instances (50), and the general points on costs and design.
- Release notes read for June to December 2026: Cloud Run, Cloud Shell, Cloud Billing. Not read: Compute Engine and GKE.
- certification.johnboen.com is blocked from the agent's session, so question 7 was opened in a local copy instead.

## Should change, not done
- Catalog: name the course in the title, for example "Cloud Computing Fundamentals (Google course)". "GCP" is an old short form that Google no longer uses.
- gcp-fund-core: it has the same topics as the old version of this bank. Write it to its own course, Core Infrastructure, with storage, networks and access, so that the two don't repeat each other. It also says 60 hours of Cloud Shell per week (it's 50) and lists Terraform as installed.
- gcp-exam-prep-ace: check question 41 on Cloud Shell for the same reason.
- Google's certificate has three more courses: infrastructure, networking and security, and data, ML and AI. The site has no bank for them. Not needed as long as gcp-fund-core covers these areas.
- Google page: a table of old and new product names, as in the other Google findings.

## Questions for John
None.

## Review
Reviewed in the gcp-data-eng-ml session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 26, 36, 40, 47, 50. All were right.
- Made exact in 47: the default time limit of a job task is 10 minutes, and the maximum is 7 days. In 40: Google advises separate health checks for repairs and for the load balancer.
- Read again without a look at the documentation: the other 45, among them 14, 16, 29, 33, 41. No contradiction found, but these five are still from knowledge.
- Fixed in 21, 28 and 30: `<code>` tags that the quiz showed as raw text.
