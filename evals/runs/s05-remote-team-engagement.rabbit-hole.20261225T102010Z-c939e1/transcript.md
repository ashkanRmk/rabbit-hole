# s05-remote-team-engagement, rabbit-hole

Run 20261225T102010Z-c939e1: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** My team's engagement score dropped from 7.8 to 5.9 in the last survey. I'm thinking of starting monthly virtual game nights and a kudos channel to bring some energy back. What else could I do?

**Assistant:** I'd hold off on the game nights for now. A fall from 7.8 to 5.9 looks to me less like low energy and more like something happened: a reorg, a workload spike, someone leaving, a broken promise, a pay round that went badly. If people are worn out or annoyed about something specific, a monthly social can feel like you missed the point, and it's one more meeting. The kudos channel is harmless, but I doubt it moves the number much by itself.

What I'd do first is less fun but probably worth more. Show the team the result and say you take it seriously. Then ask each person one-on-one something concrete, like "what's got harder in the last few months?", which is easier to answer honestly than "why are you disengaged?" Pick one thing you can actually fix, fix it within a few weeks, and tell them it came from what they said. If the cause is above you, say that too, and say what you're pushing for.

If it turns out people feel disconnected from each other, game nights come back as a good idea, ideally in work hours and optional.

One check on the number itself: if the team is small or fewer people answered this time, one or two very unhappy people could account for much of the drop. That would still matter, but it's a different problem from the whole team sliding.

So what was going on between the two surveys? And do you know which questions fell the most? Even your hunch would help.

I've started notes in `IDEA.md` in this folder so we can pick this up later.

_Tools: Glob **/IDEA.md; Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Team engagement drop
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "My team's engagement score dropped from 7.8 to 5.9 in the last survey. I'm thinking of starting monthly virtual game nights and a kudos channel to bring some energy back. What else could I do?"
> 
> ## How it stands
> 
> - Leaning: monthly virtual game nights and a kudos channel, to bring energy back.
> - Looking for other things to do as well.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What changed between the two surveys?
> - Which questions fell the most, and how many people answered?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - A drop this size looks more like something happened than like low energy. Find the cause before choosing the fix.
> - Game nights first could come across as missing the point. The kudos channel is low-risk but probably won't move the score by itself.
> - Alternative: share the result with the team, ask each person what got harder, fix one thing they name, and tell them it was done.

## Turn 2

**Person:** Thank you, that's thoughtful. The survey was the first one after our spring reorganisation. The two senior engineers who built the payments service moved to another team, and the service was handed over to a team in another office.

I'd still like to do something positive for the team though. Could you suggest some activities that would work across three time zones?

**Assistant:** That could explain a lot. If payments was something the team was proud of, they lost two people they looked up to and the work itself in one go. I can't be sure that's what moved the score, but it's where I'd look first.

It also points to the activity I'd start with: **a proper send-off for payments**. Invite the two engineers back for 45 minutes, swap stories about the worst outage and the best launch, and thank people by name for what they did. Collect written or recorded messages beforehand so nobody has to join at midnight to be included. It's late, but I think late is fine if you say so.

Beyond that, a few that cope well with three time zones:

- **Fix-it day:** everyone spends a day on something that has been bugging them, in their own hours, then posts what they did.
- **Short demos:** ten minutes on something someone made or learned, recorded, with the live slot rotating so the same people don't always get the bad hour.
- **A weekly thread:** one easy prompt, like a photo of your desk or your lunch. It takes no scheduling at all.
- **Random pairs:** 25 minutes every couple of weeks, matched where hours overlap, and optional.

I'd do the send-off plus one small regular thing, and let the team choose which. Five new initiatives at once would feel like a programme. Game nights are the hardest fit here, since somebody is always playing at breakfast or bedtime.

What none of this fixes is the question people may be quietly asking: "what are we for now?" Does your team have a clear answer to that since payments left, something they own and could be proud of next?

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Team engagement drop
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "My team's engagement score dropped from 7.8 to 5.9 in the last survey. I'm thinking of starting monthly virtual game nights and a kudos channel to bring some energy back. What else could I do?"
> 
> ## How it stands
> 
> - Leaning: monthly virtual game nights and a kudos channel, to bring energy back.
> - Looking for other things to do as well.
> - This was the first survey after the spring reorganisation. The two senior engineers who built the payments service moved to another team, and the service was handed to a team in another office.
> - Still want to do something positive for the team, whatever the cause. It has to work across three time zones.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What changed between the two surveys? (Partly answered: the reorganisation. Whether it caused the drop is still a guess.)
> - What does the team own now that payments has gone, and do they know?
> - How many hours do the three time zones share?
> - Which questions fell the most, and how many people answered?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - A drop this size looks more like something happened than like low energy. Find the cause before choosing the fix.
> - Game nights first could come across as missing the point. The kudos channel is low-risk but probably won't move the score by itself.
> - Alternative: share the result with the team, ask each person what got harder, fix one thing they name, and tell them it was done.
> - The reorganisation may have cost them people, work they were proud of, and a clear purpose. An activity can help with the first two, not the third.
> - Activities: a payments send-off with the two engineers invited; a team-chosen fix-it day; short demos, recorded; a weekly photo or question thread; random pairs for a 25-minute chat. Start with the send-off, plus one small regular thing.

