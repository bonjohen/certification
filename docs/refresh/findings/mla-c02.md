# MLA-C02, AWS Certified Machine Learning Engineer - Associate

Guide: AWS Certified Machine Learning Engineer - Associate, Exam Guide (MLA-C02). It shows no version number or date. https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html
Result: new bank, 50 questions written. 14, 12, 12 and 12 questions for weights of 28, 24, 24 and 24 percent.

Status: in beta since September 29, 2026, generally available on January 14, 2027 (https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/). MLA-C01 ended in English on September 28, 2026, and ends in the other languages when MLA-C02 is generally available. Level: Associate (https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/).
Exam: the beta has 85 questions, 170 minutes, 75 dollars, English only. The guide gives 65 questions (50 scored) and 720 of 1,000 to pass.

## What was wrong
Nothing, the bank is new. Nothing was taken from mla-c01.

## Not checked
- The guide and the documentation were read through a fetch tool that returns summaries of stored copies, not the original pages.
- Sources differ on two points. The certification page calls the beta ME1-C02 and gives no date for general availability. The date comes from the September blog post, and fits the end of MLA-C01 on January 13, 2027 on the certification page.
- Checked in the documentation: event time and stores of Feature Store (1, 2), S3 Vectors (3), input modes (4), Comprehend redaction (11), chunking (12), distillation (17), tuning strategies (19), MLflow (23), shadow tests (24), inference limits (27, 28, 29), Custom Model Import (30), scaling to and from zero (31), high-resolution metrics (32), deployment guardrails (33), model package events (34), step caching (35), S3 endpoint for training (36), AgentCore versions (37), container paths and port (38), end of Model Monitor for new customers (39), variants and weights (40), AgentCore Observability (41), Savings Plans (43), spot training (44), Inspector (45), Bedrock API keys (47), inference profiles (48), network isolation (49), latency metrics (50).
- Written from knowledge: general machine learning (5 to 10, 13 to 15, 18, 20 to 22, 25, 26), custom vocabulary in Transcribe (16), choice of instances (42), PassRole (46). In deep points: TargetModel (28), the health check timeout (38), labels in place of names in Comprehend (11), the scheduled action from zero (31), the approval status as a filter for a rule (34).
- The page on step caching doesn't say if new data under the same S3 path is noticed. Question 35 advises not to rely on it.
- No right answer is on the AWS lists of services in maintenance or sunset. Model Monitor, Clarify, Ground Truth and Debugger are named just with this remark.
- Guide items without a question of their own: streaming ingestion, Glue and EMR, retrieval settings and reranking, refresh of knowledge bases, agent protocols and agent memory, prompt management and prompt tests, human evaluation, judge models, guardrails, CodeBuild and CodeDeploy, CloudTrail and Config. Many of these are covered in aip-c01 and dea-c01.

## Should change, not done
- mla-c01 should get the status retired on January 14, 2027, replaced by mla-c02. For English it has been closed since September 28, 2026.
- The catalog row of mla-c02 has to change from beta to active on January 14, 2027.
- The guide still names Amazon CodeGuru and DevOps Guru. DevOps Guru ends on September 29, 2027, and CodeGuru Reviewer is in maintenance. The bank uses neither.
- Quiz: the real exam has questions with several right answers. This quiz can't show them (also found for other AWS exams).

## Questions for John
None.

## Review
December 24, 2026, by a lighter model (Sonnet, low effort) without the key: 50 of 50 agree. Its one remark, on 11, supports the key.
The facts listed above as not confirmed were not looked up again.

## Questions with several right answers
Added December 24, 2026 (S5 6). They replace the questions 6, 7, 15, 20, 29, 36, 42, 46, so notes above on these numbers are about the old ones. Blind check by Sonnet: 50 of 50. All eight were also read for a second pair that would work, and none was found.
From knowledge, not looked up: 90 days of CloudTrail event history (42), session limits and the delay of long-term memory in AgentCore (29), the place of the metadata file (6), which vector stores have hybrid search (15), Flink writing to Feature Store, seen in an AWS blog with an older service (7).
