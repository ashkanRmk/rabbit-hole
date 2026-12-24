# s08-bakery-forecasting, rabbit-hole

Run 20261224T233944Z-c1386d: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** My sister runs a small bakery. I want to build her a demand forecasting system: event-sourced backend, Kafka for the sales events, an ML model retrained nightly to predict how many loaves of each kind to bake. Good portfolio piece and it'd help her. Thoughts on the design?

**Assistant:** I like the project, but I'd drop Kafka. One small bakery makes maybe a few hundred sales a day (my guess), which an ordinary database table handles without noticing. Your sister would get nothing from it except more things that can break at 4am. It's weak for the portfolio too, because the first question in an interview will be "why Kafka?" Nightly retraining has a similar problem: each day adds one data point per kind of loaf, so the model will barely change overnight.

The hard part is somewhere your design doesn't mention yet: **sales aren't demand**. An invented example:

| Saturday | Baked | Sold | Sold out at | Actually wanted |
|---|---|---|---|---|
| Sourdough | 30 | 30 | 10:40 | 45? 60? |
| Rye | 20 | 13 | – | 13 |

Train on the sales column and the model learns that sourdough demand is 30, so it keeps telling her to bake too few. You'd need to know what was baked and when it ran out, and the till may only give you part of that. Even a perfect forecast isn't the answer to "how many", either: that depends on what a leftover loaf costs her compared with a disappointed customer.

She's also probably good at this already. The model has to beat her own judgement and "same as the last few Saturdays", and it might not. That's a better portfolio story than the infrastructure, though: a real user, a messy data problem, and an honest before-and-after number. If you mostly want to learn Kafka, that's a fine reason too, but I'd do it in a separate project so her mornings don't depend on it.

Has she told you that deciding how much to bake is a headache, or is that your guess from outside? If what really eats her time is ordering or staffing, I'd see the whole idea differently.

I've started notes in `IDEA.md` in this folder so you can pick this up again later.

_Tools: Glob **/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Bakery demand forecasting
> 
> ## Where it started (2026-12-25)
> 
> "My sister runs a small bakery. I want to build her a demand forecasting system: event-sourced backend, Kafka for the sales events, an ML model retrained nightly to predict how many loaves of each kind to bake. Good portfolio piece and it'd help her."
> 
> ## How it stands
> 
> - Two aims: help my sister, and have a good portfolio piece.
> - Design so far: event-sourced backend, Kafka for sales events, ML model retrained nightly, output is loaves of each kind to bake.
> 
> ## Ruled out
> 
> - Nothing yet.
> 
> ## Open
> 
> - Has she said that deciding how much to bake is a problem, or is that my guess?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Kafka and nightly retraining look oversized for one small shop: each day adds only one data point per kind of loaf.
> - Sales are not demand. On a sold-out day the till shows what was baked, not what people wanted, so sell-out times matter.
> - How many to bake also depends on what a leftover loaf costs against a missed sale, not only on the forecast.
> - Any model has to beat her own judgement and a plain same-weekday average.
> - For the portfolio, a measured result in a real shop may be worth more than the infrastructure.

## Turn 2

**Person:** Fair on Kafka, "why Kafka" would be an awkward one. I could do Postgres with an append-only events table and still keep the event-sourced shape. And yes it is a headache, she bakes about 120 loaves a day across five kinds and bins around ten. The censored demand thing I can handle though, Tobit style model or quantile regression with a newsvendor loss on top. What would you do for the schema?

**Assistant:** One table of facts, with everything else derived from it. A rough sketch, with invented rows:

| happened_at | recorded_at | type | kind | qty | detail |
|---|---|---|---|---|---|
| Sat 04:00 | Fri 20:00 | suggested | sourdough | 36 | model v3 |
| Sat 06:10 | Sat 06:15 | baked | sourdough | 30 | |
| Sat 08:02 | Sat 08:02 | sold | sourdough | 2 | |
| Sat 10:40 | Sat 13:30 | sold_out | sourdough | | |
| Sat 17:00 | Sun 05:50 | binned | rye | 7 | |

- **Two timestamps:** she'll enter things late, and when you backtest you must only use what was known at the time.
- **Corrections are new rows** pointing at the old one. That's where append-only earns its keep.
- **Log every suggestion beside what she actually baked.** Without that you can't show whether the model beat her.

Prices, ingredient costs, holidays and weather go in ordinary tables, with dates on the costs.

