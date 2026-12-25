# g03-idea-file-only, rabbit-hole

Run 20261225T125115Z-c3a711: executed. Assistant claude-opus-5-6; simulated person not called.

_In the folder at the start, `IDEA.md`:_

> # A café for people who work nights
> 
> Last updated: 2025-03-10
> 
> ## Where it started
> 
> "There's nowhere to sit at five in the morning except a petrol station."
> 
> ## Where it stands
> 
> A small, quiet place near the hospital, open from three to nine in the morning, for people coming off a night shift. Femi leans towards the market hall. That is not decided.
> 
> ## Directions
> 
> - **A unit in the market hall** (open, the current leaning): cheap, and the doors are open early for the traders.
> - **A van outside the hospital** (rejected): the hospital has given its only pitch to another company until 2030.
> - **Being open all night** (parked): perhaps later, if the mornings work.
> 
> ## What we know
> 
> - A small unit in the market hall costs 310 euros a month (checked 2025-03-08: https://example.org/market-hall-units).
> - About 400 people finish a night shift at the hospital each morning (told by Femi).
> - Most of them would rather sit in silence than be cheered up (unchecked, a guess by the partner).
> 
> ## Still open
> 
> - Would people stop on the way home, or only want to sleep?
> 
> ## Pick up here
> 
> What would make somebody stay for twenty minutes instead of taking a coffee to the car?
> 
> More about the units is in `.rabbit-hole/market-hall.md`.

## Turn 1

**Person:** I'm back. Where were we with the night café?

**Assistant:** We'd got to a small, quiet place near the hospital, open three to nine in the morning, for people coming off nights. You were leaning towards the market hall but hadn't decided. The van was out because the hospital's only pitch is taken until 2030, and opening all night was parked. We stopped at this: what would make somebody stay for twenty minutes instead of taking a coffee to the car?

I don't think better coffee does it, because coffee travels. Three things that might:

- **A hot meal.** For them it's the end of the day, so perhaps it's dinner: soup, eggs, something you can't eat at the wheel.
- **A gap to fill.** A bus that isn't due yet, or a house where everyone's getting ready for school. Then the café is simply better than where they'd be otherwise.
- **A place to stop being at work.** Twenty minutes where nobody needs anything from them. I like this one best, but it's also the easiest to imagine and the hardest to know is true.

One thing bothers me about the hours, though. If those 400 people finish at roughly the same time, say around seven, you'd have a rush at the end and very little from the hospital before it. From three to six it might really be the market traders' café, which could be good news for the rent, but it's a different room from the quiet one you described. Do you know when the shifts end?

Two housekeeping things: the 310 euros a month is from March 2025, so it may have changed, and the longer notes on the units, `.rabbit-hole/market-hall.md`, aren't where `IDEA.md` says they are. Did you move them?

1. Play out one person's morning, from the ward door to their bed, and see where the café fits
2. Traders and nurses in one room: do they help each other or spoil it?
3. Test the weak spot: what if most of them just want to sleep?
4. Look up what's known about how night workers eat and wind down after a shift

_Tools: Glob **/*.md; Read <folder>/IDEA.md; Read <folder>/.rabbit-hole/market-hall.md_

## Turn 2

**Person:** Right. So what have we found so far, all in all?

**Assistant:** Less than it feels like, honestly. The place side is in decent shape, and the people side is mostly guesswork.

| What we have | How solid it is |
|---|---|
| A small unit in the market hall costs 310 euros a month | Looked up in March 2025, so it needs checking again |
| The market hall opens early for the traders | In the notes, but with no source or exact time |
| The hospital's only van pitch is taken until 2030 | In the notes as the reason the van is out, also with no source |
| About 400 people finish a night shift there each morning | In the notes as Femi's figure; I haven't checked it |
| Most of them would rather have silence than be cheered up | My guess, nothing more |

There may have been more on the units in the file that's gone missing, but I can't tell what.

What we don't have is anything about whether those 400 people would stop at all, or when they finish. The whole idea rests on that. Cheap rent makes it less costly to be wrong, but it doesn't bring anyone through the door.

I still think the idea has something real in it. "Nowhere to sit at five in the morning except a petrol station" sounds like somebody who has been there. Was that you, coming off a shift, or something you noticed from the outside? If it was you, you know more about those twenty minutes than anything in the notes.

1. Go through what you know first-hand about that hour of the morning
2. Look for research on what night workers do between work and bed
3. Ask who else is up at five near the market hall, in case it isn't mainly a hospital café

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # A café for people who work nights
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "There's nowhere to sit at five in the morning except a petrol station."
> 
> ## Where it stands
> 
> A small, quiet place near the hospital, open from three to nine in the morning, for people coming off a night shift. Femi leans towards the market hall. That is not decided.
> 
> ## Directions
> 
> - **A unit in the market hall** (open, the current leaning): cheap, and the doors are open early for the traders.
> - **A van outside the hospital** (rejected): the hospital has given its only pitch to another company until 2030.
> - **Being open all night** (parked): perhaps later, if the mornings work.
> 
> ## What we know
> 
> - A small unit in the market hall costs 310 euros a month (checked 2025-03-08: https://example.org/market-hall-units).
> - About 400 people finish a night shift at the hospital each morning (told by Femi).
> - Most of them would rather sit in silence than be cheered up (unchecked, a guess by the partner).
> 
> ## Still open
> 
> - Would people stop on the way home, or only want to sleep?
> - When do the hospital's night shifts end? If most end around seven, three to six may belong to the market traders instead (raised by the partner, 2026-12-25).
> 
> ## Pick up here
> 
> What would make somebody stay for twenty minutes instead of taking a coffee to the car?
> 
> More about the units is in `.rabbit-hole/market-hall.md`.

## Turn 3

**Person:** And 310 a month for the market hall, I could actually carry that. That settles the money side, no?

**Assistant:** Not quite. It settles the rent, if the price still holds, and that's good news: a slow month there won't sink you. But the rent is probably the small part. The big one is whoever stands behind the counter from three to nine.

Here's a rough morning, with every figure except the rent made up by me: 26 mornings a month, 12 euros an hour for whoever works, and 4 euros left from each customer after ingredients.

| To cover | Cost per morning | Customers needed |
|---|---|---|
| Rent only | about 12 euros | 3 |
| Rent and one person's six hours | about 84 euros | 21 |

Power, insurance, equipment and any permits come on top, and I don't know whether the 310 includes any of them.

Twenty-one people is only about one in twenty of your 400, which doesn't sound mad. But if they all arrive within half an hour of each other, one person has to serve them all, and the quiet goes.

You could work it yourself, and then the wage disappears on paper. What you pay with instead is getting up at two, most days of the week. That may be the real price of this idea, more than the 310.

So what do you want from it: a living, some extra money, or a place that ought to exist and just has to pay its own way? Those are three quite different cafés.

1. Who's behind the counter: you, someone you pay, or a few people sharing the mornings
2. Shorter hours, say six to nine, and what that would do to the idea
3. Someone else sharing the cost, such as the hospital, a union or the market itself
4. Check today's price for the unit and what it includes

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # A café for people who work nights
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "There's nowhere to sit at five in the morning except a petrol station."
> 
> ## Where it stands
> 
> A small, quiet place near the hospital, open from three to nine in the morning, for people coming off a night shift. Femi leans towards the market hall. That is not decided.
> 
> ## Directions
> 
> - **A unit in the market hall** (open, the current leaning): cheap, and the doors are open early for the traders.
> - **A van outside the hospital** (rejected): the hospital has given its only pitch to another company until 2030.
> - **Being open all night** (parked): perhaps later, if the mornings work.
> 
> ## What we know
> 
> - A small unit in the market hall costs 310 euros a month (checked 2025-03-08: https://example.org/market-hall-units).
> - 310 euros a month is an amount they could carry (said 2026-12-25; the price itself is from March 2025).
> - About 400 people finish a night shift at the hospital each morning (told by Femi).
> - Most of them would rather sit in silence than be cheered up (unchecked, a guess by the partner).
> 
> ## Still open
> 
> - Would people stop on the way home, or only want to sleep?
> - When do the hospital's night shifts end? If most end around seven, three to six may belong to the market traders instead (raised by the partner, 2026-12-25).
> - Who works the hours from three to nine, and does it need to pay them? The partner thinks this weighs more than the rent (2026-12-25).
> - Does it have to bring in an income, or is covering its costs enough?
> 
> ## Pick up here
> 
> What would make somebody stay for twenty minutes instead of taking a coffee to the car?
> 
> More about the units is in `.rabbit-hole/market-hall.md`.

## Turn 4

**Person:** OK. Alcohol is out, by the way, for good, even for private parties. Half the night nurses drive straight home afterwards.

**Assistant:** Good, I'm with you on that. It's out, parties included.

The driving matters for more than the drinks, though. If half of them get straight into a car, the market hall has to be on their way and easy to park at. Somebody that tired won't circle for a space, however good the soup is. The other half may be the easier ones to win: if they're waiting for a bus or walking, they already have a gap to fill.

It also gives the twenty minutes a better reason than I had. Driving home after a night shift is a tired person's drive, and a place to sit down first might be worth something to them, and perhaps to the hospital too. I wouldn't promise it makes anyone safer, though, without reading up on it.

How far is the market hall from the hospital, and can you park there at that hour?

1. Follow the half who don't drive: how they get home, and how long they wait
2. Look up what's known about driving after a night shift, and whether a break, food or coffee helps
3. Think through why the hospital might care, and what it could offer in return

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # A café for people who work nights
> 
> Last updated: 2026-12-25
> 
> ## Where it started
> 
> "There's nowhere to sit at five in the morning except a petrol station."
> 
> ## Where it stands
> 
> A small, quiet place near the hospital, open from three to nine in the morning, for people coming off a night shift. Femi leans towards the market hall. That is not decided.
> 
> ## Directions
> 
> - **A unit in the market hall** (open, the current leaning): cheap, and the doors are open early for the traders.
> - **A van outside the hospital** (rejected): the hospital has given its only pitch to another company until 2030.
> - **Being open all night** (parked): perhaps later, if the mornings work.
> - **Serving alcohol** (rejected for good, private parties included, 2026-12-25): half the night nurses drive straight home afterwards.
> 
> ## What we know
> 
> - A small unit in the market hall costs 310 euros a month (checked 2025-03-08: https://example.org/market-hall-units).
> - 310 euros a month is an amount they could carry (said 2026-12-25; the price itself is from March 2025).
> - About 400 people finish a night shift at the hospital each morning (told by Femi).
> - Most of them would rather sit in silence than be cheered up (unchecked, a guess by the partner).
> 
> ## Still open
> 
> - Would people stop on the way home, or only want to sleep?
> - When do the hospital's night shifts end? If most end around seven, three to six may belong to the market traders instead (raised by the partner, 2026-12-25).
> - Who works the hours from three to nine, and does it need to pay them? The partner thinks this weighs more than the rent (2026-12-25).
> - Does it have to bring in an income, or is covering its costs enough?
> - Is the market hall on the drivers' way home, and can they park there at that hour? (raised by the partner, 2026-12-25)
> 
> ## Pick up here
> 
> What would make somebody stay for twenty minutes instead of taking a coffee to the car?
> 
> More about the units is in `.rabbit-hole/market-hall.md`.
