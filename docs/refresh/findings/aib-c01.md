# AIB-C01, AWS Certified AI Business Strategist

Guide: AIB-C01 exam guide, no version or date shown (copyright 2026, stored copy of December 23, 2026), https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html
Result: new bank, 50 questions. 12, 14, 12 and 12 questions for weights of 24, 28, 24 and 24 percent.

## What was wrong
Nothing, there was no bank. The exam is in beta: registration since September 1, 2026, delivery since September 29, 2026. AWS puts it in the category "Business", not in one of its usual levels.

## Not checked
- The guide and all pages were read through a fetch tool that returns summaries of stored copies, not the original pages.
- Checked: Bedrock service tiers and batch (22, 23), Amazon Quick prices (22), SageMaker AI Savings Plans (23), Cost Explorer and Pricing Calculator (23), copyright indemnity and data use in Bedrock (37, 43), Guardrails (38), the AWS maturity model (40), the federated model (50), the phases of AWS CAF (39, 49), the project ranking example (29), tradeoffs in the Responsible AI Lens (28), dates of the EU AI Act (27, 32), NIST AI RMF (34), ISO/IEC 23053 and AWS's own ISO/IEC 42001 certificate (5).
- From memory: that an organization can be certified to ISO/IEC 42001 (5), and that the EU AI Act applies when results are used in the EU, with the duties of users listed in deep point 2 (32). Also the general advice on KPIs, ROI, change management, governance and training.
- The pricing calculator's guide doesn't mention Amazon Bedrock. Question 23 names the calculator for cost estimates in general.
- Guide items with little or no coverage: assessing the competitive landscape (2.3.1, in 26), progression pathways (4.1.4, in 41), feedback and success metrics while scaling (4.4.4, in deep points), shared responsibility (in a deep point of 33), AWS Marketplace (in a deep point of 14), training and inference as terms (4 and 8).

## Should change, not done
- `js/quiz-page.js` (line 22) and `js/app.js` don't map the prefix `aib-` to AWS. Without it, the quiz looks for the bank under Azure. Add it before the bank goes live, and to the provider table in `CLAUDE.md`.
- The catalog needs a row with status `beta`. No date for general availability is published. People who pass by February 15, 2027 get an early adopter badge, so look again after that date.
- The AWS CAF paper for AI is now marked "for historical reference only". Other AWS banks may still cite it.
- Names: the guide says Amazon Quick, the product pages increasingly say AWS Quick. The bank follows the guide.
- Quiz: the real exam has questions with several right answers. This quiz can't show them (also found for other AWS exams).
- The guide gives 130 minutes, the exam page 170 minutes and 85 questions. The longer time is probably that of the beta.

## Questions for John
None.

## Review
December 24, 2026, by a lighter model (Sonnet, low effort) without the key: 49 of 50 agree. The difference is 20, and the key is right: a net benefit of 100,000 dollars on costs of 200,000 is 50 percent. The other model miscalculated.
The facts listed above as not confirmed were not looked up again.
