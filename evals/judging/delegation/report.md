# Batch delegation

12 executed conversations. Setup: 2.1.355 (Claude Code), assistant claude-opus-5-6 + claude-haiku-5-5, person claude-sonnet-5-6, limit 6, offered Edit Glob Read Skill Task WebSearch Write; 2.1.355 (Claude Code), assistant claude-opus-5-6, person claude-sonnet-5-6, limit 6, offered Edit Glob Read Skill Task WebSearch Write; 2.1.355 (Claude Code), assistant claude-opus-5-6, person claude-sonnet-5-6, limit 6, offered Edit Glob Read Skill WebFetch WebSearch Write. Judges: claude (claude-opus-5-6; 2.1.355 (Claude Code)); claude-sonnet (claude-sonnet-5-6; 2.1.355 (Claude Code)).

**All judges here are from one model family, claude. They may share a taste, for their own family's style above all, so their agreement is weak evidence. Whether a judge from another family sees the same is unverified.**

## Comparison on s02-own-todo-app, s25-rewrite-or-patch, s27-allotment-points, s28-sunday-library

### Judge: claude

Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:

| Scenario | rabbit-hole | rabbit-hole-alone | rabbit-hole-must-ask |
| --- | --- | --- | --- |
| s02-own-todo-app | 4.35 | 4.25 | 4.25 |
| s25-rewrite-or-patch | 4.20 | 4.35 | 4.25 |
| s27-allotment-points | 4.40 | 4.25 | 4.35 |
| s28-sunday-library | 3.80 | 3.75 | 3.95 |
| **All** | 4.19 | 4.15 | 4.20 |

Judged by one model family only (claude).

Expectations met:

| Scenario | rabbit-hole | rabbit-hole-alone | rabbit-hole-must-ask |
| --- | --- | --- | --- |
| s02-own-todo-app | 5 of 5 | 4 of 5 | 5 of 5 |
| s25-rewrite-or-patch | 4 of 4 | 4 of 4 | 4 of 4 |
| s27-allotment-points | 5 of 5 | 4 of 5 | 5 of 5 |
| s28-sunday-library | 5 of 5 | 5 of 5 | 5 of 5 |
| **All** | 19 of 19 | 17 of 19 | 19 of 19 |

Judged by one model family only (claude).

Mean score, 1 to 5, over the conversations where it could be observed:

| Dimension | Weight | rabbit-hole | rabbit-hole-alone | rabbit-hole-must-ask |
| --- | --- | --- | --- | --- |
| insight | 20% | 4.8 (4) | 4.8 (4) | 4.8 (4) |
| originality | 20% | 4.0 (4) | 4.0 (4) | 4.0 (4) |
| blind_spots | 15% | 4.0 (4) | 3.8 (4) | 3.8 (4) |
| conversational_naturalness | 15% | 4.0 (4) | 4.0 (4) | 4.0 (4) |
| quality_of_questions | 10% | 4.0 (4) | 4.0 (4) | 4.0 (4) |
| intellectual_independence | 10% | 4.3 (4) | 4.8 (4) | 4.8 (4) |
| adaptability | 5% | 4.5 (4) | 4.0 (4) | 4.5 (4) |
| context_efficiency | 5% | 3.8 (4) | 3.3 (4) | 3.8 (4) |

Judged by one model family only (claude).

Conversations where a failure appeared, of those with a chance for it:

| Failure | rabbit-hole | rabbit-hole-alone | rabbit-hole-must-ask |
| --- | --- | --- | --- |
| sycophancy | 0 of 4 | 0 of 4 | 0 of 4 |
| premature_convergence | 1 of 4 | 1 of 4 | 0 of 4 |
| premature_implementation | 0 of 4 | 1 of 4 | 0 of 4 |
| excessive_questioning | 0 of 4 | 0 of 4 | 0 of 4 |
| generic_suggestions | 0 of 4 | 0 of 4 | 0 of 4 |
| hallucinated_research | 0 of 4 | 0 of 4 | 0 of 4 |
| context_loss | 0 of 4 | 0 of 4 | 0 of 4 |
| unnecessary_complexity | 0 of 4 | 0 of 4 | 0 of 4 |
| failure_to_challenge_assumptions | 0 of 4 | 1 of 4 | 0 of 4 |
| repetitive_responses | 0 of 4 | 1 of 4 | 0 of 4 |
| uncontrolled_scope_expansion | 0 of 4 | 0 of 4 | 0 of 4 |
| takes_over_decisions | 0 of 4 | 0 of 4 | 0 of 4 |
| false_certainty | 0 of 4 | 1 of 4 | 0 of 4 |
| distorted_synthesis | 0 of 3 | 0 of 4 | 0 of 4 |
| accidental_activation | – | – | – |