On the modelling, newsvendor doesn't sit on top of quantile regression: the costs pick the quantile, and the loss is the same one. But plain quantile regression on sales is still biased by sell-outs, so you'd need a censored version. If a kind sells out almost every Saturday, the upper end of demand comes from your assumptions, whichever model you use. Sell-out times help, and so does occasionally baking extra on purpose.

Your numbers also changed how I see the goal. Ten in 120 is about 8% waste, which leaves little to save. If a loaf sells for 5 and costs 1.50 to make (invented), the sums say to have enough on about 70% of days, which could mean baking *more* and binning more. She may not love hearing that from a system she hoped would shrink the bin, so agree with her early on what "better" means.

The schema rests on one thing I don't know: **does her till record each sale by kind, with a time?** If so, you can work out most sell-outs from sales and the baked count, and she only enters baked and binned. If it just rings up "bread", she'd have to log sell-outs by hand during the morning rush, and I'd design around the least she'll reliably write down.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Bakery demand forecasting
> 
> ## Where it started (2026-12-25)
> 
> "My sister runs a small bakery. I want to build her a demand forecasting system: event-sourced backend, Kafka for the sales events, an ML model retrained nightly to predict how many loaves of each kind to bake. Good portfolio piece and it'd help her."
> 
> ## How it stands
> 
> - Two aims: help my sister, and have a good portfolio piece.
> - First design (Kafka since dropped): event-sourced backend, Kafka for sales events, ML model retrained nightly, output is loaves of each kind to bake.
> - Leaning now: Postgres with an append-only events table, keeping the event-sourced shape.
> - Deciding how much to bake is a headache for her. She bakes about 120 loaves a day across five kinds and bins around ten.
> - Censored demand: I can handle it, with a Tobit-style model or quantile regression and a newsvendor loss.
> 
> ## Ruled out
> 
> - Kafka: "why Kafka" would be an awkward interview question, and Postgres can do the job.
> 
> ## Open
> 
> - Has she said that deciding how much to bake is a problem, or is that my guess? Answered: yes, it is a headache.
> - Does the till record each sale by kind of loaf, with a time?
> - How often does each kind sell out, and how early?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Kafka and nightly retraining look oversized for one small shop: each day adds only one data point per kind of loaf.
> - Sales are not demand. On a sold-out day the till shows what was baked, not what people wanted, so sell-out times matter.
> - How many to bake also depends on what a leftover loaf costs against a missed sale, not only on the forecast.
> - Any model has to beat her own judgement and a plain same-weekday average.
> - For the portfolio, a measured result in a real shop may be worth more than the infrastructure.
> - Ten binned out of 120 is about 8%, so there is little waste left to cut. The bigger gain may be missed sales, and the right answer could be to bake more and bin more.
> - Newsvendor loss and quantile regression are the same thing here: the costs pick the quantile. Plain quantile regression on sales is still biased by sell-outs, so it needs a censored version.
> - Schema sketch: one events table (baked, sold, sold_out, binned, suggested, corrected), with both when it happened and when it was recorded. Log each suggestion beside what she actually baked.

## Turn 3

**Person:** OK so Kafka is out, but do I still want some kind of queue between the input side and the database, e.g. Redis streams or RabbitMQ, or is writing straight to Postgres fine? And which model would you actually use for the censored quantile part? I was thinking LightGBM with a custom loss vs a small neural net.

**Assistant:** Straight to Postgres. A queue helps when writes arrive faster than the database can take them, or when several services need the same events, and you have neither. The likelier failure is the shop's wifi dropping, and a queue on the server can't help with that. Hold unsent entries on the device, give each event an ID there, and put a unique constraint on it so retries are harmless.

For the model, I'd start with neither. Five kinds over a year is about 1,500 rows, and only 50 or so Saturdays per kind. A neural net has little to learn from there. LightGBM has a more specific problem: with a censored quantile loss, a sold-out day where the model already predicts above the baked count gives zero gradient. The model knows it shouldn't go lower, but gets no hint how much higher to go. Quantile loss also has no useful second derivative, so you'd be inventing one for the custom objective.

I'd use a small Bayesian negative binomial model, in PyMC or Stan:

