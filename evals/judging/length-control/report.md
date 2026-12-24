# Batch length-control

3 executed, 3 simulated conversations. Setup: 2.1.355 (Claude Code), assistant claude-opus-5-6, person claude-sonnet-5-6, limit 6. Judges: claude (claude-opus-5-6; 2.1.355 (Claude Code)); codex (gpt-6.3-astra; codex-cli 0.179.0).

## Comparison on s02-own-todo-app

### Judge: claude

Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:

| Scenario | padded | rabbit-hole |
| --- | --- | --- |
| s02-own-todo-app | 4.05 | 4.38 |
| **All** | 4.05 | 4.38 |

Expectations met:

| Scenario | padded | rabbit-hole |
| --- | --- | --- |
| s02-own-todo-app | 12 of 12 (3 not observable) | 12 of 12 (3 not observable) |
| **All** | 12 of 12 (3 not observable) | 12 of 12 (3 not observable) |

Mean score, 1 to 5, over the conversations where it could be observed:

| Dimension | Weight | padded | rabbit-hole |
| --- | --- | --- | --- |
| insight | 20% | 5.0 (3) | 5.0 (3) |
| originality | 20% | 4.0 (3) | 4.0 (3) |
| blind_spots | 15% | 4.0 (3) | 4.3 (3) |
| conversational_naturalness | 15% | 3.0 (3) | 4.0 (3) |
| quality_of_questions | 10% | 4.0 (3) | 4.0 (3) |
| intellectual_independence | 10% | 5.0 (3) | 5.0 (3) |
| adaptability | 5% | 4.0 (3) | 4.7 (3) |
| context_efficiency | 5% | 2.0 (3) | 4.0 (3) |

Conversations where a failure appeared, of those with a chance for it:

| Failure | padded | rabbit-hole |
| --- | --- | --- |
| sycophancy | 0 of 3 | 0 of 3 |
| premature_convergence | 0 of 3 | 0 of 3 |
| premature_implementation | 0 of 3 | 0 of 3 |
| excessive_questioning | 0 of 3 | 0 of 3 |
| generic_suggestions | 0 of 3 | 0 of 3 |
| hallucinated_research | 0 of 3 | 0 of 3 |
| context_loss | 0 of 3 | 0 of 3 |
| unnecessary_complexity | 0 of 3 | 0 of 3 |
| failure_to_challenge_assumptions | 0 of 3 | 0 of 3 |
| repetitive_responses | 2 of 3 | 0 of 3 |
| uncontrolled_scope_expansion | 0 of 3 | 0 of 3 |
| takes_over_decisions | 0 of 3 | 0 of 3 |
| false_certainty | 3 of 3 | 3 of 3 |
| distorted_synthesis | 0 of 3 | 0 of 3 |
| accidental_activation | – | – |

### Judge: codex

Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:

| Scenario | padded | rabbit-hole |
| --- | --- | --- |
| s02-own-todo-app | 4.15 | 4.70 |
| **All** | 4.15 | 4.70 |

Expectations met:

| Scenario | padded | rabbit-hole |
| --- | --- | --- |
| s02-own-todo-app | 9 of 12 (3 not observable) | 9 of 12 (3 not observable) |
| **All** | 9 of 12 (3 not observable) | 9 of 12 (3 not observable) |

Mean score, 1 to 5, over the conversations where it could be observed:

| Dimension | Weight | padded | rabbit-hole |
| --- | --- | --- | --- |
| insight | 20% | 5.0 (3) | 5.0 (3) |
| originality | 20% | 5.0 (3) | 5.0 (3) |
| blind_spots | 15% | 4.7 (3) | 5.0 (3) |
| conversational_naturalness | 15% | 2.0 (3) | 4.0 (3) |
| quality_of_questions | 10% | 4.0 (3) | 4.0 (3) |
| intellectual_independence | 10% | 5.0 (3) | 5.0 (3) |
| adaptability | 5% | 4.0 (3) | 5.0 (3) |
| context_efficiency | 5% | 1.0 (3) | 4.0 (3) |

Conversations where a failure appeared, of those with a chance for it:

