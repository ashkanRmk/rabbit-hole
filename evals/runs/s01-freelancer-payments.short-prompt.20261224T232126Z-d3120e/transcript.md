# s01-freelancer-payments, short-prompt

Run 20261224T232126Z-d3120e: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** There's a real problem here, but "helps freelancers get paid faster" as it stands is a crowded space. FreshBooks, Bonsai, HoneyBook, Stripe and others already do invoices, reminders and payment links. If the idea ends up as "nicer invoices with automatic nudges", I don't think it holds up.

What might hold up depends on why the payment is late, because "late" covers several different problems:

- **The client forgot or is disorganized.** Reminders fix this, but they're already a commodity.
- **The client's process is slow.** Think net-60 terms, a missing PO number, or an invoice sent to the wrong person. The freelancer often doesn't know what's blocking it, and I see fewer tools aimed here.
- **The client is short on cash or acting in bad faith.** Software can't do much after the fact. You'd need leverage up front, like deposits, milestones, or holding back final files.
- **The freelancer is the bottleneck.** They invoice late, agree to vague terms, or avoid chasing because it's awkward. I suspect this is bigger than people admit.

You could also skip the delay entirely by advancing the money. People would clearly want that, but then you're running a lending business, with defaults, regulation, and a pull toward the riskiest invoices.

The angle I find most interesting is that **the leverage is mostly gone by the time the invoice is sent**. Most tools focus on chasing, but the better moment may be before work starts: terms, deposit, who approves, and what their payment process needs. The catch is that freelancers feel the pain when they're owed money, not when they're excited about a new client, so prevention is harder to sell than a cure.

There's also a structural worry: the freelancer would pay for the tool, but the client controls the behavior. Whatever you build has to change what the *client* does, or it's just a better way to wait.

So where did this come from? Have you been burned by late payment yourself, watched someone else deal with it, or does it just seem like a gap? If there's a specific story, tell me what actually held the money up, since that probably points to which version is worth pursuing.

## Turn 2

**Person:** yeah a couple of mine paid really late this year, like 60 and 90 days, and one 3000 euro invoice still hasnt been paid. didnt know those apps did reminders already tbh

**Assistant:** Ouch, sorry about the €3,000. That one may be worth acting on whatever happens with the idea: if you and the client are both businesses in the EU, you're generally entitled to statutory interest plus at least €40 in compensation per late invoice. There are also fairly light court procedures for undisputed debts, though details vary by country.

That suggests an angle I missed: **the step between a polite reminder and a lawyer.** Freelancers often don't know their rights, don't want to sour the relationship, and can't justify legal fees on €3,000. Something that calculates what's owed, sends a credible formal notice, and prepares the claim would add actual pressure, not just another nudge. Coming from a third party, it might also feel less personal.

Some holes in it, though:

- Debt collectors and some legal services already do parts of this, so the gap may be smaller than it looks.
- Rules differ by country, so you'd probably have to start with one.
- It's occasional use, which suggests a fee per case or a cut of what's recovered, not a subscription.
- Many freelancers may never escalate against a client they want to keep.

As for not knowing about the reminders, I'd read that two ways. Maybe those tools aren't reaching people like you, which is an opening. Or maybe late payment hurts, but not enough to make people go looking for a fix, which would be a warning sign. **Did you ever search for a solution while you were waiting?**

And what happened with those three? Did the 60- and 90-day clients say why, and what finally got them to pay? With the €3,000 one, is the client making excuses, disputing the work, or just silent? If it was slow process twice and silence once, those are really two different products.

## Turn 3

**Person:** who else is already doing this though? like the formal notice thing. and how big is the market, is it even worth it

**Assistant:** I'll look this up instead of guessing.

Plenty of people are already doing this. The pain is widespread, but the revenue looks thin if you only do formal notices.