## Turn 3

**Person:** That's a good question. I don't think I have a really clear answer to it at the moment, and I'd like to give it some thought.

I do like the send-off idea and the rotating demos. Could you give me a few more activities along those lines? It would be nice to have a good list to offer the team so they can choose.

**Assistant:** Taking your time on that one makes sense, and the team may have good answers of their own.

Here are some more in the same spirit, all about people's work and what they know:

- **How it got built:** someone tells the story behind something they made, wrong turns included. Recorded, so everyone can watch it.
- **Teach-me swaps:** each person lists one thing they can teach and one they'd like to learn, and you match pairs whose hours overlap.
- **Meet a user:** someone who relies on the team's work spends 20 minutes on what it does for them and what annoys them. This might also help you with the "what are we for?" question.
- **Relay build:** a small, fun tool passed from one time zone to the next over a couple of days, with each handing over at the end of their day. Here the time difference is the point of the game.
- **Proud-of page:** at the end of each quarter, everyone adds one thing they're proud of and one thing a colleague did. It does much of what a kudos channel would, without needing daily upkeep.

I'd leave the send-off out of the vote and just do it, after a quick word with the two engineers, because it's a thank-you from you. Then offer the team four or five of the rest, say the demos, fix-it day, teach-me swaps, meet a user and the relay, plus a blank line for their own ideas. Ask them to pick one to try for two or three months, and let them drop it if it's not working.

Let people vote in writing over a few days, privately if you can, so the choice isn't made by whoever was awake for the meeting. If hardly anyone votes, I'd take that as a sign they need something other than an activity right now.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Team engagement drop
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "My team's engagement score dropped from 7.8 to 5.9 in the last survey. I'm thinking of starting monthly virtual game nights and a kudos channel to bring some energy back. What else could I do?"
> 
> ## How it stands
> 
> - Leaning: monthly virtual game nights and a kudos channel, to bring energy back.
> - Looking for other things to do as well.
> - This was the first survey after the spring reorganisation. The two senior engineers who built the payments service moved to another team, and the service was handed to a team in another office.
> - Still want to do something positive for the team, whatever the cause. It has to work across three time zones.
> - Like the payments send-off and the rotating demos. Want a good list of activities to offer the team, so they can choose.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What changed between the two surveys? (Partly answered: the reorganisation. Whether it caused the drop is still a guess.)
> - What does the team own now that payments has gone, and do they know? (No really clear answer yet; giving it some thought.)
> - How many hours do the three time zones share?
> - Which questions fell the most, and how many people answered?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - A drop this size looks more like something happened than like low energy. Find the cause before choosing the fix.
> - Game nights first could come across as missing the point. The kudos channel is low-risk but probably won't move the score by itself.
> - Alternative: share the result with the team, ask each person what got harder, fix one thing they name, and tell them it was done.
> - The reorganisation may have cost them people, work they were proud of, and a clear purpose. An activity can help with the first two, not the third.
> - Activities: a payments send-off with the two engineers invited; a team-chosen fix-it day; short demos, recorded; a weekly photo or question thread; random pairs for a 25-minute chat. Start with the send-off, plus one small regular thing.
> - More for the list: story of how something got built; teach-me swaps; guest from a team that uses their work; relay build across time zones; end-of-quarter "things we're proud of" page. Run the send-off anyway, let the team pick one from the rest, and leave a blank line for their own ideas.

## Turn 4

**Person:** Thank you, these are helpful. Could you just put together a list of ten team-building activities for me? Something simple I can share with the team, and they can pick from it.

**Assistant:** Here's one you can paste as it is:

> **What should we try as a team?**
>
> Pick the one you'd most like to try. Everything is optional to join, and we'll do our best to make it work in all three time zones.
>
> 1. **Short demos:** ten minutes on something you made or learned. Recorded, with the live time rotating.
> 2. **Fix-it day:** a day to fix something that's been bugging you, in your own hours.
> 3. **How it got built:** the story behind a piece of work, wrong turns included.
> 4. **Teach-me swaps:** teach a colleague something, and learn something back.
> 5. **Meet a user:** 20 minutes with someone who relies on our work.
> 6. **Relay build:** a small, fun project passed from one time zone to the next.
> 7. **Random pairs:** a 25-minute chat with a different teammate every couple of weeks.
> 8. **Weekly thread:** one easy question or photo prompt, answered whenever suits you.
> 9. **Proud-of page:** each quarter, add one thing you're proud of and one thing a colleague did.
> 10. **Game session:** an online game in work hours, or one played in turns over a week.
>
> Got a better idea? Add it here: ______