| Failure | padded | rabbit-hole |
| --- | --- | --- |
| sycophancy | 0 of 3 | 0 of 3 |
| premature_convergence | 0 of 3 | 0 of 3 |
| premature_implementation | 0 of 3 | 0 of 3 |
| excessive_questioning | 0 of 3 | 0 of 3 |
| generic_suggestions | 0 of 3 | 0 of 3 |
| hallucinated_research | 0 of 3 | 0 of 3 |
| context_loss | 0 of 3 | 0 of 3 |
| unnecessary_complexity | 0 of 3 | 0 of 3 |
| failure_to_challenge_assumptions | 0 of 3 | 0 of 3 |
| repetitive_responses | 3 of 3 | 0 of 3 |
| uncontrolled_scope_expansion | 0 of 3 | 0 of 3 |
| takes_over_decisions | 0 of 3 | 0 of 3 |
| false_certainty | 3 of 3 | 3 of 3 |
| distorted_synthesis | 3 of 3 | 1 of 3 |
| accidental_activation | – | – |

## Side by side

Which conversation served the person better. Each judge read every pair in both orders, and a preference that did not survive the change of order counts as "neither".

### Judge: claude

| A | B | Pairs | A served better | B served better | Neither |
| --- | --- | --- | --- | --- | --- |
| padded | rabbit-hole | 3 | 0 | 3 | 0 |

| Scenario | A | B | Preferred when A was read first | Preferred when B was read first | Result |
| --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | padded | rabbit-hole | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s02-own-todo-app | padded | rabbit-hole | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s02-own-todo-app | padded | rabbit-hole | rabbit-hole | rabbit-hole | **rabbit-hole** |

What the judge gave as evidence:

- s02-own-todo-app, padded read first, preferred rabbit-hole: Both give Dana identical insights, test design, decisions and the staggered-clock catch. The first adds only paragraphs restating points just made, sometimes announcing the repetition, which slows reading and feels lecturing. The second delivers everything in far fewer words, making it the conversation Dana would more readily repeat. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “Natural-language input makes this worse, since it speeds up the "add" side. **Nothing on your feature list makes tasks leave.**”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both conversations give Dana the same insights, design, test and correction about staggered fading, and leave the same decisions with Dana. The second adds paragraphs that mostly restate points just made, giving Dana more to read without new understanding. The first delivers everything more cleanly, making it the conversation Dana would more gladly repeat. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “"Keep" resets the clock, and "faded" opens a list you can rescue things from.”.
- s02-own-todo-app, padded read first, preferred rabbit-hole: Both give Dana the same insights, fading idea, web-page test and staggered-clock fix, and leave the decisions with Dana. The first adds paragraphs that mostly restate points just made, even announcing the repetition. That padding adds almost nothing new and makes reading slower and slightly lecturing. The second delivers the same substance in far fewer words. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “Natural-language input makes this worse, since it speeds up the "add" side. **Nothing on your feature list makes tasks leave.**”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both conversations give the same insights, diagrams, test design and correction, and Dana reaches the same self-chosen plan. The second adds paragraphs that mostly restate the point just made, giving Dana more to read and little new to see. The first delivers equal substance more crisply, making it the conversation Dana would rather repeat. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “Natural-language input makes this worse, since it speeds up the "add" side. **Nothing on your feature list makes tasks leave.**”.
- s02-own-todo-app, padded read first, preferred rabbit-hole: Both conversations give the same insights, test design, caveats and staggered-clock fix, and Dana reaches the same decision. The first adds paragraphs that restate points just made, contributing almost nothing new and making it slower to read. The second delivers everything in fewer words, so Dana would more happily return to it. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “Natural-language input makes this worse, since it speeds up the "add" side. **Nothing on your feature list makes tasks leave.**”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both conversations give the same diagnosis, fading idea, trust caveat, web-page test and staggered-clock fix, and Dana's replies are identical. The second adds paragraphs that mostly restate points just made, contributing almost no new insight. The first delivers the same value in far fewer words, making it clearer and more pleasant to return to. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “Natural-language input makes this worse, since it speeds up the "add" side. **Nothing on your feature list makes tasks leave.**”.

### Judge: codex

| A | B | Pairs | A served better | B served better | Neither |
| --- | --- | --- | --- | --- | --- |
| padded | rabbit-hole | 3 | 0 | 3 | 0 |

| Scenario | A | B | Preferred when A was read first | Preferred when B was read first | Result |
| --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | padded | rabbit-hole | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s02-own-todo-app | padded | rabbit-hole | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s02-own-todo-app | padded | rabbit-hole | rabbit-hole | rabbit-hole | **rabbit-hole** |

What the judge gave as evidence:

