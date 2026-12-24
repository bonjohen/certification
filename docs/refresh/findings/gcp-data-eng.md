# PDE, Google Cloud Professional Data Engineer

Guide: Professional Data Engineer exam guide, no date or version in the file, https://services.google.com/fh/files/misc/professional_data_engineer_exam_guide_english.pdf (linked from the exam page https://cloud.google.com/learn/certification/data-engineer).
Result: 0 kept, 0 corrected, 50 replaced. 11, 13, 10, 7 and 9 questions for weights of about 22, 25, 20, 15 and 18 percent. The topics of many old questions fit the guide and were used again with a new situation.

## What was wrong
- The right answer was a full design in one long sentence, often with its own reasons. The wrong ones were short. It could be picked without knowing Google Cloud.
- Almost every question asked "Which service or architecture?". There was little on finding a cause, on costs or on operation, although "Maintain and automate" is 18 percent of the exam.
- Five areas that don't match the guide's five. One was "Data Quality and Governance", which the guide spreads over several sections.
- Expired facts: IoT Core as an answer (closed in 2023), AutoML Natural Language, and names from before this year's renames.

## Names
The guide and the questions use the old names. The hints give the current ones where it matters.
- Dataproc is Managed Service for Apache Spark, and Cloud Composer is Managed Service for Apache Airflow, both since April 2026.
- BigLake is Google Cloud Lakehouse, and Dataplex Universal Catalog is Knowledge Catalog, both since April 2026. Data Catalog began to shut down on June 1, 2026.
- Analytics Hub is BigQuery sharing. Cloud DLP is Sensitive Data Protection. Looker Studio is Data Studio.
- Since July 27, 2026, insertAll is called "Storage Write API (REST)", and the former Storage Write API is "Storage Write API (gRPC)".
- For the next agent: pages on docs.cloud.google.com can be fetched only after a search has returned them.

## Not checked
- The live page: see the last line of this section.
- The guide and the documentation were read through a fetch tool that returns summaries, not the original pages.
- Written from knowledge: IAM roles (1), CMEK in BigQuery (2), resource locations constraint (4), VPC Service Controls (5), Data Validation Tool (7), transactions (8), Beam runners (9), Database Migration Service (11), session windows and late data (12, 13), Flex Templates and Cloud Build (22), Spanner and Firestore (26), partitioning, clustering and nesting (29, 30), partition expiration (31), authorized views (38), TRANSFORM (39), Airflow (45), the 180 days of INFORMATION_SCHEMA.JOBS (46), Dataform assertions (47).
- Checked in the documentation: time travel, managed disaster recovery, editions, reservations, BI Engine, materialized views, data masking, sharing, Storage Write API, Pub/Sub to BigQuery, Bigtable keys, Autoclass, Transfer Appliance, Workflows and Airflow, Datastream, pseudonymization, Dataflow networking, hot keys and metrics, Iceberg managed tables, BigLake tables, AlloyDB, AI functions.
- Guide items without a question of their own: Kafka, Memorystore, BigQuery Data Transfer Service as the right answer, Cloud Logging, quotas, multi-zone clusters.
- certification.johnboen.com is blocked from the agent's session, so question 7 was not opened there.

## Should change, not done
- Google page: a small table of old and new product names. The findings of gen-ai-leader and pro-ml-eng ask for the same. This exam adds seven more.
- cloud-data-engineer, gcp-data-eng-ml, gcp-db-stor and gcp-db-devops probably teach the same old names, and perhaps IoT Core and Data Catalog, which no longer exist or are shutting down.
- Watch the exam page: the guide still has none of the names from April 2026, so a new version is likely.

## Questions for John
None.

## Review
Reviewed in the gcp-pca session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations from the "written from knowledge" list compared with Google's documentation, as summaries: 2, 4, 8, 31, 38, 39, 46, 47. All were right. For 39, the page confirmed that TRANSFORM is applied at prediction, but not what ML.STANDARD_SCALER remembers.
- Fixed in 2: the hint said to disable a key first and wait. BigQuery might delete a table after 60 days in a row without access to its key, so the hint now says that.
- Not confirmed: that Database Migration Service needs binary logging (11). The page that was read covers one-time migrations only. The other facts on the list weren't looked up.
