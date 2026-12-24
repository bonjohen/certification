# GCP-EXAM-PREP-ACE, course series for the Associate Cloud Engineer

Guide: this is a course series. "Exam Prep: Google Cloud Certified Associate Cloud Engineer" by Whizlabs on Coursera, https://www.coursera.org/specializations/exam-prep-google-cloud-certified-associate-cloud-engineer, intermediate, no version or date. It still exists, and its name is the same as the title of the old bank. It isn't a Google course. Three courses: Database, Storage, and Networking (8 hours), Compute Services (6 hours), Monitoring, Security, and Costs (7 hours).
Result: 0 kept, 0 corrected, 50 replaced. 19, 16 and 15 questions for the three courses. The topics of about 15 old questions were used again with a situation.

## What was wrong
- 50 questions of the type "Which command does X?" or "Which service does X?".
- The five areas came from an old exam guide, not from the course. BigQuery, Bigtable, Datastore, Dataflow, VPC peering, Cloud DNS, App Engine cron jobs and traffic splitting, Cloud KMS, Deployment Manager, Marketplace and budgets had no question.
- Outdated: preemptible VMs, gsutil, and Cloud Functions as a right answer.

## Names and dates
- Cloud Deployment Manager is turned off after June 30, 2027. New customers can't start with it since June 30, 2026. The course still teaches it, question 43 is about the way out.
- Customer-supplied encryption keys for Compute Engine are deprecated since July 20, 2026, and end on July 20, 2027.
- NVIDIA P100 GPUs are out of support since September 15, 2026. T4 and P4 follow on August 1, 2027.
- GKE recommends the DNS-based endpoint of the control plane, in place of authorized networks and a bastion host.
- Spot VMs can have a notice of 120 seconds since September 30, 2026. Preemptible VMs still end after 24 hours.

## Not checked
- The live page: certification.johnboen.com is blocked from the agent's session. Question 7 was opened in a local copy.
- The pages were read through a fetch tool that returns summaries, not the original pages. The videos and quizzes of the course weren't seen, only their titles.
- Checked in the documentation: Cloud SQL maintenance (1), Bigtable storage types (4), uniform access (5), sandbox (6), Firestore locations (7), peering (10, 11), certificates (16), restoring projects (19), suspend (21), rolling updates (25), control plane access (27), App Engine region and splitting (31, 32), concurrency (34), uptime checks (36), retest window and absence (37, 39), sinks (40), Ops Agent (41), Deployment Manager (43), key rotation (46), retries (47).
- Written from knowledge: stopped Cloud SQL instances (2), Spanner autoscaler (3), rsync flags (8), Dataflow with internal addresses (9), firewall priority and implied rules (12, 13), health check ranges (14), VPN and Interconnect bandwidth (15), DNS (17, 18), liens in detail (19), machine types (20), Spot VMs and images (22, 23), gcloud flags (24), repairs in a group (26), Autopilot billing by request (28, the page that was read doesn't say it), Docker sign-in (29), rollback (30), App Engine cron jobs (33), log-based metrics (38), Trace (42), KMS roles (45), the 30 days before a key is destroyed (46), forecasted budget alerts (49), Marketplace (50).
- The 37 percent in question 48 is given in the question as an example, not as a current price.
- Release notes read for June to December 2026: Compute Engine. Not read: GKE, Cloud Monitoring, Cloud Logging, App Engine, Cloud KMS.
- Course items without a question: Cloud Interconnect in detail, Dataproc, client libraries, the Marketplace demo.

## Should change, not done
- Catalog: name the provider in the title, for example "Associate Cloud Engineer Prep (Whizlabs course)". The page lists it among Google's own courses. The level says "Associate", the course page says "Intermediate".
- Two banks now help with the same exam: gcp-cloud-eng follows the official guide, this one follows the course. The questions don't repeat each other. A link from this card to ACE would help.
- Other Google banks: check for Deployment Manager as a right answer, for customer-supplied encryption keys, and for authorized networks as the best way to a private GKE cluster (gcp-gk-compute).
- Google page: a table of old and new product names, as in the other Google findings.

## Questions for John
- As in gcp-db-stor: should the Google page list courses by other companies at all? This is the third one, after gcp-db-stor and gcp-db-devops.

## Review
Reviewed in the gcp-fund-core session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 2, 15, 28, 33, 38. The answers were right. That Autopilot bills the requests of normal Pods (28) is now confirmed.
- Made exact in 15: a VPN tunnel carries 1 to 3 Gbit/s, depending on the packet size. In 33: to remove the cron jobs, the file must contain the line `cron:`, not be empty.
- Read again without a look at the documentation: 3, 8, 12, 14, 17, 19, 20, 22, 23, 24, 26, 29, 30, 42, 45, 46, 49, 50. No contradiction found, but these facts are still from knowledge.