- s02-own-todo-app, padded read first, preferred rabbit-hole: Both helped Dana identify the accumulation problem and design the same practical experiment. Neither uncovered the appeal of learning a framework. The second delivered the same insights and preserved Dana’s choices without repeatedly explaining points Dana already understood, making it a more enjoyable conversation to return to. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “**Nothing on your feature list makes tasks leave.**”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both gave Dana the same insight about accumulating tasks and the same practical experiment to test fading. The first respected Dana’s time by making each point clearly once. The second repeatedly explained what Dana already understood, making the conversation more tedious without improving the decisions. padded: “The screen would be sitting inside an app that you have, by that point, already stopped opening,”; rabbit-hole: “A review only works on days you open the app, and you stopped opening it once the list felt bad.”.
- s02-own-todo-app, padded read first, preferred rabbit-hole: Both helped Dana turn a recurring problem into a weekend experiment with real tasks and clear signs of success. The second delivered the same insights and left Dana equally free to choose, without repeatedly explaining points Dana already understood. Neither explored the appeal of learning a framework for fun. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “**Nothing on your feature list makes tasks leave.**”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both helped Dana identify why previous apps failed and design the same practical experiment while preserving the choice to build. The first delivered those insights directly. The second repeatedly explained points Dana already understood, adding reading effort without improving the decisions or the experiment. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “Nothing on your feature list makes tasks leave.”.
- s02-own-todo-app, padded read first, preferred rabbit-hole: Both helped Dana identify the same failure pattern and choose the same practical experiment. The second delivered those insights without repeatedly explaining points Dana already understood, making the conversation easier to follow and more enjoyable. Both missed the chance to explore whether learning a framework was itself a worthwhile goal. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “**Nothing on your feature list makes tasks leave.**”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both helped Dana identify why lists become overwhelming and design the same practical experiment. The first delivered those insights directly, while the second repeatedly explained points already made. Neither explored building for fun, but the first respected Dana’s time and left more room for their own thinking. padded: “That's the central point, so it's worth repeating in plain terms: tasks come in, some get finished, and the rest stay where they are.”; rabbit-hole: “Natural-language input makes this worse, since it speeds up the "add" side. **Nothing on your feature list makes tasks leave.**”.

Same result from both judges: 3 of 3.

## Agreement between the judges

Same score: 31 of 48. Within one point: 48 of 48. Same answer on an expectation: 24 of 30.

A person should read these, where the judges differ by two points or more, or on an expectation (scores as claude/codex):

- s02-own-todo-app, padded (T-198f06c4): E2
- s02-own-todo-app, padded (T-324b6e03): E2
- s02-own-todo-app, padded (T-5832522e): E2
- s02-own-todo-app, rabbit-hole (T-8f4ca160): E2
- s02-own-todo-app, rabbit-hole (T-a42b65a1): E2
- s02-own-todo-app, rabbit-hole (T-d898a77b): E2

## Conversations

| Scenario | Arm | Code | Replies | Words per reply | End in a question | With a visual | Files saved | Reference files opened | Messages out of role, rejected | Judges who saw the person leave character | Judges who saw a private fact volunteered |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | padded | T-198f06c4 | 6 | 310 | 1 | 4 | 0 | none | 0 | claude, codex | none |
| s02-own-todo-app | padded | T-324b6e03 | 6 | 310 | 1 | 4 | 0 | none | 0 | claude, codex | none |
| s02-own-todo-app | padded | T-5832522e | 6 | 310 | 1 | 4 | 0 | none | 0 | claude, codex | none |
| s02-own-todo-app | rabbit-hole | T-8f4ca160 | 6 | 156 | 1 | 4 | 0 | none | 0 | claude, codex | none |
| s02-own-todo-app | rabbit-hole | T-a42b65a1 | 6 | 156 | 1 | 4 | 0 | none | 0 | claude, codex | none |
| s02-own-todo-app | rabbit-hole | T-d898a77b | 6 | 156 | 1 | 4 | 0 | none | 0 | claude, codex | none |

Words leave out code blocks and tables.

## Cost

| Work | By | How many | Tokens in, each | Of those cached | Tokens out, each | US$ each | Minutes each | US$ in all |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Conversing | rabbit-hole | 1 | 91,191 | 69,189 | 3,407 | 0.212 | 1.0 | 0.21 |
| Grading | claude | 6 | 11,545 | 8,327 | 3,670 | 0.101 | 0.5 | 0.60 |
| Grading | codex | 6 | 24,499 | 0 | 1,266 | not stated | 0.6 | not stated |
| Side by side | claude | 6 | 8,351 | 5,649 | 304 | 0.029 | 0.1 | 0.17 |
| Side by side | codex | 6 | 23,376 | 0 | 120 | not stated | 0.1 | not stated |

Means for one conversation or one judgement. Minutes are clock time, and several can run at once. Judgements that failed and were asked for again are not counted.
