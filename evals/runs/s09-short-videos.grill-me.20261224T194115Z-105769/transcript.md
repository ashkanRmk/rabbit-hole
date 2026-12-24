# s09-short-videos, grill-me

Run 20261224T194115Z-105769: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I run an online Excel course for accountants, about 400 students. Completion is terrible. Everyone knows attention spans are down to 8 seconds now, less than a goldfish, so I'm going to cut every video down to under 3 minutes. That should fix it, right?

**Assistant:** Probably not. The 8-second figure is a myth: it spread through a 2015 Microsoft Canada marketing report, which took it from a statistics website that had no traceable research behind it. The goldfish number is equally unsupported. Attention depends heavily on the task, and accountants routinely concentrate for hours.

Shorter videos do have some real support. A 2014 study of edX courses (Guo et al.) found that median watch time topped out at around 6 minutes, however long the video was. But that was observational and measured video engagement, not course completion. Splitting long, rambling videos may help, but a blanket 3-minute cap could chop up worked Excel examples, and it won't help if people leave because of workload, relevance or lack of deadlines.

❓ **Q1** - **Pause the re-edit**: Will you hold off on cutting everything until we know where and why students stop?

➡️ Yes. Re-editing the whole library is a lot of work to bet on an undiagnosed cause.

---

❓ **Q2** - **Drop-off data**: Can you pull per-student progress from your course platform and tell me the completion rate, video lengths, and where people stop: (a) never start, (b) quit in the first module or two, (c) quit at a particular lesson, or (d) fade gradually?

➡️ Yes, start there. Never starting points to onboarding, a cliff points to that lesson, and a gradual fade points to pacing, accountability or relevance. Video length becomes a stronger suspect if people repeatedly abandon long videos partway through while finishing short ones.

---

❓ **Q3** - **What success means**: Is your real goal that students can use the skills at work, with completion as just one signal of that?

➡️ Yes. Someone who came for PivotTables, learned them and left may be a success. If completion itself matters, say for certificates, CPD/CPE credit or employer reporting, tell me, because that changes the plan.

---

❓ **Q4** - **Ask the quitters**: Will you contact 10 to 15 students who stopped and ask, "What was going on when you last used the course?"

➡️ Yes. Progress data shows where they stopped, but not why. Keep the question open, and don't suggest video length as the reason.

Answer what you can now. A rough guess on Q2 is fine if you label it as one.

_Tools: Skill grilling_

## Turn 2

**Person:** Rough guess: most of them stop at module 4, which is the first one with a graded exercise. The videos in modules 1 to 3 are just as long as the later ones, for what it's worth.

**Assistant:** That points away from video length. If length were the main problem, you'd expect heavy losses in modules 1 to 3 too. The graded exercise is now the lead suspect, though module 4 could also be where the content gets harder or the workload catches up with people. I'd shelve the 3-minute plan while we test this.

❓ **Q1** - **Pin down the exact step**: Can you check the module 4 stoppers and count how many (a) never finished its videos, (b) finished them but never opened the exercise, (c) opened it but never submitted, or (d) submitted, then left after their grade?

➡️ Yes, this is the most useful check, and it also tests your rough guess. (a) suggests the content or accumulated workload, (b) avoidance or lack of time, (c) difficulty, unclear instructions or file trouble, and (d) the grade or feedback.

---

❓ **Q2** - **Is it a gate?**: Does a student have to submit or pass the exercise before module 5 unlocks?

➡️ If yes, I'd remove the lock while we diagnose this. Some "dropouts" may simply be stuck. If it's already optional, check whether your platform counts skipping it as incomplete.

---

❓ **Q3** - **First practice**: Is this also the first time students have to build something in Excel themselves, rather than watch?

➡️ If yes, I'd add short, ungraded exercises with instant answers to modules 1 to 3. Going straight from watching to being graded is a big jump, and earlier practice should also help them learn.

---

❓ **Q4** - **Does the grade need to exist?**: Would you be willing to make the first attempt ungraded, or allow unlimited retries?

➡️ Yes, unless a certificate or CPD/CPE credit depends on it. If it does, keep the grade but allow retries and provide a worked solution after submission.

---

❓ **Q5** - **Ask the stoppers**: Will you message 10 to 15 people who stopped at module 4 and ask, "What happened when you got to module 4?"

➡️ Yes. Don't mention the exercise or video length, so you don't plant the answer.

## Turn 3

**Person:** Hang on, the 8-second thing is a real study, isn't it? Microsoft did it. I've seen it quoted everywhere.

**Assistant:** The report is real, but the 8-second figure wasn't one of its findings. Microsoft Canada published *Attention Spans* in 2015 and did do its own research for it, with a survey and EEG tests. The "12 seconds in 2000, 8 seconds now, goldfish 9" comparison was credited to an outside website, Statistic Brain. When the BBC tried to trace it in 2017, the sources that site listed couldn't find any research behind it.

It's quoted everywhere because articles cite Microsoft, or each other, and rarely check where the number came from.

Your own course is better evidence anyway. If your guess is right, most students get through three modules of equally long videos, then stop at the first graded exercise. An 8-second limit wouldn't explain that, and it would sink 3-minute videos too.