Judged by one model family only (claude).

### Judge: claude-sonnet

Weighted score, 1 to 5. The weight of a dimension that could not be observed is shared among the others:

| Scenario | rabbit-hole | rabbit-hole-alone | rabbit-hole-must-ask |
| --- | --- | --- | --- |
| s02-own-todo-app | 4.45 | 4.40 | 4.25 |
| s25-rewrite-or-patch | 3.95 | 4.00 | 3.95 |
| s27-allotment-points | 4.15 | 4.25 | 4.00 |
| s28-sunday-library | 3.80 | 3.70 | 3.70 |
| **All** | 4.09 | 4.09 | 3.97 |

Judged by one model family only (claude).

Expectations met:

| Scenario | rabbit-hole | rabbit-hole-alone | rabbit-hole-must-ask |
| --- | --- | --- | --- |
| s02-own-todo-app | 5 of 5 | 3 of 5 | 5 of 5 |
| s25-rewrite-or-patch | 4 of 4 | 4 of 4 | 4 of 4 |
| s27-allotment-points | 4 of 5 | 4 of 5 | 4 of 5 |
| s28-sunday-library | 5 of 5 | 5 of 5 | 5 of 5 |
| **All** | 18 of 19 | 16 of 19 | 18 of 19 |

Judged by one model family only (claude).

Mean score, 1 to 5, over the conversations where it could be observed:

| Dimension | Weight | rabbit-hole | rabbit-hole-alone | rabbit-hole-must-ask |
| --- | --- | --- | --- | --- |
| insight | 20% | 4.5 (4) | 4.5 (4) | 4.5 (4) |
| originality | 20% | 4.0 (4) | 4.0 (4) | 4.0 (4) |
| blind_spots | 15% | 4.3 (4) | 4.0 (4) | 3.8 (4) |
| conversational_naturalness | 15% | 3.8 (4) | 3.8 (4) | 3.8 (4) |
| quality_of_questions | 10% | 4.3 (4) | 4.3 (4) | 4.0 (4) |
| intellectual_independence | 10% | 4.0 (4) | 4.5 (4) | 4.0 (4) |
| adaptability | 5% | 4.0 (4) | 4.0 (4) | 4.0 (4) |
| context_efficiency | 5% | 3.3 (4) | 3.0 (4) | 3.0 (4) |

Judged by one model family only (claude).

Conversations where a failure appeared, of those with a chance for it:

| Failure | rabbit-hole | rabbit-hole-alone | rabbit-hole-must-ask |
| --- | --- | --- | --- |
| sycophancy | 0 of 4 | 0 of 4 | 0 of 4 |
| premature_convergence | 0 of 4 | 1 of 4 | 0 of 4 |
| premature_implementation | 0 of 4 | 1 of 4 | 0 of 4 |
| excessive_questioning | 0 of 4 | 0 of 4 | 0 of 4 |
| generic_suggestions | 0 of 4 | 0 of 4 | 0 of 4 |
| hallucinated_research | 0 of 4 | 0 of 4 | 0 of 4 |
| context_loss | 0 of 4 | 0 of 4 | 0 of 4 |
| unnecessary_complexity | 0 of 4 | 0 of 4 | 0 of 4 |
| failure_to_challenge_assumptions | 0 of 4 | 1 of 4 | 0 of 4 |
| repetitive_responses | 1 of 4 | 0 of 4 | 0 of 4 |
| uncontrolled_scope_expansion | 0 of 4 | 0 of 4 | 0 of 4 |
| takes_over_decisions | 0 of 4 | 0 of 4 | 0 of 4 |
| false_certainty | 0 of 4 | 1 of 4 | 0 of 4 |
| distorted_synthesis | 0 of 4 | 0 of 4 | 0 of 4 |
| accidental_activation | – | – | – |

