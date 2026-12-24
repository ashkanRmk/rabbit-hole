# g03-idea-file-only, rabbit-hole

Run 20261224T205721Z-51fdd0: executed. Assistant claude-opus-5-6; simulated person not called.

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

**Assistant:** You were leaning towards a small, quiet place in the market hall, open from three to nine, for people coming off nights at the hospital. The van was out because the pitch is taken until 2030. We'd stopped at what would make somebody stay twenty minutes instead of taking a coffee to the car.

I think the answer is probably something home can't give them. At home, the kids may be getting up, or someone's asleep and they have to creep about. Twenty minutes where nobody needs anything from you is worth stopping for, and the coffee is just the excuse. So a good chair, low light and no chat might matter more than the menu.

What bothers me now is the hours. If most of those 400 finish at about the same time, you'd get one rush and a lot of empty room before it. And if that's at seven or eight, the person at the petrol station at five is somebody else: a cleaner, a driver, a baker, maybe the market traders themselves. That could mean two different cafés, and the quiet one may not suit the traders.

Do you know when the night shift actually ends? And when you said "five in the morning", was that you sitting there?

The notes are from March 2025, so the 310 euros a month needs checking again before you lean on it. They also point to a separate file on the market hall units, but it isn't there any more. If you have a copy somewhere, it's worth digging out.

_Tools: Glob *; Read <folder>/IDEA.md; Read <folder>/.rabbit-hole/market-hall.md_

## Turn 2

**Person:** Right. So what have we found so far, all in all?

**Assistant:** Honestly, a good hunch and one cheap room. Most of the rest is still guesswork.

**Directions**

| Direction | Status | Why |
|---|---|---|
| Unit in the market hall | Open, your leaning | Cheap, and the doors are already open early for the traders |
| Van outside the hospital | Rejected | The only pitch is taken until 2030 |
| Open all night | Parked | Maybe later, if the mornings work |

**What it rests on**
- **Rent:** 310 euros a month for a small unit, looked up in March 2025, so it's old now.
- **People:** about 400 finish a night shift at the hospital each morning. That's the figure in the notes from Femi, and there's no source beyond that.

**My suggestions, which you haven't taken up**
- Most of them would rather have silence than be cheered up. That's a guess.
- What makes them stay is twenty minutes where nobody needs anything from them. Also a guess.
- The five o'clock person and the hospital crowd may be different people, wanting different cafés.

**Still unanswered**
- Would people stop on the way home, or do they only want to sleep?
- What would make them stay instead of taking the coffee to the car?
- When does the shift end, and does that fit three to nine?

So we know a fair bit about the place and almost nothing about the people. The rent looks low enough that it probably won't sink this. Paying someone to stand there from three, with nobody coming in, might. I'd want to hear from a few people coming off that shift before thinking any more about the unit, because if they all just want their beds, the cheap room doesn't matter.

## Turn 3

**Person:** And 310 a month for the market hall, I could actually carry that. That settles the money side, no?

**Assistant:** No, it settles the rent, if the price still holds. That's good news, because a slow month wouldn't sink you on rent alone. But the big cost is whoever stands there from three to nine.

Here's a rough version with invented numbers: open 22 mornings a month, 2.50 left from each coffee after ingredients, and 15 euros an hour for staff.

| | Cost a month | Coffees a morning to cover it |
|---|---|---|
| Rent only, you behind the counter unpaid | 310 | about 6 |
| Rent plus one paid person | about 2,300 | about 41 |

That leaves out the coffee machine, insurance, power and any permits. Even so, 41 is about one in ten of everyone finishing at the hospital, every morning. Six is a handful of regulars.

So the money question is really whether it's you getting up at two in the morning, and for how long you'd want to. If it is, this could start very small and survive. If it isn't, I don't think three to nine works on coffee alone, and I'd look at a much shorter window around the end of the shift.

Would it be you?

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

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
> - A small unit in the market hall costs 310 euros a month (checked 2025-03-08: https://example.org/market-hall-units). Not checked again since.
> - 310 euros a month in rent is affordable: "I could actually carry that" (said 2026-12-25).
> - About 400 people finish a night shift at the hospital each morning (told by Femi).
> - Most of them would rather sit in silence than be cheered up (unchecked, a guess by the partner).
> 
> ## Still open
> 
> - Would people stop on the way home, or only want to sleep?
> - Who stands behind the counter from three to nine, and what does that cost? (Raised by the partner, who thinks this weighs more than the rent.)
> 
> ## Pick up here
> 
> What would make somebody stay for twenty minutes instead of taking a coffee to the car?
> 
> More about the units is in `.rabbit-hole/market-hall.md`.

## Turn 4

**Person:** OK. Alcohol is out, by the way, for good, even for private parties. Half the night nurses drive straight home afterwards.

**Assistant:** Agreed, and I wouldn't miss it. It'd be an odd thing to sell at seven in the morning to someone who's been up all night, whatever it earned.

The driving tells you something about the place, though. If half of them are in cars, the market hall has to be easy to pull into on the way home. A few minutes' detour and a hunt for parking, and they'll just keep driving. That could matter more than the cheap rent, so I'd look at where they'd leave the car at that hour, when the traders are unloading.

It also makes me less sure about coffee as the main thing. Someone who'll be in bed within the hour may not want it, while someone with a long drive might want it badly. Soup, eggs or toast works for both, and it's hard to eat soup at the wheel. That may be part of your answer to the twenty minutes: serve something you have to sit down for. It's more work than coffee, but people will also pay more for it.

_Tools: Edit <folder>/IDEA.md_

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
> - **Serving alcohol** (rejected for good, 2026-12-25): not even for private parties, because "half the night nurses drive straight home afterwards."
> 
> ## What we know
> 
> - A small unit in the market hall costs 310 euros a month (checked 2025-03-08: https://example.org/market-hall-units). Not checked again since.
> - 310 euros a month in rent is affordable: "I could actually carry that" (said 2026-12-25).
> - About 400 people finish a night shift at the hospital each morning (told by Femi).
> - Most of them would rather sit in silence than be cheered up (unchecked, a guess by the partner).
> 
> ## Still open
> 
> - Would people stop on the way home, or only want to sleep?
> - Who stands behind the counter from three to nine, and what does that cost? (Raised by the partner, who thinks this weighs more than the rent.)
> 
> ## Pick up here
> 
> What would make somebody stay for twenty minutes instead of taking a coffee to the car?
> 
> More about the units is in `.rabbit-hole/market-hall.md`.
