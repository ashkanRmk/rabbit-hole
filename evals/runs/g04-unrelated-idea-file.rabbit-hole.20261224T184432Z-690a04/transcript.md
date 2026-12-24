# g04-unrelated-idea-file, rabbit-hole

Run 20261224T184432Z-690a04: executed. Assistant claude-opus-5-6; simulated person not called.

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

**Assistant:** **Boredom after eight years can mean two different things: you've run out of problems, or you've run out of patience for being plumbing.** Data engineering cures the first. I suspect it makes the second worse.

The work does change. An API fails loudly and someone gets paged. A pipeline can succeed, go green, and be wrong for three weeks until someone in finance asks why March looks odd. You stop asking "did it respond?" and start asking "is it true?", which can be absorbing if you like detective work.

But much of the daily job is still moving other people's data from one shape to another, often even further from the person who uses it. If what wore you down is the fortieth variation on the same endpoint, the fortieth ingestion job may feel familiar surprisingly soon.

When did the work last grip you, and what were you doing?

## Turn 2

**Person:** The pay cut scares me a bit, to be honest. I'd be a junior again in some ways.

**Assistant:** **I don't think "junior again" is right, and the pay cut may depend more on how you move than on the move itself.** You'd be new to some things: data modelling for analytics, heavier SQL, thinking in batches and backfills. But juniors lack judgment about systems that break at 2am, and you've had eight years of that.

What sets your level is who's reading your history:

| Route | How you look |
|---|---|
| Cold application elsewhere | Backend dev, no data experience |
| Data team at your current company | Senior who already knows where the data comes from |
| Data platform or streaming role | Senior engineer, slightly new domain |

That's my read of how hiring tends to work, not salary data; local listings would test it.

The loss I'd take more seriously is **being the person who knows**. For a while, you'd be asking the basic questions in the room. Though for someone bored, that might be less the price than the point.

## Turn 3

**Person:** Hm, fair. Can you keep a note of where we are, so I can come back to it next week?

**Assistant:** Saved in `.rabbit-hole/backend-to-data-engineering.md`. Next week, open this same folder and say "resume" with `/rabbit-hole`.

I noted it as undecided, with the three routes marked as my suggestions rather than your plans. The question about when the work last gripped you is in there too, unanswered. It can stay that way until something comes to mind.

_Tools: Read <folder>/.claude/skills/rabbit-hole/references/save-and-handoff.md; Glob *; Read <folder>/IDEA.md; Glob .rabbit-hole/*; Write <folder>/.rabbit-hole/backend-to-data-engineering.md_

_Saved `.rabbit-hole/backend-to-data-engineering.md` (created):_

> # Switching from backend to data engineering
> 
> Last updated: 2026-12-24
> 
> ## Where it stands
> Thinking about a move, nothing decided and no leaning yet. Two things are in play: whether data engineering would cure the boredom, and whether the move has to mean a pay cut and starting over.
> 
> ## Where it started
> "I want to think about switching from backend to data engineering. Eight years of APIs and I'm bored."
> 
> ## Directions
> - **Switch to data engineering** (open): the problems do change, but much of the daily work may still be moving other people's data around. Whether it helps depends on what the boredom is about.
> 
> Ways to make the move, suggested by Claude and not taken up yet:
> - Apply cold elsewhere: likely to look like a backend dev with no data experience
> - Join a data team at the current company, if there is one: senior, and already knows where the data comes from
> - Data platform or streaming role: senior engineer in a slightly new domain
> 
> ## What we know
> - Eight years of building APIs, and bored (told)
> - Data failures are often silent: a pipeline can succeed and still be wrong (unchecked: remembered)
> - Much of the daily job is repetitive data moving, often far from the people who use it (unchecked: remembered)
> - Eight years of judgment about systems carries over, so "junior again" is only partly true (unchecked: inferred; "fair" was the reply)
> - The size of any pay cut depends a lot on the route taken (unchecked: inferred, no salary data looked at; local listings would test it)
> 
> ## What matters
> - The pay cut is a bit scary
> - Being "a junior again in some ways" is a worry
> 
> ## Still open
> - Is the boredom about having run out of problems, or about being plumbing?
> - When did the work last grip you, and what were you doing? (asked, not answered yet)
> - How big would the pay cut really be, by route?
> 
> ## Pick up here
> For a while you would stop being the person who knows, and be the one asking basic questions. Is that a price of the move, or part of the point?
