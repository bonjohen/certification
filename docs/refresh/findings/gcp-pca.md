# PCA, Google Cloud Professional Cloud Architect

Guide: Professional Cloud Architect exam guide, no date or version in the file, https://services.google.com/fh/files/misc/professional_cloud_architect_exam_guide_english.pdf (linked from the exam page https://cloud.google.com/learn/certification/cloud-architect). It already says Gemini Enterprise Agent Platform. An older "v6.1" guide is still online.
Result: 0 kept, 0 corrected, 50 replaced. 13, 9, 9, 7, 6 and 6 questions for weights of about 25, 17.5, 17.5, 15, 12.5 and 12.5 percent.

## What was wrong
- Almost every question asked "Which service does X?", and the right answer was a long sentence with its own reasons. It could be picked by its length.
- The four case studies were missing. They make up 20 to 30 percent of the real exam. Now 15 questions use them, each with the facts it needs in the scenario.
- Five invented areas in place of the guide's six. "Analyzing and optimizing technical and business processes" (15 percent: stakeholders, change management, postmortems, continuity) had no question.
- Nothing on Model Armor, Gemini, Agent Platform, GPUs, Apigee, emulators, Private Service Connect, VMware Engine or Migration Center.
- Old names: Anthos, Velostrata, Cloud Functions, Container Registry migration as a current topic.

## Names and dates
- Vertex AI Search for commerce is AI Commerce Search since June 29, 2026.
- The Video Intelligence API is deprecated since September 14, 2026, and ends on September 14, 2027. Google points to Gemini models.
- Creating investigations in Gemini Cloud Assist needs Premium Support or a request since April 10, 2026, and is still a preview.
- For the next agent: serverless backends of a load balancer have no health checks, so a multi-region Cloud Run design doesn't fail over by itself.

## Not checked
- The live page: see the last line of this section.
- The guide, the case studies and the documentation were read through a fetch tool that returns summaries, not the original pages.
- Checked in the documentation: Interconnect topologies, storage classes, Cloud SQL disaster recovery, sole-tenant nodes, Migration Center, Firestore with MongoDB compatibility, Private Service Connect, peering, VPC spokes, load balancer choice, Spot VMs, reservations, Direct VPC egress, firewall order, IAP, Binary Authorization, Model Armor, HIPAA, Assured Workloads, flexible commitments, billing export, Apigee, Cloud Deploy, log buckets and sinks, burn-rate alerts, regional instance groups, penetration tests.
- Written from knowledge: VMware HCX (2), Autopilot limits (6), Filestore tiers and Persistent Disk sharing (18), Agent Platform Pipelines (20), impersonation (25), federation with GitHub (26), PCI DSS scope (31), sustained use discounts (36), emulators (40), Terraform state (41), Storage Transfer Service (43), Cloud Trace (46).
- Not confirmed: that the EU boundary in Assured Workloads offers Cloud EKM and Key Access Justifications together for each service (30). The page for this package couldn't be opened, only the overview.
- Guide items without a question of their own: Gemini Cloud Assist, Chrome Enterprise Premium, Secret Manager, patch management, Cloud Shell, children's privacy, choice of a support plan, sustainability.
- certification.johnboen.com is blocked from the agent's session, so question 7 was not opened there.

## Should change, not done
- Google page: a table of old and new product names. Four Google findings now ask for it.
- Quiz: case studies. The real exam shows a long company description next to several questions. A panel with a shared text would help here and for AZ-305.
- Catalog: the exam also has a renewal version (25 questions, one hour, nearly all on two case studies about generative AI, with its own guide). It isn't listed. A note on the card would do.
- Other Google banks: check for the Video Intelligence API as a right answer.

## Questions for John
None.

## Review
Reviewed in the cloud-data-engineer session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 2, 6, 18, 25, 26, 40, 41. The answers were right.
- Fixed in 18: the performance of Filestore can be set apart from its size in the zonal and regional tiers.
- Fixed in 25: not each service logs who impersonated a service account. The hint now names the data access logs.
- Fixed in 40: for Pub/Sub, the environment variable isn't enough in C#, Java and Rust.
- Not confirmed: scope reduction for PCI DSS (31) and Storage Transfer Service (43). The pages that were opened don't cover these points.
