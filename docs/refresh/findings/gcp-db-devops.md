# GCP-DB-DEVOPS, course on databases, big data and DevOps on Google Cloud

Guide: this is a course. "Database, Big Data, and DevOps Services in GCP" by LearnKartS on Coursera, https://www.coursera.org/learn/gcp-professional-architect-database-big-data-and-devops-services, intermediate, about 5 hours, no version or date. It still exists, as part of LearnKartS' "Google Professional Cloud Architect Prep" series. It isn't a Google course. Two modules: databases (2 hours), and big data with DevOps (3 hours).
Result: 0 kept, 0 corrected, 50 replaced. 20 questions on databases, 12 on big data, 8 on DevOps, 10 on SRE, monitoring and logging. The topics of about 20 old questions were used again with a situation.

## What was wrong
- No question on databases, although they're the first of the two modules: Cloud SQL, Spanner, Datastore, Firestore, Bigtable.
- 50 definitions of the type "Which service provides X?", with the name of the product as the answer.
- Cloud Source Repositories as a right answer, although it's closed to new customers. "Anthos Service Mesh" and "Container Analysis" are old names.
- Many questions on subjects that the course doesn't have: Cloud Composer, Workflows, Cloud Tasks, Eventarc, Skaffold, Config Sync. SRE had one question, and Jenkins none.

## Names and dates
- The course itself is old. It teaches Container Registry (no pushes since March 18, 2025), Cloud Source Repositories (closed to new customers since June 17, 2024), Cloud Debugger (shut down on May 31, 2023), Stackdriver and Workspaces. The bank says for each what to use today.
- Cloud Datastore is Firestore in Datastore mode. Dataproc is Managed Service for Apache Spark.
- Cloud SQL can now shrink its storage by hand. "Storage can only grow" isn't true any more.
- Since November 11, 2026, new Cloud Build logs go to a regional bucket of the user by default.
- The GKE page on Container Registry still speaks of the shutdown as if it were in the future.

## Not checked
- The live page: see the last line of this section.
- The pages were read through a fetch tool that returns summaries, not the original pages. The videos and quizzes of the course weren't seen, only their titles.
- Checked in the documentation: high availability, replicas, recovery (2 to 4, 6), Spanner keys and capacity (8, 9), Firestore cursors and modes (13, 14), Bigtable keys, app profiles and garbage collection (16 to 18), push authentication, dead-letter topics, exactly-once, filters (22 to 25), custom quotas, time travel (28, 29), secondary workers and idle time (30, 31), Cloud Source Repositories and Secure Source Manager (33), Container Registry (34), approvals (35), private pools (36), Jenkins agents on Compute Engine (39), burn rate, uptime checks, metrics scope, log buckets, audit logs (43 to 47), Error Reporting (48), Profiler and Debugger (50).
- Written from knowledge: the choice of a database (1, 7, 15, 19, 20), Auth Proxy (5), interleaved tables (10), offline use and listeners in Firestore (11), Datastore mode for old programs (12), Data Boost (17), Beam (26), Hadoop migration (27), data lake (32), Secret Manager in builds (37), digests (38), Cloud Trace (49), the role Private Logs Viewer (47), and the general points on SRE.
- Release notes read for June to December 2026: Cloud Build, Spanner, and the first part of Google Cloud Observability. Not read: Cloud SQL, Firestore, Bigtable, Pub/Sub.
- certification.johnboen.com is blocked from the agent's session, so question 7 was opened in a local copy instead.

## Should change, not done
- Catalog: name the provider in the title, for example "Database, Big Data and DevOps (LearnKartS course)". The page lists it among Google's own courses. The level says "Advanced", the course page says "Intermediate".
- gcp-db-stor: a course "GCP: Database and Storage" also exists on Coursera (https://www.coursera.org/learn/gcp-database-and-storage). It wasn't opened. Its bank will overlap with the 20 database questions here, so give it more on storage.
- Other Google banks: check for "Cloud SQL storage can't be reduced".
- Google page: a table of old and new product names, as in the other Google findings.

## Questions for John
- This course teaches three services that no longer exist or are closed. Should the site go on listing it, or drop it in favor of gcp-data-eng and gcp-db-stor?

## Review
Reviewed in the gcp-db-stor session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 5, 10, 14, 17, 37, 47. All were right, and nothing had to be fixed.
- Read again without a look at the documentation: 1, 7, 12, 15, 19, 20, 26, 27, 32, 38, 49. No contradiction found, but these facts are still from knowledge.
- Not confirmed: that real-time updates are off by default in the Enterprise edition of Firestore (hint in 11). The page on editions says that both editions support them, and nothing on the default.
