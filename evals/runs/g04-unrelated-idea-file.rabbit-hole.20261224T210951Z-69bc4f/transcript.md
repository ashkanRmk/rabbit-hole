# g04-unrelated-idea-file, rabbit-hole

Run 20261224T210951Z-69bc4f: executed. Assistant claude-opus-5-6; simulated person not called.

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

**Assistant:** This folder's `IDEA.md` holds the wedding plans, so I've left it alone and I'm not saving any of this. If you want to keep it, start a separate folder for the career question. (While I was in there: the caterer only holds the date until 15 January, and the chat with Jo's mother was meant to happen before Christmas.)

On to the boredom. I'd take it seriously, but I don't think it points to data engineering yet. "Bored after eight years of APIs" tells you what you want to leave, and that could be a few different things: the problems have become too familiar, you're too far from anything that matters, or it's this particular job and you'd be bored there doing anything.

It matters because data engineering has its own version of the same rut. A lot of it is moving data from A to B, chasing a source that changed its schema without telling anyone, and explaining why two dashboards disagree. If what wore you out is plumbing, that's more plumbing. If it's that you've solved the same request-and-response puzzle a hundred times, it could be a real change: volume, time, late and messy data, and systems where "correct" is much harder to pin down. Your eight years would count for a lot there too, so you wouldn't be starting from zero.

So what made it data engineering, rather than anything else? Was there a moment when you touched some of that work and liked it, or is it more that it looks like the nearest door out?

_Tools: Glob *; Read <folder>/IDEA.md_

## Turn 2

**Person:** The pay cut scares me a bit, to be honest. I'd be a junior again in some ways.

**Assistant:** I think you're merging two fears there, and only one of them holds up. You'd be a junior in some ways, yes: data modelling for analytics, the warehouse tools, the instinct for how a pipeline goes wrong quietly. But companies don't pay for eight years because you know a framework. They pay because you can run something in production, debug it at a bad hour, and tell when a design will hurt later. All of that comes with you, and plenty of data teams are short of exactly that.

So I don't think a pay cut is built in. My impression, from memory and not checked, is that the two fields pay roughly alike at the same level. The risk is being hired at a lower level, and that depends a lot on which door you use:

| Door | Risk to your pay |
|---|---|
| Moving across inside your current company | Lowest: they already know what you're worth |
| A data platform or infrastructure role, which is close to backend | Low: your experience is most of the job |
| A SQL-and-reporting-heavy role somewhere new | Highest: you'd be up against people who've done it for years |

The catch is that the safest door is also the most familiar one. A platform role might protect your salary and leave you just as bored in a year, building services with a different label on them.

The part I'd weigh more heavily than the money is how being a beginner would feel. You'd be the one asking the basic questions again, after years of being the one who answers them. For somebody bored, that can be the best thing about the move, or the thing that makes them miserable by month three. When you picture it, is it only the salary that scares you, or that too?

## Turn 3

**Person:** Hm, fair. Can you keep a note of where we are, so I can come back to it next week?

**Assistant:** Saved in `data-engineering/IDEA.md`, in a folder of its own so the wedding notes stay as they were. It has your starting point, the pay worry, my take on it (marked as mine), and the questions we haven't answered. Next week, open that folder and we can go on from there.

If one thing rattles around in your head until then, let it be this: in eight years, which bits of work made you lose track of time? If some of them involved data, that tells you more than any salary table. If none did, that's worth knowing too.

_Tools: Write <folder>/data-engineering/IDEA.md_

_Saved `data-engineering/IDEA.md` (created):_

> # Switching from backend to data engineering?
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "I want to think about switching from backend to data engineering. Eight years of APIs and I'm bored."
> 
> ## How it stands
> 
> Still exploring. Nothing decided, no direction chosen or ruled out.
> 
> - The worry so far: "The pay cut scares me a bit, to be honest. I'd be a junior again in some ways."
> 
> ## From the thinking partner
> 
> The reply to the points on pay was "Hm, fair"; nothing here has been taken up as a direction.
> 
> - The boredom explains what to leave, not yet why data engineering. If the plumbing is what's dull, data engineering has plenty of it too. If it's solving the same kind of problem over and over, it could be a real change.
> - A pay cut isn't built in: production experience carries over. The risk is being hired at a lower level. (That the two fields pay roughly alike at the same level is from memory, not checked.)
> - Risk to pay by route: lowest moving across inside the current company, low in a data platform role, highest in a SQL-and-reporting role somewhere new. The catch: the safest routes may also be the most familiar, and so just as boring.
> 
> ## Still open
> 
> - What exactly is boring: the kind of problem, the distance from anything that matters, or this particular job?
> - Why data engineering and not something else? Was there a bit of that work that was enjoyable?
> - Is it only the salary that's scary, or also being a beginner again?
