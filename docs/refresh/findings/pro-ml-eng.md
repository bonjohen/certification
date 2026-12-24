# PMLE, Google Cloud Professional Machine Learning Engineer

Guide: Professional Machine Learning Engineer exam guide, as of June 1, 2026, https://services.google.com/fh/files/misc/professional_machine_learning_engineer_exam_guide_english_new.pdf (linked from the exam page). Older guides are still online, for example "v4.0" of October 2024. Don't use them.
Result: 0 kept, 0 corrected, 50 replaced. 7, 8, 10, 10, 9 and 6 questions for weights of 13, 16, 21, 20, 18 and 13 percent (the guide's weights add up to 101).

## What was wrong
- Every question was a definition ("What is overfitting?", "What is a GPU used for?"). The real exam gives a situation and asks for a design.
- The longest answer was right in 92 percent of the questions.
- Five invented areas in place of the guide's six. Nothing on generative AI, BigQuery ML, responsible AI, security or tuning.
- All product names were from before the rename of Vertex AI.

## Names
- The guide says Gemini Enterprise Agent Platform, or Agent Platform. The documentation has already moved on to "Gemini platform". The bank uses the guide's name. Table of all three generations: https://docs.cloud.google.com/gemini-enterprise-agent-platform/vertex-ai-name-changes
- The guide still names Imagen. All Imagen models were retired on June 30, 2026.
- Feature Store: Optimized online serving is deprecated, and its APIs end on February 17, 2027.
- For the next agent: long pages on docs.cloud.google.com start with about 100,000 characters of menu. Fetch them with offset 100000 to reach the text.

## Not checked
- The live page: certification.johnboen.com is blocked from the agent's session. GitHub reported test and deploy as successful, and question 7 was opened in a local copy.
- Checked in the documentation: consumption options, autoscaling, endpoint types, Feature Store, Model Monitoring, Model Armor, tuning, pipeline caching, batch inference, Cloud Run GPUs, distributed training, restarts, hyperparameter tuning, explanation methods, model aliases, notebooks, model retirements, BigQuery ML tuning and TRANSFORM.
- Written from knowledge: ARIMA_PLUS options (3), Document AI (5), Spark and its old name Dataproc (8), Beam (9), ML.FEATURES_AT_TIME (10), Sensitive Data Protection (11), VPC Service Controls (13), autologging and ML Metadata (14, 44), Airflow and its old name Cloud Composer (38), Ray (39), Cloud Build (43), and general ML points such as learning rates, memory, fairness and drift.
- Guide items without a question: Veo, clustering, Vision and Translation as the right answer, Tabular Workflows, Kubeflow on GKE, Managed Training Clusters, serving on GKE.

## Should change, not done
- All other Google Cloud banks: check for the name Vertex AI. It has been renamed twice, so say the exam's name and give the current one in a hint.
- Generative AI Leader (gen-ai-leader): check first, since its products (Vertex AI Search, Agent Builder, Imagen) were renamed or retired.
- Catalog: a field for the guide's date would show which banks are older than their guide. This exam changed on June 1 and nobody noticed.

## Questions for John
None.

## Review
- Agreement on 50 of 50 questions, answered without the key.
- Ten explanations checked in the documentation: 3, 7, 8, 10, 11, 13, 14, 27, 38, 39. Eight were right.
- Fixed in 10: the hint named ML.FEATURES_AT_TIME, which uses one time for all entities. A separate time for each loan needs ML.ENTITY_FEATURES_AT_TIME.
- Fixed in 3: holiday effects also need daily or weekly data over more than a year.
