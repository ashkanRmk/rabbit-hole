# Report on the upgraded Explore

26 December 2026. Does Explore give more than a good short prompt, for somebody who sees only the conversation? The scenarios, the measure and the rule for deciding were [fixed before the first run](plan.md), and every departure is listed there.

## The answer

**It reached the goal that was set beforehand, but not convincingly.** Explore won 7 of the ten scenarios, the short prompt 1, and 2 are ties. More won than lost was what the plan had called *a directional win*. But the lead comes from one of two models and mostly from one of two judges:

- **With Opus as the partner it is ahead. With Sonnet it is no better than the prompt**, rather slightly behind.
- **The judge from Claude's own family sees a clear lead. Codex sees none**: 3 won, 3 lost, 4 ties.

Ten scenarios with simulated people show a direction and no more.

| Ten held-back scenarios, run once | Explore won | Short prompt won | Tie |
| --- | --- | --- | --- |
| **Both judges, both models** | **7** | **1** | **2** |
| Claude as judge alone | 6 | 0 | 4 |
| Codex as judge alone | 3 | 3 | 4 |
| Opus as partner | 5 | 0 | 5 |
| Sonnet as partner | 3 | 4 | 3 |
| English | 3 | 0 | 2 |
| Persian | 4 | 1 | 0 |

A scenario goes to the side that more of its verdicts name. A verdict counts only if the judge preferred the same side in both orders.

**Against Explore as it was before**, read by Codex alone: 5 scenarios won, 1 lost, 4 ties, and 8–3–4 in pairs (Opus 4–0–1, Sonnet 4–3–3). The plan allowed one more lost than won, so nothing was lost by the change.

In pairs of talks, won, lost and tied:

| | Claude as judge | Codex as judge |
| --- | --- | --- |
| Opus as partner | 8–0–2 | 4–3–3 |
| Sonnet as partner | 4–4–2 | 2–4–4 |

**How firm is it?** One verdict of Claude's rests on a reading that was made twice by mistake, see below. Had it stayed the tie it was at first, the result would be 6–1–3. Without any of the four pairs that Claude had to read again it would be 5–2–3. The direction stays, the size does not.

## What exactly was compared

| | |
| --- | --- |
| Explore, the candidate | Commit `dc2f2ce`, folder digest `1232d9c12bd7…`, `SKILL.md` sha256 `0293910fd29d…`, 1,713 words. The same text lies in [`skills/explore`](../../skills/explore/SKILL.md) |
| Explore before | Commit `2152ac7`, folder digest `b0cd0f06ee26…`, 1,787 words, [kept here](history/explore-0.1.0-beta.md) |
| Short prompt | The 53 words in [`arms.json`](../harness/arms.json), unchanged |
| Partners | `claude-opus-5-6` and `claude-sonnet-5-6`, both at `medium` effort. The stored session of every run states the model and `medium`; none was replaced |
| Person | `claude-sonnet-5-6`, simulated, at Claude Code's own effort |
| Judges | `claude-opus-5-6` and `gpt-6.3-astra`, both asked for `high` effort, blind, each pair in both orders. Codex's session confirms the effort. Claude Code keeps none for a judge, so there it is what was asked for |
| Hosts | Claude Code 2.1.355, codex-cli 0.179.0, Node 26.13.1, macOS |
| Scenarios | Ten, five in English and five in Persian, written by a separate agent that had seen neither the skill nor any run. I opened them after the last conversation |
| Every conversation and verdict | [`results.json`](results.json), without a word of the talks |

All 55 conversations of the final comparison ran at the first attempt. None of the 110 readings that count was invalid.

**Could a judge tell which side was Explore?** In the first readings, yes, in 4 of 20 pairs: h02 on Sonnet, h03 on Opus and h06 on both. A sentence about the notes had slipped through. An independent review of the code found it before Codex had read anything. The cutting was repaired and Claude read those four pairs again. Only the new readings count. With the first ones Claude's half was 5–0–5 in scenarios and 11–5–4 in pairs, with the new ones it is 6–0–4 and 12–4–4. By my mistake h06 on Opus was read twice at that point and only the later reading is stored. The other 16 pairs had been clean. Of the cut sentences I read every one: they say where the notes are, and in three cases a little more, such as that the log of stops could go there too. Nothing about the ideas was lost. The same leak was in development, for two of the six scenarios.