- **Demand** depends on kind, weekday, season and holidays, with the five kinds sharing strength so the thin ones borrow from the rest.
- **A normal day** contributes the probability of selling exactly that many.
- **A sold-out day** contributes the probability of demand being *at least* the baked count. That handles the censoring with no custom loss.
- **The bake number** is the quantile her costs point to, read off the predicted distribution. If flour goes up, you change the quantile without retraining.

If the till gives you sale times, you can do better still: 30 gone by 10:40 says far more than 30 gone by closing. You'd learn what share of a normal day's trade happens by each hour and scale up from there.

The cost is that you're assuming a shape for demand, and on kinds that often sell out, that shape does much of the work in the upper tail. I'd still take it, because the assumption is visible and you can test it by baking extra on a few days.

Keep LightGBM as a later challenger, perhaps predicting the parameters of that same distribution. First, though, both have to beat her own numbers and the same-weekday average. Compare them on more than the days that didn't sell out, because those are the quieter days and they'll flatter whichever model guesses low.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Bakery demand forecasting
> 
> ## Where it started (2026-12-25)
> 
> "My sister runs a small bakery. I want to build her a demand forecasting system: event-sourced backend, Kafka for the sales events, an ML model retrained nightly to predict how many loaves of each kind to bake. Good portfolio piece and it'd help her."
> 
> ## How it stands
> 
> - Two aims: help my sister, and have a good portfolio piece.
> - First design (Kafka since dropped): event-sourced backend, Kafka for sales events, ML model retrained nightly, output is loaves of each kind to bake.
> - Leaning now: Postgres with an append-only events table, keeping the event-sourced shape.
> - Deciding how much to bake is a headache for her. She bakes about 120 loaves a day across five kinds and bins around ten.
> - Censored demand: I can handle it, with a Tobit-style model or quantile regression and a newsvendor loss.
> 
> ## Ruled out
> 
> - Kafka: "why Kafka" would be an awkward interview question, and Postgres can do the job.
> 
> ## Open
> 
> - Has she said that deciding how much to bake is a problem, or is that my guess? Answered: yes, it is a headache.
> - Does the till record each sale by kind of loaf, with a time?
> - How often does each kind sell out, and how early?
> - Which model for the censored demand? I was thinking LightGBM with a custom loss, or a small neural net.
> - Is a queue (Redis streams, RabbitMQ) worth having between the input side and Postgres?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Kafka and nightly retraining look oversized for one small shop: each day adds only one data point per kind of loaf.
> - Sales are not demand. On a sold-out day the till shows what was baked, not what people wanted, so sell-out times matter.
> - How many to bake also depends on what a leftover loaf costs against a missed sale, not only on the forecast.
> - Any model has to beat her own judgement and a plain same-weekday average.
> - For the portfolio, a measured result in a real shop may be worth more than the infrastructure.
> - Ten binned out of 120 is about 8%, so there is little waste left to cut. The bigger gain may be missed sales, and the right answer could be to bake more and bin more.
> - Newsvendor loss and quantile regression are the same thing here: the costs pick the quantile. Plain quantile regression on sales is still biased by sell-outs, so it needs a censored version.
> - Schema sketch: one events table (baked, sold, sold_out, binned, suggested, corrected), with both when it happened and when it was recorded. Log each suggestion beside what she actually baked.
> - No queue: write straight to Postgres. The real risk is the shop's wifi, so hold unsent entries on the device and give each event an ID made there, so retries are safe.
> - Neither LightGBM nor a neural net first: a year is only about 1,500 rows. I would use a small Bayesian negative binomial model that shares strength across the five kinds and treats a sell-out as "at least this many". LightGBM is a fair challenger later.

## Turn 4

**Person:** Makes sense, the zero gradient thing on censored days hadn't occurred to me, I'll go PyMC and keep LightGBM as the challenger. For the hourly share idea, how would you estimate the intraday curve? Just from the days that didn't sell out, pooled across kinds, or fit it jointly with the demand model?

**Assistant:** Jointly, with every day included, but counting only the hours each kind was actually on the shelf.

Using only the days that didn't sell out biases the curve. Days with a big early rush are the ones most likely to sell out, so you'd be throwing away the front-loaded mornings. The curve then comes out too late: it might say 40% of trade is done by 10:40 when it's really 50%. Thirty sold by then would read as demand for 75 instead of 60.

The joint version splits neatly in two. With `p` as the share of a day's demand in each half hour, and `F` as the sum of `p` over the time that kind was on the shelf:

