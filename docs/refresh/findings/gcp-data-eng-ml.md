# GCP-DATA-ENG-ML, course series on data engineering, big data and machine learning

Guide: this is a course series. "Data Engineering, Big Data, and Machine Learning on GCP" by Google Cloud on Coursera, https://www.coursera.org/specializations/gcp-data-machine-learning, no version or date. It still exists, with four courses of 5, 11, 8 and 7 hours: data lakes and warehouses, batch pipelines, streaming pipelines, and smart analytics, ML and AI.
Result: 0 kept, 0 corrected, 50 replaced. 10, 18, 12 and 10 questions, close to the hours. The topics of about 15 old questions were used again with a situation.

## What was wrong
- 50 questions of the type "Which service does X?". The scenario often described the service, and the longest answer was right in 65 percent.
- Five invented areas in place of the four courses. The courses were rewritten since the bank was made: lakehouse, Iceberg, AlloyDB, vector search, data quality, Kafka and reverse ETL were missing.
- Two answers in one: "Terraform or Deployment Manager". Data Catalog as a right answer, although it's being shut down.
- "Cloud" in front of Pub/Sub, Dataflow, Dataproc and Bigtable, and streaming inserts under their old name.

## Names and dates
- The bank uses the names of the course, and gives the current ones in the hints: Managed Service for Apache Spark, Managed Service for Apache Airflow, Knowledge Catalog, Gemini Enterprise Agent Platform.
- Matrix factorization in BigQuery ML needs a reservation. The course has a lab on it.
- Continuous queries need the Enterprise edition, and end after 2 days (user account) or 150 days (service account).
- Airflow 3 has catchup off by default.
- AutoML is documented for images and tables. The fourth course still has a video on AutoML for text, and the documentation page that was read doesn't list it any more.

## Not checked
- The live page: certification.johnboen.com is blocked from the agent's session. Question 7 was opened in a local copy.
- The pages were read through a fetch tool that returns summaries, not the original pages. The lesson titles come from DataCamp's copy of the first three courses and from Coursera for the fourth. The videos, labs and quizzes weren't seen.
- Checked in the documentation: federated queries (4), loading (5, 21), partition filters (6), costs and preview (7), discovery (8), row access policies (9), vector search (10), serverless Spark (13), job builder (14), compressed files and fusion (15, 17), FlexRS (18), Airflow practices, deferrable mode and catchup (24 to 26), lineage (27), Data Fusion clusters (28), Pub/Sub or Kafka (30), subscription settings (32, 33), seek (35), windows (36), continuous queries (39), drain (40), matrix factorization (48), AutoML data types (49).
- Written from knowledge: Iceberg snapshots (3), broadcast joins and salting (16), MERGE and QUALIFY (19, 23), ordering keys in detail (34), Beam timestamps (37), Enrichment and side inputs (38), entity analysis (42), Speech-to-Text (43), BigQuery DataFrames (44), BigQuery ML options (45, 47), Vertex AI Pipelines (50), and the general points on data quality, contracts and leakage.
- Course items without a question: TensorFlow Hub, Streamlit, AutoML for tables, alerts on batch jobs, choice of a Dataflow template.
- Release notes read for June to December 2026: BigQuery. For April to December 2026: Dataflow and Managed Service for Apache Spark.

## Should change, not done
- Quiz: `<code>` shows as raw text in scenarios, short hints and complete explanations, because `js/quiz-page.js` escapes them. Only the deep points render it. gh-200 (44 questions), gh-300 (6) and gcp-cloud-eng (3) are affected. Either the quiz renders these three tags, or the banks lose them. The tags were taken out of this bank and gcp-cloud-fnd.
- Build tool: refuse tags in these fields until then. `scripts/refresh.py` accepts them now.
- Catalog: the level says "Advanced", the course page says "Intermediate". The title could name the Coursera series.
- Google page: a table of old and new product names, as in the other Google findings.
- gcp-db-devops and gcp-db-stor: check first whether their course still exists under this name.

## Questions for John
None.

## Review
Reviewed in the gcp-db-devops session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 34, 38, 47. The answers were right.
- Fixed in 34: if a message is delivered again, the later ones with its key come again too. The old text said that they wait. It also says now that ordering can't be changed after the subscription is created.
- Made exact in 47: automatic class weights are for logistic regression.
- Read again without a look at the documentation: 3, 16, 19, 23, 37, 42, 43, 44, 45, 50. No contradiction found, but these facts are still from knowledge.
