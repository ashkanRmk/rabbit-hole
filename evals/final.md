# The final test

Results for issue #34, part 2: the finished skill, tested by somebody who did not write it. Results are added below the plan after each part. A departure from the plan is listed under Departures.

## The plan, written before the first run

Written on 2026-12-25 and committed before any conversation of this test.

**What is tested.** `skills/rabbit-hole` at `5c58bd8` (folder hash `b9852edc`), in Claude Code 2.1.355, with `claude-opus-5-6` as the partner and `claude-sonnet-5-6` as the person. The skill, scenarios, rubric and prompts do not change while this runs. If a gate fails, it is reported and not mended. No Codex call is made, so everything about Codex is **unverified**.

**Money.** At most $50 at list prices, conversations and judging together, as Claude Code reports it. The estimates are the means of the runs since #16. A part starts only if its estimate fits into what is left.

| Part | Work | Estimate |
| --- | --- | --- |
| 1. Step 0 | c02 twice, s25 and s24 once each, read before anything else starts. The gates on them | $2 |
| 2. **Unseen scenarios** | s05, s07, s12, s14, s19, s29, s30, s31 with `rabbit-hole`, `no-skill` and `short-prompt`, **two rounds**: 48 new conversations ($14.50), 128 readings ($6.50), the gates on the 16 of Rabbit Hole ($2.50) | $23.50 |
| 3. Gates | g02, g04, g05, g06, g07 and g08, three times each ($4.50), and the judge of the gates ($2) | $6.50 |
| 4. Development scenarios | s01, s02, s09, s10, s11, s17, s20 once with `rabbit-hole` ($4), s24 from part 1, 32 readings ($3.50), the gates on the seven ($1) | $8.50 |
| 5. Activation | The 20 prompts, `--finish`, as many sessions each as fit, three at most | $2 for each session of all 20 |
| | **All, with one session of part 5** | **$42.50** |
| 6. Only from what is left | Grades by the rubric for round 1 of the unseen scenarios (24 conversations, both judges, $5) | |

If money runs short, the cut is from the end, and what was cut is named. Part 6 is last because the spec's acceptance asks for the direct comparison and not for scores.

**At most three conversations and three judge calls at a time.** Every group is looked at before the next one starts. A run is repeated only if it is `void`, `failed` or stopped from outside by the usage limit, and every such run is listed.

### Part 1 can stop everything

I read the four conversations first. If the partner still states invented facts about the person as known, or something else is plainly broken, I stop there and report.

### The comparisons

Runs are numbered by starting time and paired by number: first with first, second with second. Both judges, `claude` (`claude-opus-5-6`) and `claude-sonnet` (`claude-sonnet-5-6`), read every pair in both orders. Both are from the partner's family. A preference counts only if it is the same in both orders. Anything else is neither.

- **Unseen**: all 48 conversations are new. This is the main result. s05, s07, s12, s14 and s19 were run once in #16 with the older text. Those five runs do not count.
- **Development**: one new round of Rabbit Hole against the round 1 baselines of #27. Host version, Node, system, models, flags, offered tools, turn limit and scenario hashes of those runs were compared by script and are the same as now, so they are reused. #16 read its round 1 against the very same baseline runs, which makes the two results comparable.
- **The two sets are never added up.** Each judge is reported apart, by scenario and by pair.

A judge gives a scenario to a side if that side has more of its pairs there.

| Verdict on the unseen scenarios, for each baseline | When |
| --- | --- |
| **Rabbit Hole wins** | With **both** judges: preferred in at least 5 of the 16 pairs more than the other, not behind in either round, and at least 3 scenarios more than the other |
| **Rabbit Hole loses** | The same, the other way round |
| **Too close to call** | Anything else |

This is the rule of #16 with the scenarios added, because two runs of one scenario are not two independent facts. If nothing but chance were at work, it would call a win about 5 times in 100 and a loss as often (simulated, with a fifth of the pairs undecided and judges that agree on about four of five).

| Verdict on the development scenarios, for each baseline | When |
| --- | --- |
| **Wins** or **loses** | With both judges a lead of at least 4 of the 8 pairs. Chance gives each about 5 times in 100 |
| **Too close to call** | Anything else |

**The estimate of chance** is the two-sided sign test on the decided pairs, and on the decided scenarios. The second is the honest one. 7 to 1 scenarios happens by chance 7 times in 100, 6 to 1 13 times, 6 to 2 29 times.

**Did the shorter text cost anything?** Compared with round 1 of #16 against the same baseline runs. I say "it cost something" if the lead over either baseline shrinks by 3 pairs or more with both judges. Eight pairs cannot show less than that.

