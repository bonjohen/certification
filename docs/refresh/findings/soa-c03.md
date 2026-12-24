# SOA-C03, AWS Certified CloudOps Engineer - Associate

Guide: SOA-C03 exam guide, version 1.2, October 29, 2026, https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html
Result: 0 kept, 0 corrected, 50 replaced. 11, 11, 11, 8 and 9 questions for weights of 22, 22, 22, 16 and 18 percent.

## What was wrong
- One key was wrong: the question on staged patching with Patch Manager accepted "AWS Lambda functions triggered by EventBridge on a cron schedule".
- Six areas in place of the guide's five. Cost had an area of its own with 7 questions, which the guide doesn't have.
- Most questions asked for the name of a feature that the scenario described ("Which feature provides a manual approval gate?"). The exam asks for causes and next steps.
- Security Hub, CloudTrail organization trails and similar were asked as definitions. CloudTrail Lake, closed to new customers since March 31, 2026, was named in two questions.
- Nothing on topics of the current guide: S3 Files, AWS DevOps Agent, Systems Manager Automation, Image Builder, AWS RAM, Terraform, subnet sizes, conformance packs, Trusted Advisor, DNS Firewall, CloudFront cache keys, ELB access logs, CloudWatch network monitoring.

## Not checked
- The live page (last line of this section).
- The guide and the documentation were read through a fetch tool that returns summaries of stored copies, not the original pages.
- Checked in the documentation: actions of composite alarms (3), cross-account observability (4), keys for SNS (5), EventBridge retries (6), Database Insights and the end of Performance Insights (9), S3 Files (10), DevOps Agent (11), warm throughput (14), ElastiCache metrics (15), health check codes (16), health checks for private addresses (17), zonal shift (18), service opt-in (19), continued rollback (24), CDK bootstrap (25), StackSets options (29), canary deployments (30), Terraform S3 backend (31), approval rules in Patch Manager (32), policy generation (35), Trusted Advisor events (37), conformance packs (38), shared snapshots (39), certificate renewal (40), isolating an instance (41), DNS Firewall (43), public IP insights (44), HTTP 502 (48), endpoints for Systems Manager (49), Network Synthetic Monitor (50), services in maintenance and sunset.
- Written from knowledge: agent configuration (1), missing data (2), rights of an automation (7), gp3 throughput (8), lifecycle hooks and grace period (12, 13), point-in-time recovery (20), delete markers (21), Image Builder (23), reserved addresses in subnets (26), PassRole (27), VPC sharing (28), S3 notifications (33), MFA with STS (34), service control policies (36), egress-only gateway (42), Resolver endpoints (45), geolocation routing (46), cache keys (47).
- Guide items without a question of their own: Amazon Managed Service for Prometheus and Grafana, monitoring of AI workloads, Kiro, placement groups, S3 Transfer Acceleration and multipart upload, EFS lifecycle, FSx versions, IAM Identity Center, data classification with Macie, Secrets Manager, Inspector, AWS Security Agent, Network Firewall and Shield, Global Accelerator, transit gateway routes, VPC Flow Logs.
- certification.johnboen.com is blocked from the agent's session, so no question was opened there. GitHub reported test, build and deploy as successful.

## Should change, not done
- Names: the guide says AWS DevOps Agent, the documentation now says AWS Ops Agent. The guide says RDS Performance Insights, which ended on July 31, 2026. Look again at the next guide version.
- Quiz: the real exam has questions with several right answers. This quiz can't show them (also found for other AWS exams).
- Tests: nothing compares a key with its explanation (also found in the review of dea-c01). The wrong key on patching in the old bank passed all tests.

## Questions for John
None.

## Review
Blind answers agree with the key on 50 of 50. All 50 explanations read, and the right answers fit them. Ten with facts from memory were compared with the AWS documentation: 2 (missing data, the default only), 7 (rights of an automation), 8 (gp3 throughput), 12 (lifecycle hook), 20 (Backtrack), 26 (reserved addresses), 28 (shared subnets), 34 (MFA and access keys), 45 (inbound endpoint) and 46 (geolocation routing). No answer key changed.

Fixed:
- 20 named Backtrack without saying that it has to be turned on when the cluster is created or restored, and that it goes back 72 hours at most. Added.

Not checked: grace period (13), delete markers (21), Image Builder (23), PassRole (27), S3 notifications (33), service control policies (36), egress-only gateway (42), cache keys (47).