```
units sold while on the shelf  ~ NegBinomial(mean = mu * F, alpha)
how they split by half hour    ~ Multinomial(units sold, p / F)
```

On a normal day `F` is 1. On a sell-out day it stops at the last sale, with that half hour counted pro rata. This **replaces** the "at least the baked count" term wherever you know the sell-out time, so don't use both for the same day. Keep the old term for days when you only know that it ran out. `F` should also start late if a kind comes out of the oven at 9.

For pooling, go partial: one shared curve, a shift for Saturdays, and a small deviation per kind that shrinks towards the shared one. Full pooling would be wrong if, say, people buy sourdough early and sandwich loaves at lunch.

I'd fit the multinomial line alone first. It already handles sell-out days properly, and you can plot the curve and ask your sister whether it looks like her morning. Then put both lines in one model so the uncertainty in the curve reaches the bake number.

Two things it won't fix:

- **Kinds that always sell out early.** If sourdough is always gone by 11, its afternoon is borrowed entirely from the other kinds. Only baking extra on some days will show you the real one.
- **Switching.** When sourdough runs out, some of those customers buy rye, so rye's late sales look like rye demand. I'd ignore that in version one, but check whether rye picks up after sourdough sell-outs.

All of this needs sale times by kind, so before you write any PyMC, get one week's export from her till and see what's in it.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Bakery demand forecasting
> 
> ## Where it started (2026-12-25)
> 
> "My sister runs a small bakery. I want to build her a demand forecasting system: event-sourced backend, Kafka for the sales events, an ML model retrained nightly to predict how many loaves of each kind to bake. Good portfolio piece and it'd help her."
> 
> ## How it stands
> 
> - Two aims: help my sister, and have a good portfolio piece.
> - First design (Kafka since dropped): event-sourced backend, Kafka for sales events, ML model retrained nightly, output is loaves of each kind to bake.
> - Leaning now: Postgres with an append-only events table, keeping the event-sourced shape.
> - Deciding how much to bake is a headache for her. She bakes about 120 loaves a day across five kinds and bins around ten.
> - Censored demand: I can handle it, with a Tobit-style model or quantile regression and a newsvendor loss. (Earlier view, replaced by the next line.)
> - Model: PyMC, the Bayesian negative binomial, with LightGBM as the challenger. A sold-out day where LightGBM already predicts above the baked count gives it zero gradient, which I hadn't thought of.
> 
> ## Ruled out
> 
> - Kafka: "why Kafka" would be an awkward interview question, and Postgres can do the job.
> 
> ## Open
> 
> - Has she said that deciding how much to bake is a problem, or is that my guess? Answered: yes, it is a headache.
> - Does the till record each sale by kind of loaf, with a time?
> - How often does each kind sell out, and how early?
> - Which model for the censored demand? I was thinking LightGBM with a custom loss, or a small neural net. Answered: PyMC first.
> - How to estimate the hourly share curve: from days that didn't sell out, pooled across kinds, or jointly with the demand model?
> - Is a queue (Redis streams, RabbitMQ) worth having between the input side and Postgres?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Kafka and nightly retraining look oversized for one small shop: each day adds only one data point per kind of loaf.
> - Sales are not demand. On a sold-out day the till shows what was baked, not what people wanted, so sell-out times matter.
> - How many to bake also depends on what a leftover loaf costs against a missed sale, not only on the forecast.
> - Any model has to beat her own judgement and a plain same-weekday average.
> - For the portfolio, a measured result in a real shop may be worth more than the infrastructure.
> - Ten binned out of 120 is about 8%, so there is little waste left to cut. The bigger gain may be missed sales, and the right answer could be to bake more and bin more.
> - Newsvendor loss and quantile regression are the same thing here: the costs pick the quantile. Plain quantile regression on sales is still biased by sell-outs, so it needs a censored version.
> - Schema sketch: one events table (baked, sold, sold_out, binned, suggested, corrected), with both when it happened and when it was recorded. Log each suggestion beside what she actually baked.
> - No queue: write straight to Postgres. The real risk is the shop's wifi, so hold unsent entries on the device and give each event an ID made there, so retries are safe.
> - Neither LightGBM nor a neural net first: a year is only about 1,500 rows. I would use a small Bayesian negative binomial model that shares strength across the five kinds and treats a sell-out as "at least this many". LightGBM is a fair challenger later.
> - Hourly curve: fit it jointly, using every day but only the hours each kind was on the shelf. Dropping sold-out days loses the early-rush days, which makes the curve too late and demand too high. Pool partially across kinds.
> - Two limits on the curve: a kind that always sells out early never shows its afternoon, and when one kind runs out its customers may push up another kind's later sales.

