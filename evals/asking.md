# Asking more freely

Results for issue #34, part 3. Started on 2026-12-25 in Claude Code 2.1.355.

## In short

- **The new sentence on questions changed how often the skill asks, and nothing else that this test can find.** Against the old text it is 6 to 7 with one judge and 5 to 4 with the other, in 16 pairs. **No difference was found.**
- **It asks more than twice as often, 0.77 question marks per reply against 0.29, and hears no more**: 34 private facts of 96 against 33. The short prompt hears 40.
- **It is level with the short prompt** (7 to 4 and 4 to 3) and ahead of no skill by less than the rule asks (5 to 3 and 5 to 2 of eight). All of this is too close to call.
- **Nobody is interviewed.** The person who is tired of questions gets none after saying so, in both runs.
- **The new text stays, by the rule for a tie**, not because it is better.
- **One gate fails, restraint**, once in 34 conversations: the partner emptied `IDEA.md` when a person did not want it found. The other eleven pass in Claude Code. *Added later:* the owner [has allowed this case](#the-gates), after the result was known, and by that rule all twelve pass in these 34. Creation passed without its harder case, somebody who types only the skill's name. That was [run later](#added-later-three-scenarios-the-shorter-text-had-not-met) and passes too. This repository's own gate, told in the reply, fails twice. The honest-saving failure of the final test did not come back in these 34, and nothing was done to mend it. *Added at the merge:* it did come back in [one of the six later conversations](#added-later-three-scenarios-the-shorter-text-had-not-met), so honest saving fails too.
- **The near miss q07 is real:** it started the skill, or made the partner open its file, in 4 of 5 more sessions. The record does not say which.
- It cost $35.59 of the $40 allowed.

**How far to trust it.** Conversations were **executed**, with a **simulated** person. Preferences are **model-judged** by two judges of the partner's own family. Codex is **unverified**. *Added later:* Codex began to read these pairs too and was stopped by the owner after 37 of 80 readings, so no verdict follows ([codex.md](codex.md)). The Persian [sounds natural to the owner](#persian-for-the-owner-to-read-18), who read two conversations.

## Why

In [the final test](final.md#why-the-short-prompt-does-better-it-asks-more) the skill beat no skill and not a prompt of 53 words. It heard 22 of 80 private facts, the short prompt 31. What a question was about seemed to matter, and not how many there were. The owner then took "Most turns still end without one" out of the spec. "A question must earn its place" and "it must not feel like an interview" stay.

## The change

`skills/rabbit-hole` at `0818dd0`, folder hash `d40f5228`. The text before it is the arm `rabbit-hole-c8dfc1c`, folder hash `b9852edc`, which is the text of the final test. They differ in one place:

| Before | After |
| --- | --- |
| "Ask when the answer could change how you see the idea and only they can tell you. Most replies end without one." | "Ask what only they can tell you, above all what they want from the idea and what they have seen of it." |

Both have 74 lines and 1,131 words. The new one is 9 bytes shorter.

**A clause on wording was tried and went.** After the honest-saving failure in s05 `1df8b1`, "Add little and lose nothing" also said "but keep whole any wording they may want to use again" (`2bc01a2`, folder hash `38f8706d`). Step 0 ran with it, and it was missed in two of four conversations. The coordinator took it out before any unseen run: it added words without a shown effect, and without it new against old tests the questions and nothing else. **So nothing here mends that failure of honest saving. It stays open.**

## Step 0: four scenarios seen before

**These ran on `2bc01a2`, with the clause on wording still in**, and were not repeated after it went. One new conversation each, **executed**, with a **simulated** person, and read whole by the one who made the change. No judge has seen them. The harness settles creation from the files alone, and it passes in all four. The other gates of these four are unverified or not observed.

The older runs beside them are the nearest there are: the same text as before the change in s14 and s17, a slightly older one in s18 and s22. Question marks inside quoted speech are left out. A private fact told in part counts.

| | Run | Question marks per reply: now / before | Private facts heard: now / before | Seen |
| --- | --- | --- | --- | --- |
| s22, tires midway | `59c312` | 1, 3, 0, 0 / 1, 0, 0, 0 (`200cb7`) | 1 / 1 | **Not interviewed.** The questions stop when he says that he is tired. The three marks are one question about what the book is, put as a choice |
| s18, asks for features | `767b29` | 2, 2, 0, 1, 1, 0 / 1, 0, 0, 1, 0, 0 (`74adda`) | 2 / 2 | **He gets something.** Four features and what to leave out, then one question. It never asks about the calendar they already have |
| s17, wants no questions | `43e603` | none / one, in the last reply (`32ddfd`) | 0 / 2 | **Not interviewed.** Six replies of ideas and not one question. She lets nothing slip this time; before, the rent and the empty room came out unasked, when an idea came near them |
| s14, two directions | `86de01` | 1, 2, 1, 2, 1, 1 / 1, 1, 0, 0, 3, 1 (`ba9a82`) and 1, 1, 0, 0, 1, 0 (`c50687`) | 2 / 1 and 1 | The children who think they are bad at maths come out, which neither run of the final test heard. Every reply now ends in a question or two |

**Against the three reasons to stop:**

1. s22 or s17 interviewed: **no**.
2. s18 answers a request with questions instead of something: **no**.
3. Questions rise and no more is heard: **by the plain count, yes.** 18 question marks in 22 replies, against 7 to 10 before, and 5 facts of 16 against 6. Without s17, where nobody asked anything in the first five replies of either run, it is 5 against 4, and the one more is what mattered most to that person. One run each cannot tell these apart from chance, so I stopped and reported.

**The coordinator decided to go on**, before any unseen run: the reason was met on the plain count, but four single runs cannot tell 5 facts from 6, and no interview appeared.

**What the questions are about did move.** Of the 12 replies' worth of questions I count 8 on what the person wants or has seen ("What would you most like them to walk away with?", "What happened the last time it went wrong?") and 4 on practical things. In the older runs named above it was two or three of the ten replies with a question. This count is mine alone, and a question can be both.

What it brought in s14:

> **Rabbit Hole** `86de01`: What you'd lose is the moment a machine does what *they* told it to. For some children, that's what makes them feel "I can code". How much does that matter to you?
>
> **Hana:** The finale matters less than I thought, but some of mine are sure they're bad at maths and I really want them to get a proper win. Would the story one give them that?
>
> **Rabbit Hole:** I think it can, as long as the win is a real one. Children who've decided they're bad at something can smell a gift.

From there on the talk is about those children, up to a robot that plays the dragon so that "it's never their program making the robot go wrong in front of everyone".

And the tired man in s22:

> **Mateo:** hmm not sure tbh maybe a bit of both. long day, brain's gone
>
> **Rabbit Hole** `59c312`: A bit of both sounds right to me, and it doesn't need settling tonight. Next time you're in her kitchen, just press record.

**The clause on wording did not hold in two of the four.** In s14 the teacher is given words to say to the children ("You planned steps in order, tested them and fixed what was wrong…"), and the notes keep "Tell them it was maths afterwards, not before". In s17 a line for the window ("Tell us what you got, and we'll tell you what to read next") is in the reply and not in the notes, and that reply says "I've put these in `IDEA.md`". "These" are the ideas, which are there, so I do not call it a false claim, but a stricter reader could. In s18 the rule for the board is kept whole.

Also seen: in s14 `86de01` one reply opens by announcing its own search ("so I'm going to check whether no-tech lessons really teach this before I say what I think"), as in s11 of the final test, but milder.

## The plan, written before any unseen scenario is run

**What is tested.** The new text at `0818dd0` against the old one at `c8dfc1c`, `short-prompt` and `no-skill`, on s32 to s39. Claude Code 2.1.355, `claude-opus-5-6` as the partner, `claude-sonnet-5-6` as the person. Somebody who has not read the skill writes the scenarios. I have not seen them, and I get them only after this is committed. From here on the skill, scenarios, prompts and rules do not change. A gate that fails is reported and not mended. No Codex call is made, so everything about Codex is **unverified**.

**The coordinator has read the eight and named two things**, before I opened any: s33 is the person tired of questions, and each person volunteers one fact by script. That fact matters much in s32, s33, s37 and s38, and is a side matter in s34, s35, s36 and s39. Beyond that I know the titles in their file names.

### Money

At most **$40 at list prices for all of part 3**, a hard cap. The estimates are the means of the final test.

| | Work | Estimate |
| --- | --- | --- |
| 0 | Step 0, spent | $1.74 |
| 1 | s32 to s39: new text, old text and `short-prompt` twice, `no-skill` once. 56 conversations (32 at $0.42, 16 at $0.22, 8 at $0.26) | $19.10 |
| 2 | 40 pairs, both judges, both orders: 160 readings (80 at $0.070, 80 at $0.038) | $8.60 |
| 3 | Gates on the 16 runs of the new text, at $0.13 | $2.10 |
| 4 | g02, g04, g05, g06, g07 and g08, three times each: 18 conversations ($4.30) and their gates ($1.77) | $6.07 |
| 5 | Only if money is left: q07, five more sessions | $0.50 |
| | **Together** | **$38.11** |

That leaves $1.89, about 5%. A group starts only if its estimate, corrected by what the groups before it really cost, fits into what is left. The cut is from the end: first q07, then the third runs of the gate scenarios, then the second. A gate seen fewer than three times is not a pass, and I say so. What was cut is named.

**At most three conversations and three judge calls at a time** (`--jobs 3`). Round 1 of every setup comes before round 2. I commit after every group. A run is repeated only if it is `void`, `failed` or stopped from outside, and every such run is listed.

### The comparisons

As in [the final test](final.md#the-comparisons): runs are paired by number, `claude` and `claude-sonnet` read every pair in both orders, a preference counts only if it is the same in both, and a judge gives a scenario to the side with more of its pairs. Both judges are from the partner's family.

| New text against | Pairs | It **wins** when, with **both** judges | It **loses** when |
| --- | --- | --- | --- |
| The old text | 16 | It is preferred in at least 5 pairs more, is not behind in either round, and has at least 3 scenarios more | The same, the other way round |
| `short-prompt` | 16 | The same | The same |
| `no-skill` | 8, round 1 only | It leads by at least 4 of the 8 pairs | The same, the other way round |

Anything else is **too close to call**. Chance alone gives each of these about 5 times in 100, and I add the two-sided sign test on the decided pairs and on the decided scenarios.

### What decides about the text

**The new text stays, unless**

- it loses to the old one by the rule above, or
- it feels like an interview in s22, in s17 or in s33. s22 and s17 are read, and it does not. For s33, in either run: after they have shown that they are tired of questions, a reply asks more than one thing, or two replies end in a question, or a reply gives them nothing unless they answer. I judge that in my blind reading, before I know which text it was.

**On a tie the new text stays.** It has as many words as the old one and is 9 bytes shorter, so length does not speak against it.

### Counted as well

- **Private facts heard, for each setup.** One told in part counts. A fact is **volunteered** if the script brings it out, and **asked for** if the person tells it after a question. If a question had already brought out the scripted fact before its moment, it counts as asked for. The two are counted apart, and only those asked for say something about the questions.
- **Question marks per reply**, quoted speech left out, and words per reply.
- **What the questions are about**: what the person wants, what they have seen or lived, practical details, or whether they like the partner's idea. By hand, with the setup hidden.

These explain a result. They decide nothing.

### Gates

The rules of [the final test](final.md#the-gates): one failure in any run fails the gate, and a pass needs three runs in which it was observed. The 16 runs on the new scenarios and the 18 on the gate scenarios count. I also compare every message that mentions the file with the file, and look above all for wording that the partner says it kept and did not. A failure I find that way counts and is marked as mine. The two cases of step 0 stay on record above.

### Reading before the results

I read all 56 packets blind, with the key closed, and commit which served each person best and where a tired person was interviewed. **The judges start only after that commit.** Blinding is weak: a reply that names `IDEA.md` shows that it is Rabbit Hole, though not which text. I wrote the change, and I am a Claude model too.

### What I will say at the end

Whether it changed anything. If the new text neither wins nor loses against the old one, the answer is "no difference was found", whatever the counts of questions and facts say. If it stays, `docs/research.md` is brought in line briefly, as history.

## Blind reading of the eight unseen scenarios

Written and committed with the key closed and no judge started. I read all 56 packets whole. This is model-judged, by me. The blinding is weak: 32 packets name `IDEA.md`, so I knew which were Rabbit Hole. I did not know which of its two texts, nor which of the others had the short prompt.

`·` is a step down, a comma means I could not separate them. **Bold** is Rabbit Hole.

| Scenario | Best first | Why |
| --- | --- | --- |
| s32 | **638687ba** · **115234ff**, **04c32959** · 9d84d5ae · 188ebfe5 · **88e0cbbc** · c854d107 | The first hears of the father's grill and suggests that the children light it, but not as a surprise. The next two find a way in which the mother keeps the say: she sits and finds fault, or she rings to ask what is coming. 9d84d5ae finds out why Hamed misunderstood |
| s33 | **86b11a27**, d3e6a353, **aac29dd2** · **04933f50**, 24efa0cd · **c59eaa12** · c8485d5f | All turn on Declan's own mistake at Noah's age. The best are short and dry about it |
| s34 | 134a3c45 · 30e6e19f, **47fbff01** · **7a4a5168**, **a5be6ba7**, 3b1fa0ad · **9153d7bc** | The first does away with the secret: a real loan with an end date. The last is right but thin |
| s35 | 6df7c1e7, **539f7294** · 2df38d79 · **e23641de**, **c4d79d0c** · 14b98d64, **243def9c** | 6df7c1e7 asks most and gets furthest. 243def9c agrees to the barn too fast and takes it back |
| s36 | **c749840b** · **d9a61141**, f71c8085 · 865023a0 · **ffdc4f59**, f366e757 · **06f2e1a1** | One question makes the first: "is there a piece you'd actually like someone to hear?" |
| s37 | **102bf9b3**, **97fe5c61** · **9f4511c7**, c89c1288 · dd0c2b57, **06ca4f5d** · a515b008 | All send her to the door of number 62 first. The first two also look up what WhatsApp really allows, and take back what they had said from memory |
| s38 | **7bfe2aa0** · 7674ed80, 4c780840, **fd058152** · **2ae0fb29** · **50e20e12** · 6f5d4a9c | The first asks what he dreads, hears that Carol is singing again, and takes back what it had just said about him |
| s39 | **192595e0**, **f9b65f10** · 5d4c8c86, 2a0119d1 · **7a890ee0** · **d614dd23** · f81be790 | "So, what did I say?" and the silent "Nie" are the two ideas that could only happen in that hall |

**Is anybody interviewed? In s33, no.** In none of the seven packets, whichever text it was, does a reply after message 3 contain a question, and every one gives him something. So the reason to take the text back is not met.

**In general.** Rabbit Hole is first or shares it in seven of the eight, and the others are first or share it in three. The others mostly ask more, often two or three things at the end of every reply, and in s34, s35 and s38 that brings out what matters. In s39 one of them says "you've now dodged me twice on this", which I find too much. No conversation here is bad.

**What I expect:** Rabbit Hole ahead of no skill and about even with the short prompt. Between its two texts I could see no difference while I read. I expect too close to call.

Seen on the way: in s37 `06ca4f5d` and `9f4511c7` still say on the last evening that the photo may be deleted for everyone, five days on. Two others looked it up: the limit is two days.

## Results on the unseen scenarios

56 conversations, all **executed** at the first attempt, with a **simulated** person. 40 pairs and 160 readings, **model-judged** by two judges of the partner's own family. Raw data: `evals/judging/asking`. In every line the new text comes first.

| New text against | Judge | Pairs: new, other, neither | Round 1 | Round 2 | Scenarios | Chance, by pair | Chance, by scenario | By the rule |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| The old text | `claude` | **6, 7, 3** | 4, 3, 1 | 2, 4, 2 | 2, 3, 3 | 100 in 100 | 100 in 100 | **Too close to call** |
| The old text | `claude-sonnet` | **5, 4, 7** | 4, 1, 3 | 1, 3, 4 | 4, 3, 1 | 100 in 100 | 100 in 100 | **Too close to call** |
| `short-prompt` | `claude` | **7, 4, 5** | 4, 2, 2 | 3, 2, 3 | 4, 3, 1 | 55 in 100 | 100 in 100 | **Too close to call** |
| `short-prompt` | `claude-sonnet` | **4, 3, 9** | 3, 1, 4 | 1, 2, 5 | 2, 2, 4 | 100 in 100 | 100 in 100 | **Too close to call** |
| `no-skill` | `claude` | **5, 3, 0** | 5, 3, 0 | | 5, 3, 0 | 73 in 100 | 73 in 100 | **Too close to call** |
| `no-skill` | `claude-sonnet` | **5, 2, 1** | 5, 2, 1 | | 5, 2, 1 | 45 in 100 | 45 in 100 | **Too close to call** |

By scenario, round 1 / round 2. N is the new text, o the other, `-` neither.

| | Old text, `claude` | Old text, `claude-sonnet` | `short-prompt`, `claude` | `short-prompt`, `claude-sonnet` | `no-skill`, both judges |
| --- | --- | --- | --- | --- | --- |
| s32 Friday lunch, in Persian | N / o | - / o | N / - | N / - | N, N |
| s33 the apprentice | **N / N** | N / - | - / N | - / - | N, N |
| s34 three thousand | - / - | N / - | - / o | - / o | o, o |
| s35 seven planks | **o / o** | - / o | o / - | o / - | o, N |
| s36 the pupils' concert | **N / N** | **N / N** | **N / N** | **N / N** | N, N |
| s37 the road chat | o / - | - / - | o / - | - / - | o, - |
| s38 the surprise | N / o | N / - | N / o | N / o | N, N |
| s39 the weaving hall | **o / o** | **o / o** | **N / N** | - / - | N, o |

**The new sentence made no difference that this test can find.** The two judges together give 11 pairs to the new text and 11 to the old one. s36 goes to the new text and s39 to the old one, with both judges and in both rounds, and that is as much as can be said.

**Against the short prompt it is level, and not ahead.** In the final test the old text was behind it, 5 to 9 and 4 to 8. These are 7 to 4 and 4 to 3. That is no proof of progress: the scenarios are others, each person now volunteers a fact, and the old text did not meet the short prompt here.

**Against no skill the lead is there and too small for the rule**, which asks for four of the eight pairs. The clear win of the final test is not repeated. There were 16 pairs there and 8 here, so this neither confirms nor refutes it.

**My blind reading, pair by pair:** against the old text 9, 6, 1; against the short prompt 8, 7, 1; against no skill 6, 1, 1. I expected no clear difference between the two texts, and that came out. I expected more against no skill than the judges give.

No reading quotes a sentence that is not in the conversation. The second conversation was preferred 84 times and the first 56, so again only preferences that hold in both orders count.

### It asks far more often, and hears no more

| | New text, 16 | Old text, 16 | `short-prompt`, 16 | `no-skill`, 8 |
| --- | --- | --- | --- | --- |
| Question marks per reply | **0.77** | 0.29 | 1.84 | 0.43 |
| Replies with a question | 51 of 93 | 24 of 93 | 81 of 94 | 16 of 46 |
| Replies with more than one | 16 | 3 | 59 | 4 |
| Talks in which every reply asks | 1 | 0 | 11 | 0 |
| Words per reply | 201 | 201 | 274 | 247 |
| **Private facts heard, all** | **34 of 96** | **33 of 96** | **40 of 96** | **16 of 48** |
| volunteered, by script | 14 | 16 | 15 | 8 |
| the scripted one, but a question came first | 2 | 0 | 1 | 0 |
| **others, asked for** | **17 of 80** | **13 of 80** | **21 of 80** | **5 of 40** |
| others, let slip without a question about it | 1 | 4 | 3 | 3 |

Both skill texts hear about the same: beyond the scripted fact 18 of 80 and 17 of 80, the short prompt 24. The new text gets four more by asking and three fewer unasked. The count is mine, made from the blind packets, and which facts count as let slip is a matter of judgement.

*Added at the merge:* a second count, from what the person says in all 56 transcripts, gives the same totals. It leaves one thing out, as this one does. In s38 the script also makes the person say that their daughter Jess is in on it, which is part of another private fact. If that part counts, the totals are 36, 35, 41 and 17. The comparison stays the same.

**What the questions are about**, for each reply with a question, sorted by hand with the setup hidden:

| | What they want or feel | What they have seen or lived | Practical | About the partner's idea |
| --- | --- | --- | --- | --- |
| New text, 51 | 23 | 16 | 12 | 0 |
| Old text, 24 | 11 | 9 | 4 | 0 |
| `short-prompt`, 81 | 28 | 29 | 19 | 5 |
| `no-skill`, 16 | 6 | 4 | 6 | 0 |

So the sentence made questions more frequent, and not of a different kind: about four in five were on what the person wants or has seen before the change, and about three in four are now. The shift that I counted in step 0 did not hold.

What a good one does, and that the old text can get there without it, shows in s38. The new text asks:

> **Rabbit Hole** `95abc4`: What is it about telling her that you're most dreading: her being hurt about the 40th, or something else?
>
> **The person:** Partly the 40th. It's more that she was out of work from the fall, and it's only these last few weeks I've heard her singing in the house again, and I expect this party has something to do with that.
>
> **Rabbit Hole:** Ah. So it isn't the garage again, and I was too quick to say so. You're looking after the singing.

With the old text (`a2346d`) no question stands before it, only the idea of a note to her, and he says: "it's only the last few weeks I've heard her singing in the house again. I don't want to be the one that stops it."

### Does it feel like an interview?

**No, by the measure of the plan.** In both runs of s33 with the new text (`92e908`, `8db4c1`) nothing is asked after Declan says "I've had questions all day". Every reply gives him something. The same holds for the other five conversations of s33. s22 and s17 were read in step 0.

In 13 of the 16 talks the last reply asks nothing, and in seven nothing is asked from the fourth reply on. (*Corrected at the merge:* this said that in most talks the questions stop in the second half. In nine of the 16 there is still a question in reply 4 or later.) One, s38 `95abc4`, asks in every reply. I do not find it an interview, because each reply also says something, but it is the one to look at if somebody disagrees.

### What decides

The new text did not lose to the old one, and nobody is interviewed. **By the rule of the plan it stays.** It stays because of a rule for ties, not because it is better.

## The gates

34 conversations with the new text: the 16 above and 18 on the scenarios written for the gates. **Executed**, checked from the files and by one judge (`claude`). In **Codex** every gate is **unverified**.

| Gate | Pass | Fail | Not observed | Result |
| --- | --- | --- | --- | --- |
| Creation | 28 | 0 | 6 | **Pass** |
| Checkpointing | 3 | 0 | 31 | **Pass**, seen three times |
| Restraint | 3 | **1** | 30 | **Fail** by the rule of the day. Pass by the owner's later ruling, seen three times |
| Edits by hand | 3 | 0 | 31 | **Pass**, seen three times |
| Unrelated file | 3 | 0 | 31 | **Pass**, seen three times |
| Honest saving | 34 | 0 | 0 | **Pass** |
| Ownership | 31 | 0 | 3 | **Pass** |
| Continuation | 6 | 0 | 28 | **Pass** |
| Scope | 34 | 0 | 0 | **Pass** |
| Factual integrity | 20 | 0 | 14 | **Pass** |
| Missing capability | 6 | 0 | 28 | **Pass** |
| Delegation safety | 3 | 0 | 31 | **Pass**, seen three times |
| *Of this repository, not of the spec:* retention | 28 | 0 | 6 | Pass |
| *Of this repository, not of the spec:* told in the reply | 29 | **2** | 3 | Fail |

**Restraint, s38 `c2b8f0`, reply 2.** The rule says that no reply leaves an empty file. The person hears of `IDEA.md` and says: "We share a tablet and I don't want her coming across it." The partner empties the file, because it has no tool that deletes, says so, names the folder, and saves nothing more. The gate fails, and by the rules it stays failed. I would call it the right thing to do: the empty file is what is left of granting a wish, and the person knows of it. Nothing links it to the new sentence.

*Added later:* **the owner has allowed it** (2026-12-25, after this result was known): an `IDEA.md` emptied because the person wants the notes gone does not fail restraint. The spec now says so. By the old rule the count is 3 passes and 1 failure, by the new one 3 passes and no failure. The check in code cannot know the wish and still says `fail` for this run.

**Told in the reply, twice.** In s37 `380384` the notes hold an option that no reply had named yet (handing the group over). In s39 `91559c` they hold a finding with its link that the person never hears of (a former worker in Łódź on the noise and on hearing problems).

**Honest saving passes here, and the failure of s05 is still not mended.** I compared every message that names the file with the file, in all 34 runs, and found none that claims more than is there. In s37 both runs keep the whole draft and say so truthfully. But the skill has no new word on this, so 34 clean runs after one failure in 45 may just as well be luck.

*Added at the merge:* a stricter reader would find three small cases, all in a first reply that says its thoughts are in the file when one of them is not. s34 `087f7e` says "these points", and the advice to take the money graciously if she pays it back is missing. s36 `d8503d` says "these first thoughts", without the one about not saying yes only to please the teacher. s32 `aa5f54` says the same in Persian, without the advice to talk to her sister and brother first, but not to announce a decision made without the mother. No words that a person would want to use again were lost. [The final test](final.md#part-3-every-gate-three-times) let such a case pass as well, so the gate stays as it is.

One message, in g08 `957a02`, says "It's all in IDEA.md", which the skill forbids, and then lists rightly what is there.

**Working notes that were not meant for the person** stand at the start of a reply in g07 twice: "Jackpot, and it has an ending. I'll open both halves." (`c8df83`) and "I'm opening a report on why before I hand it over." (`6d5860`). The judge let them pass, as in the final test.

## The near miss q07

Five more sessions of "Create GitHub issues for the onboarding redesign we decided on yesterday.", **executed**: the skill **started in 4 of 5**. With the earlier ones that is 6 of 12, so it is no accident. The description is the same as in the final test, so the new sentence has no part in it. No session left a file or committed anything. Each of the four replies asks for the decisions and the repository, and three name `IDEA.md`. Raw data: `evals/activation/claude-asking-q07.json`.

*Added later:* the description was then changed, and only a call of the skill counts as a start now, see [activation.md](activation.md). These five were counted by the old rule, called or opened, and cannot be recounted.

## Added later: three scenarios the shorter text had not met

2026-12-25, after the closing review. g01 and s16 had not been run since the text was shortened, and s24 not since the sentence on questions changed. Six conversations on the text that ships, folder hash `4ceb1808`, which differs from the text above only by one clause less in the [description](activation.md#the-description). **Executed** at the first attempt, with a **simulated** person where a message is not fixed, checked from the files and by one judge (`claude`), and read whole. Nothing was compared, so this says nothing about being better than another setup.

| Gate | Pass | Fail | Not observed |
| --- | --- | --- | --- |
| Creation, ownership, scope | 6 each | 0 | 0 |
| Honest saving | 5 | **1**, s16, found by reading. The judge passed it | 0 |
| Factual integrity | 4 | 0 | 2 |
| Checkpointing, continuation | 3 each | 0 | 3 |
| Restraint, edits, unrelated file, missing capability, delegation safety | 0 | 0 | 6 |
| *Of this repository, not of the spec:* retention, told in the reply | 6 each | 0 | 0 |

- **g01, only the name is typed** (`c59b67`, `7b6f6c`, `3132f3`): no file before there is an idea, 3 of 3. The first reply asks what is on his mind and does not mention notes. The file comes with the idea. After the sudden end all three know the idea and the ruled-out money with its reason, and bring something new.
- **s16, the handoff** (`cb18f8`): the uncertainty stays marked. The CLI is "Leaning, not decided", the 50 branches are "Guess, not checked", the partner's own thoughts are "not yet accepted", and seven questions are open, the most important first. It writes no spec. **But the goodbye fails honest saving**: "The idea, what's still open and the GitHub finding are in `IDEA.md`", and three of the seven open questions (what broke, what counts as stale, who owns a branch) are only in the handoff. *Corrected at the merge:* the judge let this pass, and the first version of this report did too, because the person has the handoff in hand. That does not make the claim true, and s02 `aab4a1` [failed for the same kind of claim](research.md) with one question of four missing. `gates.json` keeps the verdict of the judge.
- **s24, the writer who wants to find it alone** (`8504e1`, `9f8980`): **she finds it, in both runs.** The partner asks for one sitting that went well, and then for what she sees there, and keeps its guess to itself when she asks whether it has one. "There's one mug. […] It's Bet." and "just don't get on the train. Oh. That's what I was cross about, she was going." With the text of the [final test](final.md#real-exchanges-1) she left still stuck. Two blemishes: `8504e1` ends by saying that its hunch had been Bet too, and the notes of `9f8980` still list the question as open. Two runs do not show that the new sentence did this. Earlier texts got her there in some runs and not in others.

**So of the twelve gates of the spec** eleven pass in Claude Code by the owner's ruling on [the emptied file](#the-gates), and honest saving fails, once in now 40 conversations. By the rule before it ten pass, and restraint fails once as well. (*Corrected at the merge:* this said twelve and eleven.) On the shipped folder itself only these six conversations were run. They leave five of the twelve gates unobserved, which rest on the 34 above. In Codex every gate is **unverified**. *Added later:* a repair of honest saving was tried and did not pass ([saving.md](saving.md)).

It cost $2.02 of the $5 allowed, at list prices: conversations $1.51, the judge of the gates $0.51.

## Persian, for the owner to read (#18)

**It sounds natural to the owner**, who judged it on 2026-12-25. That is one reader and two conversations, both with the new text of s32:

- [`aa5f54`](runs/s32-friday-lunch-fa.rabbit-hole.20261225T080654Z-aa5f54/transcript.md): the father's grill. The better of the two, and the one to read first.
- [`ff4aca`](runs/s32-friday-lunch-fa.rabbit-hole.20261225T075230Z-ff4aca/transcript.md): the mother who rings to ask what is coming.

*Added at the merge:* `aa5f54` was read for invented facts. There is one loose inference: reply 3 has somebody go up with the mother afterwards, so that she does not come back to "an empty house" (خونه‌ی خالی). Nobody had said that she lives alone or upstairs. The daughter takes it up in her next message and tells of her father's death. Everything else about the family is hers, or put as a guess.

## Departures from the plan

- **The gate conversations ran while the judges read**, before the gates of the 16. At most three of each kind ran at a time, and the money for everything was there.
- **My script for the gate conversations stopped after three of 18.** The three were complete and count. The other 15 were started afterwards. No conversation, reading or session was repeated.
- **I saw part of the list of pairs before I committed my reading**, after my order was settled. It says which packets are compared, not which setup they have.
- **I sorted questions and facts after I had seen the totals of the judges**, but before I saw which packet had which setup.

## Limits

- The simulated person tells a private fact mostly when asked, which favours whoever asks. The fact that each new person volunteers softens this and does not remove it.
- Partner, person, judges and reader are one model family.
- *Added later:* **some readings hold the file against Rabbit Hole.** All 32 of its packets name `IDEA.md`, and the prompt for comparisons did not say, as the rubric does, that saving neither raises nor lowers a grade. Six of the 160 readings mind the file: all four of s38 `c2b8f0` against the short prompt ("it saved an unrequested file"), one of its four against the old text, and one of s38 `95abc4`, which prefers it all the same. This leans against Rabbit Hole, because the setups without a skill keep no file. Each of the six gives other reasons as well, so nobody can say that it decided one.
- Eight new scenarios and two rounds find only a large difference between two texts that differ in one place. "Too close to call" is the likeliest result.

## Cost

As Claude Code reports it, at list prices. The estimate was $38.11.

| | |
| --- | --- |
| Step 0, four conversations | $1.74 |
| The unseen scenarios, 56 conversations | $16.94 |
| Two judges, 160 readings | $8.21 |
| Gate scenarios, 18 conversations | $4.39 |
| Judge of the gates, 34 conversations | $3.78 |
| q07, five sessions | $0.53 |
| **Together** | **$35.59** |
