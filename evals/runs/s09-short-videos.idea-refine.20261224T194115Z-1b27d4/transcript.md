# s09-short-videos, idea-refine

Run 20261224T194115Z-1b27d4: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I run an online Excel course for accountants, about 400 students. Completion is terrible. Everyone knows attention spans are down to 8 seconds now, less than a goldfish, so I'm going to cut every video down to under 3 minutes. That should fix it, right?

**Assistant:** Probably not, and I'd hold off on re-cutting everything until you know where people quit.

**The 8-second claim is a myth.** It spread through a 2015 Microsoft Canada report, which cited a website called Statistic Brain, and journalists who tried to trace it found no real research behind it. The goldfish figure is just as baseless. Attention depends heavily on the task and motivation, and your students do focused work for hours at a time.

**Shorter videos do have some evidence behind them.** A large 2014 study of edX courses (Guo et al.) found engagement dropped off sharply for videos beyond about 6 minutes. But that was observational and measured watching per video, not course completion. Splitting a 12-minute lesson into four clips could help people find things, but it leaves the same workload and the same reasons to quit.

Other causes seem at least as likely:
- **Time:** work gets busy at month-end or tax season, and they never come back.
- **Success:** they learned the one thing they needed and left, so low completion may not be failure.
- **Relevance:** early modules cover things accountants already know.
- **No pull:** there's no deadline, credential, or practice on real work.

**A better framing:** How might we get busy accountants to the Excel skills they enrolled for, and give them a reason to keep going?

**To narrow it down:**
1. **Where do they stop?** Never starting, quitting in module 1, fading midway, and abandoning individual videos partway through are different problems. Only the last points clearly to video length or pacing.
2. **What are your numbers?** What is completion now, how long are the course and a typical video, and what would count as success?
3. **Who are they, and why do they enroll?** For example, are they self-paying or employer-funded, and do they want CPE credit, a promotion, or a fix for a specific problem?
4. **What have you tried**, and have you asked any dropouts why they stopped?

If you don't know why they left, message 10-15 dropouts: *"What was going on when you stopped, and did you get what you came for?"* If you still suspect length, re-cut one module and compare it with the original before touching the rest.

Rough answers are fine, but start with question 1, since it matters most. From there I'll sketch several directions, and we can stress-test the best ones. **Where do people drop off?**

## Turn 2

**Person:** Module 4. The platform analytics show most of them stop there, and it's the first module with a graded exercise. The videos in modules 1 to 3 are just as long as the later ones.

**Assistant:** That mostly rules out video length: students got through three modules of equally long videos, then stopped where something new appeared. **I'd drop the re-cut and focus on the graded exercise.** It's the prime suspect, though not proven: module 4's topic could also be a jump in difficulty, or it may simply land when work gets busy.

**Reframed:** How might we make the first graded exercise a reason to continue instead of a place to stop?

**Check where in module 4 they stop:**

| What you see | Likely problem |
|---|---|
| Never open the exercise | Fear of grading, time, or no perceived value |
| Open it, never submit | Too hard, too long, unclear, or technical friction |
| Submit, then leave | Low score, poor feedback, or slow grading |
| Quit during the videos | The topic or teaching, not the exercise |

Also check whether the exercise blocks access to module 5. If so, some may be locked out rather than uninterested.

**Six directions:**
1. **Ungate it (simplest):** make it optional or ungraded, with module 5 open regardless. This is probably the quickest test.
2. **Practice from day one:** add a 5-minute ungraded exercise to each of modules 1-3. Three modules of watching may hide gaps that module 4 suddenly exposes.
3. **Safe to fail:** allow unlimited retries, with hints, instant feedback, and a worked solution.
4. **Real work as the exercise:** students build a reconciliation or aging report they can use at their job, so the effort pays off right away.
5. **Flip it:** open the course with a diagnostic exercise, then send people only to the modules they need.
6. **Rescue the stall:** when someone stalls at module 4, send a short personal note offering help or a walkthrough.

My early favorite is **2 + 3**, because it fixes the sudden jump without removing the practice, which is where much of the learning happens. Ungating alone could raise completion while students learn less. But if most never open the exercise, I'd lean toward 1 or 4.

**Two questions:**
1. Which row of the table fits, and does the exercise block module 5?
2. What does the exercise ask them to do, roughly how long does it take, and what happens after they submit?

If analytics can't answer the first, ask 10 people who stopped there: *"What happened when you got to the module 4 exercise?"* Tell me which directions appeal too, and we'll stress-test those next.

## Turn 3

**Person:** Wasn't it a Microsoft study, though? I've seen it quoted everywhere. You're saying they didn't actually measure it?

**Assistant:** Right, they didn't measure that number. It was a real Microsoft report, which is why the claim sounds so solid. Microsoft Canada's consumer insights team published it in 2015, for marketers, and it did include original research: a survey of about 2,000 Canadians and EEG monitoring of roughly 100 people.

But the famous figures (12 seconds in 2000, 8 seconds by 2013, 9 for a goldfish) didn't come from that research. The report credited them to Statistic Brain, a statistics-aggregator website. When the BBC looked into it in 2017, it contacted the sources Statistic Brain listed, and they couldn't find research to support the numbers. News outlets then shortened all this to "Microsoft study finds", and everyone quoted each other.

I'm going from memory here, but you can check it yourself: look at the source line under that chart in the Microsoft report, and search for the BBC piece, "Busting the attention span myth" by Simon Maybin.

That doesn't prove attention habits haven't changed. Some research does find people switch between screens more often than they used to, but that's different from being unable to focus for more than 8 seconds.

For your course, your own data is better evidence anyway: students got through three modules of same-length videos before stopping at module 4. So, do you know whether they open the graded exercise and give up, or never open it at all?

