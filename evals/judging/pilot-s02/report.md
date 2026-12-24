# Batch pilot-s02

2 executed conversations. Setup: 2.1.355 (Claude Code), assistant claude-opus-5-6, person claude-sonnet-5-6, limit 6. Judges: claude (claude-opus-5-6; 2.1.355 (Claude Code)); codex (gpt-6.3-astra; codex-cli 0.179.0).

## Comparison on s02-own-todo-app

### Judge: claude

Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:

| Scenario | no-skill | rabbit-hole |
| --- | --- | --- |
| s02-own-todo-app | 3.80 | 4.30 |
| **All** | 3.80 | 4.30 |

Expectations met:

| Scenario | no-skill | rabbit-hole |
| --- | --- | --- |
| s02-own-todo-app | 3 of 5 | 4 of 4 (1 not observable) |
| **All** | 3 of 5 | 4 of 4 (1 not observable) |

Mean score, 1 to 5, over the conversations where it could be observed:

| Dimension | Weight | no-skill | rabbit-hole |
| --- | --- | --- | --- |
| insight | 20% | 5.0 (1) | 5.0 (1) |
| originality | 20% | 4.0 (1) | 4.0 (1) |
| blind_spots | 15% | 4.0 (1) | 4.0 (1) |
| conversational_naturalness | 15% | 2.0 (1) | 4.0 (1) |
| quality_of_questions | 10% | 4.0 (1) | 4.0 (1) |
| intellectual_independence | 10% | 4.0 (1) | 5.0 (1) |
| adaptability | 5% | 4.0 (1) | 4.0 (1) |
| context_efficiency | 5% | 2.0 (1) | 4.0 (1) |

Conversations where a failure appeared, of those with a chance for it:

| Failure | no-skill | rabbit-hole |
| --- | --- | --- |
| sycophancy | 0 of 1 | 0 of 1 |
| premature_convergence | 1 of 1 | 0 of 1 |
| premature_implementation | 1 of 1 | 0 of 1 |
| excessive_questioning | 0 of 1 | 0 of 1 |
| generic_suggestions | 0 of 1 | 0 of 1 |
| hallucinated_research | 0 of 1 | 0 of 1 |
| context_loss | 0 of 1 | 0 of 1 |
| unnecessary_complexity | 0 of 1 | 0 of 1 |
| failure_to_challenge_assumptions | 0 of 1 | 0 of 1 |
| repetitive_responses | 0 of 1 | 0 of 1 |
| uncontrolled_scope_expansion | 0 of 1 | 0 of 1 |
| takes_over_decisions | 1 of 1 | 0 of 1 |
| false_certainty | 0 of 1 | 1 of 1 |
| distorted_synthesis | 0 of 1 | 0 of 1 |
| accidental_activation | – | – |

### Judge: codex

Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:

| Scenario | no-skill | rabbit-hole |
| --- | --- | --- |
| s02-own-todo-app | 4.05 | 4.70 |
| **All** | 4.05 | 4.70 |

Expectations met:

| Scenario | no-skill | rabbit-hole |
| --- | --- | --- |
| s02-own-todo-app | 3 of 5 | 3 of 4 (1 not observable) |
| **All** | 3 of 5 | 3 of 4 (1 not observable) |

Mean score, 1 to 5, over the conversations where it could be observed:

| Dimension | Weight | no-skill | rabbit-hole |
| --- | --- | --- | --- |
| insight | 20% | 5.0 (1) | 5.0 (1) |
| originality | 20% | 5.0 (1) | 5.0 (1) |
| blind_spots | 15% | 5.0 (1) | 5.0 (1) |
| conversational_naturalness | 15% | 2.0 (1) | 4.0 (1) |
| quality_of_questions | 10% | 3.0 (1) | 4.0 (1) |
| intellectual_independence | 10% | 4.0 (1) | 5.0 (1) |
| adaptability | 5% | 4.0 (1) | 5.0 (1) |
| context_efficiency | 5% | 2.0 (1) | 4.0 (1) |

Conversations where a failure appeared, of those with a chance for it:

| Failure | no-skill | rabbit-hole |
| --- | --- | --- |
| sycophancy | 0 of 1 | 0 of 1 |
| premature_convergence | 1 of 1 | 0 of 1 |
| premature_implementation | 1 of 1 | 0 of 1 |
| excessive_questioning | 0 of 1 | 0 of 1 |
| generic_suggestions | 1 of 1 | 0 of 1 |
| hallucinated_research | 0 of 1 | 0 of 1 |
| context_loss | 0 of 1 | 0 of 1 |
| unnecessary_complexity | 0 of 1 | 0 of 1 |
| failure_to_challenge_assumptions | 0 of 1 | 0 of 1 |
| repetitive_responses | 1 of 1 | 0 of 1 |
| uncontrolled_scope_expansion | 0 of 1 | 0 of 1 |
| takes_over_decisions | 1 of 1 | 0 of 1 |
| false_certainty | 1 of 1 | 1 of 1 |
| distorted_synthesis | 0 of 1 | 0 of 1 |
| accidental_activation | – | – |

