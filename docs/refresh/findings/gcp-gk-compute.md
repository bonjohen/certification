# GCP-GK-COMPUTE, course on compute services in Google Cloud

Guide: this is a course. "GCP: Compute Services" by Whizlabs on Coursera, https://www.coursera.org/learn/gcp-compute-services, intermediate, about 6 hours, no version or date. It still exists, as the second of three courses in Whizlabs' series for the Associate Cloud Engineer exam. It isn't a Google course. Two modules of 3 hours: Compute Engine (machine types, images, pricing, preemptible VMs, gcloud, instance groups) and managed services (GKE with private clusters and Autopilot, container images, App Engine with cron jobs and traffic splitting, Cloud Run, Cloud Functions).
Result: 0 kept, 0 corrected, 50 replaced. 24 questions on the first module, 26 on the second. The topics of about 20 old questions were used again with a situation.

## What was wrong
- 50 questions of the type "Which service or feature does X?", with the name as the answer.
- Little on what goes wrong in practice: images that don't start, probes, memory limits, node upgrades, full zones, time limits, access between services.
- Outdated: Cloud Functions "2nd generation" and preemptible VMs as names to choose, Vertex AI, and Workload Identity without its present name.

## Names and dates
- The container startup agent (gcloud compute instances create-with-container) was shut down for new VMs on July 31, 2026. Existing VMs are supported until July 31, 2027. Question 12 is about the way out.
- The autoscaler of instance groups has a stabilization period that can be set since June 11, 2026 (default 10 minutes, up to one hour).
- Flexible commitments cover G2 and G4 GPUs since August 11, 2026, and also GKE and Cloud Run.
- T4 and P4 GPUs lose support on August 1, 2027. P100 is gone since September 15, 2026.
- The recycle bin for snapshots, keeping Local SSD data after a stop, and the CPU boost for starting Pods are in Preview.

## Not checked
- The live page: see the last line of this section.
- The pages were read through a fetch tool that returns summaries, not the original pages. The videos and quizzes of the course weren't seen. The course page gives no lesson list.
- Checked in the documentation: image families (1), machine images (2), Local SSD (5, 8), extended memory (7), GPU maintenance (8), full zones (9), sole tenancy (10), container agent (12), commitments (13, 14), Spot termination (15), instance schedules (16), run time limits (17), autoscaler signals, schedules and stabilization (19 to 21), zone failure (22), Autopilot limits (25), Private Google Access and image pulls (26), disruption budgets and control planes (34, 35), App Engine time limits, dispatch rules, --no-promote and cron header (38 to 41), billing and background work (43), ID tokens (44), secrets (47), function time limits (49), regions (50).
- Written from knowledge: startup scripts at each boot (3), extending a file system (4), auto-delete (6), serial console and fstab (11), billing of reservations (14), unmanaged groups (18, only the missing autoscaling was read), stateful groups (23), canary updates (24), Cloud NAT for outside registries (26), the general Kubernetes questions (27 to 33, 36, 37), maximum instances (42), trigger loops (45), job tasks (46), Direct VPC egress (48).
- Release notes read for June to December 2026: Compute Engine, GKE (new features) and Cloud Run. Not read: App Engine and Artifact Registry.
- Course items without a question: traffic splitting in App Engine (gcp-exam-prep-ace has one) and the comparison of the three serverless services as a table.
- certification.johnboen.com is blocked from the agent's session, so question 7 was opened in a local copy instead.

## Should change, not done
- Catalog: name the provider in the title, for example "Compute Services (Whizlabs course)". The page lists it among Google's own courses.
- This course is part of the series that gcp-exam-prep-ace covers. The questions don't repeat each other, but one card with both banks would be clearer than two.
- Google page: a table of old and new product names, as in the other Google findings.

## Questions for John
- As in gcp-db-stor: should the Google page list courses by other companies at all? This is the fourth one, after gcp-db-stor, gcp-db-devops and gcp-exam-prep-ace.

## Review
Reviewed in the gcp-networks session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 3 (partly), 4, 14, 23, 42, 46, 48 (partly). The answers were right.
- Corrected in 46: a task of a Cloud Run job is stopped after 10 minutes by default, and the explanation speaks of tasks of 12 minutes. The limit is now mentioned.
- Corrected in 42: the maximum of instances counts per revision, and Cloud Run can exceed it for a short time. This is now in the deep points.
- Read again without a look at the documentation: 6, 11, 18, 24, 31, 33, 36. No contradiction found, but these facts are still from knowledge. The page on canary updates (24) couldn't be opened. So seven explanations were checked, not the ten that the primer asks for.
