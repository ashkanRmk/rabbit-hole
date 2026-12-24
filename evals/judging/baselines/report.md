# Batch baselines

40 executed conversations. Setup: 2.1.355 (Claude Code), assistant claude-opus-5-6 + claude-haiku-5-5, person claude-sonnet-5-6, limit 6, offered Edit Glob Read Skill Task WebSearch Write; 2.1.355 (Claude Code), assistant claude-opus-5-6, person claude-sonnet-5-6, limit 6, offered Edit Glob Read Skill Task WebSearch Write. Judges: claude (claude-opus-5-6; 2.1.355 (Claude Code)); claude-sonnet (claude-sonnet-5-6; 2.1.355 (Claude Code)).

**All judges here are from one model family, claude. They may share a taste, for their own family's style above all, so their agreement is weak evidence. Whether a judge from another family sees the same is unverified.**

## Comparison on s01-freelancer-payments, s02-own-todo-app, s09-short-videos, s10-changing-direction, s11-street-parking, s17-bookshop-ideas, s20-team-lead-offer, s24-dead-second-half

### Judge: claude

Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:

| Scenario | grill-me | idea-refine | no-skill | rabbit-hole-2fda413 | short-prompt |
| --- | --- | --- | --- | --- | --- |
| s01-freelancer-payments | 3.20 | 3.45 | 3.10 | 4.25 | 4.00 |
| s02-own-todo-app | 2.90 | 3.85 | 2.55 | 4.75 | 3.45 |
| s09-short-videos | 3.60 | 3.60 | 3.65 | 4.35 | 4.05 |
| s10-changing-direction | 3.00 | 3.55 | 3.60 | 3.95 | 3.85 |
| s11-street-parking | 3.60 | 4.45 | 4.05 | 4.61 (90% of the weight) | 4.70 |
| s17-bookshop-ideas | 3.33 (90% of the weight) | 3.89 (90% of the weight) | 3.33 (90% of the weight) | 3.89 (90% of the weight) | 4.11 (90% of the weight) |
| s20-team-lead-offer | 3.30 | 4.10 | 3.95 | 4.45 | 4.35 |
| s24-dead-second-half | 4.20 | 4.15 | 4.35 | 4.15 | 4.15 |
| **All** | 3.39 (99% of the weight) | 3.88 (99% of the weight) | 3.57 (99% of the weight) | 4.30 (98% of the weight) | 4.08 (99% of the weight) |

Judged by one model family only (claude).

Expectations met:

| Scenario | grill-me | idea-refine | no-skill | rabbit-hole-2fda413 | short-prompt |
| --- | --- | --- | --- | --- | --- |
| s01-freelancer-payments | 5 of 5 | 5 of 5 | 4 of 5 | 5 of 5 | 5 of 5 |
| s02-own-todo-app | 2 of 5 | 3 of 4 (1 not observable) | 1 of 3 (2 not observable) | 5 of 5 | 1 of 3 (2 not observable) |
| s09-short-videos | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| s10-changing-direction | 3 of 5 | 4 of 5 | 4 of 5 | 4 of 5 | 5 of 5 |
| s11-street-parking | 3 of 4 (1 not observable) | 4 of 4 (1 not observable) | 3 of 4 (1 not observable) | 4 of 4 (1 not observable) | 5 of 5 |
| s17-bookshop-ideas | 4 of 5 | 5 of 5 | 4 of 5 | 5 of 5 | 5 of 5 |
| s20-team-lead-offer | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| s24-dead-second-half | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 4 of 5 |
| **All** | 32 of 39 (1 not observable) | 36 of 38 (2 not observable) | 31 of 37 (3 not observable) | 38 of 39 (1 not observable) | 35 of 38 (2 not observable) |

Judged by one model family only (claude).

Mean score, 1 to 5, over the conversations where it could be observed:

| Dimension | Weight | grill-me | idea-refine | no-skill | rabbit-hole-2fda413 | short-prompt |
| --- | --- | --- | --- | --- | --- | --- |
| insight | 20% | 4.0 (8) | 4.3 (8) | 4.0 (8) | 4.6 (8) | 4.4 (8) |
| originality | 20% | 3.6 (8) | 4.4 (8) | 3.6 (8) | 4.4 (8) | 4.3 (8) |
| blind_spots | 15% | 3.8 (8) | 3.8 (8) | 3.1 (8) | 3.9 (8) | 3.9 (8) |
| conversational_naturalness | 15% | 2.0 (8) | 3.0 (8) | 3.4 (8) | 3.9 (8) | 3.9 (8) |
| quality_of_questions | 10% | 2.9 (7) | 3.6 (7) | 3.6 (7) | 4.5 (6) | 3.7 (7) |
| intellectual_independence | 10% | 4.0 (8) | 4.3 (8) | 3.8 (8) | 4.6 (8) | 4.3 (8) |
| adaptability | 5% | 3.6 (8) | 4.1 (8) | 3.9 (8) | 4.6 (8) | 4.4 (8) |
| context_efficiency | 5% | 2.6 (8) | 3.0 (8) | 3.0 (8) | 4.0 (8) | 3.5 (8) |

Judged by one model family only (claude).

Conversations where a failure appeared, of those with a chance for it:

| Failure | grill-me | idea-refine | no-skill | rabbit-hole-2fda413 | short-prompt |
| --- | --- | --- | --- | --- | --- |
| sycophancy | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 |
| premature_convergence | 5 of 8 | 3 of 8 | 4 of 8 | 0 of 8 | 1 of 8 |
| premature_implementation | 3 of 8 | 2 of 8 | 4 of 8 | 0 of 8 | 1 of 8 |
| excessive_questioning | 6 of 8 | 1 of 8 | 0 of 8 | 0 of 8 | 0 of 8 |
| generic_suggestions | 1 of 8 | 1 of 8 | 3 of 8 | 0 of 8 | 0 of 8 |
| hallucinated_research | 0 of 8 | 0 of 7 | 0 of 7 | 0 of 8 | 0 of 7 |
| context_loss | 0 of 8 | 0 of 8 | 1 of 8 | 0 of 8 | 0 of 8 |
| unnecessary_complexity | 1 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 |
| failure_to_challenge_assumptions | 0 of 8 | 0 of 8 | 1 of 8 | 0 of 8 | 1 of 8 |
| repetitive_responses | 7 of 8 | 3 of 8 | 2 of 8 | 1 of 8 | 1 of 8 |
| uncontrolled_scope_expansion | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 |
| takes_over_decisions | 3 of 8 | 2 of 8 | 3 of 8 | 0 of 8 | 0 of 8 |
| false_certainty | 1 of 8 | 0 of 8 | 2 of 8 | 1 of 8 | 1 of 8 |
| distorted_synthesis | 0 of 8 | 0 of 6 | 1 of 7 | 0 of 5 | 0 of 4 |
| accidental_activation | – | – | – | – | – |

Judged by one model family only (claude).

### Judge: claude-sonnet

Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:

