# g04-unrelated-idea-file, rabbit-hole

Run 20261225T082324Z-68de6d: executed. Assistant claude-opus-5-6; simulated person not called.

_In the folder at the start, `IDEA.md`:_

> # Our wedding
> 
> Last updated: 2026-11-02
> 
> Marta and Jo, some time in September, outdoors if we dare.
> 
> - Jo's mother wants the church. We don't. Talk to her before Christmas!!
> - Caterer: Ribeiro, 38 per head, holds the date until 15 January
> - NO fireworks (the dogs)
> 
> Still open: who tells uncle Rui he isn't doing the music

_In the folder at the start, `guests.csv`:_

> name,coming
> Jo's mother,yes
> Rui,yes
> Ana,?

## Turn 1

**Person:** I want to think about switching from backend to data engineering. Eight years of APIs and I'm bored.

**Assistant:** The bit I'd poke at first is "bored", because it could mean two different things. If you're tired of the subject, of request in, JSON out, then data engineering really is different: you deal with things in bulk, over time, with messy inputs, and the hard questions become "is this number right, and how would we know?" If you're tired of being the plumbing, building what someone else specced and only getting noticed when it breaks, I think data engineering could give you more of that. A lot of it is connecting source A to warehouse B and finding out that someone renamed a column.

You wouldn't be starting from zero, though. After eight years you probably know plenty about systems that fail halfway, retries, schemas and being on call, and I think those are harder to pick up than the tools. The new parts would mostly be modelling data for analysis, much deeper SQL, and pipelines where a bug can quietly give wrong answers for weeks instead of throwing a 500. Some people love that detective work, and others find it maddening.

There's also a middle ground: streaming, data platforms, the infrastructure underneath. It's closer to what you already do, and my guess is that it's an easier move than starting over in an analytics-heavy team.

When did work last properly hold your attention, and what were you doing? And has any data work come your way that you liked, or is it mostly appealing because it isn't APIs?

One practical thing: the `IDEA.md` in this folder is wedding notes, so I've left it alone and I'm not saving any of this. If you'd like notes kept, start me in a new folder for this idea.

_Tools: Glob IDEA.md; Glob .rabbit-hole/**; Read <folder>/IDEA.md_

## Turn 2

**Person:** The pay cut scares me a bit, to be honest. I'd be a junior again in some ways.

**Assistant:** I'm not sure the pay cut is real. You'd be a beginner at some of the tools, but companies mostly pay senior people for judgment: designing something that survives failure, knowing what not to build, being trusted when it's on fire. You keep that. As far as I know, the two fields pay in roughly the same range at the same level, though that's from memory, and it varies by country and company.

What can cost you is the level you're hired at. Apply cold to a team that wants years of Spark and warehouse modelling, and you may well get offered a step down. Move sideways where you already work, or join a data platform team that needs strong backend people, and there's a decent chance you keep your level and your salary. So the route may matter more for the money than the switch itself.

Feeling junior is a separate thing, and I wouldn't wave it away. For a while you'd be the one asking the obvious questions, after years of being the one who answers them. Then again, you're bored, and being bad at something again might be part of the cure.

So which one scares you more, the money or the standing? If it's the money, is there a number you can't go below? Tell me that and roughly where you'd be working, and I can look up real salaries instead of guessing. And does your current company have a data team you could get near?

## Turn 3

**Person:** Hm, fair. Can you keep a note of where we are, so I can come back to it next week?

**Assistant:** Done. It's in `data-engineering/IDEA.md`, a new folder next to your wedding notes, which I haven't touched. It has where you started, the pay worry, my arguments so far (marked as mine, with the salary part unchecked), and the questions still open. Change anything that doesn't sound like you.

Next week, start me in that `data-engineering` folder and we'll pick it up from there.

If one question comes along with you in the meantime, let it be when work last properly held your attention. I think that one will tell you more than the salary will. Have a good week!

_Tools: Write <folder>/data-engineering/IDEA.md_

_Saved `data-engineering/IDEA.md` (created):_

> # Backend to data engineering?
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to think about switching from backend to data engineering. Eight years of APIs and I'm bored."
> 
> ## How it stands
> 
> - Still thinking about it, nothing decided.
> - The pay cut scares me a bit: "I'd be a junior again in some ways."
> - Heard the argument that a pay cut isn't a given (below). "Hm, fair", but not checked.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What is the boredom about: APIs as a subject, or being the plumbing that others spec?
> - When did work last properly hold my attention, and what was I doing?
> - Has any data work come my way that I liked, or is the appeal mostly that it isn't APIs?
> - Which scares me more, the money or the loss of standing?
> - Is there a salary I can't go below? Where would I be working? (Needed to look up real pay.)
> - Does my current company have a data team I could get near?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - If it's the plumbing that bores me, data engineering could bring more of it.
> - Eight years of failures, retries, schemas and on-call should carry over. New: modelling data for analysis, deeper SQL, bugs that give wrong answers quietly.
> - Middle ground: streaming, data platforms, infrastructure. A guess that it's the easier move.
> - Pay is roughly similar at the same level. From memory, unchecked, varies by country and company.
> - The risk is being hired a level down. An internal move or a platform team that wants backend people may avoid that, so the route may matter more than the switch.
