# SAA-C03, AWS Certified Solutions Architect - Associate

Guide: SAA-C03 exam guide, version 1.1, October 29, 2026, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html
Result: 0 kept, 0 corrected, 50 replaced. 15, 13, 12 and 10 questions for weights of 30, 26, 24 and 20 percent.

## What was wrong
- Nearly every question was a definition with a service name as the answer ("Which service provides intelligent threat detection?"). The exam asks for a design, a cause or a next step.
- The longest answer was right in 56 percent of the questions, and one letter was right in 38 percent.
- The areas were right, but the weights weren't: security had fewer questions than resilience.
- Nothing on several topics of the guide: access for third parties, sign-in for a workforce, customers' sign-in, retention locks, overlapping networks, disaster recovery strategies, service quotas in a standby Region, batch jobs, data transfer, proxies for legacy applications, cost allocation.

## Not checked
- The live page: certification.johnboen.com is blocked from the agent's session, so no question was opened there.
- The guide and the documentation were read through a fetch tool that returns summaries from stored copies, not the original pages. For domain 4 it gave a summary of the objectives, not their text.
- Checked in the documentation: gp2 and gp3 limits, Aurora auto-pause, SQS limits, switchover and failover of Aurora Global Database, Savings Plans types, NAT gateway and gateway endpoint fees, predictive scaling, certificates for CloudFront, origin access control, S3 storage classes, Object Lock, rate-based rules, KMS rotation, Spot practices, quotas across Regions, who activates cost allocation tags, Multi-AZ failover, Global Accelerator, private IP VPN over Direct Connect, Tape Gateway, Lambda memory, Network Load Balancer addresses, DAX, PrivateLink with equal address ranges, the logically air-gapped vault, the look-back time of Compute Optimizer, services in maintenance and sunset.
- Written from knowledge: external IDs (2), Identity Center and SCIM (3), Cognito (8), GuardDuty plans (15), Step Functions task tokens (23), copies to other accounts in AWS Backup (25), EFS (26), global tables with strong consistency (28), FSx for Lustre (31), RDS Proxy (33), AWS Batch (38), DataSync (39), prices of CloudFront compared with S3 (46).
- Guide items without a question of their own: shared responsibility, root user, containers on ECS and EKS, API Gateway caching and throttling, AWS X-Ray, analytics (Athena, Glue, Lake Formation, Quick), Transit Gateway cost, choice of a database engine, Outposts and Wavelength.

## Should change, not done
- Quiz: the real exam has questions with several right answers. This quiz can't show them (also found for other AWS exams).
- The guide still lists services that are closing: AWS Data Exchange (ends February 28, 2028) and AWS Application Discovery Service (maintenance). The bank doesn't use them. https://docs.aws.amazon.com/general/latest/gr/sunset_services.html
- Look for a new exam version: SAA-C03 dates from 2022, and its guide got two versions in the second half of 2026.

## Questions for John
None.
