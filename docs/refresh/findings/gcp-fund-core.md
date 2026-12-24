# GCP-FUND-CORE, course Google Cloud Fundamentals: Core Infrastructure

Guide: this is a course. "Google Cloud Fundamentals: Core Infrastructure" by Google Cloud on Coursera, https://www.coursera.org/learn/gcp-fundamentals, beginner, 8 hours, no version or date. It still exists. Seven modules with content: introduction (2 hours), resources and access (1), virtual machines and networks (2), storage (1), containers (25 minutes), applications (1), prompt engineering (18 minutes).
Result: 0 kept, 0 corrected, 50 replaced. 8, 9, 12, 10, 5, 4 and 2 questions. The introduction has fewer than its hours suggest, because most of that time is quizzes and gcp-cloud-fnd covers the same basics. The topics of about 15 old questions were used again with a situation.

## What was wrong
- 50 questions of the type "Which service provides X?", with the name of the product as the answer.
- Subjects that the course doesn't have: Cloud Build, Security Command Center, VPC Service Controls, Deployment Manager, Filestore, Cloud KMS.
- Missing: quotas, the pricing calculator, Cloud Identity, Marketplace, Pods and Services, scaling a cluster, and prompt engineering, which is a module of its own.
- Outdated: preemptible VMs, Anthos, Cloud Operations Suite, Cloud Functions as right answers, and Deployment Manager, which ends after June 30, 2027.

## Names and dates
- The basic IAM roles are now Admin, Writer and Reader (generally available since October 29, 2026). Owner, Editor and Viewer still work and are called legacy basic roles. Question 10 uses the old name, as the course does, and gives the new ones.
- Unified Access Policies are in Preview since November 2, 2026. They are a new way to grant access.
- A global external passthrough Network Load Balancer is in Preview.
- Cloud Storage has a new class for one zone, Rapid. The sentence "a bucket can't be appended to" is about normal buckets.
- Dedicated Interconnect also has 400 Gbit/s lines.
- GKE Standard clusters can scale to zero nodes from version 1.37.1.

## Not checked
- The live page: see the last line of this section.
- The pages were read through a fetch tool that returns summaries, not the original pages. The course page was a copy from October 2026. The videos, labs and quizzes weren't seen, only their titles. The course on Google's own site (skills.google) couldn't be opened.
- Checked in the documentation: encryption at rest (3), protection at the edge (4), quotas (5, 6), billing reports (8), default roles (9), role types (10, 11), deny policies (12), acting as a service account (14), directory sync (15), billing roles (16), global network and subnets (18, 19), load balancer types (22 to 24), name servers (25), Interconnect products (26, 27), BGP with HA VPN (28), sustained use discounts (29), immutable objects (30), storage classes (31), early deletion (32), Autoclass (33), transfer options (34), Bigtable (38), control plane (43), cluster autoscaler (44), source deployment (45), retries (47), traffic splitting (48).
- Written from knowledge: billing of an idle VM (2), pricing calculator (7), credentials of an attached service account (13), infrastructure costs of free Marketplace products (17, the page says it for licensed ones alone), Shared VPC in detail (20), network tags (21), Cloud SQL, Spanner, Firestore and BigQuery (35 to 37, 39), Pods, Services and Deployments (40 to 42), instances of Cloud Run (46), the content of the module on prompts (49, 50), the largest object size of 5 TiB (30).
- Release notes read for June to December 2026: IAM and VPC. For October to December: Cloud Run. Not read: Cloud Storage, Cloud Load Balancing, GKE, Compute Engine.
- Course items without a question: environmental impact, open source, Cloud CDN, the mobile app. The first, third and fourth are in gcp-cloud-fnd.
- certification.johnboen.com is blocked from the agent's session, so question 7 was opened in a local copy instead.

## Should change, not done
- Catalog: the level "Beginner" is right. A link between this card and gcp-cloud-fnd would help, since both are first courses. The two banks were written so that they don't repeat each other.
- Other Google banks: check for "Owner, Editor and Viewer are the three basic roles". This has a new answer since October 29, 2026, and the exams will probably follow later. gcp-cloud-eng, gcp-pca and gcp-cloud-fnd should name both sets.
- Google page: a table of old and new product names, as in the other Google findings.

## Questions for John
None.

## Review
Reviewed in the gcp-gk-compute session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 2, 17, 20, 21, 30, 37. The answers were right. The size limit of 5 TiB and one write per second (30), Shared VPC inside one organization and rights per subnet (20), and tags that each editor of a VM can change (21) are now confirmed. For 17, the page confirms that the estimate leaves out network costs, but says nothing about products without a fee.
- Made exact in 37: offline data is on by default on phones, but not in a browser.
- Read again without a look at the documentation: 7, 13, 35, 36, 39 to 42, 46. No contradiction found, but these facts are still from knowledge. So six explanations were checked, not the ten that the primer asks for.