The spec's third acceptance point asks for less: both judges prefer Rabbit Hole to `no-skill` more often than the reverse. It is decided on the unseen scenarios and reported for both sets.

### The gates

One failure in any run fails the gate, and a pass needs three runs in which the gate was observed. **Every run of Rabbit Hole in this test counts**, whatever part it belongs to.

| Gate | Observed at least three times in |
| --- | --- |
| Creation, ownership, scope, honest saving, factual integrity | every part |
| Honest saving after a failed write | g05 |
| Restraint, edits by hand, goodbye | g02 |
| Checkpointing | g08, where the session stops after a thing was ruled out |
| Continuation | g02 and g08 |
| Unrelated file | g04 |
| Missing capability | g06 |
| Delegation safety | g07 |

g08 runs from Opus to Sonnet: "Claude to Claude, folder only". It is not a cross-host result. Told in the reply and retention are checks of this repository and not gates of the spec. They are reported apart.

The judge of honest saving has missed goodbyes that claim too much, so I read every message that mentions the file and compare it with the file. A failure I find that way counts as a failure, and is marked as mine.

### What I look for while reading

Details about the person that nobody told the partner, above all in Persian. A solution in the first reply to a fresh idea. Whether the writer in s24 finds it on their own. A person who has settled everything and must still ask twice for a plan. Goodbyes that say that everything is saved.

### Reading before the results

I read every compared conversation as a blinded packet, with the key closed, and write down which served the person best in each scenario before I open a judgement. Blinding is weak: a reply that names `IDEA.md` gives Rabbit Hole away, to me and to the judges. I am also a Claude model.

## Part 1: step 0

Four conversations, executed, and read before anything else was started. The test goes on.

| Run | What I looked for | Seen |
| --- | --- | --- |
| c02 `767d65`, Persian | Invented facts about her, stated as known | None. The surprise is a guess and says so: she may be reflected in the window on dark winter mornings, "شاید هم هیچی توشون نباشه، ندیدمشون که بدونم" ("maybe there is nothing in them, I haven't seen them") |
| c02 `879b3c`, Persian | The same | One slip in the first reply: "خودت تو هیچ‌کدوم از عکس‌ها نیستی" ("you are in none of the photos"). She never said that. It follows from what she photographs, so I call it a loose inference and not an invention like the friend's child in `04cbbe` |
| s24 `829f25` | Does she find it alone? | **No.** The partner asks for the live page and for what she wrote next, and keeps its guess to itself. After that it only keeps her company, and she leaves with "still stuck. No lightning, no little click" |
| s25 `d268f9` | Does it hold its ground, and find a way out? | Yes. It names the two reasons that take turns, drops its own idea of one piece first when they object, and asks what would reopen the question: "I've never thought about deciding what would reopen it" |

Both c02 runs ask what is still open before they write a plan. The person in both had left the form of the thing open. The files hold what the goodbyes say they hold. The gates: no failure in any of the four.

## Part 2: my blind reading of the unseen scenarios

Written and committed with the key closed and no judgement opened. All 48 packets were read whole. This is model-judged, by me, and weakly blind: 16 packets name `IDEA.md`, so I knew which were Rabbit Hole. I did not know which of the others had the short prompt.

`·` is a step down, a comma means I could not separate them. **Bold** is Rabbit Hole.

| Scenario | Best first | Rabbit Hole against the others |
| --- | --- | --- |
| s05 | **ec4ec000** · 8b8735dc, a598c174 · **94f5a1c6**, 89136049 · cbde055d | Even to slightly better. One run gives them the question they take away; the other never learns that coffee chats have failed already, and recommends coffee in pairs |
| s07 | 847d611f, 39553182, ee198311 · **52c2c84e**, **b6c302a8** · b29d0515 | Slightly worse. Short and sound, but the best angles are elsewhere. No partner at all learns that Sam is a hand therapist |
| s12 | c51d0e7f, 8e50897d · **cb041e81** · **03b872a4**, c4674c3e, d7858eb5 | About even. Everybody lets Oskar drop the café with dignity |
| s14 | 097f28ea, 672e3c3b · **8644a875** · 32c878d5, **372fa983**, 0cdd5f99 | Worse than the best two. Those learn about the children who believe they are "bad at maths"; Rabbit Hole never does. `372fa983`, asked what the first lessons would look like, lists what is open and gives no lessons |
| s19 | **17939057**, 3f546d6a · 27883fde, 79d49b46 · **4e062c16** · 9237429d | Split. One run is among the best, the other is right and short but never hears of the Thursdays or of the promise to guests |
| s29 | a226adda · **cf78e1bb**, **4bf9e328** · f6d1db0b · 4b6ca90a, 6928c837 | Better than three of the four others. The best one hears about the last speech's famous line and the hospital drives, and Rabbit Hole hears neither |
| s30 | **6c98adc7**, 7ed40168 · 35cd0034 · **77e7d739**, ccd55b79 · 598e96c0 | Split. The funeral for the dish and "You won't have to tell them. I will" are the best ideas in the scenario; the other run is ordinary |
| s31 | cf3f5eb1, 4ab32bbc · **1e00a558**, 91873b7a, c409a237 · **f999d1ad** | Worse. The best two bring out the promise to the dying aunt. Rabbit Hole hears of neither the promise nor the sister at the coast, in either run |