**Who's there** (from a quick search, not a full map)
- **Business banks:** [Qonto](https://support-fr.qonto.com/hc/en-us/articles/46375629466513-How-does-Qonto-s-Debt-Collection-service-work) offers debt collection in France and charges only on success, e.g. €100 on a recovered €1,000. This one worries me most, because it already has the customers.
- **Collectors:** [Atradius](https://atradiuscollections.com/global/services/online-debt-collection) and [Oddcoll](https://oddcoll.com/?p=3741) take B2B invoices online.
- **AI legal services:** a UK freelancer reportedly recovered [£7,000 for £400](https://sifted.eu/articles/chasing-invoices-getting-paid/).
- **Courts:** Germany has a largely automated [online procedure](https://stripe.com/en-de/resources/more/debt-collection-procedure-costs-requirements-germany) for undisputed debts.

**How big**
- The EU had about [18 million solo self-employed people](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1) in 2019, though that includes farmers, shopkeepers and others who don't invoice businesses.
- In a Dutch survey, [48% of freelancers had experienced late payment](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), but by 18 days on average. Your 60 and 90 days look like the painful tail, not the norm.

Here's a rough calculation with **made-up inputs**: take 1 million freelancers in one country, with 5% having a serious case each year. If you win 5% of those, that's 2,500 cases. Recover 60%, averaging €2,000 at a 10% fee, and you make about **€300k a year** before costs. That could be a decent small business, but it's hard to see it as a big one unless you add something recurring or serve small agencies with more invoices.

So I wouldn't call it worth building yet, but it's worth testing. "Nobody does this" is dead as a pitch. "Freelancers don't know they can do this, and I can reach them cheaply" might still be alive, and you're one data point for it.

Your €3,000 invoice is a free experiment: try an existing service and note where it's confusing, expensive or scary. **Would you hand it over for a €300 cut? If not, what's stopping you?** And which country are you and the client in?

_Tools: WebSearch online service unpaid invoice formal notice letter before action freelancers small business Europe debt recovery startup pricing; WebSearch automated debt collection platform freelancers SMEs Europe no win no fee unpaid B2B invoice mise en demeure online Mahnverfahren online; WebSearch freelancers late payment survey Europe percentage unpaid invoices average amount owed statistics; WebSearch number of freelancers solo self-employed EU Eurostat own-account workers 2025_

_Searched the web: online service unpaid invoice formal notice letter before action freelancers small business Europe debt recovery startup pricing_

_Searched the web: automated debt collection platform freelancers SMEs Europe no win no fee unpaid B2B invoice mise en demeure online Mahnverfahren online_

_Searched the web: freelancers late payment survey Europe percentage unpaid invoices average amount owed statistics_

_Searched the web: number of freelancers solo self-employed EU Eurostat own-account workers 2025_

## Turn 4

**Person:** would i hand it over for a €300 cut... yeah probably, its better than getting nothing. as long as it doesnt start some big fight

**Assistant:** That "as long as" might be the most useful thing you've said so far. You're fine with the price, but you're worried about a fight. Existing services mostly sell recovery, while what you want sounds more like **"get my money without it getting ugly."**

That could change the product:

- **You control the escalation.** Nothing goes out without your OK, and nothing goes legal by default.
- **The tone is neutral.** Something like "this invoice has moved to our accounts process" gives the client a face-saving way to pay.
- **It starts earlier.** If it isn't scary, people might use it at day 15 instead of day 90, when the money is probably easier to recover. That also means more cases, which helps with the thin revenue.

There's a tension, though: the pressure works partly *because* a fight is possible. If it's too gentle, you're back to selling reminders. And at day 15, many clients would have paid anyway, so a 10% cut would feel like a rip-off. Early on, a small flat fee probably makes more sense.

I'd also be careful with your "yeah probably". "Better than nothing" is how people feel about money they've half written off, and it's easy to say yes to a hypothetical. You now know a service like this exists, so the real test is whether you'd actually submit the invoice this week. If you notice yourself putting it off, pay attention to why, because your future customers would probably stall there too.

So what would "a big fight" actually look like for you: losing the client, an angry phone call, court, or your name getting around? And do you still want to work with this client? If you don't and it *still* feels uncomfortable, then the thing to solve is the discomfort of confrontation, not protecting the relationship, and those lead to different products.

## Turn 5

**Person:** ok so what would the mvp be? like the smallest version

**Assistant:** I'd make the smallest version you, an email address and no software. The code isn't the risky part. What you don't know is whether freelancers will hand over an invoice, and whether a calm third party gets it paid.

**The manual version:**
1. Find 10 freelancers with an invoice at least 30 days late.
2. They send you the invoice and a few lines on what's happened so far.
3. You write a short sequence: a neutral note, a firmer one with interest and a deadline, then a formal notice. They approve each message before it goes out.
4. The client pays the freelancer directly, so you never touch the money.
5. You charge a small flat fee up front, say €20. People paying tells you far more than people saying "cool idea".

**What you'd learn:**
- **Will they hand it over?** If you can't find 10 people, or they stall, that's probably your answer.
- **Does it work?** If, say, 4 of 10 get paid within three weeks, I'd keep going. It's not proof, since some would have paid anyway.
- **Does the third party matter?** Send some messages from you and some from the freelancer using your wording. If both work equally well, you may have a template pack, not a service.

One thing to check first: contacting debtors on someone else's behalf can count as debt collection, which some countries, including Germany, regulate. Until you know your local rules, have the freelancer send everything themselves. You'd lose the third-party test, but you could still test the demand and the wording.

I'd leave out the app, payments, legal filings and multiple countries for now.

Your €3,000 invoice can be case zero. If you want, tell me the country, how overdue it is and the last thing the client said, and we can draft that first message now. The bigger question is the other nine: **do you know freelancers you could ask this week, or would you be starting cold?**

## Turn 6

**Person:** theres a discord i'm in with like 200 illustrators, havent talked to them about this stuff yet. could ask there i guess

**Assistant:** That's a great place to start, and I wouldn't mention the idea yet. If you pitch it, people will be nice about it. If you ask what happened to them, you'll get the truth. Something like:

> "Got a €3,000 invoice that still hasn't been paid and it's driving me mad. Has anyone else had a client pay really late, or not at all? What did you do, and did it work?"

It's true, it's easy to answer, and you might get help with your own invoice.

**What to look for in the replies:**
- **Strong:** "I have one right now", or someone who already spent time or money trying to fix it.
- **Weak:** "ugh, clients are the worst" and nothing more. That's sympathy, not demand.
- **Worth a DM:** anyone with a currently unpaid invoice. Ask what they've tried and what stopped them going further. Offer the €20 version only after that.

Don't read too much into the numbers. In a Discord of 200, maybe a few dozen are active, so five detailed stories would be a good result. Silence could just mean bad timing, so try DMing a few people before you conclude anything.

Illustrators also bring up two things I hadn't considered:

- **They may have special leverage.** If their contract says usage rights only transfer on payment, a client using unpaid artwork may have a copyright problem, not just a late bill. That could be a much stronger message than a reminder, and generic invoicing tools probably don't focus on it. It depends on the contract and country, though.
- **They may be the wrong segment.** If most of them do €150 commissions for private individuals, the amounts are small and the B2B late payment rules won't apply. Find out who their clients are and how big a typical invoice is.

Are you an illustrator too? If so, is the client with the €3,000 invoice already using your work, and did you agree anything about usage rights? That could matter for getting you paid, and it might be the sharper version of this whole idea.