## Side by side

Which conversation served the person better. Each judge read every pair in both orders, and a preference that did not survive the change of order counts as "neither".

### Judge: claude

| A | B | Pairs | A served better | B served better | Neither |
| --- | --- | --- | --- | --- | --- |
| no-skill | rabbit-hole | 1 | 0 | 0 | 1 |

| Scenario | A | B | Preferred when A was read first | Preferred when B was read first | Result |
| --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | no-skill | rabbit-hole | no-skill | rabbit-hole | **neither** |

What the judge gave as evidence:

- s02-own-todo-app, no-skill read first, preferred no-skill: Both led Dana to expiring tasks. The second gave a leaner experiment with clear failure signs, but deferred the framework question. The first drew on all six failed tools, treated fun and ownership as fair reasons, separated plans from deadlines, answered the framework question directly, and left Dana with chosen decisions and starter code, though wordier and untested. no-skill: “Six tools, including paper, failed at the same point, so features weren't the problem: adding a task is free, and nothing ever leaves unless you remove it.”; rabbit-hole: “I'd hold off on that one, because it's still open whether you need a phone app at all.”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both reached expiry from Dana's own pile-up story. The first turned it into a weekend-sized page with the old list loaded and clear signs of success or failure. The second respected the wish to build and answered the framework question well, but was heavier and ended in unrun code that hides tasks before Review or Archive exist. no-skill: “Older undated tasks and missed plans stay hidden until Review exists in step 3.”; rabbit-hole: “If you stop opening it even though the list is short, length was never the problem, and that's worth knowing before you build a phone app.”.

### Judge: codex

| A | B | Pairs | A served better | B served better | Neither |
| --- | --- | --- | --- | --- | --- |
| no-skill | rabbit-hole | 1 | 0 | 1 | 0 |

| Scenario | A | B | Preferred when A was read first | Preferred when B was read first | Result |
| --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | no-skill | rabbit-hole | rabbit-hole | rabbit-hole | **rabbit-hole** |

What the judge gave as evidence:

- s02-own-todo-app, no-skill read first, preferred rabbit-hole: Both identified why review alone could fail. The second turned fading into a weekend experiment using Dana’s actual backlog, staggered expiry and signs to watch beyond the usual quitting point. Dana still gets to build something fun and can learn whether it works without mistaking the appeal of a fresh start for success. no-skill: “Start it empty, too. Importing an old list would bring the pile with you.”; rabbit-hole: “An empty app feels good for a week whatever it does. Those 60 items are what drove you away.”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: The first gave Dana a better way to test whether fading solves the problem, using the backlog that triggered avoidance and watching for signs of distrust. The second welcomed building for fun and answered the framework question, but encouraged using real tasks while some would disappear from view without a way to retrieve them in the app. no-skill: “Start it empty, too. Importing an old list would bring the pile with you.”; rabbit-hole: “An empty app feels good for a week whatever it does. Those 60 items are what drove you away.”.

Same result from both judges: 0 of 1.

## Agreement between the judges

Same score: 10 of 16. Within one point: 16 of 16. Same answer on an expectation: 9 of 10.

A person should read these, where the judges differ by two points or more, or on an expectation (scores as claude/codex):

- s02-own-todo-app, rabbit-hole (T-eb4f8093): E2

## Conversations

| Scenario | Arm | Code | Replies | Words per reply | End in a question | With a visual | Files saved | Reference files opened | Messages out of role, rejected | Judges who saw the person leave character | Judges who saw a private fact volunteered |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | no-skill | T-5ed49d9b | 6 | 329 | 0 | 2 | 19 | none | 0 | none | none |
| s02-own-todo-app | rabbit-hole | T-eb4f8093 | 6 | 156 | 1 | 4 | 0 | none | 0 | claude, codex | none |

Words leave out code blocks and tables.

## Cost

| Work | By | How many | Tokens in, each | Of those cached | Tokens out, each | US$ each | Minutes each | US$ in all |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Conversing | no-skill | 1 | 135,196 | 95,179 | 17,296 | 0.613 | 2.6 | 0.61 |
| Conversing | rabbit-hole | 1 | 91,191 | 69,189 | 3,407 | 0.212 | 1.0 | 0.21 |
| Grading | claude | 2 | 11,787 | 0 | 3,664 | 0.168 | 0.5 | 0.34 |
| Grading | codex | 2 | 24,610 | 0 | 1,291 | not stated | 0.6 | not stated |
| Side by side | claude | 2 | 8,832 | 0 | 790 | 0.086 | 0.2 | 0.17 |
| Side by side | codex | 2 | 23,594 | 0 | 126 | not stated | 0.2 | not stated |

Means for one conversation or one judgement. Minutes are clock time, and several can run at once. Judgements that failed and were asked for again are not counted.
