# NCA-GENL, NVIDIA-Certified Associate: Generative AI LLMs

Guide: NVIDIA-Certified Associate: Generative AI LLM Exam Study Guide, January 2025, https://dam-cdn.nvd.orangelogic.com/AssetLink/ik3amm6oy7871nv371600i4h7drvex5m.pdf (linked from https://www.nvidia.com/en-us/learn/certification/generative-ai-llm-associate/)
Result: 0 kept, 0 corrected, 50 replaced. 15, 12, 11, 7 and 5 questions for weights of 30, 24, 22, 14 and 10 percent.

## What was wrong
- The bank covered another exam: GPU architecture, serving internals and scaling. The guide's areas for experimentation, data analysis and trustworthy AI were almost missing. Nothing on cross-validation, spaCy, NumPy, charts, consent or bias.
- The longest answer was right in 99 percent of the questions.
- Nearly all questions were definitions.

## Not checked
- The live page, see the end of this section.
- Read in the documentation: cudf.pandas, cuml.accel, Dask cuDF, Triton overview and metrics, TensorRT overview, quantization-aware training, NCCL collectives, NIM overview and latency metrics, NeMo overview, Curator deduplication, Guardrails rail types, FLARE, NVIDIA's trustworthy AI principles, spaCy pipelines, scikit-learn cross-validation and pitfalls, Ragas faithfulness and context recall.
- The page reader returns a summary of each page, not the full text.
- Written from knowledge: transformers, BERT and decoders (10, 11), LoRA and QLoRA (15), vector indexes (14), GPU memory arithmetic (19), ring all-reduce (23), ROUGE and perplexity (31, 32), Keras transfer learning (37), temperature (38), and general machine learning and statistics.
- Guide items without a question: stemming and lemmatizing, activation functions and backpropagation, diffusion models, machine translation, GLUE. The page's course list also names cuGraph, NetworkX, XGBoost and LangChain, which the study guide doesn't.
- The live page: certification.johnboen.com was not opened from this session. The bank passed the tests before the push.

## Should change, not done
- Catalog: the display code is NV-GENAI. The official code is NCA-GENL, and people search for it.
- New exam: NVIDIA AI Model and Application Development, Associate (NCA-AMAD), https://www.nvidia.com/en-us/learn/certification/ai-model-application-development-associate/. It covers agents, inference, customization and sizing, so it's closer to current work than NCA-GENL. NVIDIA doesn't say that it replaces NCA-GENL.
- The study guide is almost two years old. Check from time to time if a new one appears.
- For the next NVIDIA bank: the guide PDF is refused when opened from the exam page's link. Search for its title first, then it opens.
- A user in NVIDIA's forum reports that four courses of the learning path for this exam are retired: enrollment ended on July 7, access ends on December 31. NVIDIA staff didn't confirm it there. The exam page itself shows no change. Don't recommend these courses on the site.

## Questions for John
None.

## Review
Reviewed in a review-only session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Eleven explanations, mostly facts written from knowledge, compared with the documentation, read as summaries: 11 (encoders and decoders), 14 (approximate search), 15 (LoRA), 16 (Triton), 18 (NIM without internet access), 22 (quantization-aware training, Model Optimizer), 32 (perplexity and tokenizers), 37 (Keras), 38 (differences at temperature 0, from a forum summary), 48 (FLARE), 50 (Guardrails). The answers were right.
- Corrected in 16: NVIDIA's product page now says "NVIDIA Dynamo-Triton, formerly NVIDIA Triton Inference Server". The documentation still uses the old name, and so does the question. The new name is in a deep point.
- Corrected in 32: the explanation said "B", which could mean model B or choice B.
- Still from knowledge: 10, 19, 23, 31 (BERTScore's method was confirmed, ROUGE wasn't looked up), and general statistics.
- The exam page still has the same five areas and weights. It shows no notice of a retirement.