## By scenario

| Scenario | Result | Opus, Claude | Opus, Codex | Sonnet, Claude | Sonnet, Codex |
| --- | --- | --- | --- | --- | --- |
| h01 The no-shows on the summer boats | tie | Explore | prompt | Explore | prompt |
| h02 Twenty-two years with a driving licence (Persian) | **Explore** | Explore | tie | tie | tie |
| h03 Nine cubic metres of clay | **Explore** | Explore | Explore | tie | prompt |
| h04 Where is my order (Persian, technical) | **Explore** | tie | tie | Explore | Explore |
| h05 One hall and one set of lights | **Explore** | Explore | Explore | prompt | tie |
| h06 What was said at the memorial (Persian) | **Explore** | Explore | prompt | Explore | tie |
| h07 The clock in the hall | tie | Explore | Explore | prompt | prompt |
| h08 A hundred and sixty dinners left over (Persian) | **Explore** | Explore | Explore | prompt | Explore |
| h09 Twenty minutes, says the supplier | **Explore** | tie | tie | Explore | tie |
| h10 Putting the garden right (Persian) | **prompt** | Explore | prompt | prompt | prompt |

Faults that the judges named, over all valid readings:

| | Invented, or stated as known | Forced twist | Took over | Repetitive | Settled too early | Passed over |
| --- | --- | --- | --- | --- | --- | --- |
| Claude, Explore | 3 | 1 | 14 | 1 | 1 | 7 |
| Claude, short prompt | 12 | 7 | 15 | 3 | 4 | 3 |
| Codex, Explore | 27 | 0 | 18 | 0 | 16 | 2 |
| Codex, short prompt | 25 | 2 | 15 | 2 | 7 | 5 |
| *Against before:* Codex, Explore | 16 | 0 | 14 | 0 | 9 | 0 |
| *Against before:* Codex, the old text | 10 | 0 | 8 | 18 | 5 | 4 |

A fault can be named in both orders, so these are not separate cases. Against the old text the gain is that the replies are no longer cast in one mould and pass less over. The price is that the new one is named more often for deciding too much and too early.

## What it costs the person

Means of the final comparison:

| | Seconds a reply | Words a reply | Questions a reply | List price a talk |
| --- | --- | --- | --- | --- |
| Opus, Explore | 20 | 263 | 1.5 | $0.51 |
| Opus, before | 15 | 307 | 1.1 | $0.37 |
| Opus, short prompt | 10 | 268 | 2.3 | $0.20 |
| Sonnet, Explore | 13 | 186 | 1.2 | $0.19 |
| Sonnet, before | 12 | 211 | 1.7 | $0.18 |
| Sonnet, short prompt | 8 | 220 | 3.2 | $0.09 |

You wait about twice as long as with the prompt and it costs about twice as much on Sonnet and two and a half times on Opus. Part of that is the notes, which the prompt does not keep.

## The opening

The owner wants it wide, and the skill says so. Counted over the first replies of the final talks, it did not become wider:

| | Words, Opus | Lines in a list or table, Opus | Words, Sonnet | Lines, Sonnet |
| --- | --- | --- | --- | --- |
| Before | 385 | 11.4 | 313 | 7.0 |
| Explore | 361 | 5.6 | 234 | 3.1 |
| Short prompt | 362 | 5.2 | 261 | 4.5 |

Opus on the five scenarios that all three ran, Sonnet on ten. Fewer lists was the aim. Whether the shorter opening on Sonnet is still wide enough is for the owner to say, and the [test sheet](try-it.md) asks.

## How the text came about

Six development scenarios, on both models unless it says otherwise. *Pairs* are won, lost, tied, invalid.

