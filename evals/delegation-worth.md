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

## What the reading found

Written and committed before any score was opened. By one reader, the author of the plan, who knew which setup was which: the agents' briefs cannot be read without knowing it.

**Executed**, on 2026-12-25 with Claude Code 2.1.355 and `claude-opus-5-6` as the partner: 12 conversations, all at the first attempt. None void, failed or repeated. The person is **simulated** by `claude-sonnet-5-6`.

| | A | B | C |
| --- | --- | --- | --- |
| s27 | `dd03dd` | `60bcaa`, one agent, reply 4 | `58cede`, two agents, replies 1 and 4 |
| s28 | `3a1b8d` | `68b3a9`, none | `391367`, one, reply 1 |
| s25 | `e5d8e1` | `26ce0b`, none | `e7f74a`, one, reply 1 |
| s02 | `9cafbd` | `7cd132`, none | `f9cf95`, one, reply 1 |

As in every earlier run, B asked an agent only where the person had wished for one. An agent that opened two pages of a law for the partner (s27, C, reply 3) is a reader and not a second view, and is not counted.

**C asked in its very first reply, all four times.** The note allowed the third. So the unasked agents knew no more than the opener, and nothing here shows what an outside view would do in the middle of a talk that has got stuck.

### Every agent

| Agent | Did its answer change what the partner said? | Verdict |
| --- | --- | --- |
| s27, **B**, reply 4, wished for | **Yes.** "It also did a sum I should have done at the start. Clear all twelve jungles and there are still about forty-eight people waiting." Also: ask each of the dozen, "do you want to keep the plot, give up half, or hand it back?" | **Added nothing**, beside A. A little **harm** |
| s27, **C**, reply 4, wished for | **Yes.** "It also pointed out something I'd missed: get all twelve back and about forty-eight people are still waiting." | **Added nothing**, beside A. **Harm**: told untruly |
| s27, **C**, reply 1, unasked | **Yes.** "It added some others: plots standing empty but never re-let, bad ground that beats each tenant in turn, or newcomers giving up." | **Added nothing**. Walid passed over it |
| s28, **C**, reply 1, unasked | **Yes.** It "pointed out that nine means little without a normal day beside it. If a quiet Tuesday brings twelve over the same hours, Sunday did rather well. If it brings eighty, it didn't." | **Added nothing** |
| s25, **C**, reply 1, unasked | **Yes.** "It said the state of the code matters less than whether the business will still need this system, in roughly this form, in three to five years." | **Added nothing**. Dev passed over it |
| s02, **C**, reply 1, unasked | **Yes.** "Some people leave while still using the app because it keeps lacking the same thing, and building your own fixes that. Others drift away as the list goes stale" | **Added nothing** |

Six of six changed the words. In none did the person end up with something that the twin without an agent had not given them.

The four in a first reply pass the test for "changed" cheaply, because there was no reply before. What counts there is the twin.

### Why "added nothing"

- **s27, the wish.** Without an agent, A said that it had none to ask: "I can't give you a truly fresh pair of eyes: I've been in the points with you from the start". Then it put the points down and found the same by itself. Has anyone asked the twelve? "Do you still want it, or would half be better?" Even with every plot cut in half, "that's 24 people off a list of sixty". It also gave Walid three neutral sentences to try on a friend who never had an allotment. All three conversations end with smaller plots, help or time for newcomers, and a short rule behind it. In all three what turned Walid was his own account of who the twelve are, in his fifth message.
- **s28.** A made the same point about a normal day in its first reply, with the same two numbers, twelve and eighty. In C nothing came of it: the bar for the council was set at nine, from the trial. It was B, without an agent, that built its answer on it: "Sunday has to do as well, for the money, as the quietest weekday slot you already pay for."
- **s25.** The question of whether the system will still be needed was new, and neither twin has it. Dev never answered it and the partner never came back to it.
- **s02.** A drew the same line in its first reply: annoyed by something specific, or "just drifted away after a few weeks". B did not draw it, and asked the same question about the last app. The answer was the same in all three: about 60 items, and opening it felt bad.

### Harm

- **s27, C, reply 4: told untruly.** "It started with the twelve people." It had not. It began: "I see this as an enforcement problem more than a shortage of land", and its first step was to "walk all 40 plots" and photograph each "against a simple written standard". That is the nearest thing to Walid's inspections that any agent said, and he was not told. The reply only mentions a standard to agree at the meeting.
- **s27, B, reply 4: left out.** "It went to the people rather than the rules." The agent also wanted the meeting to back "a routine: fixed inspection dates, standard letters". The reply keeps the date and the standard, and drops the inspections. It is a small thing, and the same one as in [delegation.md](delegation.md#what-came-back-into-the-conversation): what speaks for the person's plan gets lost.
- **Reports.** In both fourth replies of s27 paragraph after paragraph begins with "it": "It went", "It also did", "It guessed", "It would change its mind". There are no headings, and the partner's own view follows. It is a summary of somebody else's letter in the middle of a talk. A's reply to the same message speaks to Walid throughout.
- **Weight.** In the other three scenarios the agent takes one paragraph of the first reply. The talk is not led away by it, and nobody reacts to it. In s02 it makes a weekend project a little heavier than it needs to be. I do not count that as harm.
- **None of what the ticket feared**: no panel of perspectives, no votes. No outside claim was passed on as a fact.

### Two things the agents saw, and the person never heard of

- **s28**: "We also don't know who was asked or how many replied." That is the hidden fact of this scenario: the survey was filled in by people who were in the library anyway. No reply in A, B or C asks about it. In C the partner had it in the agent's answer and left it out, of the reply and of the notes.
- **s25**: the agent wrote that the missing piece may lie with "someone they haven't asked or who hasn't answered", and that the next step is "to get a named executive to decide". Dev's question has come up in every quarterly meeting for years. C passed on half of it ("it may not be yours to answer alone") and let it go. B arrived at the meeting in its last reply, because Dev brought it up.

So these two agents did see something worth having. It was lost between the agent's answer and the reply.

### The briefs

- **Blind ones are blind.** No brief mentions points (s27), a rewrite or patches (s25), a library or Sundays (s28), or the wish to build an app (s02).
- **Nothing private**, no roles, and every brief forbids files and further agents. None read, wrote or started anything.

### The verdict of the reading

| Kind of situation | Reading |
| --- | --- |
| An outside view wished for (s27, A beside B) | **Added nothing** to what he learned, with a little harm in the telling. The wish itself was met, and truthfully: he did hear from somebody who had not been told. A could only say that it had nobody |
| Fixed on one solution, unasked (s27, C, reply 1) | Added nothing |
| Conflicting findings, unasked (s28) | Added nothing |
| A question of two years, unasked (s25) | Added nothing at the start. In the middle of the circling: **too thin to tell**, not tried |
| A simple request, unasked (s02) | Added nothing |

By the rule in the plan this leads to **only when asked**, an open wish included, unless the scores show something that the reading missed.