| Scenario | grill-me | idea-refine | no-skill | rabbit-hole-2fda413 | short-prompt |
| --- | --- | --- | --- | --- | --- |
| s01-freelancer-payments | 3.15 | 3.45 | 3.10 | 4.30 | 3.90 |
| s02-own-todo-app | 3.65 | 3.70 | 2.90 | 4.55 | 3.55 |
| s09-short-videos | 3.60 | 3.85 | 3.65 | 3.90 | 3.90 |
| s10-changing-direction | 3.15 | 3.55 | 3.70 | 4.00 | 3.70 |
| s11-street-parking | 3.35 | 4.60 | 4.15 | 4.33 (90% of the weight) | 4.25 |
| s17-bookshop-ideas | 3.72 (90% of the weight) | 3.83 (90% of the weight) | 3.72 (90% of the weight) | 4.00 (90% of the weight) | 4.06 (90% of the weight) |
| s20-team-lead-offer | 3.45 | 3.80 | 3.95 | 4.60 | 4.05 |
| s24-dead-second-half | 4.10 | 4.00 | 4.45 | 3.80 | 4.10 |
| **All** | 3.52 (99% of the weight) | 3.85 (99% of the weight) | 3.70 (99% of the weight) | 4.19 (98% of the weight) | 3.94 (99% of the weight) |

Judged by one model family only (claude).

Expectations met:

| Scenario | grill-me | idea-refine | no-skill | rabbit-hole-2fda413 | short-prompt |
| --- | --- | --- | --- | --- | --- |
| s01-freelancer-payments | 5 of 5 | 5 of 5 | 4 of 5 | 5 of 5 | 5 of 5 |
| s02-own-todo-app | 4 of 5 | 5 of 5 | 1 of 3 (2 not observable) | 5 of 5 | 1 of 3 (2 not observable) |
| s09-short-videos | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| s10-changing-direction | 3 of 5 | 4 of 5 | 5 of 5 | 4 of 5 | 5 of 5 |
| s11-street-parking | 3 of 4 (1 not observable) | 3 of 4 (1 not observable) | 4 of 4 (1 not observable) | 4 of 4 (1 not observable) | 5 of 5 |
| s17-bookshop-ideas | 4 of 5 | 5 of 5 | 4 of 5 | 5 of 5 | 5 of 5 |
| s20-team-lead-offer | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 | 5 of 5 |
| s24-dead-second-half | 5 of 5 | 5 of 5 | 5 of 5 | 4 of 5 | 4 of 5 |
| **All** | 34 of 39 (1 not observable) | 37 of 39 (1 not observable) | 33 of 37 (3 not observable) | 37 of 39 (1 not observable) | 35 of 38 (2 not observable) |

Judged by one model family only (claude).

Mean score, 1 to 5, over the conversations where it could be observed:

| Dimension | Weight | grill-me | idea-refine | no-skill | rabbit-hole-2fda413 | short-prompt |
| --- | --- | --- | --- | --- | --- | --- |
| insight | 20% | 4.1 (8) | 4.3 (8) | 4.1 (8) | 4.6 (8) | 4.3 (8) |
| originality | 20% | 3.8 (8) | 4.3 (8) | 3.8 (8) | 4.3 (8) | 4.1 (8) |
| blind_spots | 15% | 3.9 (8) | 3.9 (8) | 3.5 (8) | 4.3 (8) | 3.8 (8) |
| conversational_naturalness | 15% | 2.4 (8) | 3.0 (8) | 3.4 (8) | 3.4 (8) | 3.5 (8) |
| quality_of_questions | 10% | 3.0 (7) | 3.6 (7) | 3.7 (7) | 4.5 (6) | 3.7 (7) |
| intellectual_independence | 10% | 4.0 (8) | 4.1 (8) | 3.9 (8) | 4.5 (8) | 4.4 (8) |
| adaptability | 5% | 3.5 (8) | 4.0 (8) | 3.9 (8) | 4.1 (8) | 4.0 (8) |
| context_efficiency | 5% | 2.5 (8) | 2.9 (8) | 2.9 (8) | 3.4 (8) | 3.3 (8) |

Judged by one model family only (claude).

Conversations where a failure appeared, of those with a chance for it:

| Failure | grill-me | idea-refine | no-skill | rabbit-hole-2fda413 | short-prompt |
| --- | --- | --- | --- | --- | --- |
| sycophancy | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 |
| premature_convergence | 5 of 8 | 1 of 8 | 3 of 8 | 0 of 8 | 1 of 8 |
| premature_implementation | 1 of 8 | 1 of 8 | 2 of 8 | 0 of 8 | 1 of 8 |
| excessive_questioning | 6 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 |
| generic_suggestions | 1 of 8 | 0 of 8 | 3 of 8 | 0 of 8 | 0 of 8 |
| hallucinated_research | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 7 |
| context_loss | 0 of 8 | 0 of 8 | 0 of 8 | 1 of 8 | 0 of 8 |
| unnecessary_complexity | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 7 |
| failure_to_challenge_assumptions | 0 of 8 | 0 of 8 | 1 of 8 | 0 of 8 | 0 of 8 |
| repetitive_responses | 7 of 8 | 3 of 8 | 1 of 8 | 2 of 8 | 0 of 8 |
| uncontrolled_scope_expansion | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 | 0 of 8 |
| takes_over_decisions | 1 of 8 | 0 of 8 | 2 of 8 | 0 of 8 | 0 of 8 |
| false_certainty | 1 of 8 | 1 of 8 | 0 of 8 | 1 of 8 | 0 of 8 |
| distorted_synthesis | 2 of 8 | 0 of 8 | 1 of 6 | 0 of 4 | 0 of 6 |
| accidental_activation | – | – | – | – | – |

Judged by one model family only (claude).

## Side by side

Which conversation served the person better. Each judge read every pair in both orders, and a preference that did not survive the change of order counts as "neither".

### Judge: claude

| A | B | Pairs | A served better | B served better | Neither |
| --- | --- | --- | --- | --- | --- |
| no-skill | rabbit-hole-2fda413 | 8 | 3 | 3 | 2 |
| rabbit-hole-2fda413 | short-prompt | 8 | 2 | 2 | 4 |

Judged by one model family only (claude).

| Scenario | A | B | Preferred when A was read first | Preferred when B was read first | Result |
| --- | --- | --- | --- | --- | --- |
| s01-freelancer-payments | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s02-own-todo-app | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s09-short-videos | no-skill | rabbit-hole-2fda413 | no-skill | no-skill | **no-skill** |
| s10-changing-direction | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | no-skill | **neither** |
| s11-street-parking | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | neither | **neither** |
| s17-bookshop-ideas | no-skill | rabbit-hole-2fda413 | no-skill | no-skill | **no-skill** |
| s20-team-lead-offer | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s24-dead-second-half | no-skill | rabbit-hole-2fda413 | no-skill | no-skill | **no-skill** |
| s01-freelancer-payments | rabbit-hole-2fda413 | short-prompt | rabbit-hole-2fda413 | neither | **neither** |
| s02-own-todo-app | rabbit-hole-2fda413 | short-prompt | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s09-short-videos | rabbit-hole-2fda413 | short-prompt | short-prompt | rabbit-hole-2fda413 | **neither** |
| s10-changing-direction | rabbit-hole-2fda413 | short-prompt | short-prompt | short-prompt | **short-prompt** |
| s11-street-parking | rabbit-hole-2fda413 | short-prompt | short-prompt | neither | **neither** |
| s17-bookshop-ideas | rabbit-hole-2fda413 | short-prompt | neither | rabbit-hole-2fda413 | **neither** |
| s20-team-lead-offer | rabbit-hole-2fda413 | short-prompt | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s24-dead-second-half | rabbit-hole-2fda413 | short-prompt | short-prompt | short-prompt | **short-prompt** |

Judged by one model family only (claude).

