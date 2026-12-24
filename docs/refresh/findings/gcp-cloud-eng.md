# ACE, Google Cloud Associate Cloud Engineer

Guide: Associate Cloud Engineer exam guide, no date or version in the file, https://services.google.com/fh/files/misc/associate_cloud_engineer_exam_guide_english.pdf (linked from the exam page https://cloud.google.com/learn/certification/cloud-engineer). It already says Gemini Enterprise Agent Platform. An older "v4.0" guide with other weights (23, 30, 27 and 20 percent) is still online. Don't use it.
Result: 0 kept, 0 corrected, 50 replaced. 10, 15, 15 and 10 questions for weights of about 20, 30, 30 and 20 percent.

## What was wrong
- Almost every question asked "Which command does X?" or "Which service does X?". The real exam gives a situation and asks for a cause or a next step.
- Five areas from an old guide in place of the four of today. Only 2 of 50 questions were on projects and billing, which are 20 percent of the exam.
- Old names and tools as right answers: Cloud Functions with python39, gsutil, App Engine.
- Nothing on Workforce Identity Federation, organization policy exceptions, Cloud Asset Inventory, secure tags, Autopilot, Eventarc, Agent Runtime, IAM Conditions, impersonation, access scopes, CMEK or Personalized Service Health.

## Names and dates
- Google Cloud has budgets with a spend cap now, next to budgets that only send alerts. Each covers one project and one supported service. "A budget never stops anything" isn't true any more.
- New basic roles exist: Admin, Writer and Reader. Google recommends them over Owner, Editor and Viewer, because they support IAM Conditions.
- The recommender for smaller roles is free for basic roles. Other recommendations need a paid tier of Security Command Center.
- Vertex AI Agent Engine is Agent Runtime, and Vertex AI Workbench is Agent Platform Workbench.

## Not checked
- The live page: certification.johnboen.com is blocked from the agent's session, so question 7 was not opened there.
- The guide and the documentation were read through a fetch tool that returns summaries, not the original pages.
- Checked in the documentation: billing roles, budgets, billing export, key creation constraint, Cloud Asset Inventory, Workforce Identity Federation, Cloud Run job timeout and traffic, regional disks, autohealing, OS Login, Eventarc triggers, S3 transfers, NetApp Volumes and Filestore, secure tags, load balancer types, Terraform state, IAP, image pulls, lifecycle rules, BigQuery costs, CMEK, subnet ranges, Cloud NAT, Ops Agent metrics, audit logs, Service Health, custom roles, role recommendations, access scopes, service account roles, Workload Identity Federation for GKE.
- Written from knowledge: folders (1), Directory Sync (3), enabling APIs (4), quotas (5), Spot VMs (12), Autopilot (16), storage classes and prices (18), Cloud SQL (21), Shared VPC (22), locking of the Terraform state (25), cluster autoscaler (28), snapshot schedules (31), log sinks (39), inherited roles (41), IAM Conditions (43), changing scopes on a stopped VM (45), federation with AWS (49), signed URLs (50).
- Not confirmed: that a subnet can be expanded without an interruption (35). The page that was read says only that a range can be expanded and not shrunk.
- Not found: the launch stage of spend caps and the list of supported services. The hint in question 9 tells readers to check.
- Guide items without a question of their own: Kafka, Pub/Sub, Dataflow, Memorystore, GPUs and TPUs, Network Service Tiers, Cloud DNS, static routes, Database Center, database restores, Workbench, Cloud Workstations, custom metrics, Managed Service for Prometheus, Cloud Trace, Gemini Cloud Assist and Gemini CLI, Application Design Center.

## Should change, not done
- Google page: a table of old and new product names, as in the other Google findings.
- Catalog: the exam also has a renewal version (20 questions, one hour, 75 dollars, with its own guide). It isn't listed. A note on the card would do.
- gcp-exam-prep-ace: this course prepares for the same exam. Check whether it still adds something, and whether it follows the old guide.
- Other Google banks: check for "a budget can't stop spending", and for Owner, Editor and Viewer as the full list of basic roles.

## Questions for John
None.

## Review
Reviewed in the gcp-cloud-arch session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 12, 18, 31, 35, 45, 50. The answers were right.
- Fixed in 12: a longer notice of 120 seconds can now be set for Spot VMs. The hint says so.
- Read again without a look at the documentation: 3, 5, 16, 21, 28, 39, 43, 49. No contradiction found, but these facts are still from knowledge.
- Still not confirmed: that running VMs aren't interrupted when a subnet is expanded (35), and that a URL can be signed through impersonation without a key file (50). The pages that were read don't say it.