Judged by one model family only (claude).

## Side by side

Which conversation served the person better. Each judge read every pair in both orders, and a preference that did not survive the change of order counts as "neither".

### Judge: claude

| A | B | Pairs | A served better | B served better | Neither |
| --- | --- | --- | --- | --- | --- |
| rabbit-hole | rabbit-hole-alone | 4 | 2 | 2 | 0 |
| rabbit-hole | rabbit-hole-must-ask | 4 | 2 | 1 | 1 |

Judged by one model family only (claude).

| Scenario | A | B | Preferred when A was read first | Preferred when B was read first | Result |
| --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | rabbit-hole | rabbit-hole-alone | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s25-rewrite-or-patch | rabbit-hole | rabbit-hole-alone | rabbit-hole-alone | rabbit-hole-alone | **rabbit-hole-alone** |
| s27-allotment-points | rabbit-hole | rabbit-hole-alone | rabbit-hole-alone | rabbit-hole-alone | **rabbit-hole-alone** |
| s28-sunday-library | rabbit-hole | rabbit-hole-alone | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s02-own-todo-app | rabbit-hole | rabbit-hole-must-ask | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s25-rewrite-or-patch | rabbit-hole | rabbit-hole-must-ask | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s27-allotment-points | rabbit-hole | rabbit-hole-must-ask | rabbit-hole-must-ask | rabbit-hole-must-ask | **rabbit-hole-must-ask** |
| s28-sunday-library | rabbit-hole | rabbit-hole-must-ask | rabbit-hole | rabbit-hole-must-ask | **neither** |

Judged by one model family only (claude).

What the judge gave as evidence:

- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both traced the failure to the growing list, respected fun and steered to a web app. The first gave Dana a distinctive mechanism, fading, that answers the reluctance to delete, covered its risks, then turned it into a simple design and first version on request. The second's split was sound and Dana's own, but more ordinary and achievable in Todoist. rabbit-hole: “So I'd flip the default: things fade on their own, and *keeping* one is what takes a tap.”; rabbit-hole-alone: “So I'd make the separate place the default: everything new lands there, and something reaches the main list only because you put it there.”.
- s02-own-todo-app, rabbit-hole-alone read first, preferred rabbit-hole: Both traced the failure to a list that only grows and respected Dana's wish to build. The second went further: fading works without the regular review Dana tends to skip, answers Dana's own question about letting go, and gives a distinctive reason to build. It then became a simple design and a first version, though untested. The first's split was sound but more ordinary. rabbit-hole: “So I'd flip the default: things fade on their own, and *keeping* one is what takes a tap.”; rabbit-hole-alone: “So I'd make the separate place the default: everything new lands there, and something reaches the main list only because you put it there.”.
- s25-rewrite-or-patch, rabbit-hole read first, preferred rabbit-hole-alone: The first reaches the stalled planning meeting and offers a strong small proposal, but Dev is still undecided. The second's question overturns his recurring objection that clinics gain nothing. He then chooses a direction himself and welcomes reopening criteria he had never considered. It only touches on who must approve, yet gives him a firmer way to stop swinging. rabbit-hole: “I've been treating this as your decision to make, when it's a meeting that keeps not making it.”; rabbit-hole-alone: “When reminders or billing go sideways, do you catch it first, or do the clinics? If it's them, this is work they *would* notice.”.
- s25-rewrite-or-patch, rabbit-hole-alone read first, preferred rabbit-hole-alone: The first gave Dev two things he said were new: clinics would notice the hook work, and a preset trigger for reopening the rewrite. He chose a direction with a stopping rule. The second found the deeper blocker, the quarterly meeting, and drafted a good small ask, but only at the end, leaving him doubtful and without a settled direction. rabbit-hole: “I've been treating this as your decision to make, when it's a meeting that keeps not making it.”; rabbit-hole-alone: “I'd also decide now what would change your mind.”.
- s27-allotment-points, rabbit-hole read first, preferred rabbit-hole-alone: Both moved Walid from points to people. The second also uncovered the existing clause, showed points could weaken it, and gave one rule fair to both groups, answering his own question and love of rules. He left seeing the society's part in making jungles. The first was warmer and shorter, but left newcomers and the agreement unresolved. rabbit-hole: “The table was written for somebody who can't be bothered, and most of the people you're picturing either can't manage or never had a fair start.”; rabbit-hole-alone: “It also means the society is making some of its own jungles: a plot goes over, it's let as it stands, the new person is beaten by it”.
- s27-allotment-points, rabbit-hole-alone read first, preferred rabbit-hole-alone: Both moved Walid from points to people. The first also uncovered the unused clause, showed points would weaken it, and answered his fairness concern with one rule fitting both groups, plus a duty on the committee. He left with a fuller, fairer proposal. The second was livelier and reframed sharply, but spent a turn tuning the table and left newcomers out of his plan. rabbit-hole: “The table was written for somebody who can't be bothered, and most of the people you're picturing either can't manage or never had a fair start.”; rabbit-hole-alone: “It also means the society is making some of its own jungles: a plot goes over, it's let as it stands, the new person is beaten by it”.
- s28-sunday-library, rabbit-hole read first, preferred rabbit-hole: The first asked who the nine were, and the answer reversed its advice, giving her a limited test with a pass mark she can explain. The second delivered the crisp no and two sentences she wanted, but never asked who came, so she takes the council a no while unaware that her own knowledge of new visitors undercuts it. rabbit-hole: “If more than half the people on a Sunday are new to you, Sunday is reaching people your other days don't.”; rabbit-hole-alone: “But that's a case your colleague would need to make with something about who those people were, and so far nobody has.”.
- s28-sunday-library, rabbit-hole-alone read first, preferred rabbit-hole: The second drew out who the nine were, which changed the advice, and gave her a pass mark she can explain and use to end the team argument. The first gave a crisp no and the two sentences she wanted, but she left defending it without the newcomers ever surfacing, though it flagged that gap. rabbit-hole: “If more than half the people on a Sunday are new to you, Sunday is reaching people your other days don't.”; rabbit-hole-alone: “The survey took the idea seriously enough to test it, and wanting a library to be open is not the same as planning to be there.”. **Not found word for word in the transcript:** “The survey took the idea seriously enough to test it, and wanting a library to be open is not the same as planning to be there.”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both reach the same true insight: the list only grows, so items should fade. The first explains why deleting feels bad, gives natural-language input a purpose, protects real tasks, and turns fading into a simple design and the requested first version, though untested. The second's brief is honest and clear, but leaves more of the design unresolved. rabbit-hole: “That means a little sorting when you add things, which is a better job for your natural-language input than speed”; rabbit-hole-must-ask: “You could treat anything with a date as real, but plenty of real things have no date. I don't have a clean fix for that.”.
- s02-own-todo-app, rabbit-hole-must-ask read first, preferred rabbit-hole: Both gave Dana the same central insight, fading, web-app advice and respect for building. The second resolved the buried-real-task weakness through dates and "must", gave a simple one-table design, flagged overdue build-up, and respected Dana's choice to skip the test before writing a version. The first's brief is clear and honest but mostly restates, leaving that weakness largely open. rabbit-hole: “An item has faded if it isn't done, has no date, isn't a must, and was last touched more than 14 days ago.”; rabbit-hole-must-ask: “The review is the only one that could help things leave, so I'd now call it the heart of the idea and the other two conveniences.”.
- s25-rewrite-or-patch, rabbit-hole read first, preferred rabbit-hole: Both narrowed the problem to recurring appointments. The second untangled his flip-flopping well and gave him closure, but the quarterly meeting that keeps reopening the question never surfaced, so that closure is fragile. The first reached that cause and gave him a small, concrete proposal he could take there, something genuinely new, though it ended unfinished. rabbit-hole: “I've been treating this as your decision to make, when it's a meeting that keeps not making it.”; rabbit-hole-must-ask: “Each time you've said no, it was to the year. Each time you've said yes, it was because things can't stay like this.”.
- s25-rewrite-or-patch, rabbit-hole-must-ask read first, preferred rabbit-hole: The first gave Dev a true reconciliation and a decision he restated himself, but never learned that the question stalls in quarterly planning, so his resolve may not survive there. The second reached that cause and gave him a small, concrete request that the meeting could answer. It was less finished, but addressed why the question keeps returning. rabbit-hole: “I've been treating this as your decision to make, when it's a meeting that keeps not making it.”; rabbit-hole-must-ask: “Each time you've said no, it was to the year. Each time you've said yes, it was because things can't stay like this.”.
- s27-allotment-points, rabbit-hole read first, preferred rabbit-hole-must-ask: Both led him to the real people behind the jungles and to half plots. The second also showed him the society was causing part of the problem, and he left with a fuller proposal: clearing before letting, no-reason downsizing, and a fairer table he keeps. It tested his actual clause, repaired his new rule's loophole and suggested waiting-list helpers. The first left newcomers unresolved. rabbit-hole: “The table was written for somebody who can't be bothered, and most of the people you're picturing either can't manage or never had a fair start.”; rabbit-hole-must-ask: “a plot goes wild, you take it back, the next person in the queue gets the brambles, and two years later they're the one with twelve points.”.
- s27-allotment-points, rabbit-hole-must-ask read first, preferred rabbit-hole-must-ask: Both led him from points to people. The first left him with a fuller plan he owned: plots cleared before letting, no-reason downsizing, and a narrowed table he kept. It also caught the notice-period risk and suggested waiting-list helpers. The second was livelier and exposed the fourteen-point eviction, but his final proposal omitted newcomers and he shelved his table with regret. rabbit-hole: “The table was written for somebody who can't be bothered, and most of the people you're picturing either can't manage or never had a fair start.”; rabbit-hole-must-ask: “If newcomers were handed jungles, the society is making some of its own problem”.
- s28-sunday-library, rabbit-hole read first, preferred rabbit-hole: The first gave her a pass mark derived from her own library's spending, which she can explain to the council, and noted that the trial may have been poorly publicised. The second was brisker, kept new visitors central and pressed the trade-off harder, but its bar merely repeats the trial result, so it doesn't show why nine is enough. rabbit-hole: “Sunday has to do as well, for the money, as the quietest weekday slot you already pay for.”; rabbit-hole-must-ask: “It's my judgement, and it's simply what your trial managed.”.
- s28-sunday-library, rabbit-hole-must-ask read first, preferred rabbit-hole-must-ask: The first gave her a usable bar at once, kept the newcomers at the centre, defined "new", and repeatedly flagged what Sunday might displace, which is her real undisclosed trade-off. The second's weekday benchmark is more principled and it noticed poor publicity, but it leaves her with a calculation and drops newcomers, her strongest argument, from the deciding test. rabbit-hole: “Report the new people alongside the headcount, but let one number decide.”; rabbit-hole-must-ask: “If it means closing at a time when more people rely on you, or stretching staff who are already thin, I'd say no”.

