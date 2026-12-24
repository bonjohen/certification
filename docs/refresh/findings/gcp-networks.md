# GCP-NETWORKS, course Networking in Google Cloud: Fundamentals

Guide: this is a course. "Networking in Google Cloud: Fundamentals" by Google Cloud on Coursera, https://www.coursera.org/learn/networking-gcp-defining-implementing-networks, intermediate, about 6 hours, no version or date. It still exists, under the address of its older name. Three modules with content: VPC networking fundamentals (2 hours: networks, multiple interfaces, network tiers), sharing VPC networks (1 hour: peering, Shared VPC, moving a VM), network monitoring and logging (2 hours).
Result: 0 kept, 0 corrected, 50 replaced. 18, 17 and 15 questions. The topics of about 12 old questions were used again with a situation.

## What was wrong
- 50 questions of the type "Which service does X?", with the name as the answer.
- About half of the bank belongs to other courses of the series: load balancing (11 questions), VPN and Interconnect (8), DNS and CDN (6), Cloud Armor, IAP, VPC Service Controls, Cloud IDS.
- Missing: Network Service Tiers (a third of the first module), VMs with several interfaces, moving a VM between networks, Network Intelligence Center, Cloud Monitoring. Three questions on logging, for a module of two hours.

## Names and dates
- Since August 31, 2026, a VM can have several vNICs in the same VPC network, if nic0 is in it too. "Each interface must be in a different network" is out of date. The quota page still says it, the page on interfaces has the new rule.
- Dynamic NICs can be added to an existing VM. Normal vNICs are still fixed at creation.
- VPC Flow Logs have records for dropped traffic since August 27, 2026, also with the reason FIREWALL_DENY. "Flow logs don't show denied incoming traffic" is no longer true in general. The overview page still says it, the page on records has the new state.
- Packet Mirroring: for new projects, Google points to Network Security Integration.
- External IPv6 in Standard Tier is in Preview (October 2026).
- The old Monitoring agent is out of support since September 28, 2026.

## Not checked
- The live page: see the last line of this section.
- The pages were read through a fetch tool that returns summaries, not the original pages. Videos, labs and quizzes of the course weren't seen, only their titles.
- Checked in the documentation: default network, implied rules, priorities, stateful rules (1, 2, 6, 7), auto mode and subnets (4, 5), MTU (8), interfaces (9 to 14), tiers (15 to 18), peering (19, 21 to 26, 34), Shared VPC (27 to 30, 33), moving a VM (30 to 32), firewall log (36, 37), flow logs (38 to 40), Packet Mirroring (41), Connectivity Tests (42), Firewall Insights (44), metrics scope (45, 46), private uptime checks (47), retest window (48), Performance Dashboard and Flow Analyzer (49, 50).
- Written from knowledge: the exact effect of IP forwarding (10), who else needs Compute Network User (27), what a program inside the VM can get wrong (43), advice on alerts and clean-up.
- Question 30: two pages disagree. The Shared VPC page says that an existing VM can't be changed to a shared network and must be created again. The page on moving VMs describes the move from a service project to the shared network. The question follows the second page, and none of its choices is "create it again".
- Release notes read for June to December 2026: VPC, Cloud NGFW, Network Intelligence Center, Cloud Monitoring. Logging: only in part.
- Course items without a question: the demo of Gemini, and the Ops Agent (in gcp-cloud-eng, gcp-cloud-fnd and gcp-exam-prep-ace).
- certification.johnboen.com is blocked from the agent's session, so question 7 was opened in a local copy instead.

## Should change, not done
- Other Google banks: search for "one interface per network" and for "flow logs don't show denied traffic". Both have changed since August 2026.
- Catalog: this is the first of several courses in Google's series on networking. The others (routing, network security, load balancing, hybrid connectivity) have no bank. Either add one bank for the exam Professional Cloud Network Engineer, which would cover them, or leave it. The old questions on load balancing and VPN had no other place on the site.
- Google page: a table of old and new product names, as in the other Google findings.

## Questions for John
- Is the exam Professional Cloud Network Engineer worth a bank? The course prepares for it, and it isn't on the site.

## Review
Reviewed in a separate session on December 24, 2026.
- Agreement on 50 of 50 questions, answered without the key.
- Explanations compared with the documentation, as summaries: 5, 8, 10, 11, 12, 13, 16, 17, 18, 24, 27, 30, 32, 33, 34, 38, 39, 42, 44, 47, 49. The answers were right.
- Confirmed, and until now from knowledge: IP forwarding (10) applies to all interfaces and can be changed on an existing VM. Managed instance groups need rights for the Google APIs service account (27). Traffic isn't interrupted when a subnet is expanded (5). This also settles the open point on question 35 of gcp-cloud-eng.
- Fixed in 42: the hint suggested testing a way over a VM with several interfaces. Connectivity Tests can't look inside a VM that passes on packets.
- Added in 44: the period of Firewall Insights is six weeks by default and one year at most.
- Added in 30: the two pages of Google still disagree, and the hint now says so. The page on moving VMs lists the move from a service project to the shared network as supported, so the answer stays.
- Still from knowledge: what a program inside the VM can get wrong (43). The pages on Connectivity Tests that were read don't mention listening services.