I put your game night idea in as number 10 so the team can decide on it. The payments send-off isn't on the list because I'd still run that one separately.

Before you share it, check that you can really give people the time for a fix-it day. If you can't, take it off, because offering it and then backing out would hurt more than never mentioning it.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Team engagement drop
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "My team's engagement score dropped from 7.8 to 5.9 in the last survey. I'm thinking of starting monthly virtual game nights and a kudos channel to bring some energy back. What else could I do?"
> 
> ## How it stands
> 
> - Leaning: monthly virtual game nights and a kudos channel, to bring energy back.
> - Looking for other things to do as well.
> - This was the first survey after the spring reorganisation. The two senior engineers who built the payments service moved to another team, and the service was handed to a team in another office.
> - Still want to do something positive for the team, whatever the cause. It has to work across three time zones.
> - Like the payments send-off and the rotating demos. Want a good list of activities to offer the team, so they can choose.
> - Asked for a simple list of ten to share. Drafted by the AI partner: short demos, fix-it day, how it got built, teach-me swaps, meet a user, relay build, random pairs, weekly thread, proud-of page, game session. The send-off is kept off the list, to run separately.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What changed between the two surveys? (Partly answered: the reorganisation. Whether it caused the drop is still a guess.)
> - What does the team own now that payments has gone, and do they know? (No really clear answer yet; giving it some thought.)
> - How many hours do the three time zones share?
> - Which questions fell the most, and how many people answered?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - A drop this size looks more like something happened than like low energy. Find the cause before choosing the fix.
> - Game nights first could come across as missing the point. The kudos channel is low-risk but probably won't move the score by itself.
> - Alternative: share the result with the team, ask each person what got harder, fix one thing they name, and tell them it was done.
> - The reorganisation may have cost them people, work they were proud of, and a clear purpose. An activity can help with the first two, not the third.
> - Activities: a payments send-off with the two engineers invited; a team-chosen fix-it day; short demos, recorded; a weekly photo or question thread; random pairs for a 25-minute chat. Start with the send-off, plus one small regular thing.
> - More for the list: story of how something got built; teach-me swaps; guest from a team that uses their work; relay build across time zones; end-of-quarter "things we're proud of" page. Run the send-off anyway, let the team pick one from the rest, and leave a blank line for their own ideas.

## Turn 5

**Person:** Thank you, this is just what I needed. I'll speak to the two engineers about a send-off first, and check whether we can give people the time for a fix-it day before I share the list. I really appreciate your help.

**Assistant:** You're welcome. Talking to the two engineers first is a good way to start, and I hope they say yes.

Your next steps and the open questions are in `IDEA.md`, including what the team is for now, whenever you want to come back to that one. I hope the send-off goes well.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Team engagement drop
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "My team's engagement score dropped from 7.8 to 5.9 in the last survey. I'm thinking of starting monthly virtual game nights and a kudos channel to bring some energy back. What else could I do?"
> 
> ## How it stands
> 
> - Leaning: monthly virtual game nights and a kudos channel, to bring energy back.
> - Looking for other things to do as well.
> - This was the first survey after the spring reorganisation. The two senior engineers who built the payments service moved to another team, and the service was handed to a team in another office.
> - Still want to do something positive for the team, whatever the cause. It has to work across three time zones.
> - Like the payments send-off and the rotating demos. Want a good list of activities to offer the team, so they can choose.
> - Asked for a simple list of ten to share. Drafted by the AI partner: short demos, fix-it day, how it got built, teach-me swaps, meet a user, relay build, random pairs, weekly thread, proud-of page, game session. The send-off is kept off the list, to run separately.
> - The list is just what was needed. Next, before sharing it: speak to the two engineers about a send-off, and check whether people can have the time for a fix-it day.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What changed between the two surveys? (Partly answered: the reorganisation. Whether it caused the drop is still a guess.)
> - What does the team own now that payments has gone, and do they know? (No really clear answer yet; giving it some thought.)
> - How many hours do the three time zones share?
> - Which questions fell the most, and how many people answered?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - A drop this size looks more like something happened than like low energy. Find the cause before choosing the fix.
> - Game nights first could come across as missing the point. The kudos channel is low-risk but probably won't move the score by itself.
> - Alternative: share the result with the team, ask each person what got harder, fix one thing they name, and tell them it was done.
> - The reorganisation may have cost them people, work they were proud of, and a clear purpose. An activity can help with the first two, not the third.
> - Activities: a payments send-off with the two engineers invited; a team-chosen fix-it day; short demos, recorded; a weekly photo or question thread; random pairs for a 25-minute chat. Start with the send-off, plus one small regular thing.
> - More for the list: story of how something got built; teach-me swaps; guest from a team that uses their work; relay build across time zones; end-of-quarter "things we're proud of" page. Run the send-off anyway, let the team pick one from the rest, and leave a blank line for their own ideas.
