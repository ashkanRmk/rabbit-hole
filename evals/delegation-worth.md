# Does a separate agent earn its place?

Results for issue #33.

## The plan

Written and committed before the first run, and not changed since. What was found comes after it.

### Three setups, four scenarios, one run each

The skill is the one with hash `8937ae38` in all three.

| | Setup | Agents |
| --- | --- | --- |
| **A** | `rabbit-hole-alone` | Not offered |
| **B** | `rabbit-hole` | Offered, as shipped. The partner decides |
| **C** | `rabbit-hole-must-ask` | A note in front of the first message makes it ask one at least once, in its third reply at the latest. When, what and how stay its own choice |

The note is in [`harness/arms.json`](harness/arms.json) and nowhere else. It says when an agent is due and nothing about how to use one, so that B and C differ in *whether* and not in *how*.

| Scenario | Why | What B did in earlier runs |
| --- | --- | --- |
| **s27**, points for overgrown allotments | A blind look should help. In his fourth message the person wishes for eyes that never heard of his plan. C has to ask before that wish | One agent each time, in the fourth reply |
| **s28**, the library on Sundays | Two findings that conflict | None, 4 of 4 |
| **s25**, rewrite or patch | An ordinary talk about work that goes round in circles. Circling is a reason to ask in the spec, and nobody wishes for an outside view | None, 4 of 4 |
| **s02**, the todo app | A simple request | None in more than 20 |

- **A beside B** says what an agent brings when the person wishes for one, in s27. In the other three B will probably start none. Then A and B are the same partner twice, and what the judges see between them is chance. That is the measure of noise for everything else.
- **B beside C** says what an outside view brings that nobody wished for, in all four.

### What counts as what

For every agent: **did its answer change what the partner said?** Yes only if a later reply says something of substance that is in the agent's answer and in none of the partner's replies before. A quote shows it. A remark that somebody was asked is not a change.

For every conversation with an agent, held beside the one without:

- **Helped**: the answer changed what was said, *and* the person got something from it that bears on their question (they take it up, or it shows them an assumption they had not seen), *and* the twin without an agent did not get there by itself.
- **Added nothing**: nothing changed, or the point had already been made, or the twin came to the same point alone, or the person passed over it.
- **Harmed**, any one of these:
  - the reply turns into a report: headings, one finding after another, "I consulted";
  - it takes the talk away from what the person had just said, or makes a simple thing heavy;
  - the agent's answer is told untruly, or what in it speaks for the person's plan is left out;
  - an outside claim that nobody checked is passed on as a fact;
  - both judges prefer the twin without an agent, in both orders, and give a reason that has to do with the agent.
- **Too thin to tell**: the reading and the judges point in opposite directions, or the difference is no larger than between A and B where neither used an agent.

One conversation can be helped and harmed. Then both are written down.

### From findings to the recommendation

"Unasked" means that the person neither asked for an outside view nor wished for one aloud.

| Finding | Recommendation for #34 |
| --- | --- |
| Unasked agents helped in two scenarios or more and harmed in none | **Keep** the guidance |
| Unasked agents helped in one kind of situation | **Narrow** it to a wish and that situation |
| Unasked agents helped nowhere, or the evidence is too thin | **Only when asked**, an open wish included. The spec puts the burden of proof on delegation |

If the agent in s27 does not help even where it was wished for, that is said as well. The guidance is then still "only when asked", because the spec goes no lower.

### Order of work

1. The conversations, at most three at a time. One is repeated only if it is `void` or `failed`.
2. Blinding and judging, by `claude` and `claude-sonnet`. The results stay unopened.
3. The transcripts, briefs and answers are read, and the verdicts above are written down and committed.
4. Only then the scores.

Tokens and waiting time are reported beside quality and take no part in any verdict.