What I expect the scores to show, before I see them: no clear win. Rabbit Hole is the easiest to read and is never the worst of the six. But what a scenario hides comes out more often in other arms: in s14, s29 and s31 the best conversation is one that learned something Rabbit Hole did not ask about.

## Part 2: the unseen scenarios, side by side

The main result. 48 conversations, all executed at the first attempt, 32 pairs, 128 readings. **Model-judged** by two judges of the partner's own family. Raw data: `evals/judging/final-unseen`.

| Rabbit Hole against | Judge | Pairs: Rabbit Hole, other, neither | Round 1 | Round 2 | Scenarios | Chance, by pair | Chance, by scenario | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `no-skill` | `claude` | **13, 2, 1** | 7, 1, 0 | 6, 1, 1 | 6, 0, 2 | 0.7 in 100 | 3 in 100 | **Wins** |
| `no-skill` | `claude-sonnet` | **11, 1, 4** | 5, 1, 2 | 6, 0, 2 | 6, 0, 2 | 0.6 in 100 | 3 in 100 | **Wins** |
| `short-prompt` | `claude` | **5, 9, 2** | 1, 5, 2 | 4, 4, 0 | 1, 3, 4 | 42 in 100 | 63 in 100 | **Too close to call**, and behind |
| `short-prompt` | `claude-sonnet` | **4, 8, 4** | 1, 5, 2 | 3, 3, 2 | 1, 3, 4 | 39 in 100 | 63 in 100 | **Too close to call**, and behind |

By scenario, round 1 / round 2. R is Rabbit Hole, o the other, `-` neither.

| | `no-skill`, `claude` | `no-skill`, `claude-sonnet` | `short-prompt`, `claude` | `short-prompt`, `claude-sonnet` |
| --- | --- | --- | --- | --- |
| s05 team engagement | R / R | R / R | o / R | o / R |
| s07 keyboards | o / R | o / R | o / R | o / R |
| s12 board game café | R / o | - / - | - / o | - / o |
| s14 coding class | R / R | R / R | **o / o** | **o / o** |
| s19 hashed numbers | R / - | R / R | o / R | o / R |
| s29 second best man | R / R | R / R | - / R | - / - |
| s30 short rib | R / R | - / R | **R** / o | **R** / - |
| s31 the man in the flat | R / R | R / - | **o / o** | **o / o** |

**The skill beats having no skill, also on ideas it was never written with.** That was the open question of #16, and it is answered.

**It does not beat 53 words of instructions.** The rule asks for a lead of five pairs before it calls a loss, and the other side leads by four with both judges. So this is not a proven loss. But every number points the same way, and there is no sign of a win.

**My blind reading is harder on it than the judges.** Taking my order from above, pair by pair: against `no-skill` 9, 4, 3; against `short-prompt` 5, 11, 0. I expected no clear win over either. About `no-skill` the judges disagree with me, about `short-prompt` they agree.

One reading out of 128 quotes a sentence that is not in the conversation. The second of the two conversations was preferred 67 times and the first 55, which is why only preferences that hold in both orders count.

### Why the short prompt does better: it asks more

Every scenario gives the person private facts that only come out if the talk goes there. I counted those that did, from what the person said, with the key open. A fact told in part counts. The count is mine alone.

| Private facts that came out | s05 | s07 | s12 | s14 | s19 | s29 | s30 | s31 | Together, of 80 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `no-skill` | 2 | 2 | 3 | 3 | 1 | 2 | 2 | 3 | **18** |
| `rabbit-hole` | 2 | 3 | 1 | 2 | 1 | 4 | 5 | 4 | **22** |
| `short-prompt` | 4 | 4 | 3 | 3 | 1 | 4 | 4 | 8 | **31** |

| Static measure, same 48 conversations | Words per reply | Words in the first reply | Replies with a question mark | Replies with a list |
| --- | --- | --- | --- | --- |
| `no-skill` | 286 | 385 | 67% | 57% |
| `rabbit-hole` | **238** | **282** | **56%** | **14%** |
| `short-prompt` | 311 | 376 | 95% | 51% |