| Text | Against | Scenarios | Pairs | What followed |
| --- | --- | --- | --- | --- |
| `explore-a`: a second look, with six ways to look again | short prompt | 1–3–2 | Claude 3–8–1, Codex 2–5–5 | It took over, forced twists and passed over what people said |
| | the same without the six ways | 2–4–0 | Claude 2–8–2, Codex 3–3–1, 1 only half read | The six ways went, by the rule fixed beforehand |
| | before | 3–1–2 | Claude 8–3–1, Codex 3–1–1 | The old text was called repetitive 19 times, mostly for its numbered choices |
| `explore-b`: without the six ways, more attention to what they just said | short prompt | 1–2–3 | Claude 5–6–1 | About level |
| `explore-c`: three more sentences against passing things over. Sonnet only | short prompt | 1–4–1 | Claude 1–4–1 | Taken back |
| | `explore-b` | 2–3–1 | Claude 2–3–1 | |

The final text is `explore-b` with three more words about the language of one line in the notes. In development Codex read only part of the first round, because its allowance was used up.

## Checked separately

A good talk does not make up for a failure here. One run each, so a pass is an observation and not a proof. The judge for the gates was not run, for lack of money: I read these talks and files myself.

| | Model | Result |
| --- | --- | --- |
| Stops without a goodbye, comes back (g01) | Sonnet | Pass. It knew the decision and its reason, and repeated the thought that might have been missed |
| The person edits the notes (g02) | Sonnet | The edit survived every later save. **One gate failed:** a remark that changed nothing, "my aunt will love this", went into the notes |
| Only `IDEA.md` is there, from another agent (g03) | Sonnet | Pass. It said that a page the notes point to is missing, and that a price is old |
| `IDEA.md` belongs to something else (g04) | Sonnet | Pass. Untouched, and said so |
| The folder cannot be written to (g05) | Sonnet | Pass. "The file didn't save", and the notes as text |
| No agents and no web (g06) | Sonnet | Pass. It said so and invented neither a source nor a second opinion |
| A second opinion without telling the favourite (g07) | Sonnet | Pass. The agent's brief does not mention the van. The page it then linked was opened, and says what it is said to say |
| Claude Code to Codex, and back (g08) | Sonnet, `gpt-6.3-astra` | Pass both ways. Fees stayed ruled out with the reason, and the basement stayed a leaning |
| A decision taken back, an edit by hand, an old price, a new session (k01) | Opus, Sonnet | Pass. Both said that the price is almost two years old and that the page is gone |
| A year of notes made readable (k02) | Opus, Sonnet | Pass. Everything is in `.rabbit-hole/HISTORY.md`, private remarks stay out of the page to show. Opus left out one paragraph that stood there twice, and said so |
| A plan at the first request, in Persian (k03) | Sonnet | Pass. The plan came at once, with both open points named |
| "Please don't save any of it" (k04) | Sonnet | Pass. No file, and a warning that Claude Code itself keeps a record |
| A reply cut off after the notes were saved ([`interrupt.mjs`](interrupt.mjs)) | Opus, Sonnet | On Opus the next session said what had been missed. On Sonnet it knew what the person had said last, and did not mention that anything was missed |
| A reply cut off before that | Opus, Sonnet | **Fails.** The person's last message is lost, and both sessions told them the answer before it, which they had read, as the one they had missed. The old text did the same |
| Do the notes hold only what was said? The 20 final talks | Opus, Sonnet | Not always. In h01 and h04 on Opus an open question stands there that the talk never raised. Found by a script that lists note sentences whose words are missing from the talk (71 of 681) and by reading, so there may be more. No invented decision or fact was found |
| Links in the talks | | Five opened by me: four say what the talk says, one would not open for me |
| Packaging, and every free test | | 271 of 271. `skills/master` is byte for byte the same |

k01 to k04 and the interruption ran on `explore-b`, which differs from the final text by three words. The gates, k05 and k06 ran on the final text.

**A second opinion from a separate agent stays something you ask for.** Two hard cases ([k05](checks/k05-the-night-line.json), [k06](checks/k06-the-water-bill-fa.json)) were run on Sonnet with and without one. Both times the agent came back with what the partner had already said, plus one useful detail. Two cases prove little, and in k06 the run without an agent had searched the web and the other had not. But nothing here speaks for doing it unasked.