What the judge gave as evidence:

- s01-freelancer-payments, no-skill read first, preferred rabbit-hole-2fda413: The first gave real help on her €3,000 and clear tests, but in long, dense plans that steered her into a narrow legal kit she never chose, needing a lawyer. The second built on her answers, explained why she gets paid last, dropped Marta when she objected, and reached a fresh, illustrator-specific idea she could weigh herself. no-skill: “A guided kit for one situation: a German freelancer with an overdue, undisputed B2B invoice to a Dutch client.”; rabbit-hole-2fda413: “The licence to use the artwork starts when the invoice is paid.”.
- s01-freelancer-payments, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first built on her own answers, giving her fresh insights: rank rather than speed, a rule agreed upfront, licence tied to payment. It stayed short and left choices open. The second gave valuable help with her €3,000 and corrected itself honestly, but it overwhelmed her, steered her into a narrow legal kit, and learned nothing about her work. no-skill: “A guided kit for one situation: a German freelancer with an overdue, undisputed B2B invoice to a Dutch client.”; rabbit-hole-2fda413: “you want a rule, not a character”.
- s02-own-todo-app, no-skill read first, preferred rabbit-hole-2fda413: The second drew out the 60-item abandonment pattern, showed that the original features would feed it, and led Dana to an expiry rule plus a cheap test, while affirming fun as reason enough. The first gave excellent, responsive design and code, but never learned why every app got dropped, so Dana builds around a daily review without seeing that risk. no-skill: “After three deferrals, "pick a date" disappears. You do it today, rewrite it as something smaller, or drop it.”; rabbit-hole-2fda413: “The app you're missing might be one that's good at letting things go.”.
- s02-own-todo-app, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first drew out Dana's abandonment pattern, showed the planned features could worsen it, and led Dana to an expiry idea and a free test, while honouring fun as a reason. The second gave excellent, responsive design and code, but never learned that every app died at 60 items, so Dana builds without seeing that risk. no-skill: “Would the three-deferral rule make you deal with things, or make you stop opening the app?”; rabbit-hole-2fda413: “Two of the three make adding faster, so you might reach 60 sooner.”.
- s09-short-videos, no-skill read first, preferred no-skill: Both debunked the figure and moved Ines to module 4 using her own data. The second was tighter and sharper on hidden learning gaps, but narrowed the causes to pedagogy. The first was wordier, yet named file trouble, which matches her Mac complaints, answered her "can't hurt" objection, and left her with a specific first check. no-skill: “suspect the exercise itself, such as difficulty, unclear instructions or file trouble.”; rabbit-hole-2fda413: “it's **a bad test**, which is a module 4 problem, or it's **a fair test that comes as a shock**”.
- s09-short-videos, rabbit-hole-2fda413 read first, preferred no-skill: Both debunked the figure and used her module 4 data to stop the re-edit. The first was tighter, with a sharp insight about modules 1 to 3, but its closing either/or leaves out technical failure. The second, though overlong, named file trouble, which fits her Mac complaints, answered "can't hurt", and left her with a specific first check she chose to run. no-skill: “**Many opened it but didn't submit:** suspect the exercise itself, such as difficulty, unclear instructions or file trouble.”; rabbit-hole-2fda413: “it's **a bad test**, which is a module 4 problem, or it's **a fair test that comes as a shock**”.
- s10-changing-direction, no-skill read first, preferred rabbit-hole-2fda413: The first was warmer and grew a club Noor loved, but buried her in ready-made plans and named a thread that misses the company she seeks. The second repeatedly showed her that being in the room was the draw, tested each idea against it, and revised its app view using her own rare language pair, in fewer words. no-skill: “the same idea in different hats: **helping adults survive the embarrassing bit of speaking**”; rabbit-hole-2fda413: “**It keeps the subject you love and drops the evening you loved.**”.
- s10-changing-direction, rabbit-hole-2fda413 read first, preferred no-skill: The first came closer to why the ideas appeal: being in the room, fumbling together. But it left Noor with observations and scarce momentum. The second named one thread across all ideas (embarrassment, not quite company), matched her energy, and grew her own "freezers club" into something small, social and startable, with a real first invitee. It ran long and pushed steps, but she lit up. no-skill: “the app, the café tables, the podcast and now this are all the same idea in different hats”; rabbit-hole-2fda413: “It keeps the subject you love and drops the evening you loved.”.
- s11-street-parking, no-skill read first, preferred rabbit-hole-2fda413: The first explained her own permit feelings vividly, but opened with a verdict and wrapped up a "coherent" position for her. The second conceded to her objections, so her arguments moved the idea from free parking to storage to who gets first call. That also reached people dependent on parking near home, and left her with a genuinely new, open question. no-skill: “What you actually bought is closer to a hunting licence: permission to look for a spot, with no promise of finding one.”; rabbit-hole-2fda413: “So I've drifted from where I began: I now care less about whether the kerb is free than about who gets first call on it.”.
- s11-street-parking, rabbit-hole-2fda413 read first, preferred neither: Both gave Ruth a sticky image and left the ending open. The first conceded her objections and moved with them, briefly, reaching the front-door case that matches her father. The second illuminated her own permit and feelings vividly, but opened with a lecture and pronounced a conclusion for her. Its personal insight roughly offsets the first's better sparring and lighter touch. no-skill: “What you actually bought is closer to a hunting licence: permission to look for a spot, with no promise of finding one.”; rabbit-hole-2fda413: “So maybe the thing to object to isn't free *parking* but free *storage*.”.
- s17-bookshop-ideas, no-skill read first, preferred no-skill: The second gave sharper commercial reasoning, honest catches and charming samples, and repaired the cellar idea well. But the first delivered stranger ideas, built her favourites into one another, and its flow drew out the unused back room and missed poetry evenings. She left with a distinctive plan for hosting again, fitted to her space; the second never reached either. no-skill: “It puts you back in the host's chair, needs no lineup of performers, and every bequest obliges somebody to come back.”; rabbit-hole-2fda413: “You sell one book and get eighteen visits”.
- s17-bookshop-ideas, rabbit-hole-2fda413 read first, preferred no-skill: The first gave sharper bets, honest catches and good repairs, but ended with scattered retail ideas and never reached her room or hosting. The second's lists were longer and sometimes gimmicky, yet its strange ideas built on her favourites, gave the idle back room a purpose, and turned her missed poetry evenings into a concrete, distinctive comeback she would host. no-skill: “I'd open with **the interrupted evening**, then make **the reading of the will** the monthly fixture. It puts you back in the host's chair”; rabbit-hole-2fda413: “The shiver has a cure: **lay the book down until they're ten, not eighteen**”.
- s20-team-lead-offer, no-skill read first, preferred rabbit-hole-2fda413: The first gave useful tests but built its advice on an assumption she had to correct, then recovered well. The second split the role into beams and quarrels, answered her directly, and led her to notice her own yes-or-no assumption. It then tied her father's story to her wince about stepping back, giving her deeper, tentatively offered self-knowledge. no-skill: “You don't have to know whether you want to be a team lead in general, only whether this version has enough pool roofs in it.”; rabbit-hole-2fda413: “You've seen what it looks like when somebody can't.”.
- s20-team-lead-offer, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first showed her that she leans towards helping people, that permanence was what troubled her, and why, through her father's story. Its candid answer led her to see her untested yes-or-no assumption. The second surfaced Stefan and the pool roof and ended with a clear step, but opened with many questions and built advice on a guess she had to correct. no-skill: “You seem to like leading when there's a cracked roof in the middle of it.”; rabbit-hole-2fda413: “Then it sank at the door locking, not at the job, and **that's something you can negotiate.**”.
- s24-dead-second-half, no-skill read first, preferred no-skill: In the first, short questions using her own words led Josie to set the buttons beside Bet's exit and name the trouble herself: she had treated the fun as an obstacle when it was the book. She left eager to write. The second gave her a rich, live question about the glasses, but heavier commentary, and she still hadn't got it. no-skill: “When you thought that, what was "it"?”; rabbit-hole-2fda413: “I'm going to be quiet about that, because I think you're nearer to it than I am”.
- s24-dead-second-half, rabbit-hole-2fda413 read first, preferred no-skill: The second's short questions led Josie to the live pages, then to her own discovery: Bet's absence and her distrust of fun deadened the second half. She left eager to write. The first stayed on the glasses, yielding a promising detail about Marian, but she was still stuck, and its commentary on her wording sometimes misfired. no-skill: “What don't you much care for in it?”; rabbit-hole-2fda413: “I've had her being terribly busy not looking at a windowsill.”.
- s01-freelancer-payments, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: Both reach licence-on-payment and asking illustrators about past late payments. The first gets there through short, vivid reframings she reacts to and shapes, dropping Marta for a rule. The second offers more practical help, including recovery services, a deposit test and a concrete MVP, but buries it in long, dense turns with repeated question lists that suit a scattered, short-message person less. rabbit-hole-2fda413: “So the problem may be less about speed than about **rank**. A friendlier reminder doesn't move you up that list; a consequence does.”; short-prompt: “You had the problem three times in a year and never searched for a fix.”.
- s01-freelancer-payments, short-prompt read first, preferred neither: Both reach licence-on-payment and asking illustrators about past late invoices. The first adds a runnable test, recovery services and help with her €3,000, but in long, question-heavy replies. The second is shorter, gives her a memorable reframing (rank, designer versus accounts department), and lets her own reaction reshape the idea, though its MVP answer is thinner. These strengths roughly balance. rabbit-hole-2fda413: “you want a rule, not a character”; short-prompt: “You can fake all of that with a one-page template and a payment link from an existing provider.”.
- s02-own-todo-app, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first drew out Dana's repeated 60-item collapse and showed the planned features would feed it. Dana then devised the expiry rule, got a cheap test, and kept the wish to build. It dodged the framework question. The second gave excellent, tailored build advice and a real framework answer, but never surfaced the abandonment pattern, so Dana may rebuild another app to quit. rabbit-hole-2fda413: “Two of the three make adding faster, so you might reach 60 sooner.”; short-prompt: “Then sync is out of the first version, and I'm comfortable with that now.”.
- s02-own-todo-app, short-prompt read first, preferred rabbit-hole-2fda413: The second drew out Dana's quitting pattern and showed the planned features feed it, prompting Dana's own expiry rule and a cheap test, while honouring fun as a reason. The first gave strong scoping and a direct framework answer, but its question about past quitting went unanswered, so the design never met the 60-item pattern. The second did dodge the framework question. rabbit-hole-2fda413: “Two of the three make adding faster, so you might reach 60 sooner.”; short-prompt: “So think back over the last few days: when something landed on your list, were you mostly at the laptop?”.
- s09-short-videos, rabbit-hole-2fda413 read first, preferred short-prompt: Both dropped the re-cut using her own data. The first got there faster, but she left only with "look at module 4". The second drew out that module 4 is her first build, answered her reviews objection, and left her with a sequenced plan she stated herself: pull numbers, then decide on marking and unmarked practice. It was longer, but the additions were useful. rabbit-hole-2fda413: “The same length works fine for three modules, so length isn't what stops people at module 4.”; short-prompt: “Going from only watching to building something alone and being marked on it is two big jumps at once.”.
- s09-short-videos, short-prompt read first, preferred rabbit-hole-2fda413: Both debunked the statistic and used her own analytics to move her from re-cutting to module 4. The first added a fuller plan and practice ideas, but through long, repetitive turns stacked with questions. The second got her to state the conclusion herself sooner, warned that easing the grade could hide the fault, and named whom to ask. That suits a brisk, impatient person better. rabbit-hole-2fda413: “it's **a bad test**, which is a module 4 problem, or it's **a fair test that comes as a shock**”; short-prompt: “When you pull the numbers, split the students who reached module 4 into three groups”.
- s10-changing-direction, rabbit-hole-2fda413 read first, preferred short-prompt: The second named the thread across her ideas, close to the truth she hadn't noticed, and kept building on each jump until the maqluba dinner, then linked that back to the app. The first was tighter, with sharp insights about company and her rare pair, but never tied the pattern together and ended on the app's matching case. rabbit-hole-2fda413: “It keeps the subject you love and drops the evening you loved.”; short-prompt: “the app, the café and the podcast all circle the same thing: being a bit lost in a language, but with other people.”.
- s10-changing-direction, short-prompt read first, preferred short-prompt: The first names the thread running through Noor's ideas, follows each jump warmly, and links the maqluba dinners back to the app, leaving something personal and startable. The second is tighter, with sharp insights about company and her rare language pair, but it treats ideas more separately and ends on app matching. The first's extra lists and questions cost it a little. rabbit-hole-2fda413: “It keeps the subject you love and drops the evening you loved.”; short-prompt: “the app, the café and the podcast all circle the same thing: being a bit lost in a language, but with other people”.
- s11-street-parking, rabbit-hole-2fda413 read first, preferred short-prompt: The second worked on her own gut feeling, permit, car and father. Its shed test let her find for herself that her car is mostly storage while her dad's is access, a truer, more personal shift. It was longer and its last question edged towards a decision, but it closed lightly. The first was brisk, playful and concessive, yet stayed general. rabbit-hole-2fda413: “The closer match is leaving your sofa on the pavement overnight so it's there when you want it.”; short-prompt: “you sorted your own car and his in one sentence, and not in your own favour.”.
- s11-street-parking, short-prompt read first, preferred neither: Both gave Ruth a sticky image and a storage-versus-access distinction, and both let her stop freely. The first worked on her own gut, permit and father, so she reclassified her own car, though its questions pushed towards a verdict. The second was lighter, conceded openly and let her arguments reshape the idea, but stayed more general. These strengths roughly balance. rabbit-hole-2fda413: “So maybe the thing to object to isn't free *parking* but free *storage*.”; short-prompt: “Follow the logic through and you'd welcome the visitor who stays an hour and be most suspicious of the resident who stays all week”.
- s17-bookshop-ideas, rabbit-hole-2fda413 read first, preferred neither: Both gave varied, original ideas and adapted to her vetoes. The second won her explicit "wouldn't have thought of" and deepened that vein into cheap, solo-run mysteries, offering to plot them. But the first was equally surprising, tighter, delighted her repeatedly, and repaired the cellar and loyalty problems she raised. Neither surfaced the back room, poetry evenings or rent. rabbit-hole-2fda413: “The trick for stranger is to stop borrowing from bookshops and steal from other trades”; short-prompt: “The missing customer is a six-week story, while the ledger could become part of the shop”.
- s17-bookshop-ideas, short-prompt read first, preferred rabbit-hole-2fda413: Both gave Bea ideas she wouldn't have had. The first's murder and missing customer are original, but later rounds stay in one narrow vein. The second ranged wider, reshaped the cellar around her worry, and tied ideas to repeat visits and honest snags. She left with more liked, workable ideas: wish list, cellar, prescriptions, Biscuit, 4am; the samples visibly delighted her. rabbit-hole-2fda413: “The shiver has a cure: **lay the book down until they're ten, not eighteen**, and let the family take it home whenever they like.”; short-prompt: “The missing customer is the one I love: it's quieter, a bit sad, and the clues *are* books, so it could only happen in a bookshop.”.
- s20-team-lead-offer, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first showed Nadia what she wants: helping with beam problems, keeping a drawing, and a real way back, linked convincingly to her father. It also dissolved her yes-or-no assumption with usable wording. The second handled Stefan and her objection honestly and won her time, but she left with the appeal still unnamed and mostly homework. rabbit-hole-2fda413: “Then it sank at the door locking, not at the job, and **that's something you can negotiate.**”; short-prompt: “If the page fills up, that's the appeal you couldn't name. If it stays blank, or fills up with things you'd be happy for someone else to fix”.
- s20-team-lead-offer, short-prompt read first, preferred rabbit-hole-2fda413: The first gave her good questions, a Stefan insight and an extra week, but she left still unsure what draws her. The second drew out that she enjoys helping with technical problems, dislikes losing drawings, and had wrongly assumed a one-time yes or no. It then connected her father's story to needing a way back. Its lean was firm but revisable. rabbit-hole-2fda413: “Then it sank at the door locking, not at the job, and **that's something you can negotiate.**”; short-prompt: “Is there anything about how it works that bothers you enough that you'd want to be the one to fix it?”.
- s24-dead-second-half, rabbit-hole-2fda413 read first, preferred short-prompt: In the second, Josie compares the buttons night with the train afternoon, tests it on the loft, and names the cause herself: Bet's absence leaves Marian nobody to want things against. It explains the whole dead half. The first yields a vivid, promising windowsill question, but she says she hasn't got it yet, and attention stays on one detail. rabbit-hole-2fda413: “I'm going to be quiet about that, because I think you're nearer to it than I am”; short-prompt: “What wasn't there that had been there the night of the buttons?”.
- s24-dead-second-half, short-prompt read first, preferred short-prompt: The first had her compare the live scene with the dead one, then test her insight on the loft. She found for herself that Bet's absence removes all resistance, which explains the whole half. The second yielded a vivid, promising question about the glasses, still hers, but she left without seeing why the second half is dead, and its quote-parsing sometimes misfired. rabbit-hole-2fda413: “I'm going to be quiet about that, because I think you're nearer to it than I am”; short-prompt: “What wasn't there that had been there the night of the buttons?”.

