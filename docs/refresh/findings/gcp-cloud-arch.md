# GCP-CLOUD-ARCH, course for the Google Cloud Professional Cloud Architect

Guide: this is a course. Outline of "Preparing for Your Professional Cloud Architect Journey" by Google Cloud, on Coursera, no version or date. It still exists: seven modules, of which five cover the areas of the exam. The first is an introduction and the last a study plan.
Result: 0 kept, 0 corrected, 50 replaced. 12, 10, 10, 9 and 9 questions. The course gives its five areas about the same time. Topics of about 20 old questions were used again with a new situation.

## What was wrong
- The longest answer was right in 47 of 50 questions. The right one was a list of four or five products, the wrong ones were short.
- Almost every question asked "Which service or combination does X?". There was no cause to find, no calculation and nothing to weigh.
- The course area "Analyzing and optimizing technical and business processes" was missing: no total cost of ownership, support plan, decision records, approvals or costs of a failure.
- A doubtful key: an Oracle migration with little downtime was answered with AlloyDB, without a word on the conversion of schema and code that this needs.
- Old names: Anthos, Anthos Config Management, Anthos Service Mesh, BeyondCorp Enterprise, Azure AD, Vertex AI, Cloud DLP.

## Names and dates
- The bank was written next to gcp-pca, so that both can be used. It covers subjects that gcp-pca lists as missing: Chrome Enterprise Premium, Secret Manager, patches, Cloud Shell, children's privacy, support plans, sustainability.
- Secret Manager can now rotate some Cloud SQL passwords by itself, for regional secrets of a special type. For other secrets, a schedule still sends a message alone.
- The Enterprise tier of Security Command Center is marked as deprecated in the documentation.
- Spot VMs can have a notice of 120 seconds.

## Not checked
- The live page: certification.johnboen.com is blocked from the agent's session. Question 7 was opened in a local copy.
- The course page and the documentation were read through a fetch tool that returns summaries, not the original pages. The videos and quizzes of the course weren't seen. The English course page itself couldn't be opened, only a copy for a partner and the Korean edition. The catalog therefore links the Google Cloud architect series on Coursera, which came up in the search but wasn't opened.
- Checked in the documentation: Spanner configurations (1), resource locations (2), turbo replication (3), Distributed Cloud (7), MACsec (8), Media CDN (10), ranges for Pods (13), Config Sync (14), Managed Lustre (15), Hyperdisk (16), Patch (17), Batch retries (18), Cloud DNS (19), predictive autoscaling (20), Cloud Run GPUs (21), access levels (24), Secret Manager rotation (25), COPPA (26), discovery (27), Confidential VM (29), Cloud Armor (30), VM Threat Detection (31), Privileged Access Manager (32), support plans (34), Autoclass (38), Cloud Shell (44), synthetic monitors (47), dead-letter topics (48), Profiler (49).
- Written from knowledge: Pub/Sub delivery (4), Workflows callbacks (5), Memorystore (6), region tools for carbon (11), bandwidth of a VPN tunnel (8), memory limit of Cloud Run (18), Terraform import (22), VPC Service Controls (23), keys in their own project (28), commitments (33), data transfer costs (36), and the general points on SRE, migration, API versions and incidents.
- The prices of the support plans come from pages stored in September and October 2026.

## Should change, not done
- Catalog: the code GCP-CLOUD-ARCH and the title "Professional Cloud Architect Preparation" look like a second exam. The Google page lists courses in a section of their own, but doesn't show notes on them. A link to PCA would help.
- Quiz: there is no question type with a calculation or a table. Questions 12 and 41 would be clearer with one.
- Other Google banks: check for "turbo replication", "Secret Manager rotates the secret" and Spot VM notices. These facts changed or are often told wrong.

## Questions for John
- Two banks now serve the Professional Cloud Architect exam. Keep both, or join them as one bank of 100 questions?

## Review
Reviewed in the gcp-cloud-fnd session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 5, 8, 11, 18, 28, 33, 36, 44. The answers were right. For 5, Workflows can run for up to a year. For 36, the network price list doesn't name Cloud Storage, so free reading in the same region is still from knowledge.
- Fixed in 44: Cloud Shell no longer contains Terraform by default, since June 20, 2026. The explanation said that it does.
- Read again without a look at the documentation: 4, 22, 23, 34, 35, 38, 41, 45, 48. No contradiction found.