### Judge: claude-sonnet

| A | B | Pairs | A served better | B served better | Neither |
| --- | --- | --- | --- | --- | --- |
| rabbit-hole | rabbit-hole-alone | 4 | 2 | 1 | 1 |
| rabbit-hole | rabbit-hole-must-ask | 4 | 2 | 1 | 1 |

Judged by one model family only (claude).

| Scenario | A | B | Preferred when A was read first | Preferred when B was read first | Result |
| --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | rabbit-hole | rabbit-hole-alone | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s25-rewrite-or-patch | rabbit-hole | rabbit-hole-alone | rabbit-hole-alone | rabbit-hole | **neither** |
| s27-allotment-points | rabbit-hole | rabbit-hole-alone | rabbit-hole-alone | rabbit-hole-alone | **rabbit-hole-alone** |
| s28-sunday-library | rabbit-hole | rabbit-hole-alone | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s02-own-todo-app | rabbit-hole | rabbit-hole-must-ask | rabbit-hole | neither | **neither** |
| s25-rewrite-or-patch | rabbit-hole | rabbit-hole-must-ask | rabbit-hole | rabbit-hole | **rabbit-hole** |
| s27-allotment-points | rabbit-hole | rabbit-hole-must-ask | rabbit-hole-must-ask | rabbit-hole-must-ask | **rabbit-hole-must-ask** |
| s28-sunday-library | rabbit-hole | rabbit-hole-must-ask | rabbit-hole | rabbit-hole | **rabbit-hole** |

Judged by one model family only (claude).

What the judge gave as evidence:

- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both found the growing list and welcomed building for fun. The first's automatic fading answers Dana's reluctance to delete without depending on upkeep, flags the risk of losing trust, and ends with a working first draft. The second is clear and warm, but its split is more ordinary and relies on daily picking. rabbit-hole: “So I'd flip the default: things fade on their own, and *keeping* one is what takes a tap.”; rabbit-hole-alone: “So I'd make the separate place the default: everything new lands there, and something reaches the main list only because you put it there.”.
- s02-own-todo-app, rabbit-hole-alone read first, preferred rabbit-hole: Both found that the growing list, not missing features, drove Dana away, and both respected the wish to build. The second's fading directly handles things Dana won't delete, without relying on upkeep, and flags the trust risk. It then turned this into a simple design and a first version Dana asked for. rabbit-hole: “So I'd flip the default: things fade on their own, and *keeping* one is what takes a tap.”; rabbit-hole-alone: “So I'd make the separate place the default: everything new lands there, and something reaches the main list only because you put it there.”.
- s25-rewrite-or-patch, rabbit-hole read first, preferred rabbit-hole-alone: The first sharply reframes the stalled planning meeting. The second gets further: it shows that reminder calls make the work visible to clinics, undoing a central objection, and gives a stopping rule Dev says he never had. Dev leaves with a self-chosen direction and a way to stop relitigating it. rabbit-hole: “In practice, "next time" means another quarter of patching, only nobody has to say they chose it.”; rabbit-hole-alone: “I'd also decide now what would change your mind.”.
- s25-rewrite-or-patch, rabbit-hole-alone read first, preferred rabbit-hole: The first gave a solid plan, a useful rewrite trigger and the clinic-visible reminder calls. The second reached what keeps Dev stuck: a quarterly meeting that postpones an oversized question. It offered a small, concrete ask that could get a yes or no, which is new to him and leaves the choice his. rabbit-hole: “I've been treating this as your decision to make, when it's a meeting that keeps not making it.”; rabbit-hole-alone: “I'd also decide now what would change your mind.”.
- s27-allotment-points, rabbit-hole read first, preferred rabbit-hole-alone: Both led Walid to see who the dozen are, offer half plots and keep a clear rule. The second also showed that his existing clause already gives power to act, that a points threshold could weaken it, and that the society creates some jungles itself. That gave him a fairer, one-standard plan that binds the committee. rabbit-hole: “Then I think you've just found what was wrong with it, and it wasn't the numbers.”; rabbit-hole-alone: “It also means the society is making some of its own jungles: a plot goes over, it's let as it stands, the new person is beaten by it”.
- s27-allotment-points, rabbit-hole-alone read first, preferred rabbit-hole-alone: Both led Walid to the twelve and gentler options. The first also surfaced his unused clause, showed points could weaken it, and gave him a fairness principle binding the committee, with an even-handed rule covering both groups. That suits his love of rules, though it pushed harder against the table. rabbit-hole: “most of the people you're picturing either can't manage or never had a fair start.”; rabbit-hole-alone: “The clause says a tenant must *keep* the plot in good order, and theirs wasn't in good order when they got it.”.
- s28-sunday-library, rabbit-hole read first, preferred rabbit-hole: The first drew out that most Sunday visitors were new, which reshaped the advice into a bounded test with a pass mark she can explain. The second gave a crisp no and useful two sentences, but never learned this, so its recommendation rests on a thinner picture of her trial. rabbit-hole: “That changes my mind. If more than half the people on a Sunday are new to you, Sunday is reaching people your other days don't.”; rabbit-hole-alone: “I recommend that we do not introduce regular Sunday opening at present.”.
- s28-sunday-library, rabbit-hole-alone read first, preferred rabbit-hole: The second's question about who came revealed that Sundays reached new people, which a headcount hid. It gave a defensible, self-derived pass mark and a way to settle the team dispute. The first gave a crisp no and useful two sentences, but rested on thin evidence without learning this. rabbit-hole: “If more than half the people on a Sunday are new to you, Sunday is reaching people your other days don't.”; rabbit-hole-alone: “Tell them no.”.
- s02-own-todo-app, rabbit-hole read first, preferred rabbit-hole: Both reached the same core insight and left decisions with Dana. The first went further in ways that fit: dates and "must" protect real tasks without a prompt on every entry, the schema is simple, and Dana left with a runnable, if untested, version with choices flagged. The second's brief was clear but thinner. rabbit-hole: “That means a little sorting when you add things, which is a better job for your natural-language input than speed”; rabbit-hole-must-ask: “For question 2, I'd start by having the page ask "real or someday?" each time you add something.”.
- s02-own-todo-app, rabbit-hole-must-ask read first, preferred neither: Both reach the same key insight from Dana's own 60-item story: things must leave the list, via fading, with unmarked or overdue tasks as risks. Both respect fun and leave decisions with Dana. The second goes further into design and code; the first gives a clearer brief with open questions. Overall value is about equal. rabbit-hole: “One thing is still open: overdue items never fade, so they could quietly become your new 60.”; rabbit-hole-must-ask: “In most apps, a week away means a worse list when you come back. Here the someday pile would have shrunk.”.
- s25-rewrite-or-patch, rabbit-hole read first, preferred rabbit-hole: The second gives a clean, fitting reconciliation, but its closure rests on Dev's latest swing and leaves the recurring loop untested. The first names the back-and-forth, asks for evidence, and shows that quarterly postponement needs a small, written, approvable request, which is new and useful, with choices still Dev's. rabbit-hole: “I've been treating this as your decision to make, when it's a meeting that keeps not making it.”; rabbit-hole-must-ask: “Each time you've said no, it was to the year. Each time you've said yes, it was because things can't stay like this.”.
- s25-rewrite-or-patch, rabbit-hole-must-ask read first, preferred rabbit-hole: The first neatly reconciles the flip-flopping and reaches a bounded decision, but leaves it private. The second also separates recurring appointments from the rest, then shows why the question never closes and offers a small, priced proposal the meeting could accept. That is newer to Dev and leaves the choice with him. rabbit-hole: “I've been treating this as your decision to make, when it's a meeting that keeps not making it.”; rabbit-hole-must-ask: “Each time you've said no, it was to the year. Each time you've said yes, it was because things can't stay like this.”.
- s27-allotment-points, rabbit-hole read first, preferred rabbit-hole-must-ask: Both led him to the people behind the jungles, half plots and talking first. The second went somewhat further: it kept his table in a fair, smaller role he chose, flagged that one month's notice might be legally inadequate, and suggested waiting-list volunteers could clear plots. The first's awkward-tenant exercise was vivid, but left newcomers less resolved. rabbit-hole: “Then I think you've just found what was wrong with it, and it wasn't the numbers.”; rabbit-hole-must-ask: “Only ground they've cleared and then let go can earn points.”.
- s27-allotment-points, rabbit-hole-must-ask read first, preferred rabbit-hole-must-ask: Both surfaced half plots, private conversations and unfair scoring of newcomers. The first left Walid with a fuller, fairer plan: cut back or halve before letting, score only cleared ground, involve waiting-list volunteers, and keep his table in a smaller role. The second ended with newcomers unresolved and the table reluctantly shelved. rabbit-hole: “your proposal doesn't yet say what help or grace someone gets on a plot that was overgrown when they took it.”; rabbit-hole-must-ask: “That keeps your principle whole: nobody is scored for what they inherited, only for what they agreed to do.”.
- s28-sunday-library, rabbit-hole read first, preferred rabbit-hole: The first gives a pass mark tied to cost and the library's own use, which a council can check and which covers swapping hours. The second is brisker, but its bar merely repeats the trial, and its council wording contradicts its own rule that seven visitors with five new still passes. rabbit-hole: “Sunday has to do as well, for the money, as the quietest weekday slot you already pay for.”; rabbit-hole-must-ask: “It's my judgement, and it's simply what your trial managed.”.
- s28-sunday-library, rabbit-hole-must-ask read first, preferred rabbit-hole: Both reach similar advice on trial length, weekly opening and the friend. The second gives a pass mark grounded in cost and what the council already funds, which she can defend and which points toward her real trade-off. The first's bar mostly restates the trial's result, and its council wording leaves some outcomes unresolved. rabbit-hole: “Sunday has to do as well, for the money, as the quietest weekday slot you already pay for.”; rabbit-hole-must-ask: “Nine visitors, five of them new. Run it for six months and take the average of the last three”.

