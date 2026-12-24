# PCDBE, Google Cloud Professional Cloud Database Engineer

Guide: Professional Cloud Database Engineer exam guide, no date or version in the file, https://services.google.com/fh/files/misc/professional_cloud_database_engineer_exam_guide_english.pdf (linked from the exam page https://cloud.google.com/learn/certification/cloud-database-engineer).
Result: 0 kept, 0 corrected, 50 replaced. 16, 12, 12 and 10 questions for weights of about 32, 25, 23 and 20 percent.

## What was wrong
- The bank taught another exam. About 20 questions were on BigQuery and data pipelines, which belong to the Data Engineer exam. The id of the bank has the wrong name too.
- Definitions at the level of a beginner ("What is the purpose of backups?"), with wrong choices such as "Color scheme" or "Disable logging".
- Migration is 23 percent of the exam and had no real question. Nothing on Database Migration Service, AlloyDB, Oracle, connection pooling, IAM database authentication, private access, maintenance or failover tests.

## Names and dates
- Private Service Connect is the default for private IP in new projects, in Cloud SQL since October 13, 2026.
- Blue-green deployments for Cloud SQL for MySQL are available since November 17, 2026. The upgrade question is therefore about PostgreSQL.
- Database Migration Service supports a way back to the source for SQL Server (2026). Google's page names no other engine.
- Bare Metal Solution is moving to an allowlist. Google recommends Oracle Database@Google Cloud.
- An organization policy for public IP doesn't change instances that already have one.

## Not checked
- The live page: see the last line of this section.
- The guide and the documentation were read through a fetch tool that returns summaries, not the original pages. The release notes of Cloud SQL, AlloyDB, Spanner and Bigtable were read for June to December 2026.
- Written from knowledge: pgAudit (9), Oracle RAC on Exadata and licenses (10), Firestore offline behavior (11), Bigtable row keys (12), Spanner leader region (13), ScaNN with filters (15), pg_stat_activity and the timeout flag (20), Query Insights (19), read pools of Cloud SQL (25), Workflows and Cloud Scheduler (27), ANALYZE after an upgrade (28), Migration Center (29), PL/SQL conversion (31), Datastream (38), Data Validation Tool and Oracle's empty texts (39), routes for the migration job (40), Terraform (46), Database Center (47), Data Boost for Bigtable (48).
- Checked in the documentation: HA and failover, advanced disaster recovery, maintenance, connection pooling, backups and point-in-time recovery, cloning, IAM authentication, CMEK, Private Service Connect, organization policies, replication lag, exports, in-place upgrade, promotion, limits for PostgreSQL and Oracle sources, SQL Server backup files, Bigtable storage types, routing and cluster groups, Cassandra, Spanner configurations, autoscaler, moves and keys, Data Boost from BigQuery, Firestore locations, AlloyDB read pools, Redis tiers.
- Guide items without a question of their own: quotas, SLO monitoring, index rebuilds, self-managed databases on Compute Engine, partner databases.
- certification.johnboen.com is blocked from the agent's session, so question 7 was not opened there.

## Should change, not done
- The id `cloud-data-engineer` belongs to no exam and sounds like the Data Engineer exam. A new id would need a redirect and a move of saved progress.
- Catalog: the note "Professional Cloud Database Engineer." repeats the title and can go.
- `js/app.js` links this exam to the Data Engineer page. No page loads the file (removal is proposed as S4 7).
- Google page: a table of old and new product names, as in the other Google findings.
- gcp-db-stor and gcp-db-devops cover the same area. Check whether these two courses still add something.

## Questions for John
None.

## Review
Reviewed in the gcp-cloud-eng session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 9, 31, 38, 48. All were right, and nothing had to be fixed.
- Read again without a look at the documentation: 10, 11, 13, 15, 19, 20, 25, 28, 39, 47, 50. No contradiction found, but these facts are still from knowledge.