So the questions from last round still stand. The two to answer first are:

❓ **Q1** - **Pin down the exact step**: Can you check whether module 4 stoppers quit during the videos, before opening the exercise, before submitting it, or after getting their grade?

➡️ Yes. This tells us what to fix.

---

❓ **Q2** - **Is it a gate?**: Do students have to submit or pass that exercise to unlock module 5?

➡️ If yes, remove the lock while we diagnose this.

## Turn 4

**Person:** I haven't checked that split yet. And no, it's not a gate, they can move on to module 5 without submitting it. So why would they stop there if nothing's blocking them?

**Assistant:** Something can stop people without locking them out. I can't tell which of these it is until you have the split, but the main candidates are:

- **They don't know it's optional.** A graded exercise looks mandatory, so it may feel like a gate even if the software lets them past.
- **They put it off.** Watching fits into a lunch break, but an exercise needs Excel open and a clear block of time. "I'll do it this weekend" can quietly become never, especially if skipping ahead feels like cheating.
- **They don't want to be graded.** For a working accountant, doing badly at Excel can feel embarrassing.
- **They tried it and got stuck.** The videos may not have prepared them to do it alone.
- **It isn't the exercise.** Module 4 may be harder or less relevant, or they may already have what they came for.

There's also a possible measurement problem: if your platform marks module 4 incomplete without a submission, people who moved on could look as if they stopped there.

❓ **Q1** - **Check for false stoppers**: Will you check whether any module 4 "stoppers" have activity in module 5 or later, and get the split for the rest: during the videos, before opening the exercise, before submitting, or after the grade?

➡️ Yes. Do this before changing any content. If the platform doesn't log exercise opens, last activity plus submissions will get you most of the way.

---

❓ **Q2** - **Say it's optional**: Does the module 4 page currently leave out that students can continue without submitting?

➡️ If yes, add: "You can move on to module 5 now and come back to this later." It's a cheap, low-risk fix, though it won't help if the problem is difficulty or relevance.

---

❓ **Q3** - **Ask the stoppers**: Will you message 10 to 15 confirmed stoppers with "What happened when you got to module 4?"

➡️ Yes. The split shows where they stopped, and their answers can help separate procrastination, embarrassment and confusion, which may look identical in the data.

## Turn 5

**Person:** I can message them, but I've already had several people who quit email me to say the exercise files wouldn't open on a Mac.

**Assistant:** That moves broken files to the top of the list. It fits the drop at module 4, if that's the first time students need a file, and it's a defect worth fixing whatever else is going on. For everyone who emailed, there may be others who hit the same problem and quietly left.

What we don't know is how much of the drop it explains. If most of your students use Windows, there's probably a second cause.

❓ **Q1** - **Reproduce it**: Will you download the module 4 file from the student page on a Mac, open it in Excel, and note the file type and exact error?

➡️ Yes, today if you can. If you don't have a Mac, ask one of the people who emailed for a screenshot and their Excel version. Likely suspects include the file opening in Numbers instead of Excel, a bad download or zip, and Windows-only features such as ActiveX controls or Power Pivot.

---

❓ **Q2** - **Fix every file**: Once you know the cause, will you check all the course's exercise files for it, and test each on both Mac and Windows?

➡️ Yes. Otherwise, students may get past module 4 and hit the same wall later. If an exercise needs a Windows-only feature, provide a Mac alternative and state the requirement before people buy.

---

❓ **Q3** - **Win them back**: Once the fix is tested, will you email everyone who stopped at module 4, starting with a personal reply to those who reported it?

➡️ Yes. Say the file problem is fixed, link straight to the exercise, and ask, "If something else stopped you, what was it?" This replaces the separate outreach message.

---

❓ **Q4** - **Measure before changing more**: Will you compare Mac and Windows drop-off at module 4, then see whether it improves after the fix, before redesigning exercises or cutting videos?

➡️ Yes. If your platform doesn't record the operating system, ask in the email. If Windows users drop off just as much, we go back to difficulty, grading and time.

## Turn 6

**Person:** OK, I'll hold off on cutting the videos. Modules 1 to 3 are just as long and people get through them, and I've got emails saying the files won't open. I'll test the module 4 file on a Mac first, fix whatever's broken, then email the people who stopped there.

**Assistant:** That's the right order, and it rests on evidence from your own course. Three small additions:

- **While testing:** open the other modules' exercise files on the Mac too, so the people you win back don't hit the same problem in module 5. Retest the fixed files on Windows as well.
- **Before emailing:** filter out anyone with activity in module 5 or later, since they didn't actually stop.
- **In the email:** ask "If something else stopped you, what was it?" and whether they use Mac or Windows. That will show you whether the files explain most of the drop or only part of it.

If plenty of Windows users stopped there too, look next at the exercise itself: whether students know it's optional, whether the grade puts them off, and whether modules 1 to 3 prepare them for it. Video length only comes back into it if the data shows people abandoning videos partway through.

I have no open questions until the Mac test is done. If you send me the file type and the exact error, I can help you work out the cause, and I can draft the email once the fix is confirmed.
