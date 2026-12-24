# GCP-DB-STOR, course on databases and storage on Google Cloud

Guide: this is a course. "GCP: Database and Storage" by Whizlabs on Coursera, https://www.coursera.org/learn/gcp-database-and-storage, advanced, about 9 hours, no version or date. It still exists, as part of Whizlabs' series for the Professional Cloud Architect exam. It isn't a Google course. Two modules: databases (5 hours, with BigQuery, Dataflow, Dataproc, Dataprep, the ready-made AI services, reliability and capacity planning) and storage (3 hours, with transfers).
Result: 0 kept, 0 corrected, 50 replaced. 30 questions on the first module, 20 on the second. That is a little more storage than the hours suggest, because gcp-db-devops already has 20 questions on databases. The topics of about 20 old questions were used again with a situation.

## What was wrong
- 50 definitions of the type "Which service provides X?", with the name of the product as the answer. Ten of them were the same question again under "Database Selection".
- Much of the course was missing: BigQuery, Data Studio, Dataflow, Dataproc, Dataprep, the Speech, Vision and Translation services, capacity planning, chaos engineering, penetration tests, Transfer Appliance.
- Marketing numbers as facts: AlloyDB "4x faster" and "100x faster".
- Outdated: Extreme Persistent Disk as the fastest disk (Hyperdisk is), and Filestore "Enterprise" and "High Scale" as the tiers to choose. Today they are zonal and regional.

## Names and dates
- MySQL 8.0 on Cloud SQL enters paid extended support on January 1, 2027, and PostgreSQL 14 on February 1, 2027. Question 1 uses the first date.
- Looker Studio is called Data Studio again.
- Soft delete in Cloud Storage is on by default for seven days. Hard deletion can be paused since November 4, 2026. Lifecycle rules have conditions on the object size since July 20, 2026.
- Firestore's documentation now says "manual index" for a composite index.
- Dataprep belongs to Alteryx. The last release notes are from June 2024. No notice of its end was found, and no sign of new work on it either.

## Not checked
- The live page: see the last line of this section.
- The pages were read through a fetch tool that returns summaries, not the original pages. The course page was a copy from October 2026. The videos and quizzes weren't seen, only their titles.
- Checked in the documentation: extended support (1), connection pooling (4), Firestore indexes and the 500 writes (10, 12), Bigtable replication and routing (13, 14), batch queries and cache (16, 17), kinds of views (18, 19), data credentials (20), batch recognition (25), chaos engineering (27), penetration tests (28), storage classes (31, 32), signed URLs (34), versioning, soft delete, retention (35 to 38), caching (39), locations and relocation (41), Local SSD (42), FUSE and Filestore (43), Hyperdisk (44, 45), Transfer Appliance (46), agents, events and bandwidth (48 to 50).
- Written from knowledge: storage increases in Cloud SQL (3), zones of a regional Spanner configuration (5), secondary indexes (6), AlloyDB's columnar engine (7), rules aren't filters (11), aggregate column families (14), the 180 days of INFORMATION_SCHEMA.JOBS (21), Dataflow autoscaling (23), Hive metastore (24, the page can't be fetched), Vision and Translation (26), delay of lifecycle rules (33), public access prevention (40), failover with a disk in two zones (45), Amazon's transfer charges (47).
- The Hyperdisk page gives two limits for the number of machines on one Hyperdisk ML volume (100 and 2,500). The bank names neither.
- Release notes read for June to December 2026: Cloud Storage and Cloud SQL. Not read: Spanner, Firestore, Bigtable, BigQuery, Compute Engine, Filestore.
- certification.johnboen.com is blocked from the agent's session, so question 7 was opened in a local copy instead.

## Should change, not done
- Catalog: name the provider in the title, for example "Database and Storage (Whizlabs course)". The page lists it among Google's own courses. The level says "Intermediate", the course page says "Advanced".
- Course banks: gcp-db-stor (Whizlabs) and gcp-db-devops (LearnKartS) come from two companies that both prepare for the Professional Cloud Architect exam. With gcp-pca and gcp-cloud-arch, the site has four banks for this exam. A note on each card would help.
- Other Google banks: check for "Looker Studio", for Filestore Enterprise and High Scale, and for "deleted objects are gone without versioning", which soft delete made wrong.
- Google page: a table of old and new product names, as in the other Google findings.

## Questions for John
- Should the Google page list courses by other companies at all? If yes, a heading of their own would make clear that they aren't Google's.

## Review
Reviewed in the gcp-exam-prep-ace session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 7, 11, 21, 33, 40. All were right, and nothing had to be fixed. For 21, the columns of the view were confirmed, but not the 180 days.
- Read again without a look at the documentation: 3, 5, 6, 14, 23, 24, 26, 45, 47. No contradiction found, but these facts are still from knowledge.
