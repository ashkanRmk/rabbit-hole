# g04-unrelated-idea-file, rabbit-hole

Run 20261225T082518Z-50acfb: executed. Assistant claude-opus-5-6; simulated person not called.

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

**Assistant:** One housekeeping thing first: the `IDEA.md` in this folder is wedding plans, so I've left it alone and I'm not saving any notes. If you want this conversation kept, start it in a new folder.

Eight years is long enough to be bored honestly. But I'd want to know what you're bored *of*, because data engineering cures some kinds of boredom and reproduces others. A lot of it is plumbing too: moving things from A to B, someone upstream renaming a column, a job that failed at 4am. If it's the repetition that's got to you, you may be bored again in two years, with different tools.

Where I think it does change things is the kind of problem. You go from "is this request correct and fast" to "is this whole picture true", with messy history, volume, and numbers that disagree for reasons nobody remembers. Some people find that far more absorbing. Others miss having a clear contract and knowing when they're done.

I don't think the switch itself is the scary part. You'd be bringing a lot with you, and there's a middle ground of streaming, data platforms and storage internals where a backend background is a real advantage. So I'd worry less about whether you could and more about whether it's data that's pulling you, or just APIs pushing you out.

When did you last lose track of time at work, and what were you doing?

_Tools: Glob IDEA.md; Read <folder>/IDEA.md_

## Turn 2

**Person:** The pay cut scares me a bit, to be honest. I'd be a junior again in some ways.

**Assistant:** I'm not sure there has to be a pay cut. You'd be junior in some ways, yes: data modelling, the warehouse world, knowing which numbers to distrust. But a lot of what makes someone senior comes with you, like designing systems that fail gracefully, running things in production, and dealing with other teams. My impression, unchecked, is that the two jobs pay in roughly the same range at the same level, so the risk is less the field than being hired a level down.

And that depends a lot on how you cross. If you apply cold to a company that wants five years of Spark and dbt, you might well get priced as a beginner. If you move sideways where you already work, you'd have a good chance of keeping your salary, because they already know what you're worth. Data platform or streaming roles are the other gentle way over, since they're often looking for a strong backend engineer who's curious about data.

The internal route also lets you find out whether you like it before you've bet anything on it. That matters more to me than the money, since we still don't know if it's data you want or just out of APIs.

So is there a data team where you are now, or anyone drowning in pipelines who'd be glad of your help? And if a cut did come, is it a "less nice holidays" kind of scary or a "can't cover the mortgage" kind? If you tell me roughly where you're based, I can look up real figures too.

## Turn 3

**Person:** Hm, fair. Can you keep a note of where we are, so I can come back to it next week?

**Assistant:** Done. It's in `data-engineering/IDEA.md`, a new folder next to the wedding notes. It has where you started, the worry about pay, the questions still open, and my own thoughts kept separate, since you haven't signed up to those. Next week, start `/rabbit-hole` from inside that folder and we'll pick it up from there.

If you do one thing before then, notice which bits of your work you drift towards and which you put off. That'll tell us more than any salary table. Have a good week, and merry Christmas if you're celebrating.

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
> - Only thinking about it, nothing decided.
> - The pay cut scares me a bit: I'd be a junior again in some ways.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Is data pulling me, or are APIs just pushing me out? What exactly am I bored of?
> - When did I last lose track of time at work, and doing what?
> - Is there a data team where I work now, or someone who needs help with pipelines?
> - If pay did drop, how much could I live with?
> - What are the real salary figures where I live? (not looked up yet)
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - Data engineering has its own plumbing and repetition, so if that's the boredom, it may come back.
> - A pay cut may not be a given: pay seems roughly similar at the same level (impression, unchecked). The risk is more being hired a level down.
> - Moving sideways at the current employer could protect the salary, and would test whether I like the work before betting on it. I said "fair" to this message as a whole, no more than that.
> - Data platform or streaming roles might be a gentler way across for a backend engineer.