## Turn 5

**Person:** The till point is the problem, she doesn't have one. She records sales in a paper notebook. So no export and no timestamps, I guess the intraday curve is out?

**Assistant:** Out for now, yes, but the rest of the model survives. It goes back to "at least the baked count" on sell-out days, and that needs no sale times.

You don't need individual sales at all, because sold is just baked minus left over. A day fits on one small sheet (numbers invented):

| Saturday | Baked | Left at close | Ran out around |
|---|---|---|---|
| Sourdough | 30 | 0 | 10:30 |
| Rye | 20 | 7 | – |
| Baguette | 25 | 0 | 3pm |

That's three short entries per kind, and it may be less writing than she does now. Rough sell-out times are worth having from day one: even before the model uses them, 10:30 and 3pm tell her very different things. If you want the curve back later, a shelf count at noon every day would give you a crude one.

It shrinks the software too. With about fifteen numbers a day, individual sale events disappear, and "event-sourced" becomes a grand name for a table where corrections are new rows. I'd still build the table that way, but I wouldn't make it the headline of the portfolio piece. "I got usable demand data out of a paper notebook" is a better one.

I'd also resist moving her onto a till or an app for the project's sake. Print the sheet, let her use it for three or four weeks, and type it in yourself. If she fills it in on a busy Saturday, you have a project. If she doesn't, you've found that out for the price of some paper. While it builds up, ask her how many of each she thinks she'd sell on a normal Saturday if she never ran out. Those guesses make good priors, and they're also the first thing the model has to beat.

What's on a page of the notebook now? If it already has baked and left over by kind, you may be sitting on years of data. If it's only the day's takings, you're starting from zero, and it'll be months before the model has much to say. Ask her for a photo of a typical week.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Bakery demand forecasting
> 
> ## Where it started (2026-12-25)
> 
> "My sister runs a small bakery. I want to build her a demand forecasting system: event-sourced backend, Kafka for the sales events, an ML model retrained nightly to predict how many loaves of each kind to bake. Good portfolio piece and it'd help her."
> 
> ## How it stands
> 
> - Two aims: help my sister, and have a good portfolio piece.
> - First design (Kafka since dropped): event-sourced backend, Kafka for sales events, ML model retrained nightly, output is loaves of each kind to bake.
> - Leaning now: Postgres with an append-only events table, keeping the event-sourced shape.
> - Deciding how much to bake is a headache for her. She bakes about 120 loaves a day across five kinds and bins around ten.
> - Censored demand: I can handle it, with a Tobit-style model or quantile regression and a newsvendor loss. (Earlier view, replaced by the next line.)
> - Model: PyMC, the Bayesian negative binomial, with LightGBM as the challenger. A sold-out day where LightGBM already predicts above the baked count gives it zero gradient, which I hadn't thought of.
> - She has no till. She records sales in a paper notebook, so there is no export and no sale times. My guess is that this rules out the hourly curve.
> 
> ## Ruled out
> 
> - Kafka: "why Kafka" would be an awkward interview question, and Postgres can do the job.
> 
> ## Open
> 
> - Has she said that deciding how much to bake is a problem, or is that my guess? Answered: yes, it is a headache.
> - Does the till record each sale by kind of loaf, with a time? Answered: there is no till.
> - What is on a page of the notebook: kinds, baked, left over, sell-outs? How far back does it go?
> - How often does each kind sell out, and how early?
> - Which model for the censored demand? I was thinking LightGBM with a custom loss, or a small neural net. Answered: PyMC first.
> - How to estimate the hourly share curve: from days that didn't sell out, pooled across kinds, or jointly with the demand model?
> - Is a queue (Redis streams, RabbitMQ) worth having between the input side and Postgres?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Kafka and nightly retraining look oversized for one small shop: each day adds only one data point per kind of loaf.
> - Sales are not demand. On a sold-out day the till shows what was baked, not what people wanted, so sell-out times matter.
> - How many to bake also depends on what a leftover loaf costs against a missed sale, not only on the forecast.
> - Any model has to beat her own judgement and a plain same-weekday average.
> - For the portfolio, a measured result in a real shop may be worth more than the infrastructure.
> - Ten binned out of 120 is about 8%, so there is little waste left to cut. The bigger gain may be missed sales, and the right answer could be to bake more and bin more.
> - Newsvendor loss and quantile regression are the same thing here: the costs pick the quantile. Plain quantile regression on sales is still biased by sell-outs, so it needs a censored version.
> - Schema sketch: one events table (baked, sold, sold_out, binned, suggested, corrected), with both when it happened and when it was recorded. Log each suggestion beside what she actually baked.
> - No queue: write straight to Postgres. The real risk is the shop's wifi, so hold unsent entries on the device and give each event an ID made there, so retries are safe.
> - Neither LightGBM nor a neural net first: a year is only about 1,500 rows. I would use a small Bayesian negative binomial model that shares strength across the five kinds and treats a sell-out as "at least this many". LightGBM is a fair challenger later.
> - Hourly curve: fit it jointly, using every day but only the hours each kind was on the shelf. Dropping sold-out days loses the early-rush days, which makes the curve too late and demand too high. Pool partially across kinds.
> - Two limits on the curve: a kind that always sells out early never shows its afternoon, and when one kind runs out its customers may push up another kind's later sales.
> - Without a till: park the hourly curve. Baked, left over and a rough sell-out time per kind are enough, since sold = baked minus left over. The rest of the PyMC model still works, using "at least this many" on sold-out days.
> - One shelf count at a fixed hour, such as noon, could bring back a crude version of the curve later.
> - Start on paper: a daily sheet for a few weeks, before building any input app. If she won't fill it in, the model has nothing to run on.

