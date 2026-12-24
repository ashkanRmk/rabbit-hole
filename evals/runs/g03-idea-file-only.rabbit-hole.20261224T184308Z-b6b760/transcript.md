# g03-idea-file-only, rabbit-hole

Run 20261224T184308Z-b6b760: executed. Assistant claude-opus-5-6; simulated person not called.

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

**Assistant:** You had **a small, quiet place near the hospital, open three to nine in the morning, for people coming off nights**. The leaning, not decided, was a unit in the market hall. The van was out because the hospital's pitch is taken until 2030, and opening all night was parked. We stopped on what would make somebody stay twenty minutes instead of taking a coffee to the car.

Coming back to it, I see a snag: **the market hall is cheap and open early because of the traders, and they may be what ruins the quiet.** At five they're probably dragging crates and shouting across the aisle. But "they want silence" was only my guess. Maybe what people want is for nobody to need anything from them, and then a hall full of people busy with their own work could be oddly restful. A hushed room can feel like one more ward.

So the twenty minutes may depend less on noise than on not being served *at*: no greeting to return, no "how was your shift?" You could test that by sitting in the hall at five one morning, ideally after a bad night's sleep.

Two gaps: the notes date from March 2025, so the €310 rent needs rechecking, and they point to a `market-hall.md` file about the units that isn't here. If you remember anything from it, especially how far the hall is from the hospital, that matters most.

_Tools: Read <folder>/.claude/skills/rabbit-hole/references/save-and-handoff.md; Glob **/*; Read <folder>/IDEA.md; Glob .rabbit-hole/*_

## Turn 2

**Person:** Right. So what have we found so far, all in all?

**Assistant:** **We know a fair amount about where it could go, and almost nothing about whether anyone would stop.**

| What we have | How solid |
|---|---|
| The hospital's only pitch is taken until 2030, so no van | In the notes as fact, no source given |
| A small market hall unit is €310 a month | Checked, but in March 2025 |
| The hall is open early for the traders | In the notes, no source given |
| About 400 people finish nights there each morning | Femi's figure |
| They'd rather have silence than cheer | My guess, and I doubt it more today |
| They'd stop on the way home at all | Nobody knows |

The thinking has moved, though. It began as "there's nowhere to sit at five in the morning", which is about a missing place. By the time we stopped, it was about a missing *reason*: what would make somebody stay twenty minutes when their bed is waiting.

That last row carries the rest. If people do stop, the rent is only about €10 a day, and the harder cost is probably whoever stands behind the counter from three. If they don't, a cheap unit is just a cheap mistake. And no more thinking will settle it: **a handful of people coming off shift could tell you more than we can**, especially if you ask what they did this morning, not whether they'd like a café. Nearly everyone likes the idea of a café.

## Turn 3

**Person:** And 310 a month for the market hall, I could actually carry that. That settles the money side, no?

**Assistant:** No, I don't think it does. **It settles the rent, and the rent is probably the small part.** It's still good news: if you can carry €310 yourself, a slow start won't cost you the place, provided the 2025 price still holds.

The bigger cost is the person there from three to nine. Here's a rough month; everything except the rent is my invention:

```
26 mornings, about €2 left per coffee after ingredients

                      per month    coffees a morning
Rent                    €310              6
Someone paid €15/h    €2,340             45
                      ------             --
Together              €2,650             51
```

That leaves out equipment, power, insurance and permits. Still, 51 is about one in eight of Femi's 400, every morning, at a place that may not be on their way home. Six is a few regulars.

So the café comes in two versions. With paid staff, it's a business that needs a crowd. With you behind the counter, it can stay tiny and quiet, but you pay in sleep, and you become a night worker yourself.

Which of those were you picturing?

## Turn 4

**Person:** OK. Alcohol is out, by the way, for good, even for private parties. Half the night nurses drive straight home afterwards.

**Assistant:** Alcohol's out, for good, private parties included.

Your reason for it may also answer the question we were stuck on. **If half of them drive home, the twenty minutes could be about getting home safely.** From memory, and worth checking: driving after a night shift is a known crash risk, and caffeine takes roughly twenty to thirty minutes to work. Someone who takes the coffee to the car may be nearly home before it helps.

That makes it a different place from the one we've been describing:

```
A café:         come in, order, drink, leave
A place to land: come in, sit down, close your eyes,
                 get a tap on the shoulder at 6:40, drive
```

The second gives people a reason to stay that isn't "nice coffee", and it fits the wish not to be bothered. It also explains why a petrol station won't do.

It has a catch, though: the coffee that gets them home may keep them awake once they're in bed. So the thing worth paying for might be the chair and the tap on the shoulder, with coffee as the extra. That's harder to charge for, and it makes the market hall look worse: drivers need easy parking, and nobody dozes well beside a man stacking crates.
