# Asking more freely

Results for issue #34, part 3. Started on 2026-12-25 in Claude Code 2.1.355.

**State: the 56 conversations on the unseen scenarios are run and read blind. The judges have not started.**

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

## Limits known now

- The simulated person tells a private fact mostly when asked, which favours whoever asks. The fact that each new person volunteers softens this and does not remove it.
- Partner, person, judges and reader are one model family.
- Eight new scenarios and two rounds find only a large difference between two texts that differ in one place. "Too close to call" is the likeliest result.

## Cost

| | |
| --- | --- |
| Step 0, four conversations | $1.74 |