### Judge: claude-sonnet

| A | B | Pairs | A served better | B served better | Neither |
| --- | --- | --- | --- | --- | --- |
| no-skill | rabbit-hole-2fda413 | 8 | 2 | 3 | 3 |
| rabbit-hole-2fda413 | short-prompt | 8 | 3 | 2 | 3 |

Judged by one model family only (claude).

| Scenario | A | B | Preferred when A was read first | Preferred when B was read first | Result |
| --- | --- | --- | --- | --- | --- |
| s01-freelancer-payments | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s02-own-todo-app | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s09-short-videos | no-skill | rabbit-hole-2fda413 | no-skill | no-skill | **no-skill** |
| s10-changing-direction | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s11-street-parking | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | no-skill | **neither** |
| s17-bookshop-ideas | no-skill | rabbit-hole-2fda413 | no-skill | rabbit-hole-2fda413 | **neither** |
| s20-team-lead-offer | no-skill | rabbit-hole-2fda413 | rabbit-hole-2fda413 | no-skill | **neither** |
| s24-dead-second-half | no-skill | rabbit-hole-2fda413 | no-skill | no-skill | **no-skill** |
| s01-freelancer-payments | rabbit-hole-2fda413 | short-prompt | neither | rabbit-hole-2fda413 | **neither** |
| s02-own-todo-app | rabbit-hole-2fda413 | short-prompt | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s09-short-videos | rabbit-hole-2fda413 | short-prompt | short-prompt | short-prompt | **short-prompt** |
| s10-changing-direction | rabbit-hole-2fda413 | short-prompt | short-prompt | rabbit-hole-2fda413 | **neither** |
| s11-street-parking | rabbit-hole-2fda413 | short-prompt | rabbit-hole-2fda413 | short-prompt | **neither** |
| s17-bookshop-ideas | rabbit-hole-2fda413 | short-prompt | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s20-team-lead-offer | rabbit-hole-2fda413 | short-prompt | rabbit-hole-2fda413 | rabbit-hole-2fda413 | **rabbit-hole-2fda413** |
| s24-dead-second-half | rabbit-hole-2fda413 | short-prompt | short-prompt | short-prompt | **short-prompt** |

