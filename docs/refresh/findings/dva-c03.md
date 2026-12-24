# DVA-C03, AWS Certified Developer - Associate

Guide: AWS Certified Developer - Associate, Exam Guide (DVA-C03). It shows no version number or date. https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html
Result: new bank, 50 questions written. 15, 13, 11 and 11 questions for weights of 30, 26, 22 and 22 percent.

Status: generally available since December 1, 2026, not a beta (https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/). DVA-C02 ended on November 30, 2026. Level: Associate (https://aws.amazon.com/certification/certified-developer-associate/).
Exam: 65 questions (50 scored), 130 minutes, 720 of 1,000 to pass, 150 dollars.

## What was wrong
Nothing, the bank is new. Nothing was taken from dva-c02.

## Not checked
- The guide and the documentation were read through a fetch tool that returns summaries of stored copies, not the original pages.
- Checked in the documentation: integration timeout (1), SDK retry modes (2, deep point), request validation (3), Kinesis error handling (5), Kiro specs and hooks (8, 34, 50), Converse (9), VPC internet access (10), destinations and dead-letter queues (11), partial batches and visibility timeout (12), TTL (13), authorizer caching (17), presigned URLs (19), data keys (22), the secrets extension (24), log masking (25), Bedrock endpoints (26), prompt attack tags (27), AgentCore policy and sessions (28), AppConfig (29), tag immutability (30), API deployments (31), SAM events (32), mock integration (33), Lambda package limits (35), circuit breaker (36), change sets (37), ApplicationStop (38), pipeline filters (39), X-Ray SDK maintenance and annotations (41), embedded metric format (43), SERVICE_QUOTA (44), probes (45), provisioned concurrency (46), SNS filters (48).
- Written from knowledge: pagination (4), Base64 in Kinesis events (6), event patterns (7), secondary indexes (14), sorted sets (15), identity pools (16), task and execution role (18), signed cookies (20), trust policies (21), the 4 KB limit of Encrypt (22), AWS Private CA (23), the proxy response format (40), @initDuration (42), code outside the handler (47), cache strategies (49). Also that path filters need pipeline type V2 (39, deep point) and the 15 minutes for SNS filter policies (48, deep point).
- Question 44 uses the quota for On-Demand vCPUs. That this quota has a usage metric is from knowledge. The page confirms the function just for "some AWS services".
- No right answer is on the AWS lists of services in maintenance or sunset. Question 41 names the X-Ray SDK as the wrong choice for this reason.
- Guide items without a question of their own: Step Functions, S3 Lifecycle, client-side encryption, SSH keys, PII detection by Macie, requesting model access, CodeArtifact, Amplify, Copilot, Elastic Beanstalk, blue/green deployment, AI tools in CI/CD (3.3.9) and for optimization (4.3.6), thread pools, session isolation (in a deep point).

## Should change, not done
- dva-c02 should be marked as retired since November 30, 2026, replaced by dva-c03.
- Quiz: the real exam has questions with several right answers. This quiz can't show them (also found for other AWS exams).
- CloudWatch investigations still exists, but its page now points to AWS DevOps Agent. No question uses either of them. soa-c03 has one on the agent.

## Questions for John
None.

## Review
December 24, 2026, by a lighter model (Sonnet, low effort) without the key: 50 of 50 agree, no doubts.
The facts listed above as not confirmed were not looked up again.

## Questions with several right answers
Added December 24, 2026 (S5 6). They replace the questions 4, 6, 20, 21, 31, 33, 42, 44, so notes above on these numbers are about the old ones. Blind check by Sonnet: 50 of 50. All eight were also read for a second pair that would work, and none was found.
From knowledge, not looked up: digests in Amazon ECR (31), that a bucket policy can't grant KMS rights (21), what Inspector and S3 Inventory don't look into (20), the FIFO window in practice (6), RDS Proxy use outside of the handler (44).