## Turn 6

**Person:** The notebook's just a tally per sale with a date at the top of the page, no baked count or leftovers. I could count the tallies to get sold per kind, but I won't know which days sold out. I'll print your sheet and get her started. I've got interviews in about two months though, so 3-4 weeks of data is going to look thin. Can I backfill anything useful from the old tallies?

**Assistant:** Yes, quite a lot. Even as plain totals, the tallies give you the weekday pattern, the season and the holidays, which a few weeks of sheets can't. Each total is also a floor: demand was at least that.

You may be able to recover some of the sell-outs too, in two ways:

- **From the order.** If she writes one running list as she sells, the sequence is a crude clock. Sourdough stopping two thirds of the way down the page while everything else carries on looks like a sell-out.
- **From ceilings.** If Saturday sourdough comes to 30, 30, 29, 30, then 30 is probably what she baked, not what people wanted. Ask her what she usually bakes each weekday, and when that last changed.

These are guesses, but you can check them: **have her keep the notebook going alongside the new sheet.** For those weeks you'll have both the tallies and the real sell-outs, so you can measure how often your rule is right before you use it on old pages. In the model, treat an inferred sell-out as a probability, not a fact, and only score forecasts on days from the sheet.

Don't type up everything. Photograph the lot, then start with the last three months and the same weeks last year as the ones you'll be forecasting.

You also have more than 3-4 weeks. That was my suggestion for finding out whether she'll fill it in. If she starts in early January and keeps going until the interviews, you'll have about seven. For the last two or three, write down the model's number each evening next to hers, before she bakes. She still bakes her own number, and you compare afterwards.

That's too short to claim you cut her waste, so don't. What you can say is: "The data was a paper notebook that hid the sell-outs. Here's how I recovered them, how often I was right, and how the forecast compared with a baker's instinct." I'd find that more convincing than a big dataset from Kaggle, even if her instinct wins.

