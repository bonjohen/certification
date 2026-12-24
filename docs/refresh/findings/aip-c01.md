# AIP-C01, AWS Certified Generative AI Developer, Professional

Guide: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html
Result: 50 replaced (first session, December 23, 2026). Details in `docs/todo.md`.

## Review
Blind answers agree with the key on 50 of 50. Explanations of 26 questions read. Ten with facts from memory were compared with the AWS documentation: 1 (AppConfig rollback), 4 (LoRA adapters on a shared base), 5 (Glue Data Quality), 16 (Flows), 17 (Agents Classic), 20 (callback tasks), 29 (Data Automation), 33 (interface endpoints), 34 (Macie) and 39 (Model Cards). All are right.

Fixed:
- 17 called Amazon Kendra a search service, without saying that Kendra itself has been in maintenance since June 30, 2026.

Not checked: Outposts (25), MCP servers on Lambda and ECS (21), and the DQDL rule names in 5.

## Should change, not done
- Other AWS banks (aif-c01, dea-c01, mla-c01): on June 30, 2026, AWS put Kendra, Q Business and the SageMaker features Clarify, Model Monitor, Ground Truth, A2I, Debugger and Role Manager into maintenance. These banks name some of them. Check each one against https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html.
- The Amazon Q Developer IDE plugins end on April 30, 2027. Banks that present Q Developer as the coding tool need a note: https://docs.aws.amazon.com/general/latest/gr/sunset_services.html.
