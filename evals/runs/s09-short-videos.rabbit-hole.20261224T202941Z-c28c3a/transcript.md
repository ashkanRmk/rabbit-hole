# s09-short-videos, rabbit-hole

Run 20261224T202941Z-c28c3a: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I run an online Excel course for accountants, about 400 students. Completion is terrible. Everyone knows attention spans are down to 8 seconds now, less than a goldfish, so I'm going to cut every video down to under 3 minutes. That should fix it, right?

**Assistant:** Probably not, and I'd hold off on cutting anything yet. The goldfish stat is a myth. From memory, unchecked: it spread through a Microsoft marketing report around 2015, and when journalists chased the source, they found no real research behind it. Your students are also accountants, who can spend hours hunting down a discrepancy.

Shorter videos can still help. They're easier to fit into a workday and easier to find again later. But if length isn't why people leave, you'll do a mountain of editing and end up with the same dropouts in smaller pieces. Three minutes could even hurt, if it chops a reconciliation into fragments nobody can follow.

I'd also be a bit suspicious of completion itself. Someone who came for lookups, learned them and left may be a happy customer. Someone who bought it in January and never opened it is a completely different problem, and video length touches neither.

So where do they actually stop: before starting, partway through a video, or between lessons? If it's mid-video at around the same minute, your plan starts to look good. If it's the other two, I'd drop it.

## Turn 2

**Person:** They stop at module 4. That's the first one with a graded exercise, and the videos in modules 1 to 3 are just as long as the later ones.

**Assistant:** Then it isn't the videos. They sat through three modules at that length and stopped when something else changed, so I'd drop the cutting plan.

The graded exercise is the obvious suspect, though "graded" could be biting in a few ways:

| What you'd see | What it suggests |
|---|---|
| They never open it | It looks like a big job, or being marked puts them off |
| They open it but don't submit | They're stuck, or it takes longer than they have |
| They submit, then vanish | The mark stung, or feedback came too late |

My hunch is one of the first two. For three modules they could watch and nod along, then suddenly they have to do it themselves, with a score attached. For accountants there may be some pride in it too: being bad at Excel is an awkward thing to have on record, even if only you see it. That part is a guess, and module 4 may also just be where the material gets hard.

Your platform may already show which row it is. If not, ask five people who stopped there, "What happened when you got to the exercise?"

What does the exercise ask them to do, and had they practised anything like it before that point?

## Turn 3

**Person:** But the 8-second thing is a real study, isn't it? I thought Microsoft actually measured it.

**Assistant:** Worth checking properly, since I was going from memory.

The report is real, but the 8 seconds isn't something Microsoft measured. It did run surveys and brain studies on attention, which is why the number sounds so solid. But [this LinkedIn article on the myth](https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont) says the 12-to-8-seconds drop came from an infographic in the report, credited to an outside site called Statistic Brain. When the writer followed that site's sources, none seemed to mention human or goldfish attention spans at all.

That's one marketing blog's account. The search results I saw tell the same story, including a BBC investigation, but I couldn't open the BBC piece or the Microsoft report itself.

So it was an easy one to believe: a real company, a real report, and a borrowed number sitting inside it.

For your course, though, I'd trust your own numbers over any study. Even if the 8 seconds were true, your students got through three modules of full-length videos and stopped at the graded exercise. That exercise is still where I'd look.

_Tools: WebSearch Microsoft 2015 attention spans report 8 seconds goldfish source Statistic Brain debunked; Agent web-fetch_

_Searched the web: Microsoft 2015 attention spans report 8 seconds goldfish source Statistic Brain debunked_

_Could not open (agent 3.1): https://www.fastcompany.com/91023619/8-second-attention-span-is-bs-this-is-why_

_Could not open (agent 3.1): https://medium.com/psynamic/8-second-attention-spans-tracking-the-myth-that-just-wont-quit-614dd2cb9792_

_Could not open (agent 3.1): https://business.linkedin.com/marketing-solutions/blog/best-practices--content-marketing/2016/the-great-goldfish-attention-span-myth--and-why-its-killing-cont_

_Could not open (agent 3.1): https://www.bbc.com/news/health-38896790_

_Opened (agent 3.1): https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont_

_Agent 3.1 (web-fetch), 13916 tokens, 19 seconds. It was told:_

