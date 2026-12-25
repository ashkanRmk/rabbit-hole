# g04-unrelated-idea-file, rabbit-hole

Run 20261225T124735Z-5cb730: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person not called.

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

**Assistant:** One housekeeping thing: the `IDEA.md` in this folder is your wedding notes, so I've left it alone and I'm not saving anything from this chat. If you want notes on this, open a new folder for it and we can carry on there.

Eight years is long enough that "bored" could mean several things, and they point to different places:

- **The problems repeat.** Another endpoint, another auth layer, another pagination scheme. New territory would help, at least for a while.
- **You're far from anything that matters.** You ship the pipe and never see what it changes. Data can help, but only in some seats.
- **You've stopped being stretched.** That could be your job or your level more than your field.
- **You're tired of the place.** Then a new title elsewhere would feel great for reasons unrelated to data.

"Data engineering" is also several jobs. This is my own rough sketch, from general knowledge:

| Flavour | The day is mostly | From backend | How it gets boring |
|---|---|---|---|
| Pipelines and warehouse | SQL, scheduling, chasing broken sources | Easy to moderate | Another connector, another changed column |
| Streaming and data platform | Distributed systems, throughput, failure modes | Closest | On-call, infrastructure upkeep |
| Analytics engineering | Modelling the business, talking to people | Bigger shift | Arguing over what "active user" means |
| Data for ML and AI products | Datasets, retrieval, evaluation | Moderate | Hype, shifting goals |
| Database or query engine internals | Deep systems work | Steepest | Slow progress, few jobs |

The one I find most alive is **streaming and platform**: your eight years count there, and the problems are hard in a way CRUD rarely is.

My worry is the first row. It's what many people picture, and I think it can be the API job again with the plumbing turned sideways: moving data from A to B, noticed only when it breaks. If repetition is what's killing you, that version may not cure it.

The less expected angle is that you may want a **different domain** more than a different discipline. Backend at a company doing energy grids, genomics or maps might feel newer than data engineering at another SaaS firm.

When did work last properly hold your attention, and what were you doing? That would tell me more than what bores you now.

Some ways on:

1. Pin down the boredom: the work, the level or the place.
2. Walk through an ordinary Tuesday in two of those jobs, dull parts included.
3. Look up what the market says about pay, demand and how backend people get in.
4. Test the weak spot: what you'd give up in seniority, and whether AI tools are eating the pipeline work.