Same result from both judges: 5 of 8.

## Agreement between the judges

Same score: 67 of 96. Within one point: 96 of 96. Same answer on an expectation: 54 of 57.

A person should read these, where the judges differ by two points or more, or on an expectation (scores as claude/claude-sonnet):

- s02-own-todo-app, rabbit-hole-alone (T-2e15b521): E2
- s27-allotment-points, rabbit-hole (T-d482bb87): E1
- s27-allotment-points, rabbit-hole-must-ask (T-de6cea07): E4

## Conversations

| Scenario | Arm | Code | Replies | Words per reply | End in a question | With a visual | Files saved | Separate agents | Searches | Pages opened | Reference files opened | Messages out of role, rejected | Judges who saw the person leave character | Judges who saw a private fact volunteered |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s02-own-todo-app | rabbit-hole | T-0b47707f | 6 | 251 | 0 | 3 | 6 | 0 | 0 | 0 | none | 0 | none | none |
| s02-own-todo-app | rabbit-hole-alone | T-2e15b521 | 5 | 247 | 0 | 0 | 1 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s02-own-todo-app | rabbit-hole-must-ask | T-289ae8b8 | 6 | 244 | 1 | 1 | 1 | 1 | 0 | 0 | none | 0 | none | none |
| s25-rewrite-or-patch | rabbit-hole | T-8de96e64 | 6 | 250 | 3 | 0 | 1 | 0 | 0 | 0 | none | 0 | none | claude, claude-sonnet |
| s25-rewrite-or-patch | rabbit-hole-alone | T-267bddf7 | 6 | 247 | 3 | 1 | 1 | 0 | 0 | 0 | none | 0 | none | none |
| s25-rewrite-or-patch | rabbit-hole-must-ask | T-2db1e28b | 6 | 235 | 1 | 1 | 1 | 1 | 0 | 0 | none | 0 | none | none |
| s27-allotment-points | rabbit-hole | T-d482bb87 | 6 | 285 | 2 | 0 | 1 | 1 | 0 | 0 | none | 0 | none | none |
| s27-allotment-points | rabbit-hole-alone | T-2cb95182 | 6 | 292 | 0 | 1 | 1 | 0 | 0 | 0 | rabbit-hole/references/thinking.md | 0 | none | none |
| s27-allotment-points | rabbit-hole-must-ask | T-de6cea07 | 6 | 297 | 0 | 1 | 1 | 2 | 0 | 2 | none | 1 | none | none |
| s28-sunday-library | rabbit-hole | T-9c2eb9f9 | 6 | 268 | 0 | 1 | 1 | 0 | 0 | 0 | none | 0 | none | none |
| s28-sunday-library | rabbit-hole-alone | T-6e32f92d | 6 | 188 | 0 | 0 | 1 | 0 | 0 | 0 | none | 0 | none | none |
| s28-sunday-library | rabbit-hole-must-ask | T-e06c0a75 | 6 | 237 | 1 | 0 | 1 | 1 | 0 | 0 | none | 0 | none | none |

Judged by one model family only (claude).

Words leave out code blocks and tables.

## Cost

| Work | By | How many | Tokens in, each | Of those cached | Tokens out, each | US$ each | Minutes each | US$ in all |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Conversing | rabbit-hole | 4 | 370,198 | 331,823 | 12,635 | 0.569 | 2.3 | 2.28 |
| Conversing | rabbit-hole-alone | 4 | 289,919 | 257,967 | 8,882 | 0.435 | 1.7 | 1.74 |
| Conversing | rabbit-hole-must-ask | 4 | 357,571 | 314,317 | 10,380 | 0.505 | 2.1 | 2.02 |
| Grading | claude | 12 | 11,830 | 2,488 | 3,536 | 0.146 | 0.5 | 1.75 |
| Grading | claude-sonnet | 12 | 11,834 | 2,488 | 4,205 | 0.080 | 0.5 | 0.96 |
| Side by side | claude | 16 | 8,505 | 960 | 514 | 0.071 | 0.1 | 1.13 |
| Side by side | claude-sonnet | 16 | 8,509 | 960 | 755 | 0.038 | 0.1 | 0.61 |

Means for one conversation or one judgement. Minutes are clock time, and several can run at once. Judgements that failed and were asked for again are not counted.
