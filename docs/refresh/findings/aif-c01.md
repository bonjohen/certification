# AIF-C01, AWS Certified AI Practitioner

Guide: AIF-C01 exam guide, version 1.2, October 29, 2026, https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html
Result: 0 kept, 0 corrected, 50 replaced. 10, 12, 14, 7 and 7 questions for weights of 20, 24, 28, 14 and 14 percent.

## What was wrong
- Almost every question was a bare definition ("Which AWS service converts text to lifelike speech?") with a name as the answer.
- Four invented areas in place of the guide's five. No area for security, compliance and governance, and very little on the use of foundation models, the largest part of the exam.
- Nothing on the topics of the current guide: agentic AI, MCP, context engineering, AgentCore, Strands Agents, Kiro, Amazon Quick, prompt management, evaluation of foundation models, the Security Scoping Matrix.
- Right answers that are no longer open to new customers: Amazon Forecast, Fraud Detector, Kendra, SageMaker Clarify, A2I and Ground Truth. None of them is on the guide's list of services. Amazon Q Developer's IDE plugins end on April 30, 2027.

## Not checked
- The live page: certification.johnboen.com is blocked from the agent's session. GitHub reported test and deploy as successful.
- The guide and the documentation were read through a fetch tool that returns summaries, not the original pages. For domain 2 it gave a summary of the objectives, not their text.
- Written from knowledge: general machine learning (metrics, clustering, overfitting, drift, SHAP), prompting, ROUGE, BLEU and BERTScore, the habits of judge models (37), AWS AI Service Cards (44), copyright protection by providers (43), the conditions for sharing Artifact documents (48).
- Checked in the documentation: limits of the four inference options, guardrail policies, evaluation types, prompt versions, customization methods, distillation, prompt caching, chunk size, vector stores, pgvector (from AWS announcements found by search), Bedrock prices and tiers, invocation logging and CloudTrail, AgentCore services and Policy, Strands Agents, Kiro, Amazon Quick, Model Cards, Macie, Inspector, Config, Artifact, the Scoping Matrix, services in maintenance.
- Guide items without a question of their own: chain-of-thought prompting, negative prompts, AWS PrivateLink, AgentCore Identity (in a hint), data residency, multi-agent patterns, Amazon Personalize, Textract and Rekognition, sustainability (in a hint).

## Should change, not done
- Quiz: the real exam has questions with several right answers. This quiz can't show them (also found for other AWS exams).
- Names: the guide says Amazon Quick, the newest documentation says AWS Quick. Look again at the next guide version.
- Other AWS banks: look for Forecast, Fraud Detector, Kendra, Q Business, Clarify, Model Monitor, Ground Truth and A2I as right answers.
- Checks of the guides: this guide had three versions in 2026 (March, April, October). A yearly look isn't enough for the AI exams.

## Questions for John
None.

## Review
Blind answers agree with the key on 50 of 50. Explanations of 32 questions read. Ten with facts from memory or facts that change were compared with the AWS documentation: 8, 20, 21, 27, 35, 38, 43, 44, 46 and 47. They are right, with two additions.

Fixed:
- 44 said that Amazon Bedrock doesn't share prompts and answers with model providers. That is still true, but AWS may now retain them for a time to detect abuse, depending on the model. Added.
- 27 gave five minutes or one hour as the life of a prompt cache. Newer models on Bedrock use 30 minutes. Added.
- 25 had "Orders" in the title, but the question is about products.

Not checked: BERTScore and BLEU (34) and the terms of copyright protection by providers (41) are still from general knowledge. The numbers of four questions in "Not checked" above are off by one or two: the judge model is 35, the service cards 43, copyright 41 and AWS Artifact 47.