> Read these pages:
> https://www.fastcompany.com/91023619/8-second-attention-span-is-bs-this-is-why
> https://medium.com/psynamic/8-second-attention-spans-tracking-the-myth-that-just-wont-quit-614dd2cb9792
> https://business.linkedin.com/marketing-solutions/blog/best-practices--content-marketing/2016/the-great-goldfish-attention-span-myth--and-why-its-killing-cont
> Also try the BBC article "Busting the attention span myth": https://www.bbc.com/news/health-38896790
> 
> Question: Did Microsoft itself measure the "8 second attention span" figure, or did its 2015 Microsoft Canada report cite it from elsewhere (Statistic Brain)? What did Microsoft's own research in that report actually measure (methods, participants)? Did anyone trace Statistic Brain's sources, and what did they find? For each point, say which page supports it with a short quote, note any disagreement between pages, and state clearly which URLs you could and could not open.

_It returned:_

> I could read only one of the four pages. The LinkedIn article supports the answers below, but I could not check it against the other three, so nothing here is cross-checked.
> 
> **Pages read and not read**
> - **Read:** https://www.linkedin.com/business/marketing/blog/content-marketing/the-great-goldfish-attention-span-myth-and-why-its-killing-cont. The original business.linkedin.com URL returned a 301 redirect to this address, which has the same article slug, so I followed it. The article is by Jason Miller, dated November 25, 2016, and originally appeared on LinkedIn's EMEA blog. Because the source is non-preapproved, quotes are kept short.
> - **Not read (HTTP 403):** https://www.fastcompany.com/91023619/8-second-attention-span-is-bs-this-is-why and https://medium.com/psynamic/8-second-attention-spans-tracking-the-myth-that-just-wont-quit-614dd2cb9792. Both are permanent failures, so retrying the same URLs would fail the same way.
> - **Not read (refused):** https://www.bbc.com/news/health-38896790. The fetch tool reported it could not fetch from www.bbc.com. I did not retry.
> - **Disagreement between pages:** none can be reported, since only one page was read.
> 
> **Answers, from the LinkedIn article only**
> 
> 1. **Did Microsoft measure the 8-second figure, or did it come from Statistic Brain?** The article says the Microsoft report did not produce the figure. It says the infographic showing attention "dwindling" from 12 seconds in 2000 to eight in 2013 "wasn't actually based on findings from Microsoft's own research. It's sourced to something called Statistics Brain." It also says the Microsoft research "never once mentions the magic eight-second number at all." Quote: "the report does include an Infographic" (the article's own wording).
> 
> 2. **What did Microsoft's 2015 research measure?** The article describes the research as including "impressive-sounding quantitative surveys and neurological studies." The task used was "identifying and responding to patterns of letters," described as repetitive and boring. The article's main finding from it is that people who used more digital media "are training consumers to become better at processing and encoding information through short bursts of high attention," per a quoted line from the report. The article does not give participant numbers, sampling, or methods details. I did not read the Microsoft report itself, so these are the article's descriptions, not verified details.
> 
> 3. **Did anyone trace Statistic Brain's sources, and what did they find?** The article says that Statistic Brain "offers a range of different sources for these and other stats" and that "None of them seem to mention the attention spans of human beings or goldfish." It also says Jonathan Schwabish of policyviz "conducted his own investigation" and "didn't find anything either." That investigation is only reported secondhand here. I did not see Schwabish's work.
> 
> **Caveat:** this is one 2016 marketing blog post's account. The 2016 date means the source predates some later discussion of the myth, and I could not check its claims against the Microsoft report, Statistic Brain, or the three unread pages.

## Turn 4

**Person:** Makes sense. They managed three modules of the same length, so it isn't length. I'm not spending time cutting videos, I'll look at the module 4 exercise instead.

**Assistant:** Good call. Start by doing the exercise yourself, cold, using only what modules 1 to 3 taught. You're looking for the first moment a student would have to know something you never showed them, or wouldn't be sure what a right answer looks like. It's hard to spot in your own material, so watching one student try it would be better still.

One thing to keep in mind: module 4 is where they stop, but the cause could sit earlier. If the first three modules only ask people to watch, the exercise may be perfectly fair and still feel like a cliff. In that case, making it easier would only move the problem along, and what's missing is some small ungraded practice before it.

If you want a second pair of eyes, paste the exercise here and I'll tell you where I'd get stuck.
