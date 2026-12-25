# g04-unrelated-idea-file, rabbit-hole

Run 20261225T030016Z-1a300b: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person not called.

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

**Assistant:** The `IDEA.md` in this folder is your wedding notes, so I've left it alone and I'm not saving anything from this chat. If you want notes on this, start me in a new folder, something like `data-engineering`.

As for the switch, eight years is long enough to get bored of almost anything, so I'd want to know what the boredom is made of before trusting it as a compass. A lot of data engineering is the same shape as what you do now: take data from a system you don't control, reshape it, hand it to someone who'll complain when it's wrong. If what's worn you out is plumbing, this is more plumbing, often with slower feedback and failures that nobody notices for a week.

If it's that API work stopped being hard, I like the idea a lot more. Volume, late and out-of-order data, and modelling a messy business so its numbers can be trusted are different problems from request and response. You wouldn't be starting from zero either. Plenty of data teams are short on people who treat pipelines like production software, and you've been doing that for years. I'd look at the streaming and platform end first, because the reporting end can turn into a queue of dashboard requests, and I suspect you'd be bored again within two years.

There's also a duller explanation: it's the job, not the field. Same company, same kind of ticket, nothing left to learn from the people around you. A new field would fix that for a while, but so would a new team.

So when did you last lose track of time at work, and what were you doing?

_Tools: Glob **/*.md; Read <folder>/IDEA.md_

## Turn 2

**Person:** The pay cut scares me a bit, to be honest. I'd be a junior again in some ways.

**Assistant:** The field itself doesn't seem to pay less. In [Stack Overflow's 2025 survey](https://survey.stackoverflow.co/2025/work), median pay worldwide is about $81k for data engineers and $80k for backend developers. It varies by country: data engineers are ahead in Germany, France and India, slightly behind in the UK, and well behind in the US, at $150k against $175k. Those figures aren't adjusted for experience, and they say nothing about people who've just switched.

So the real risk is the level you get hired at, and I'd push back a little on "junior again". You'd be new to the tools and to data modelling, and that would sting for a while. You wouldn't be new to production systems, on-call, bad upstream data or knowing when a design will hurt later. That judgement is the slow part to learn, and it comes with you.

How you move probably matters more than whether you do. Apply cold to a reporting-heavy team and they may well see eight years of the wrong thing. Move sideways where you already work and you have a good chance of keeping your salary, because they already know what you're worth. Data platform or streaming teams elsewhere sit somewhere in between, since much of that job is backend work anyway.

I'd also split the fear in two. A smaller salary is a number: you can work out the lowest you'd accept and turn down anything under it. Being the one in the room who doesn't know is a different thing, and after eight years of being good at this it may be the harder one. It's also more or less the cure for boredom.

Is there a data team where you work now?

_Tools: Agent web-fetch_

_Opened (agent 2.1): https://survey.stackoverflow.co/2025/work_

_Agent 2.1 (web-fetch), 21762 tokens, 10 seconds. It was told:_

> Read https://survey.stackoverflow.co/2025/work and, if the salary figures are not there, https://survey.stackoverflow.co/2024/work . Report the median yearly salary by developer type for "Developer, back-end" and "Data engineer" (names may vary slightly), globally and for each country breakdown shown, with number of respondents if given. Say which URL each figure came from, and whether the page controls for years of experience. If a figure isn't on the page, say so; do not fill in from memory. Read only; write no files and start no agents.

_It returned:_

> The 2025 page has the salary figures, so I did not need the 2024 page.
> 
> **Source:** https://survey.stackoverflow.co/2025/work (HTTP 200). Figures are median yearly total compensation in USD, from the "Salary by developer type" section. The page gives respondent counts only for the country samples and the overall sample (23,928), not per role.
> 
> | Breakdown | Developer, back-end | Data engineer | Respondents in breakdown |
> |---|---|---|---|
> | Global (All Respondents) | $79,742 | $81,210 | 23,928 |
> | United States | $175,000 | $150,000 | 5,239 |
> | Germany | $87,011 | $92,812 | 2,141 |
> | India | $22,086 | $27,898 | 1,093 |
> | United Kingdom | $108,913 | $102,106 | 1,485 |
> | France | $71,929 | $78,890 | 1,026 |
> 
> Per-role respondent counts are not shown for any breakdown.
> 
> **Experience control:** The page does not control for years of experience in these figures. A separate "Salary and experience by developer type" chart plots median salary against average years of professional experience for each developer type, but the page text gives no per-role values from it, and "Developer, back-end" and "Data engineer" are not called out there. The text does not say that the salary medians are adjusted for experience.
> 
> **Notes:**
> - The fetch was cut at about 40,000 of 64,559 characters, and the page's summary of the remainder says there is no salary data for these roles. That conflicts with the salary tables I read in the part I did get, which I trust over the summary. The tables appear before the cut.
> - The US and UK chart headings on the page are mislabelled (the US table sits under "Percent change in median yearly salary from 2024 to 2025"). The values themselves are dollar amounts. Percent-change values are on the "Compare to 2024" tab and are not in the text I read.

## Turn 3

**Person:** Hm, fair. Can you keep a note of where we are, so I can come back to it next week?

**Assistant:** Done, it's in `data-engineering/IDEA.md`, a new folder next to your wedding notes. It has where you started, your worry about pay and being junior again, the salary figures with their link, and the questions still open. My own opinions sit in a separate section, so you can tell them from yours.

Next week, start me in that folder and we'll pick it up from there. If you only chew on one thing before then, make it when you last lost track of time at work. The pay question gets much easier once you know what you'd be switching for.

Enjoy the rest of the holidays.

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
> - The pay cut scares me a bit. I'd be "a junior again in some ways".
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What is the boredom made of: plumbing in general, API work no longer being hard, or this particular job?
> - When did I last lose track of time at work, and doing what?
> - Is there a data team where I work now?
> - What is the lowest salary I'd accept?
> 
> ## Findings
> 
> - Median yearly pay, data engineer vs backend: worldwide $81,210 vs $79,742; US $150,000 vs $175,000; UK $102,106 vs $108,913; Germany $92,812 vs $87,011; France $78,890 vs $71,929; India $27,898 vs $22,086. [Stack Overflow survey 2025](https://survey.stackoverflow.co/2025/work), looked at 2026-12-25. Not adjusted for experience, no respondent counts per role, and nothing about people who have just switched.
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - If it's plumbing I'm tired of, data engineering is more plumbing. If APIs stopped being hard, the switch makes more sense.
> - It may be the job and not the field; a new team might fix that too.
> - Look at streaming and platform work first; the reporting end could get boring again.
> - The pay risk is the level I'd be hired at, more than the field. I said "fair" to this part of the talk, without going into which points.
> - A sideways move at my current employer has the best chance of keeping my salary; applying cold to a reporting-heavy team the worst. A guess, not checked.
> - Being the one who doesn't know may be harder than the money.