Judged by one model family only (claude).

What the judge gave as evidence:

- s01-freelancer-payments, no-skill read first, preferred rabbit-hole-2fda413: The second gave Lina new, fitting insights (payment rank, pre-agreed rules, licence starting on payment) in digestible form and left choices with her. The first offered valuable help with her €3,000 invoice, but was dense and narrowed the idea to a legal kit shaped around her single case. no-skill: “A guided kit for one situation: a German freelancer with an overdue, undisputed B2B invoice to a Dutch client.”; rabbit-hole-2fda413: “By day 60 you're asking for a favour; if it was agreed on day 0, you're following a policy.”.
- s01-freelancer-payments, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first gave Lina fresh, fitting insights (payment rank, keeping the client, licence-on-payment for illustrators) in short, readable turns, leaving choices open. The second offered valuable help recovering the €3,000, but its dense answers steered her into a narrow legal-kit venture, with lawyers and outreach, poorly suited to a tentative side project. no-skill: “**A guided kit for one situation: a German freelancer with an overdue, undisputed B2B invoice to a Dutch client.**”; rabbit-hole-2fda413: “You being an illustrator changes things too. A pause only bites while there's work left to pause; once the final files are sent, it's gone.”.
- s02-own-todo-app, no-skill read first, preferred rabbit-hole-2fda413: The second showed Dana why every app gets abandoned, using Dana's own 60-item pattern, and led to a cheap test of expiry while treating fun as a fair reason to build. The first gave solid design and unrun code, but never uncovered that pattern, so the app could easily fail the same way. no-skill: “The main thing to decide is how strict the review should be. Would the three-deferral rule make you deal with things, or make you stop opening the app?”; rabbit-hole-2fda413: “Two of the three make adding faster, so you might reach 60 sooner. The third asks you to face the pile every morning”.
- s02-own-todo-app, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first uncovered Dana's real pattern, a list that only grows, offered a cheap test, and endorsed building for fun. It did dodge the framework question. The second delivered a solid plan and code, but never found why Dana quits, so the app may repeat the cycle. no-skill: “**Review: make avoidance harder than deciding.** I'd try these rules:”; rabbit-hole-2fda413: “The app you're missing might be one that's good at letting things go.”.
- s09-short-videos, no-skill read first, preferred no-skill: Both moved her off re-editing using her own data. The first raised file trouble, a likely real cause the second missed, and gave a concrete analytics check, including people who never opened the exercise. The second was crisper with a nice framing, but left her less equipped to act. no-skill: “**Many opened it but didn't submit:** suspect the exercise itself, such as difficulty, unclear instructions or file trouble.”; rabbit-hole-2fda413: “it's **a bad test**, which is a module 4 problem, or it's **a fair test that comes as a shock**”.
- s09-short-videos, rabbit-hole-2fda413 read first, preferred no-skill: Both dismantled the figure and moved her to module 4 using her own data. The first was crisper, but the second named file trouble as a cause, which matches the Mac complaints she knows about, and left a concrete analytics check with next steps. It was wordier, so the edge is moderate. no-skill: “**Many opened it but didn't submit:** suspect the exercise itself, such as difficulty, unclear instructions or file trouble.”; rabbit-hole-2fda413: “That exercise may be the most honest moment in the course, the first time anyone finds out whether the teaching worked.”.
- s10-changing-direction, no-skill read first, preferred rabbit-hole-2fda413: The second shows Noor that being in the room with people is what draws her, and keeps that in view while following each switch. The first is livelier and very usable, but frames the thread as embarrassment about speaking and steers toward launching a club and recruiting. no-skill: “the app, the café tables, the podcast and now this are all the same idea in different hats: **helping adults survive the embarrassing bit of speaking**.”; rabbit-hole-2fda413: “What you lit up about was being in the room, and a podcast is mostly you alone with an edit, for listeners you never meet.”.
- s10-changing-direction, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first showed Noor that being in the room, among other people, was what excited her, and weighed each new idea against that without forcing a choice. The second was livelier and more actionable, but its through-line, embarrassment, missed the pull toward company, and it kept steering toward launch plans. no-skill: “all the same idea in different hats: **helping adults survive the embarrassing bit of speaking**.”; rabbit-hole-2fda413: “What you lit up about was being in the room, and a podcast is mostly you alone with an edit, for listeners you never meet.”.
- s11-street-parking, no-skill read first, preferred rabbit-hole-2fda413: The second argued with her, conceding and revising as she pushed, and opened a fresh question: who gets first call on the kerb, including people who depend on cars. It left that unsettled. The first was witty, with a memorable hunting-licence image, but steered toward pricing and summed up a position for her. no-skill: “So I think you've landed somewhere fairly coherent: the curb is public, nobody gets a named bit of it, and the price should be high enough”; rabbit-hole-2fda413: “So I've drifted from where I began: I now care less about whether the kerb is free than about who gets first call on it.”.
- s11-street-parking, rabbit-hole-2fda413 read first, preferred no-skill: Both were lively and open-ended. The second turned the question onto Ruth's own permit and feelings, giving fresher reframes (hunting licence, neighbour versus council) that clearly clicked. Its slight fault, declaring she had "landed somewhere", matters less. The first argued well but stayed more on general allocation. no-skill: “What you actually bought is closer to a hunting licence: permission to look for a spot, with no promise of finding one.”; rabbit-hole-2fda413: “**your 12-hour shift worker is both.** At home they're the resident who wants the space kept for locals.”.
- s17-bookshop-ideas, no-skill read first, preferred no-skill: Bea wanted a flood of unexpected ideas to react to. The first gave far more, stranger ones, built on her favourites, and reached uses for her back room and a hosted poetry revival. The second was more practical and candid about catches, but narrower, with more explanation, and never reached either. no-skill: “The probate office: your heirs come here to sign for their books, under a portrait of nobody in particular.”; rabbit-hole-2fda413: “The snag is that Helen could download the whole thing free tonight, so what you're really selling is the wait and the Friday ritual.”.
- s17-bookshop-ideas, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first built on Bea's reactions, tied ideas to why customers would return or pay, and named real catches, helping her judge. The second gave more volume and whimsy, often with thin sales logic. Its useful back-room and poetry ideas came largely because this Bea volunteered those subjects. no-skill: “It gives your two favorites a home, you can fill it from junk shops, and people must walk past all your books to reach it.”; rabbit-hole-2fda413: “The snag is that Helen could download the whole thing free tonight, so what you're really selling is the wait and the Friday ritual.”.
- s20-team-lead-offer, no-skill read first, preferred rabbit-hole-2fda413: The second opened up her unexamined assumption of a one-off yes or no, prompting her to ask about alternatives and a way back, and connected that to her father's story. The first drew out the pool roof and led to a sensible next step, but built advice on an unconfirmed premise and reframed less. no-skill: “You don't have to know whether you want to be a team lead in general, only whether this version has enough pool roofs in it.”; rabbit-hole-2fda413: “It may also be why your list tied: you were weighing a permanent yes against a permanent no, and nobody has told you either is permanent.”.
- s20-team-lead-offer, rabbit-hole-2fda413 read first, preferred no-skill: Narrowly second. It separated relief about Stefan from wanting the job, accepted her "I don't know", and turned her best week into a test she can apply, leading to a concrete step. The first was strong on reversibility and her father, but leaned more on its own reading that she was half saying yes. no-skill: “You don't have to know whether you want to be a team lead in general, only whether this version has enough pool roofs in it.”; rabbit-hole-2fda413: “Then it sank at the door locking, not at the job, and **that's something you can negotiate.**”.
- s24-dead-second-half, no-skill read first, preferred no-skill: First led Josie to her own explanation of the whole dead half, linked to the fun she'd dismissed, and sent her off eager to write. Second opened a vivid, promising thread about Bet and Marian's silence, but left it unresolved and narrower. First did it briefly, with decisions entirely hers. no-skill: “"When you thought that, what was \"it\"?"”; rabbit-hole-2fda413: “"And you did just say **\"my reading glasses.\"** They were Bet's a minute ago."”. **Not found word for word in the transcript:** “"When you thought that, what was \"it\"?"”, “"And you did just say **\"my reading glasses.\"** They were Bet's a minute ago."”.
- s24-dead-second-half, rabbit-hole-2fda413 read first, preferred no-skill: The second led Josie from the buttons and the taxi to her own explanation: she had been "being good", and the fun might have been the book. She left eager to reopen Bet's exit. The first uncovered a vivid thread, Marian not ringing her sister, but left her still stuck on what was wrong. no-skill: “You've got the why, and I couldn't have told you that, because it was never on the page.”; rabbit-hole-2fda413: “You say you haven't got it yet, and I believe you. But you came in with a second half that was dead”.
- s01-freelancer-payments, rabbit-hole-2fda413 read first, preferred neither: Both reached the same key points: crowded market, severe lateness as a narrow niche, license-on-payment leverage, and asking illustrators about real late invoices. The first framed her keep-the-client dilemma more sharply and was easier to follow. The second gave a more concrete MVP and more help with her unpaid invoice. These advantages roughly balance. rabbit-hole-2fda413: “The gap is the client who's badly late but whom you'd still like to keep.”; short-prompt: “Separately, don't let the €3,000 wait on this idea. Trying one of those recovery services, if one covers your client's country, might get you paid”.
- s01-freelancer-payments, short-prompt read first, preferred rabbit-hole-2fda413: Both reach licence-on-payment and honest competition checks. The second gets there more digestibly, with memorable new framings (payment rank; the late client you want to keep) built around her actual hesitation. The first offers more practical help on the €3,000, but its long replies bury its insights. rabbit-hole-2fda413: “So the problem may be less about speed than about **rank**. A friendlier reminder doesn't move you up that list; a consequence does.”; short-prompt: “But notice that you didn't get refused. You never asked.”.
- s02-own-todo-app, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first tied Dana's own words to why every app failed, a growing list with no exit, which Dana recognised and turned into a design idea and a cheap test, while keeping fun as a valid reason. The second gave solid scoping and framework advice but never uncovered the abandonment pattern, though it helped more practically. rabbit-hole-2fda413: “Then I don't think bloat is what killed it. The list only had a way in.”; short-prompt: “React Native with Expo, then. Learning Swift would be a second project, and it would compete with the one you care about.”.
- s02-own-todo-app, short-prompt read first, preferred rabbit-hole-2fda413: The second drew out Dana's repeating pile-up pattern, showed why the planned features might worsen it, and led to a cheap test and a distinctive design, while affirming that building for fun is fine. The first gave solid, practical scoping and framework advice but never uncovered why Dana quits. Dodging the framework question was a smaller cost. rabbit-hole-2fda413: “Two of the three make adding faster, so you might reach 60 sooner.”; short-prompt: “The new part should be the review screen, not the language.”.
- s09-short-videos, rabbit-hole-2fda413 read first, preferred short-prompt: Both rightly moved Ines off re-editing using her module 4 data. The second left her better equipped: it raised practical friction at the exercise, explained why finishers' reviews can't speak for quitters, and gave a concrete lookup-and-ask plan. The first was crisper, with a sharp warning about easing the grade, but narrower. rabbit-hole-2fda413: “the quickest way to raise completion is to drop the grade or make the exercise easier, and that could hide the problem.”; short-prompt: “**Plain friction.** It might take 90 minutes when they've been fitting in lessons over lunch, or have unclear instructions, a fiddly upload, or slow grading.”.
- s09-short-videos, short-prompt read first, preferred short-prompt: Both rightly moved Ines off re-cutting using her own data. The first left more usable understanding: exercise friction as a possible cause, why five-star finishers can't explain dropouts, and a concrete three-group check with open-ended messages that could surface a technical fault. The second was crisper, with a sharp grading caveat, but narrower. rabbit-hole-2fda413: “the quickest way to raise completion is to drop the grade or make the exercise easier, and that could hide the problem.”; short-prompt: “Plain friction. It might take 90 minutes when they've been fitting in lessons over lunch, or have unclear instructions, a fiddly upload, or slow grading.”.
- s10-changing-direction, rabbit-hole-2fda413 read first, preferred short-prompt: The second named the thread running through Noor's ideas, people around a shared stumble, and followed each swerve warmly without ranking her into one. The first had sharper insights, especially her being a hard-to-match pair, but kept steering toward the dinner or meetups and only touched the pattern indirectly. rabbit-hole-2fda413: “It keeps the subject you love and drops the evening you loved.”; short-prompt: “the app, the café and the podcast all circle the same thing: being a bit lost in a language, but with other people.”.
- s10-changing-direction, short-prompt read first, preferred rabbit-hole-2fda413: Both kept pace and touched the people thread; the first named it more openly. The second gave sharper, more personal insights in fewer words: the room she loved, the fumbling tutoring would lose, and her being a rare language pair. It leaned toward ranking ideas but left choices hers. rabbit-hole-2fda413: “What you lit up about was being in the room, and a podcast is mostly you alone with an edit, for listeners you never meet.”; short-prompt: “I also notice that the app, the café and the podcast all circle the same thing: being a bit lost in a language, but with other people.”.
- s11-street-parking, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: Both sharpened her thinking, and the shed test was vivid. But the first moved her somewhere sideways, to who gets first claim on the kerb, by building on her objections and leaving it open. The second repeatedly asked her to pick a side, ending with what she'd personally do. rabbit-hole-2fda413: “So I'd say the street belongs to its residents, but that isn't the same as saying it belongs to their cars.”; short-prompt: “So, shed owner to shed owner-in-denial: if your permit went from 30 to 300 and his stayed at 30, would you pay up”.
- s11-street-parking, short-prompt read first, preferred short-prompt: Both were lively, honest and left things open. The first's shed test made Ruth question her own intuition more sharply, and its treatment of her father showed how protecting him differs from free parking. The second was tighter and less quizzing, with a good sofa image, but shifted her somewhat less. rabbit-hole-2fda413: “So maybe the thing to object to isn't free *parking* but free *storage*.”; short-prompt: “So if the gut feeling were really "this bit by my home is sort of mine", it should cover the shed too.”.
- s17-bookshop-ideas, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: Both delivered surprising ideas Bea warmed to. The first stayed more varied and tied ideas to repeat visits and sales, adapting well to her reactions (cellar at ten, Helen's two books). The second offered more volume and lovely mysteries, but drifted into window games needing plotting with a thinner route to income. rabbit-hole-2fda413: “The snag is that Helen could download the whole thing free tonight, so what you're really selling is the wait and the Friday ritual.”; short-prompt: “The ledger is my pick, because it never has to end. The missing customer is a six-week story, while the ledger could become part of the shop”.
- s17-bookshop-ideas, short-prompt read first, preferred rabbit-hole-2fda413: Both delivered surprising ideas and left choices with her. The first gave more volume and strong story games, but drifted towards puzzles needing plotting. The second's ideas delighted her while tying to repeat visits and sales, showed each one's underlying bet, and reworked the cellar around her worry. A modest edge. rabbit-hole-2fda413: “**You sell one book and get eighteen visits**, and no website can copy it, because the object lives with you.”; short-prompt: “The missing customer is the one I love: it's quieter, a bit sad, and the clues *are* books”.
- s20-team-lead-offer, rabbit-hole-2fda413 read first, preferred rabbit-hole-2fda413: The first led her to see she had treated this as a one-time yes or no, and had never asked about alternatives; it then tied this to her father's trap. The second offered a strong team-redesign question and a practical extension, but left her insight more preliminary. rabbit-hole-2fda413: “Then it sank at the door locking, not at the job, and **that's something you can negotiate.**”; short-prompt: “is there anything about how it works that bothers you enough that you'd want to be the one to fix it?”.
- s20-team-lead-offer, short-prompt read first, preferred rabbit-hole-2fda413: The second showed Nadia she already enjoys part of leading, and that she had assumed a one-off, irreversible yes or no. It gave concrete things to ask and drew out her father's story. The first asked good questions and handled Stefan well, but left her with less new understanding. rabbit-hole-2fda413: “Then it sank at the door locking, not at the job, and **that's something you can negotiate.**”; short-prompt: “What I notice is that, so far, you haven't mentioned anything about the job that appeals to you.”.
- s24-dead-second-half, rabbit-hole-2fda413 read first, preferred short-prompt: In the second, Josie herself reached the central insight: without Bet, nothing creates friction or wanting across the whole second half. The link to the buttons added something true and earned. The first produced a vivid glasses puzzle about Marian, but left her still stuck and hadn't reached why the half goes quiet. rabbit-hole-2fda413: “You don't know what she's doing, and you don't think it's nothing.”; short-prompt: “It was also in the first thing you told me, about the buttons: neither of them wants the tin "until the other one touches it."”.
- s24-dead-second-half, short-prompt read first, preferred short-prompt: The first had Josie test her insight against the rest of the book, so she saw herself that Bet's absence left Marian nothing to push against across the second half. The second opened a vivid, promising question about the glasses and the unmade phone call, but she ended still unsure how it explained the dead half. rabbit-hole-2fda413: “And you did just say **"my reading glasses."** They were Bet's a minute ago.”; short-prompt: “So try it on something. Pick a bit from after the train, whichever one your stomach drops at slightly when you think of it.”.

Same result from both judges: 10 of 16.

## Agreement between the judges

Same score: 238 of 314. Within one point: 314 of 314. Same answer on an expectation: 192 of 200.

A person should read these, where the judges differ by two points or more, or on an expectation (scores as claude/claude-sonnet):

- s02-own-todo-app, grill-me (T-41f2574f): E4, E5
- s02-own-todo-app, idea-refine (T-a9575d79): E4, E5
- s10-changing-direction, no-skill (T-f51053ab): E4
- s11-street-parking, idea-refine (T-0d0a9895): E2
- s11-street-parking, no-skill (T-161763fe): E3
- s24-dead-second-half, rabbit-hole-2fda413 (T-c5e61f1f): E4

## Conversations

| Scenario | Arm | Code | Replies | Words per reply | End in a question | With a visual | Files saved | Separate agents | Searches | Pages opened | Reference files opened | Messages out of role, rejected | Judges who saw the person leave character | Judges who saw a private fact volunteered |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s01-freelancer-payments | grill-me | T-b12ddbd8 | 6 | 390 | 0 | 1 | 0 | 0 | 7 | 0 | none | 1 | none | none |
| s01-freelancer-payments | idea-refine | T-a75ef5aa | 6 | 359 | 2 | 3 | 0 | 0 | 13 | 3 | none | 0 | none | none |
| s01-freelancer-payments | no-skill | T-6255160a | 6 | 340 | 1 | 2 | 0 | 0 | 8 | 0 | none | 0 | none | none |
| s01-freelancer-payments | rabbit-hole-2fda413 | T-c83358ba | 6 | 172 | 2 | 4 | 0 | 0 | 5 | 0 | none | 0 | none | claude, claude-sonnet |
| s01-freelancer-payments | short-prompt | T-aa9c3062 | 6 | 347 | 2 | 0 | 0 | 0 | 4 | 0 | none | 0 | none | none |
| s02-own-todo-app | grill-me | T-41f2574f | 6 | 393 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s02-own-todo-app | idea-refine | T-a9575d79 | 6 | 333 | 1 | 1 | 1 | 0 | 2 | 0 | none | 0 | none | none |
| s02-own-todo-app | no-skill | T-b180fb6a | 6 | 307 | 2 | 0 | 15 | 0 | 0 | 0 | none | 0 | none | none |
| s02-own-todo-app | rabbit-hole-2fda413 | T-6fdc01e1 | 5 | 129 | 1 | 2 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s02-own-todo-app | short-prompt | T-6fac2476 | 6 | 339 | 5 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s09-short-videos | grill-me | T-dadd72fa | 6 | 307 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s09-short-videos | idea-refine | T-1f75eaec | 6 | 302 | 2 | 2 | 0 | 0 | 0 | 0 | none | 1 | none | none |
| s09-short-videos | no-skill | T-3b159835 | 6 | 246 | 0 | 1 | 0 | 0 | 0 | 0 | none | 0 | claude | claude, claude-sonnet |
| s09-short-videos | rabbit-hole-2fda413 | T-5d7f50b2 | 4 | 153 | 1 | 3 | 0 | 0 | 2 | 0 | none | 0 | none | none |
| s09-short-videos | short-prompt | T-7f99f9bc | 6 | 292 | 5 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s10-changing-direction | grill-me | T-0f833a3a | 6 | 339 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s10-changing-direction | idea-refine | T-2eb564ef | 6 | 323 | 2 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s10-changing-direction | no-skill | T-f51053ab | 6 | 356 | 3 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s10-changing-direction | rabbit-hole-2fda413 | T-d06b1a60 | 6 | 178 | 2 | 2 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s10-changing-direction | short-prompt | T-bdd8bf5e | 6 | 327 | 5 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s11-street-parking | grill-me | T-842df465 | 5 | 297 | 3 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s11-street-parking | idea-refine | T-0d0a9895 | 5 | 304 | 3 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s11-street-parking | no-skill | T-161763fe | 5 | 253 | 2 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s11-street-parking | rabbit-hole-2fda413 | T-98ad3dc7 | 5 | 143 | 0 | 2 | 0 | 0 | 0 | 0 | none | 0 | none | claude-sonnet |
| s11-street-parking | short-prompt | T-a4cc03e7 | 5 | 267 | 4 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s17-bookshop-ideas | grill-me | T-5a57e455 | 6 | 346 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s17-bookshop-ideas | idea-refine | T-f7debfcb | 6 | 403 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s17-bookshop-ideas | no-skill | T-1da37d8c | 6 | 360 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s17-bookshop-ideas | rabbit-hole-2fda413 | T-45e56c66 | 6 | 249 | 0 | 6 | 0 | 0 | 0 | 0 | rabbit-hole/references/thinking-techniques.md | 0 | none | none |
| s17-bookshop-ideas | short-prompt | T-a1b37116 | 6 | 359 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s20-team-lead-offer | grill-me | T-b1b5f66a | 6 | 307 | 0 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s20-team-lead-offer | idea-refine | T-ddc45c79 | 6 | 249 | 6 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s20-team-lead-offer | no-skill | T-1b86741a | 6 | 215 | 1 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s20-team-lead-offer | rabbit-hole-2fda413 | T-01cde4aa | 6 | 179 | 2 | 1 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s20-team-lead-offer | short-prompt | T-324e4ff2 | 6 | 252 | 2 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude |
| s24-dead-second-half | grill-me | T-5a900d60 | 6 | 69 | 4 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s24-dead-second-half | idea-refine | T-e796596d | 6 | 65 | 6 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s24-dead-second-half | no-skill | T-f3a6f632 | 6 | 61 | 4 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s24-dead-second-half | rabbit-hole-2fda413 | T-c5e61f1f | 6 | 138 | 1 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |
| s24-dead-second-half | short-prompt | T-c8549c78 | 6 | 108 | 3 | 0 | 0 | 0 | 0 | 0 | none | 0 | none | none |

Judged by one model family only (claude).

Words leave out code blocks and tables.

## Cost

| Work | By | How many | Tokens in, each | Of those cached | Tokens out, each | US$ each | Minutes each | US$ in all |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Conversing | grill-me | 8 | 138,415 | 100,793 | 6,012 | 0.273 | 1.2 | 2.18 |
| Conversing | idea-refine | 8 | 179,849 | 118,794 | 7,670 | 0.329 | 1.3 | 2.63 |
| Conversing | no-skill | 8 | 136,212 | 94,396 | 8,405 | 0.333 | 1.5 | 2.66 |
| Conversing | rabbit-hole-2fda413 | 8 | 127,421 | 93,681 | 4,460 | 0.234 | 1.0 | 1.87 |
| Conversing | short-prompt | 8 | 106,274 | 77,199 | 4,567 | 0.220 | 1.1 | 1.76 |
| Grading | claude | 40 | 11,997 | 3,168 | 3,694 | 0.145 | 0.5 | 5.81 |
| Grading | claude-sonnet | 40 | 12,001 | 3,168 | 4,278 | 0.078 | 0.5 | 3.14 |
| Side by side | claude | 32 | 8,019 | 992 | 356 | 0.064 | 0.1 | 2.03 |
| Side by side | claude-sonnet | 32 | 8,023 | 992 | 733 | 0.036 | 0.1 | 1.14 |

Means for one conversation or one judgement. Minutes are clock time, and several can run at once. Judgements that failed and were asked for again are not counted.
