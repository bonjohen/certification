# CLF-C02, AWS Certified Cloud Practitioner

Guide: CLF-C02 exam guide, version 1.3, October 29, 2026, https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html
Result: 0 kept, 0 corrected, 50 replaced. 12, 15, 17 and 6 questions for weights of 24, 30, 34 and 12 percent.

## What was wrong
- Nearly every question gave the definition of a service and asked for its name ("Which AWS service provides a managed Kubernetes control plane?").
- The weights were wrong: 23 of 50 questions on technology, 9 on security (the guide has 30 percent) and 9 on billing.
- One question contradicted its scenario: it asked for a service that runs "at edge locations", and the right answer was AWS Outposts, which runs in the customer's building.
- Expired facts: the Free Tier with 12-month trials (new accounts get credits and a free plan of at most 6 months), a support plan list from before Business Support+, and SageMaker without its present name.
- Nothing on several objectives: AWS CAF, migration strategies, fixed and variable costs, licensing, rightsizing, tasks of the root user, cross-account roles, IAM Identity Center, AWS Config, Inspector, S3 storage classes, FSx, Athena, X-Ray, Savings Plans, shared discounts.

## Not checked
- The live page (last line of this section).
- The guide and the documentation were read through a fetch tool that returns summaries of stored copies, not the original pages.
- Checked in the documentation: perspectives and benefits of AWS CAF (6), DMS and schema conversion (7), the new name of Application Migration Service (8), shared responsibility (13, 14), Artifact (15), Inspector (18), tasks of the root user (21), S3 storage classes (39), the new name of Amazon Quick (42), Savings Plans types (45), Spot (46), discount sharing (47), AWS Budgets (48), Support plans and prices (50), services in maintenance and sunset.
- Taken from the findings on dea-c01, because the page couldn't be opened again: Lambda functions of 30 minutes (34).
- Written from knowledge: Well-Architected pillars (4), CloudTrail history (16), AWS Config (17), GuardDuty trial (19), ACM (20), Outposts (29), instance families (32), EKS and Fargate (33), network ACLs (37), VPN and Direct Connect (38), FSx and EFS (40), Textract (41), SQS retention (43), X-Ray and OpenTelemetry (44), activation of cost allocation tags within 24 hours (49).
- Guide items without a question of their own: data transfer costs, storage tiers in billing, AWS Partner Network and Marketplace, Trust and Safety team, re:Post and Prescriptive Guidance, AWS Health Dashboard (in a deep point), WorkSpaces, Amplify, IoT Core, Amazon Connect, EventBridge, AWS Backup, Storage Gateway (in a deep point), SageMaker AI, Free Tier (the guide doesn't name it).
- certification.johnboen.com is blocked from the agent's session, so no question was opened there. GitHub reported test, build and deploy as successful.

## Should change, not done
- Names: the guide uses Application Migration Service, Amazon Quick, Amazon AppStream 2.0 and Amazon Connect. The products are now AWS Transform MGN, AWS Quick, WorkSpaces Applications and Amazon Connect Customer. Look again at the next guide version.
- The guide still lists Migration Hub, Application Discovery Service and WorkSpaces Secure Browser, which are in maintenance. The bank doesn't use them. https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html
- January 1, 2027: the Support plans Developer, Business and Enterprise On-Ramp end. The plan names in deep point 2 of question 50 then need the past tense.
- Quiz: the real exam has questions with several right answers. This quiz can't show them (also found for other AWS exams).

## Questions for John
None.

## Review
December 24, 2026. A blind test agreed with the key on 50 of 50. No question was unclear.
- Looked up in the AWS documentation (stored copies, read through a fetch tool): CloudTrail event history (16), Security Hub sources (18), GuardDuty trial (19), ACM prices (20), Parameter Store rotation (26), Outposts (29), network ACL order (37), Direct Connect encryption (38), FSx (40), SQS retention (43), X-Ray and OpenTelemetry (44), cost allocation tags (49). For the 30 minutes of Lambda (34) and the name AWS Quick (42), only search results were seen, which agree.
- Fixed: deep point 1 of question 49. AWS states two waits of up to 24 hours: before a tag can be activated, and before Cost Explorer shows it.
- Still from knowledge: 4, 17, 32, 33, 41.