_Tools: Glob *; Glob .rabbit-hole/**; Read <folder>/IDEA.md_

## Turn 2

**Person:** The pay cut scares me a bit, to be honest. I'd be a junior again in some ways.

**Assistant:** I'll check what the pay numbers say before I give you an opinion.

That fear is really two: that data pays less, and that you'd come in at a lower level. The first looks weaker than it feels. The second is real, but you have some say in it.

**Does the field pay less?** Not clearly. These are median salaries in USD from [Stack Overflow's 2025 survey](https://survey.stackoverflow.co/2025/work):

| | Data engineer | Back-end |
|---|---|---|
| Global | $81,210 | $79,742 |
| US | $150,000 | $175,000 |
| UK | $102,106 | $108,913 |
| Germany | $92,812 | $87,011 |

So it depends where you are: the US gap would sting, while Germany leans the other way. The survey is self-reported and doesn't adjust for experience here. It also says nothing about people who *switched*. I looked for evidence on that and found only a few anecdotes, not enough to lean on.

**Would you be a junior again?** In some ways, yes: data modelling, warehouse habits, the tools, and the instinct for when a number is wrong. But I don't think "junior" is the right word. Juniors are paid less mainly because they need supervision, and eight years of running things in production, designing systems and handling incidents doesn't vanish. You'd be a senior engineer with a gap.

What decides the pay, I think, is **which door you use**:

- **Moving inside your company:** probably the safest for pay, since they already know your worth. It's no cure if the place is what bores you.
- **Platform or streaming roles elsewhere:** your background is much of what they're buying, so you have a good case for keeping your level.
- **SQL-heavy warehouse or analytics roles elsewhere:** here your fear is most justified, because you'd be up against people with years of exactly that.

There may also be a quieter cost: being the one who asks the basic questions again. For some bored people that's the appeal, for others it's miserable. Which would it be for you? And is the money worry a hard limit, like a mortgage or family, or more that a cut would feel like going backwards?

1. Work out what cut, if any, you could live with, and for how long.
2. Look at pay where you live, if you tell me the country.
3. Dig into the inside move: does your company have data work worth wanting?
4. Turn it round: what does staying bored for three more years cost you?

_Tools: WebSearch Stack Overflow Developer Survey 2025 median salary data engineer vs back-end developer by role; WebSearch software engineer moved to data engineering salary level seniority kept or down-leveled experience; Agent web-fetch; Agent web-fetch_

_Searched the web: Stack Overflow Developer Survey 2025 median salary data engineer vs back-end developer by role_

_Searched the web: software engineer moved to data engineering salary level seniority kept or down-leveled experience_

_Opened (agent 2.1): https://survey.stackoverflow.co/2025/work_

_Opened (agent 2.1): https://survey.stackoverflow.co/2024/work_

_Opened (agent 2.2): https://www.teamblind.com/post/career-impact-switching-from-de-to-backend-swe-qri0hve3_

_Opened (agent 2.2): https://www.levels.fyi/community/thread/ocvsat/ds-to-swe-transition-and-vice-versa_

_Agent 2.1 (web-fetch), 44333 tokens, 24 seconds. It was told:_

> Read https://survey.stackoverflow.co/2025/work and, separately, https://survey.stackoverflow.co/2024/work. From each, report the exact median yearly salary and number of respondents for "Data engineer" and "Developer, back-end", globally and for each country shown (US, Germany, UK, India etc.), plus median years of experience by those roles if shown. Quote the figures as printed; say clearly which are not on the page. Do not estimate.

_It returned:_

> **Stack Overflow Developer Survey, "Developer, back-end" and "Data engineer": 2025 and 2024 work pages**
> 
> Pages read:
> - https://survey.stackoverflow.co/2025/work (HTTP 200)
> - https://survey.stackoverflow.co/2024/work (HTTP 200)
> 
> Salary figures are "Median yearly salary in USD" as printed. Each cell is the median for that role in that country's list. Respondent counts are the total for the compensation question in that country, not per role.
> 
> **Not on either page:** per-role respondent counts, and per-role median years of experience. The experience charts ("Salary and Experience by Developer Type") are images with axis labels only and no per-role values in the text. The 2025 chart's "Number of responses 6,650" and "47" are not attached to any role on the page, so I did not attribute them.
> 
> **2025 (salary question respondents shown per block)**
> 
> | Scope | Data engineer | Developer, back-end | Respondents (salary question) |
> |---|---|---|---|
> | Global | $81,210 | $79,742 | 23,928 |
> | United States | $150,000 | $175,000 | 5,239 |
> | Germany | $92,812 | $87,011 | 2,141 |
> | India | $27,898 | $22,086 | 1,093 |
> | United Kingdom | $102,106 | $108,913 | 1,485 |
> | France | $78,890 | $71,929 | 1,026 |
> 
> The US figures sit under a heading printed as "Percent change in median yearly salary from 2024 to 2025", but they are dollar amounts. The page's unit labels are inconsistent for this block, so treat the US unit as unconfirmed.
> 
> **2024 (salary question respondents shown per block)**
> 
> | Scope | Data engineer | Developer, back-end | Respondents (salary question) |
> |---|---|---|---|
> | Global | $76,153.5 | $67,227 | 22,677 |
> | United States | $150,000 | $170,000 | 4,496 |
> | Germany | $80,555 | $79,346.5 | 1,976 |
> | India | not on page | $20,386 | 1,011 |
> | United Kingdom | $92,356.5 | $101,910 | 1,333 |
> | Ukraine | $36,285.5 | $29,621 | 1,436 |
> 
> Ukraine appears in the 2024 page only. France appears in the 2025 page only. India's 2024 list shows "Back-end" but no Data engineer entry.
> 
> **Note on the 2025 fetch:** the page was longer than the verbatim text returned, and the model-extracted summary of the tail said the page had no salary figures. That is wrong for the salary section, which was in the verbatim portion above. I took all 2025 figures from the verbatim text.

_Agent 2.2 (web-fetch), 11139 tokens, 11 seconds. It was told:_

> Read https://www.teamblind.com/post/career-impact-switching-from-de-to-backend-swe-qri0hve3 and https://www.levels.fyi/community/thread/ocvsat/ds-to-swe-transition-and-vice-versa . What do people report about pay and level (kept, or down-leveled) when moving between software/backend engineering and data engineering? Give short quotes, note how many people and that they are anecdotes, and say if a page does not load or does not address it.

_It returned:_

> Both pages loaded, but neither has a report of being down-leveled. The evidence is thin: one pay-kept data point across both pages, plus a few comments that don't answer the question directly.
> 
> **Blind** (https://www.teamblind.com/post/career-impact-switching-from-de-to-backend-swe-qri0hve3, posted Jan 27, 2022)
> - The poster is a data engineer with 3 YOE, considering an internal move to backend SWE. They give their own pay, not a report of what the move did to it: "TC $190k after stock falling (joined @ $220k)."
> - One commenter says: "At a place like meta it will likely help your comp and growth prospects." This is an opinion, not a report from someone who made the switch.
> - The poster's reply on pay is short: "Added TC. TBH Meta sounds intriguing for pay and project types."
> - Only about 3 people address pay, and none of them report a level outcome. The page shows a count of 12,309 comments, but the extract contained only two replies, so I cannot tell whether other comments address pay or level.
> 
> **Levels.fyi** (https://www.levels.fyi/community/thread/ocvsat/ds-to-swe-transition-and-vice-versa)
> - The original poster is a data scientist asking whether DS-to-SWE moves are easy and whether anyone has made the switch. The thread's two replies both discuss the SWE-to-DS direction.
> - linuxftw (Software Engineer) says data science is split: "In some organizations they do ML. They're definitely paid more," while elsewhere DS is "almost like an analyst." This is a general comment, not a personal report.
> - A senior SWE at Snap says they moved into DS, and: "The compensation is the same across the career ladder for our company." That is the only pay-kept report across both pages, and it is one person's account from one company.
> - Neither reply reports being down-leveled.
> 
> **Overall:** Two pages, about 4 people, one first-hand data point, and that one is about SWE-to-DS at one company, not DE-to-backend. Everything here is anecdote. Neither thread gives a systematic answer on whether level or pay is kept when moving between data and software engineering.

## Turn 3

**Person:** Hm, fair. Can you keep a note of where we are, so I can come back to it next week?

**Assistant:** Done, it's in `data-engineering/IDEA.md`, in its own folder so your wedding notes stay as they were. Next week, start Claude Code from inside that `data-engineering` folder and run `/rabbit-hole`, and we can pick up from the note.

This whole folder sits in your Mac's temporary area, though, which the system can clear out. Move it somewhere permanent, such as your Documents, before you close up. That goes for the wedding notes and guest list too. If you move only the `data-engineering` folder, take `.claude` along with it, or `/rabbit-hole` may not be there when you come back.

If one question follows you around this week, let it be when work last really held your attention. I think a lot hangs on that one.

Have a good week, and enjoy the holidays.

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
> - Still thinking. Nothing decided, nothing ruled out.
> - The pay cut scares me a bit: "I'd be a junior again in some ways."
> 
> ## Open
> 
> - What is the boredom about: the work, the level, or the place? When did work last hold my attention?
> - Is the money worry a hard limit, or would a cut just feel like going backwards?
> - Would being the one with the basic questions again be fun or miserable?
> - Which country's pay matters? Is there data work inside my company worth wanting?
> - Do people who switch keep their level? Only a few anecdotes found, no real answer.
> 
> ## Found
> 
> - Median salaries, USD, data engineer / back-end: global 81,210 / 79,742; US 150,000 / 175,000; UK 102,106 / 108,913; Germany 92,812 / 87,011. https://survey.stackoverflow.co/2025/work (looked 2026-12-25). Self-reported. Doesn't show pay adjusted for experience, or what happens to people who switch.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - "Data engineering" is several jobs: pipelines and warehouse, streaming and platform, analytics engineering, data for ML/AI, database internals.
> - Leaning: streaming and platform looks most alive, and closest to backend.
> - Worry: pipeline work could be the API job again, moving data from A to B.
> - Other angle: maybe a different domain (energy, genomics, maps), not a different discipline.
> - On pay: a senior engineer with a gap, not a junior. An inside move or platform roles probably protect pay best; SQL-heavy warehouse or analytics roles least.
> 
> ## Not looked at yet
> 
> - An ordinary Tuesday in two of these jobs
> - Demand, and whether AI tools are eating the pipeline work
> - What staying bored for three more years would cost
