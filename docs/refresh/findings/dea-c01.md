# DEA-C01, AWS Certified Data Engineer - Associate

Guide: DEA-C01 exam guide, version 1.2, November 26, 2026, https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html
Result: 0 kept, 0 corrected, 50 replaced. 17, 13, 11 and 9 questions for weights of 34, 26, 22 and 18 percent.

## What was wrong
- The longest answer was right in 78 percent of the questions.
- The four areas were right, but the questions asked for a "combination" of services for a list of requirements. Nearly all could be answered by picking the longest list. There was little on causes, limits or next steps, which the guide asks for under "troubleshoot".
- Old or closed products as right answers: Kinesis Data Analytics (now Managed Service for Apache Flink), Amazon Timestream (LiveAnalytics is closed to new customers), IAM users in groups as best practice for data teams.
- Nothing on topics of the current guide: vector indexes, language models in pipelines, Iceberg maintenance, SageMaker Catalog, zero-ETL, Lambda storage, data skew, locks, SQL windows.

## Not checked
- The live page: certification.johnboen.com is blocked from the agent's session. GitHub reported test, build and deploy as successful.
- The guide and the documentation were read through a fetch tool that returns summaries, not the original pages.
- Written from knowledge: the comparison of HNSW and IVFFlat (18), salting and Adaptive Query Execution (40), SQL windows (34), session windows and watermarks in Flink (9), NAT gateway for a fixed address (8), S3 events through EventBridge (7), locks taken by TRUNCATE (37), IAM authentication for RDS (43), the actions of Glue Data Quality on single rows in a job (39, only the existence of row-level results was checked).
- Checked in the documentation: limits and retention of Kinesis Data Streams, error handling of the Lambda mapping, SQS concurrency, Lambda limits and EFS, Firehose conversion, file grouping and bookmarks in Glue, Redshift Data API, Distributed Map, partition projection, crawler grouping, S3 classes, S3 Tables, TTL, distribution styles, COPY, zero-ETL, Redshift Serverless, data masking, data sharing, DMS Schema Conversion, MWAA workers, Logs Insights, Glue events, LF-Tags, KMS across accounts, Secrets Manager, CloudTrail, Region deny policy, AWS Config, and the lists of services in maintenance and sunset.
- Guide items without a question of their own: containers (EKS, ECS), Amazon MSK, Amazon Quick, data sampling, Athena notebooks, domain units in SageMaker Unified Studio, S3 Access Points, Macie, graph and tree structures, ML lineage tracking.

## Should change, not done
- Other AWS banks: since November 19, 2026, on-demand Lambda functions can run for 30 minutes, not 15. Four banks still say 15: aip-c01 (questions 20 and 21), clf-c02 (8), dva-c02 (30) and mla-c01 (3 and 15). In dva-c02 the answer key is now wrong: it asks for the maximum, accepts 15 minutes and offers 30 minutes as a wrong choice. https://aws.amazon.com/blogs/compute/announcing-30-minute-timeout-for-on-demand-aws-lambda-event-functions/
- Other AWS banks: sap-c02 (35) and soa-c03 (29 and 34) name CloudTrail Lake, dva-c02 (46) names S3 Select as a wrong choice and sap-c02 (23) names Timestream. CloudTrail Lake, S3 Select and Timestream for LiveAnalytics are closed to new customers. Check each mention.
- The guide still lists CloudTrail Lake and Kendra, which are closed to new customers. The bank names CloudTrail Lake only in a note.
- Quiz: the real exam has questions with several right answers. This quiz can't show them (also found for other AWS exams).
- Look again in spring 2027: Athena with DuckDB is in preview, and lineage in the Glue Data Catalog was announced on December 23, 2026. Both may change what the guide teaches.

## Questions for John
None.

## Review
**The answer key was wrong in 37 of 50 questions, and this was live on December 24, 2026, from about 3:26 to 5:05 a.m. Pacific time.** Blind answers agreed with the stored key on 13 of 50. The explanations of all 50 questions support the blind answers, not the stored key. Example: question 3 marked "Double the number of shards" as right, and its explanation says why that fails. All 37 keys are corrected, the order of the choices is unchanged, and the bank now agrees on 50 of 50.

Cause: not found. The stored letters are the ones that the build tool deals, but the right texts were at other letters. The tool places them correctly today, so the choices were probably put in another order after the build. No other bank shows this: a comparison of keys and explanations by shared words found 18 of 50 here and at least 34 of 50 in all others.

Explanations of all 50 questions read. Facts from memory compared with the AWS documentation: TRUNCATE and SVV_TRANSACTIONS (37), HNSW and IVFFlat (18), row-level results of Glue Data Quality (39), the security group for Glue (42), and that DataBrew isn't in maintenance (33). They are right, with one correction:
- 39 said that Glue suggests rules, without saying that this works for tables in the Data Catalog and not in ETL jobs.

Not checked: salting (40), windows and watermarks in Flink (9), the fixed address through a NAT gateway (8), S3 events through EventBridge (7), IAM authentication (43), and the lock that TRUNCATE takes on a normal table (37, the page doesn't name it).

## Should change, not done (from the review)
- Tests: nothing notices when a key and its explanation disagree. All tests passed with 37 wrong keys. Add a test that compares the words of the right answer with the explanation, or let the build tool store a checksum of the right answer's text.
- Results: visitors who took this exam in that time got a wrong score. Their saved letters can now be scored differently.