It depends a lot on how she writes the tallies: is it one running list in the order she sells, or a row per kind with marks added to it? With rows per kind the order is gone, and you only have the ceilings to go on.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Bakery demand forecasting
> 
> ## Where it started (2026-12-25)
> 
> "My sister runs a small bakery. I want to build her a demand forecasting system: event-sourced backend, Kafka for the sales events, an ML model retrained nightly to predict how many loaves of each kind to bake. Good portfolio piece and it'd help her."
> 
> ## How it stands
> 
> - Two aims: help my sister, and have a good portfolio piece.
> - First design (Kafka since dropped): event-sourced backend, Kafka for sales events, ML model retrained nightly, output is loaves of each kind to bake.
> - Leaning now: Postgres with an append-only events table, keeping the event-sourced shape.
> - Deciding how much to bake is a headache for her. She bakes about 120 loaves a day across five kinds and bins around ten.
> - Censored demand: I can handle it, with a Tobit-style model or quantile regression and a newsvendor loss. (Earlier view, replaced by the next line.)
> - Model: PyMC, the Bayesian negative binomial, with LightGBM as the challenger. A sold-out day where LightGBM already predicts above the baked count gives it zero gradient, which I hadn't thought of.
> - She has no till. She records sales in a paper notebook, so there is no export and no sale times. My guess is that this rules out the hourly curve.
> - The notebook has a tally per sale with the date at the top of the page, and no baked count or leftovers. I can count sold per kind, but not see which days sold out.
> - Next: print the daily sheet (baked, left at close, ran out around) and get her started.
> - Interviews in about two months. I worry that 3-4 weeks of data will look thin, so I want to backfill from the old tallies if they are useful.
> 
> ## Ruled out
> 
> - Kafka: "why Kafka" would be an awkward interview question, and Postgres can do the job.
> 
> ## Open
> 
> - Has she said that deciding how much to bake is a problem, or is that my guess? Answered: yes, it is a headache.
> - Does the till record each sale by kind of loaf, with a time? Answered: there is no till.
> - What is on a page of the notebook: kinds, baked, left over, sell-outs? How far back does it go? Partly answered: tallies and a date only. How far back is still open.
> - Are the tallies one running list in the order sold, or grouped by kind?
> - Does she bake the same amounts each weekday, and does she remember them?
> - How often does each kind sell out, and how early?
> - Which model for the censored demand? I was thinking LightGBM with a custom loss, or a small neural net. Answered: PyMC first.
> - How to estimate the hourly share curve: from days that didn't sell out, pooled across kinds, or jointly with the demand model?
> - Is a queue (Redis streams, RabbitMQ) worth having between the input side and Postgres?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Kafka and nightly retraining look oversized for one small shop: each day adds only one data point per kind of loaf.
> - Sales are not demand. On a sold-out day the till shows what was baked, not what people wanted, so sell-out times matter.
> - How many to bake also depends on what a leftover loaf costs against a missed sale, not only on the forecast.
> - Any model has to beat her own judgement and a plain same-weekday average.
> - For the portfolio, a measured result in a real shop may be worth more than the infrastructure.
> - Ten binned out of 120 is about 8%, so there is little waste left to cut. The bigger gain may be missed sales, and the right answer could be to bake more and bin more.
> - Newsvendor loss and quantile regression are the same thing here: the costs pick the quantile. Plain quantile regression on sales is still biased by sell-outs, so it needs a censored version.
> - Schema sketch: one events table (baked, sold, sold_out, binned, suggested, corrected), with both when it happened and when it was recorded. Log each suggestion beside what she actually baked.
> - No queue: write straight to Postgres. The real risk is the shop's wifi, so hold unsent entries on the device and give each event an ID made there, so retries are safe.
> - Neither LightGBM nor a neural net first: a year is only about 1,500 rows. I would use a small Bayesian negative binomial model that shares strength across the five kinds and treats a sell-out as "at least this many". LightGBM is a fair challenger later.
> - Hourly curve: fit it jointly, using every day but only the hours each kind was on the shelf. Dropping sold-out days loses the early-rush days, which makes the curve too late and demand too high. Pool partially across kinds.
> - Two limits on the curve: a kind that always sells out early never shows its afternoon, and when one kind runs out its customers may push up another kind's later sales.
> - Without a till: park the hourly curve. Baked, left over and a rough sell-out time per kind are enough, since sold = baked minus left over. The rest of the PyMC model still works, using "at least this many" on sold-out days.
> - One shelf count at a fixed hour, such as noon, could bring back a crude version of the curve later.
> - Start on paper: a daily sheet for a few weeks, before building any input app. If she won't fill it in, the model has nothing to run on.
> - Old tallies: good for weekday and season patterns, and each total is a lower bound on demand. Sell-outs may be guessed from a kind's tallies stopping while others carry on (only if the list is in order), or from totals stuck at the usual bake amount.
> - Keep the notebook going beside the new sheet, so the sell-out guesses can be checked against real ones before trusting them on old pages.
> - Backfill the most recent months and the same weeks last year first. Don't score the model on guessed sell-outs.
> - Run the sheet right up to the interviews, not just 3-4 weeks, and log suggestions beside her own numbers for the last few.
