# DB-ML Machine Learning Associate

Guide: Databricks Certified Machine Learning Associate Transition Exam Guide, December 9, 2026, https://www.databricks.com/sites/default/files/2026-11/Databricks-Certified-Machine-Learning-Associate-Transition-Exam-Guide-Dec-9-2026.pdf
Result: 0 kept, 0 corrected, 50 replaced

Questions per section, for weights of 36, 20, 31 and 13 percent: 18, 10, 15 and 7.

The certification page still showed the older weights (38, 19, 31, 12) in the copy that could be read, from December 9. It already links the new guide, so the bank follows the new guide. The new guide drops AutoML and Hyperopt, and adds Optuna, SHAP, feature selection, business value, autologging, model tags, drift detection, custom metrics and the choice between deploying code and models.

## What was wrong
- The bank had six areas of its own, not the guide's four.
- Most questions asked for a definition, such as "What does AutoML provide?"
- Outdated: AutoML and Hyperopt as main topics, the stages Staging and Production of the old model registry, outside databases such as Cosmos DB as the way to serve features.
- Missing: Optuna, SHAP, aliases in practice, imputation without leaks, log transformations, counting models in a grid search, custom models, streaming inference in Lakeflow.

## Not checked
- WebFetch gave summaries of the pages, not their full text. The guide's objectives were read as a paraphrase.
- Read on docs.databricks.com: feature tables, training sets, point-in-time joins, online stores, tuning with Optuna, model lifecycle, deployment patterns, autologging, dbutils, pipelines, data profiling with metrics and custom metrics, endpoints and custom models. Also the Spark tuning guide, MLflow's search page and scikit-learn's page on permutation importance.
- From memory: details of Spark ML classes (OneHotEncoder, Imputer, weightCol), SHAP, statistics and metrics, log_figure and log_metric, what an MLflow run page shows (11), that a primary key isn't checked for duplicates (4), that moving an alias doesn't update an endpoint (16), and load_model with pandas (46).
- The documentation shows n_jobs for MlflowSparkStudy without explaining it (34).
- The documentation shows a materialized view for a model in a pipeline. The streaming table in question 47 follows from its general rules on append-only sources.
- No question of its own for: calling an endpoint over REST, deep learning compared with traditional methods (only in 29).
- The live site was not opened: this session has no network access to certification.johnboen.com.

## Should change, not done
- The exam also has questions with several right answers. This quiz can't show them.
- "Transition" in the guide's title suggests that another version follows. Check the certification page again in spring 2027.
- The guide for the Machine Learning Professional exam dates from August 2026. The site has no bank for it.

## Questions for John
None.

## Review
Reviewed on December 24, 2026, in a session of its own. 50 of 50 answers agree with the key. Nothing in the bank was changed.

Looked up: the explanations of questions 4, 7, 8, 9, 10, 12, 15, 16, 18, 24, 25, 31, 34, 45, 47, 48, 49 and 50, in the documentation of Databricks, MLflow and Spark. No errors found. This confirms facts that were listed above as written from memory: a primary key isn't checked for duplicates (4), an endpoint doesn't follow an alias (16), log_metric uses step 0 by default and log_figure saves an artifact (10), the Imputer has mean, median and mode (24), and the OneHotEncoder drops the last category (25).

Still from memory: weightCol (30), SHAP (43), and what an MLflow run page shows (11). The Databricks page on Optuna uses n_jobs without explaining it (34). WebFetch gave summaries and stored copies, not the full pages.

The certification page still shows the older weights (38, 19, 31, 12) and links the guide of December 9, 2026.