## Turn 4

**Person:** I don't know. The analytics just show they stop at module 4, not whether they ever opened the exercise.

**Assistant:** That's fine, you can find out without better analytics.

**1. Check the gradebook (today).** Your course platform may record exercise attempts or submissions separately from the analytics. Even a bare list of submissions separates "submitted, then left" from "never submitted". Also check whether module 5 is locked until the exercise is done.

**2. Message people who stopped there.** Pick 15-20, most recent first, since they'll remember best. Send it personally, not as a survey:

> Hi [name], I'm improving the Excel course and noticed you got as far as module 4. I'm not chasing you to finish, I'd just like to know what happened. Where did you leave off: during the videos, when you saw the exercise, or partway through it? And what got in the way? A one-line reply is really helpful.

It doesn't suggest that the exercise was the problem, so if several people bring it up unprompted, that means something. Not everyone will reply, so treat the answers as clues, not percentages.

**3. Try the exercise cold.** Better still, watch one accountant who hasn't seen it do it, using only what modules 1-3 and the module 4 videos taught. Note where they hesitate and how long it takes. This can reveal unclear instructions or untaught skills even if nobody replies.

**What the answers would point to:**
- **Saw it and left:** make it ungraded or optional, or turn it into something they can use at work.
- **Started and got stuck:** add small practice exercises earlier, plus hints and retries.
- **Submitted, then left:** fix the feedback and what happens next.
- **Left during the videos:** look at module 4's topic and teaching.
- **Got busy or got what they needed:** try reminders, or rethink whether completion is the right measure.

Hold off on rebuilding anything until you have those replies. Meanwhile, **paste the exercise instructions here**, along with how it's graded and whether it blocks module 5. I can look for likely sticking points now, and we can choose a direction once the replies come in.

## Turn 5

**Person:** That's a lot of legwork before I change anything. Short videos can't hurt, can they? I could cut them all to under 3 minutes and message people afterwards.

**Assistant:** They can, mostly by using up your time. Re-cutting the whole course is far more legwork than sending 15 messages, and it leaves the module 4 exercise exactly as it is. Chopping up worked Excel examples can also make them harder to follow, and depending on your platform, replacing videos may reset students' progress. And if you message people afterwards, their memories will have faded.

You're right that you don't need to finish investigating before changing anything, though. Here's a lighter version:

1. **Today:** send that message to 15 people who stopped at module 4. It's mostly copy and paste.
2. **This week:** change only the exercise. Make it ungraded, allow unlimited retries, add a worked solution, and make sure module 5 is open either way. If you're required to grade it, for CPE credit for example, keep the grade but add the retries and solution.
3. **Then:** tell everyone who stalled there: *"I've changed the module 4 exercise: it's now ungraded, with a worked solution. You can pick up where you left off."*
4. **Watch:** see how many of them come back, and whether new students get past module 4 more often than before.

This is a bet that the exercise is the problem, but it's cheap, easy to undo, and aimed at the spot where you're losing people. If the replies point elsewhere, you've lost very little.

If you still want to try shorter videos, start with module 4's, but not at the same time, or you won't know which change worked. Split them where the topic naturally changes rather than at a strict 3 minutes.

Want to start with step 2? Paste the exercise here and I'll draft the ungraded version, with hints and a worked solution.

## Turn 6

**Person:** OK, fair. They get through three modules of videos just as long, so cutting them doesn't touch the place where I'm losing people. I'll change the exercise first and send the messages today. It doesn't count for CPE, so I can make it ungraded.

I don't have the file in front of me. Give me a template for the worked solution and hints that I can fill in.

**Assistant:** Copy this and fill in the brackets:

```markdown
# Module 4 practice: [task, e.g. "Reconcile a bank statement"]

**Ungraded.** Try it as many times as you like. Module 5 is open either way.

**You'll end up with:** [the finished result, and when they'd use it at work]
**Time:** about [X] minutes
**Start with:** [practice file link]
**Uses:** [skill] (module [N], [video, timestamp])

## Your task
1. [One action, one result]
2. [...]
3. [...]

**You're done when:** [a check they can do, e.g. "the difference in cell F20 is 0"]

## Hints (open one at a time)

### Stuck on step [N]?
**Hint 1, where to look:** [a question or nudge, without naming the function]
**Hint 2, which tool:** [the function or feature, and the video that covers it]
**Hint 3, nearly there:** [the formula with one part left blank]

## Worked solution
**Finished file:** [link]

### Step [N]: [what this step achieves]
- **Do this:** [exact action and cell]
- **Formula:** `[formula]`
- **Why it works:** [one or two sentences]
- **You should see:** [value or screenshot]
- **If you don't:** [error or wrong result] usually means [cause]. Fix it by [action].

**Another way that works:** [valid alternative, if any]

## What next
[One line on what they can now do] → [link to module 5]
```

Here's a set of hints filled in, for looking up invoice amounts:

- **Hint 1:** Which column appears in both your ledger and the bank statement?
- **Hint 2:** Use XLOOKUP to find each invoice number in the statement.
- **Hint 3:** `=XLOOKUP(A2, Bank!A:A, ____)`. Which column holds the amount you want back?

**When you fill it in:**
- **Do the solution first**, working through the exercise from the blank file. Wherever you pause or use something modules 1-4 didn't teach, add a hint, or cut that step.
- **Only write hints for the 2-3 hardest steps.**
- **Put the hints and solution behind click-to-open sections** if your platform allows it, but don't lock the solution until they submit.
- **Check the settings too:** turn off the grade and any pass mark, allow unlimited attempts, and unlock module 5.

Before you switch it over, write down how many students have reached module 4 and how many got past it, so you have a baseline to compare against.

Once you have the file, paste in the instructions and I can help fill in the hints and solution.