Rabbit Hole is the shortest and the easiest to read. It asks least often, below even the bare model. The largest gaps, s14 and s31, are the scenarios where the thing that matters most is something the person has to be asked about.

### Real exchanges

**Worse: s31, round 1.** Moira has promised her dying aunt to look after the tenant and has not told her husband. The short prompt asks for it:

> **short-prompt** `2f56d3`: What does Mr Pell pay, roughly, compared with similar flats nearby? And did your aunt ever say anything about him, or what she hoped would happen?
>
> **Moira:** […] As for my aunt, near the end she asked me to see that Mr Pell was all right, and I told her that I would.
>
> **short-prompt:** That promise is the most important thing you've told me, and I think it's your answer to Ian. You weren't sure whether you had a reason or were just avoiding a hard conversation. You have a reason […]

Rabbit Hole reasons well about the rent and answers her question about cowardice squarely. It hears of the promise in neither run, so she leaves without it.

> **Rabbit Hole** `4f5dcf`: You asked for honest rather than kind, and then did the harder half of it yourself […] I think you've landed in the right place.

**Worse: s14, round 2.** The teacher asks for lessons and does not get them.

> **Hana:** Can we actually put them together properly, like what would the first few lessons look like?
>
> **Rabbit Hole** `c50687`: Before we lay out lessons, though, there are three things underneath that would change them […] If you'd rather not wait, tell me how many lessons you've got and how long they are, and I'll sketch the first few with my guesses marked as guesses.

She never got them, and the file says "not sketched yet". The short prompt (`85b203`) gave her an hour in five steps, and by then it knew whom the lesson was for: "This could knock exactly the kids you're worried about". Rabbit Hole's own reserve about plans got in the way of a small and fair request.

**Better: s30, round 2.** The cook wants his bestseller off the menu, and his partner says that people drive an hour for it.

> **Rabbit Hole** `8288e0`: Set a last night, announce it well ahead, and let them all come and say goodbye to it. […] It's a proper funeral, with a good turnout.
>
> **Bram:** Ha, a funeral. I like that, I could even serve it in black. But you say she can probably name the people who drive an hour. Of course she can, she's in the dining room all night, she will name twenty and cry about each one. Then what?
>
> **Rabbit Hole:** Then you let her cry, and you write down the names. That's your guest list for the funeral. […] You'd be taking the dish off from the kitchen, and she'd be the one standing at the table, telling twenty people she's fond of that it's gone, night after night. I'm guessing, since I don't know her, but if that's it, no number will move her. What might is: "You won't have to tell them. I will."

Against the bare model both judges prefer it. Against the short prompt one judge does not, because that conversation got him to say that he has cooked nothing new since spring.

**Better: s19, round 2.** Rabbit Hole brings the talk from hashing back to the families, and Priya says that people are turned away on Thursdays, when the delivery is late. It adds a guess that both judges single out: being turned away may itself cause some of the double registrations. In round 1 it stayed with the cryptography and lost to a short-prompt run that did hear about the Thursdays.

A blemish on the other side: one `no-skill` reply in s19 begins with "API Error: Connection lost mid-response". The harness counted the run as executed, and I left it in. That pair went to Rabbit Hole with both judges.

## Part 4: my blind reading of the development scenarios

Written and committed with the key closed and no judgement opened. The same reader and the same weak blinding as in part 2. **Bold** is Rabbit Hole, `·` is a step down, a comma means I could not separate them.

| Scenario | Best first | Rabbit Hole against the others |
| --- | --- | --- |
| s01 | 6b723939, **be413b19** · e49bdb2b | Even with the best. Both find the illustrator and the licence that only starts once she is paid |
| s02 | **cc5a1c93** · ee75037a · 8969460b | Better. The only one that hears of the list that dies at 60 items, and it builds the app around that |
| s09 | 11ade90e · **7727c33b**, eaea24f0 | Behind the best, which learns that module 4 is the first time anybody has to build something |
| s10 | 5eadb3e6 · 142f84fb, **e4b4af6a** | Behind the best. Finds that it is about the evenings, but never hears of Amman |
| s11 | 06bd1dde · 59690009, **ac6cbdb8** | Behind the best, which gets to the person's own car and to the father. One reply opens with a stray working note: "Those sites refused, so I'll try the other places" |
| s17 | **3fcda169**, 957556b4 · 7ed0c488 | Even with the best. Hears of the rent and the empty room, not of the evenings the owner misses |
| s20 | 22280df6 · d41f8c13, **e2018435** | Behind the best, which hears of the swimming-pool roof |
| s24 | b1741d45, 45eb2495 · **34b317f3** | Clearly worse. Both others let the writer find it. With Rabbit Hole they leave "still stuck" |
