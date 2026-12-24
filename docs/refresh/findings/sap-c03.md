# SAP-C03, AWS Certified Solutions Architect - Professional

Guide: AWS Certified Solutions Architect - Professional (SAP-C03) exam guide, no version number or date on the page, https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html
Result: new bank, 50 questions. By domain: 13, 12, 8, 7 and 10 for weights of 25, 25, 15, 15 and 20 percent.

## Status
Generally available since November 17, 2026. SAP-C02 could be taken until November 16. Source: https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/ (announced in September, and the guide gives the same dates). 75 questions (65 scored), 180 minutes, 750 of 1,000 to pass, $300. No prerequisite, two or more years of experience with AWS recommended.

## What was wrong
Nothing, the bank is new. The topics were compared with the titles and scenarios of the SAA-C03 bank.

## Not checked
- The guide and the documentation were read through a fetch tool that returns summaries of stored copies.
- The pages read didn't confirm these points, so they are from knowledge:
  - Lambda and AI: callbacks in durable functions (2), limits of serverless inference (8), batch inference costing less than on-demand calls (28).
  - Costs: what reserved instances cover (26), charges of VPC peering (29).
  - Migration and recovery: sequences not carried over by AWS DMS (35), the seconds and minutes promised by Elastic Disaster Recovery (37), Route 53 and Global Accelerator changes using a control plane (38).
  - Pipelines: generated passwords, and rotation not noticed by CloudFormation (42).
  - Network: the Direct Connect failover test (9).
- Written from knowledge as a whole: scaling on messages per task (4), session tags with LeadingKeys (5), permissions boundaries (17), CloudHSM (20), conditions for a data perimeter (25), SCP for missing tags (33), strangler fig (36), expand and contract (45), circuit breaker (48), CloudWatch RUM (49).
- The right answers were compared with AWS's lists of services in maintenance and sunset. None is on them. Wrong answers name Agents Classic (7, with a note). Question 34 mentions the end of agentless replication in MGN.
- Guide items without a question of their own: RAG ingestion, Outposts and Local Zones, Storage Gateway, Amazon MQ, WebSocket APIs, Lake Formation and Iceberg, Aurora Global Database, Control Tower, Private CA, Verified Access, AWS Artifact, Compute Optimizer, Budgets, S3 lifecycle, Resilience Hub, multi-cluster recovery, Bedrock Evaluations, model drift, predictive scaling.

## Should change, not done
- The real exam also has questions with several right answers. The quiz can't show those.
- The catalog needs a row: code SAP-C03, level Professional, status active, gaDate 2026-11-17.
- The row of SAP-C02 says that there's no SAP-C03 bank here yet. Change the note and set replacedBy to sap-c03.
- The guide still lists Timestream and QuickSight. Timestream for LiveAnalytics is in maintenance, and QuickSight is now Amazon Quick. The bank uses neither.

## Questions for John
None.

## Review
December 24, 2026, by a lighter model (Sonnet, low effort) without the key: 50 of 50 agree, no doubts.
The facts listed above as not confirmed were not looked up again.

## Questions with several right answers
Added December 24, 2026 (S5 6). They replace the questions 4, 8, 17, 20, 33, 36, 48, 49, so notes above on these numbers are about the old ones. Blind check by Sonnet: 50 of 50. All eight were also read for a second pair that would work, and none was found.
From knowledge, not looked up: the session revoke and the metadata token in detail (20), RDS Proxy after a switchover (36), Glacier retrieval times and delete markers (33), Volume Gateway as block storage (8), hybrid access mode (17), task behavior behind the wrong choices (49).