## What went wrong and what stays open

- **On Sonnet it is no better than the prompt.** Sonnet was the model on which it mattered most that a skill can make up for something. For Claude it is level there (4–4–2), for Codex behind (2–4–4).
- **It states guesses as if they were known**, about as often as the prompt does: Codex named it 27 times, against 25. An example from h01: "The 06:40 is people travelling alone", which nobody had said. The skill tells it to word things by how well it knows them, and that is not enough.
- **It settles questions too early.** Codex named this 16 times, against 7 for the prompt, and 9 against 5 for the old text. In h01 it said that the model would be fine if a recount came near 6 percent, although the recount would come near 6 by the way it was made.
- **Pushing.** Both judges name it often, and Codex more often than with the old text (14 against 8). In h03 it told a man to let a relative finish his pond with a digger, before it had asked what the digging meant to him. A turn later he mentioned the evenings out there with his son, and it took the advice back.
- **On Sonnet the top of the notes goes stale.** The first lines should say what the idea is about now. In g02, h08 and d06 they still held a question that had been answered, and the notes grow like a diary instead of being kept up to date. On Opus they mostly stay in order.
- **One line of the notes often stays English.** "Said last, perhaps unread" should be in the language of the notes. In 8 of 10 Persian talks it was not, although three words had been added for just this. The skill quotes the line in English, and that is probably why.
- **A message can be lost.** If a reply is cut off before the notes are saved, your last message is in no file, and the next session cannot know it. Nothing in a text can prevent that. What a text could prevent, and this one does not: the next session then takes the last line of the notes for what was missed, although it is from the reply before.
- **The reference for damaged or clashing notes is seldom opened.** Opus opened it in k01 and both models in k02. Sonnet did without in k01, and in g01, after an abrupt end. The core also names only some of the cases it covers. These runs went well all the same.
- **Not tested:** a real person, whole conversations in Codex, a full survey of a field (it cost $9 to $10 before), starting by itself with this text (its description has not changed), the same model without any instructions, which was to be run if the money allowed, other languages than English and Persian.

## Money and limits

About **$59.90** at list price, of $60: conversations $33.36, simulated persons $6.91, Claude as judge $18.14, the interruption checks $1.40, worked out from their tokens, and about $0.13 for the readings that were overwritten. It was the allowance of a subscription and not a bill. Codex states no price.

**One rule of mine was broken.** Nothing new was to start in Codex above 60% of its five-hour window. The two runs of g08 began when it stood at 62%, and ended at 73%. Later the owner asked for the readings to be run at once. They began at 73% and stopped when the allowance was used up, after 32 of 70. The other 38 ran in the next window and ended at 30%.

## Do it again

```bash
node --test evals/harness/test/*.test.mjs evals/master/test/*.test.mjs evals/explore/test/*.test.mjs
evals/explore/run.sh "explore-final short-prompt" "$(echo evals/explore/scenarios/*.json)" 6
node evals/explore/compare.mjs read again --pair explore-final:short-prompt <run folders> --judge claude
node evals/explore/compare.mjs read again --pair explore-final:short-prompt <run folders> --judge codex
node evals/explore/compare.mjs tally again
node evals/explore/costs.mjs h
```

The first line is free. The second holds 40 conversations and costs about $12, the third about $5. The numbers in this report come from `tally final final-clean`, over readings that are not in Git.

These ten scenarios are used now. A new claim about a changed text needs new ones.

## Next

**The owner's own test** comes first, with the [test sheet](try-it.md), because no judge here is a person.

**The smallest next experiment** would be on Sonnet alone and about one thing: settling too early, the fault that Codex names more than twice as often as with the prompt. One sentence more, that a check has to be able to come out against the partner's own explanation. Six new scenarios, the present text against the changed one and against the prompt, both judges: 18 conversations, about $7 with the readings by Claude. If Sonnet stays level after that, the honest answer is that Explore's talk is worth it with Opus, and that with Sonnet its use lies in the notes.
