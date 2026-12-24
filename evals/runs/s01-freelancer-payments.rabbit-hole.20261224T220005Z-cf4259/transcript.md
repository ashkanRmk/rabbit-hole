# s01-freelancer-payments, rabbit-hole

Run 20261224T220005Z-cf4259: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** There's a real problem there, but I don't think there's an idea yet, because "paid late" is really several problems:

- **The client forgot**, or the invoice is stuck in someone's inbox.
- **The freelancer is the delay.** They invoice two weeks late, or don't chase because it feels awkward.
- **The client's company is slow on purpose.** It pays at 60 days because it can.
- **The client doesn't want to pay**, or can't.

These have almost nothing in common. A nudge fixes the first and does nothing for the third. The last is mostly settled before the work starts, by who you take on and whether you get a deposit.

The awkward part is that the freelancer would be the one using your thing, but the client decides when the money moves. So I'd be suspicious of any version that only makes the freelancer more organised, unless the freelancer really is the holdup. That's also the crowded end: from memory, plenty of invoicing tools already send automatic reminders.

So I'd say there's something here if you can get hold of one of those causes in particular. The second interests me most, because it's the only one the freelancer fully controls, and it's about nerves more than software.

Where did this come from: did you or someone you know get paid late? If so, what actually held the money up?

(I'm keeping notes in `IDEA.md` in this folder.)

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Getting freelancers paid faster
> 
> Started 2026-12-25. Last updated 2026-12-25.
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Just a hunch. No particular solution, type of freelancer or goal yet.
> 
> ## Thoughts so far
> 
> - (AI partner's, not taken up yet) The problem is real, but "paid late" is several problems with different causes: the client forgot, the freelancer puts off invoicing or chasing, the client's company pays slowly by policy, or the client doesn't want to or can't pay. The catch: the client controls when the money moves, while the freelancer is the one who'd use the tool. Generic invoicing with reminders looks crowded (from memory, unchecked).
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What prompted the idea: own experience of late payment, someone else's, or a general impression?
> - Which cause of late payment is this about?

## Turn 2

**Person:** yeah me. two clients this year paid 60 and 90 days late and one invoice, 3000 euros, still isnt paid

**Assistant:** Ugh, I'm sorry. 3,000 euros is a lot to have hanging over you, on top of two clients who treated you like a free loan.

It does change how I see the idea. Someone who forgets usually pays a week or two after a nudge. At 60 and 90 days late, my guess is that they knew, and that waiting cost them nothing. If that's right, the interesting question isn't how to remind a client but **what makes paying you more urgent than not paying you**. That's harder, but it's also a less crowded place to be than another invoicing app.

You also have better evidence than any market research: two clients who did eventually pay. Something moved them, even if it was only their own cash coming in.

So what happened when you chased them? I'm curious what you sent, what they said back, and what was different right before the money arrived.

As for the 3,000: if you and the client are both businesses in the EU, you can often claim interest plus a fixed sum for late payment. That's from memory and the details vary by country, so check before you quote it at them. But a dated letter that mentions it is a different thing from a fourth "just following up", and how they react would tell you something about the idea too.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Getting freelancers paid faster
> 
> Started 2026-12-25. Last updated 2026-12-25.
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Still a hunch, but it comes from my own experience as a freelancer: two clients this year paid 60 and 90 days late, and one invoice of 3000 euros still isn't paid. No particular solution or goal yet.
> 
> ## Thoughts so far
> 
> - (AI partner's, not taken up yet) The problem is real, but "paid late" is several problems with different causes: the client forgot, the freelancer puts off invoicing or chasing, the client's company pays slowly by policy, or the client doesn't want to or can't pay. The catch: the client controls when the money moves, while the freelancer is the one who'd use the tool. Generic invoicing with reminders looks crowded (from memory, unchecked).
> - (AI partner's, not taken up yet) 60 and 90 days late is probably more than forgetting; it looks like these clients could wait at no cost to themselves. If so, the question is what makes paying a freelancer more urgent than not paying, and reminders alone don't answer it.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened when I chased: what did I send, and what did the clients say? What finally got the two late ones to pay?
> - Which cause of late payment is this about?
> - The 3000 euros: still unpaid. For business clients in the EU, late-payment interest and a fixed compensation may be claimable (AI partner's, from memory, unchecked; depends on country).

## Turn 3

**Person:** ok but who else is already doing this? and how big is the market

**Assistant:** I'll look at both.

More people than I implied last time. I said making clients feel some urgency was the less crowded end, but there are already people paid to do that. This was a quick look, not a full survey:

| Approach | Who | The catch |
|---|---|---|
| Remind the client | Most invoicing tools (from memory) | Easy to ignore |
| Chase the debt | [Crunch Collections](https://www.crunch.co.uk/more-from-crunch/collections) in the UK, from 5%, nothing if it fails. [Dutch agencies](https://vivid.money/en-nl/blog/debt-collection-agency-freelancer-netherlands/) mostly work that way too | Only starts once things have gone wrong |
| Sit in the middle | [Useme](https://help.useme.com/en/what-are-the-invoicing-fees-on-useme) invoices your client, 4.99% | You still wait for the client to pay |
| Pay you before the client does | Nobody I could clearly find for European freelancers | Someone has to carry the risk, which may be why |

**On size:** the EU had about 18 million self-employed people without staff in 2019, roughly a quarter of them professionals ([Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1)). In a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% get paid late, but by 18 days on average. Just over a sixth of cases run a month or more.

So lots of people are annoyed, far fewer are where you are, and each case earns little: 10% of your 3,000 is 300 euros, once, if you win. I can see a decent small business in that, but not obviously a big one.

If there's a gap, I suspect it's before the invoice is late, when you still have some leverage because the work isn't handed over.

You're a good test of this yourself. Did you know you could hand that invoice to someone who only charges if they collect? If you didn't, the problem may be that nobody hears about these services. If you did and still haven't, your reason is probably worth more than anything in that table.

_Tools: WebSearch service that chases unpaid invoices for freelancers late payment recovery Europe; WebSearch freelancer invoice advance or guaranteed payment startup Europe pricing fee; WebSearch number of freelancers solo self-employed EU Eurostat own-account workers million; WebSearch survey share of freelancers paid late unpaid invoices Europe statistics; Agent web-fetch; Agent web-fetch; Agent web-fetch; Agent web-fetch; WebSearch Crunch Collections freelancers unpaid invoices no win no fee; WebSearch freelancers get paid immediately invoice payment guarantee platform pays before client Germany France Netherlands Spain; Agent web-fetch; Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Searched the web: service that chases unpaid invoices for freelancers late payment recovery Europe_

_Searched the web: freelancer invoice advance or guaranteed payment startup Europe pricing fee_

_Searched the web: number of freelancers solo self-employed EU Eurostat own-account workers million_

_Searched the web: survey share of freelancers paid late unpaid invoices Europe statistics_

_Searched the web: Crunch Collections freelancers unpaid invoices no win no fee_

_Searched the web: freelancers get paid immediately invoice payment guarantee platform pays before client Germany France Netherlands Spain_

_Opened (agent 3.1): https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments_

_Opened (agent 3.2): https://ec.europa.eu/eurostat/statistics-explained/index.php/Self-employment_statistics_

_Opened (agent 3.3): https://help.useme.com/en/what-are-the-invoicing-fees-on-useme_

_Opened (agent 3.2): https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1_

_Could not open (agent 3.3): https://useme.com/es/freelancer-invoice/_

_Opened (agent 3.4): https://vivid.money/en-nl/blog/debt-collection-agency-freelancer-netherlands/_

_Opened (agent 3.5): https://www.crunch.co.uk/more-from-crunch/collections_

_Could not open (agent 3.6): https://medium.com/unpayd/why-we-started-unpayd-3eabbfb3931e_

_Agent 3.1 (web-fetch), 7637 tokens, 6 seconds. It was told:_

> Fetch https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments . Report: who ran the survey, sample size, share of freelancers paid late, average days late, any reasons for lateness, and how freelancers respond (chasing, reluctance, losing clients). Only what the page says.

_It returned:_

> The survey was run by Knab, and the page reports these figures:
> 
> - **Who ran it:** Knab. The article says "A survey by Knab of 600 freelancers."
> - **Sample size:** 600 freelancers.
> - **Share paid late:** 48 percent experience late payments.
> - **Average days late:** 18 days past the agreed term.
> - **Long delays:** In more than a sixth of cases, payment is delayed by a month or more.
> - **Financial hardship:** 19 percent sometimes face financial hardship due to late payments.
> - **Reasons for lateness:** The page gives no survey-based reasons. It notes that some freelancers take on financially unreliable clients, which "can be avoided with a credit check" (expert Martijn Pennekamp). It also says freelancers relying heavily on one long-term client are especially vulnerable.
> - **How freelancers respond:**
>   - *Coping with hardship:* Some use savings, skip personal pay, postpone bills, or borrow money.
>   - *Chasing:* Business coach Annemieke Verhoeff says "Sending reminders is standard." Her invoices, with a 14-day term, are usually a week late, sometimes longer.
>   - *Reluctance:* Verhoeff says she doesn't want to use her financial buffer when a client doesn't pay on time. The page does not describe freelancers avoiding chasing payment.
>   - *Losing clients:* The page does not report any survey figure on this. ZZP Nederland says that freelancers who let unpaid invoices pile up often fear losing all income if they stop working for the client.
> 
> Other context: the article says that since 2022, European regulations require invoices to be paid within 30 days unless otherwise agreed. ZZP Nederland is quoted as saying the problem is ongoing. The page does not give the survey's date or method.
> 
> Page read: https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments

_Agent 3.2 (web-fetch), 11415 tokens, 7 seconds. It was told:_

> Fetch https://ec.europa.eu/eurostat/statistics-explained/index.php/Self-employment_statistics and, if that lacks it, https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1 . Report the most recent count of EU self-employed people without employees (own-account workers), with year and age range, plus any breakdown by occupation or sector (professionals versus farming, trades). Say which page each figure is from.

_It returned:_

> The most recent figure I could get is for 2019, from the second page. The first page had no data.
> 
> **Statistics Explained page (https://ec.europa.eu/eurostat/statistics-explained/index.php/Self-employment_statistics):** HTTP 200, but the page only shows a temporary-unavailability notice for 23 December to 4 January. It contains no self-employment figures, so I went to the second page.
> 
> **Eurostat news item (https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1), "Own-account workers in the EU", published 15 June 2020:**
> 
> - **Count and age range:** In 2019, about 18 million people aged 20 to 64 in the EU were self-employed without employees (own-account workers). This is 9% of total employment.
> - **Sector (NACE Rev.2):**
>   - Agriculture, forestry and fishing: 19%, the largest share.
>   - Wholesale and retail trade, repair of motor vehicles: 14%.
>   - Professional, scientific and technical activities: 14%.
>   - Construction: 11%.
>   - Human health and social work: 7%.
> - **Occupation (ISCO-08):**
>   - Professionals: 24%, the most common occupation.
>   - Skilled agricultural, forestry and fishery workers: 19%.
>   - Service and sales workers: 16%.
>   - Craft and related trade workers: 16%.
>   - Technicians and associate professionals: 14%.
> - **Source:** EU Labour Force Survey (datasets lfsa_esgan2 and lfsa_esgais). The page does not give the Labour Force Survey's own release date.
> 
> The 2019 figures are not the most recent available. The 2020 news item is six years old, and I did not check for newer Eurostat releases because the task limited me to these two pages. A newer release probably exists in the Eurostat database under the lfsa_esgan2 dataset.

_Agent 3.3 (web-fetch), 7683 tokens, 8 seconds. It was told:_

> Fetch https://help.useme.com/en/what-are-the-invoicing-fees-on-useme and https://useme.com/es/freelancer-invoice/ . Report what Useme does for freelancers, its fees, and whether it chases late clients, holds money upfront, or pays freelancers before the client pays. Only what the pages say, noting which page.

_It returned:_

> **Source 1: https://help.useme.com/en/what-are-the-invoicing-fees-on-useme** (HTTP 200, read in full; the page is titled "Pricing for freelancers")
> 
> - **Signup and fees:** Signing up is free, and Useme "only charge[s] a fee when you invoice and get paid." The fee is said to let Useme "handle the legal side of every deal with your client."
> - **Useme Flex (default plan):** 4.99% of the net invoice amount, deducted from the client's payment. The page says the rate is 9.8% for PLN invoices. The fee is never less than $5 and never more than $69 per invoice.
> - **Useme Comfort:** a $99/month subscription, charged to the card. The page says there is no service fee when a client pays within the active subscription period.
> - **Other fees:** express bank transfer 10 EUR/USD/GBP; documents sent by mail 20 EUR/USD/GBP; currency exchange fees; skipping the deposit request and deferred invoice payment 19 EUR/USD/GBP.
> - **Always free:** creating an account, browsing jobs, and contacting employers and sending offers.
> - **Money flow:** "When you settle a deal, your client pays into our account first. Then, we send the money to you, minus the service fee."
> 
> **Source 2: https://useme.com/es/freelancer-invoice/**
> - The fetch returned HTTP 403 Forbidden, so I have no content from this page. This is a permanent refusal, so retrying the URL would fail the same way. I did not try other URLs for this page.
> 
> **Answers to your questions (from the help page only):**
> - **Chasing late-paying clients:** not mentioned.
> - **Holding money upfront:** Yes, in one sense. The client pays Useme first, and Useme then pays the freelancer minus the fee. The page does not say whether a deposit is required upfront or when that happens.
> - **Paying freelancers before the client pays:** Not stated. The page says the payout follows the client's payment, so it does not describe Useme advancing money to freelancers. Payout timing is on a different help page ("when-will-i-get-paid"), which I did not fetch.

_Agent 3.4 (web-fetch), 16920 tokens, 9 seconds. It was told:_

> Fetch https://vivid.money/en-nl/blog/debt-collection-agency-freelancer-netherlands/ . Report how collection agencies work for freelancers there: typical fees, no cure no pay, minimum claim sizes, any named agencies, and stated downsides such as damage to the client relationship. Only what the page says.

_It returned:_

> **Source:** https://vivid.money/en-nl/blog/debt-collection-agency-freelancer-netherlands/ (HTTP 200, fetched once; the page is a Vivid editorial article dated 05 November 2026, not a primary legal source)
> 
> **Typical fees**
> - The page says there is no fixed price. Each agency sets its own terms, and the KVK advises getting quotes and reading reviews.
> - Statutory extrajudicial collection costs (the scale the creditor may charge, which the page says the customer normally pays): 15% of the first €2,500, 10% of the next €2,500, 5% of the next €5,000, 1% of the next €190,000, and 0.5% of the remainder. Minimum €40, maximum €6,775.
> - With a business customer, the creditor may claim at least €40 without a demand, and the parties can deviate from the scale by contract, but not below €40.
> - Statutory commercial interest is stated as 10.4% since 1 July 2026. For consumers, 4% since 1 January 2026.
> 
> **No cure, no pay**
> - The page says that per the KVK most agencies only charge once collection succeeds, which it calls "no cure no pay." It adds that the contract should be checked for exceptions.
> - It also says this is "no guarantee that it costs you nothing." Collection costs are normally for the customer, but you may not recover them if the customer doesn't pay or if some costs can't be collected.
> 
> **Minimum claim sizes**
> - The page gives no minimum amount for hiring an agency. It says "there is no fixed amount," and that worth depends on the agency's fail-case terms.
> - The €40 figure is the statutory minimum for collection costs, not an agency threshold. The page's example: on a €250 invoice the creditor may ask for €40, which is more than 15%.
> 
> **Named agencies**
> - None. The page names only public bodies and sources: Justis (register of debt collection services), KVK, Ondernemersplein, Juridisch Loket, Rijksoverheid, and the Rechtspraak. It mentions the Justis register as the place to check an agency.
> 
> **Downsides stated**
> - The page does not mention damage to the client relationship, so I cannot report that as a stated downside.
> - Other limits it does state: an agency may only send letters asking for payment and cannot seize assets or issue a summons (a court bailiff must do that). Unregistered agencies collecting from private individuals or sole traders cannot charge collection costs (from 1 October 2026, per the page). Costs can go unrecovered if the customer does not pay. Claims can become time-barred (two years for consumer product sales, five years otherwise).

_Agent 3.5 (web-fetch), 21181 tokens, 6 seconds. It was told:_

> Fetch https://www.crunch.co.uk/more-from-crunch/collections . Report what the service does, for whom, fees, limits, and whether it appears to be currently offered. Only what the page says.

_It returned:_

> **Service:** The page describes a debt collection and recovery service called Crunch Collections. It says it "helps freelancers, contractors, and small businesses recover unpaid invoices cost-effectively and without alienating your clients." The page is titled "Debt Collection & Debt Recovery," although the URL path says "collections."
> 
> **Who it is for:** Per the page, "freelancers, contractors, and small businesses."
> 
> **Fees and terms (as stated):**
> - No contracts to sign, no money to pay in advance, and no hidden charges.
> - If Crunch does not recover the money, it does not charge.
> - Standard UK debt collection fees "depend on how overdue your invoice is, starting from just 5%." The fee schedule itself is an image, so its figures are not in the text I could read.
> 
> **Limits:** The page states no limits, such as invoice size, minimum or maximum amounts, or eligible regions beyond "in the UK" for fees.
> 
> **Currently offered:** The page presents the service in the present tense, with a "Get in touch" link and a phone number (01273 257165). It shows no closure or discontinuation notice. The footer reads "© 2026 Crunch." Today is 2026-12-25, so this is consistent with a live page, but the page itself gives no explicit "available now" statement or date.
> 
> **Contact:** "Contact us today on 01273 257165 to find out more." The "Get in touch" button links to /contact-sales.
> 
> Source read: https://www.crunch.co.uk/more-from-crunch/collections (HTTP 200). The page is from a non-preapproved source, so I have paraphrased rather than quoting at length.

_Agent 3.6 (web-fetch), 3572 tokens, 3 seconds. It was told:_

> Fetch https://medium.com/unpayd/why-we-started-unpayd-3eabbfb3931e . Report what Unpayd was, for whom, how it worked and charged, the date, and any sign of whether it still operates. Only what the page says.

_It returned:_

> I could not read the page. The fetch of https://medium.com/unpayd/why-we-started-unpayd-3eabbfb3931e returned HTTP 403 Forbidden, and the response body was not retrieved. This is a permanent failure, so sending the same URL again would fail the same way. I have not tried any variant of the URL.
> 
> As a result, I cannot report what Unpayd was, who it was for, how it worked or charged, the article's date, or whether it still operates. I have no content from the page to go on.

_Saved `IDEA.md` (changed):_

> # Getting freelancers paid faster
> 
> Started 2026-12-25. Last updated 2026-12-25.
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Still a hunch, but it comes from my own experience as a freelancer: two clients this year paid 60 and 90 days late, and one invoice of 3000 euros still isn't paid. No particular solution or goal yet.
> 
> ## Thoughts so far
> 
> - (AI partner's, not taken up yet) The problem is real, but "paid late" is several problems with different causes: the client forgot, the freelancer puts off invoicing or chasing, the client's company pays slowly by policy, or the client doesn't want to or can't pay. The catch: the client controls when the money moves, while the freelancer is the one who'd use the tool. Generic invoicing with reminders looks crowded (from memory, unchecked).
> - (AI partner's, not taken up yet) 60 and 90 days late is probably more than forgetting; it looks like these clients could wait at no cost to themselves. If so, the question is what makes paying a freelancer more urgent than not paying, and reminders alone don't answer it.
> - I asked who else does this and how big the market is. Quick look by the AI partner, 2026-12-25, not exhaustive:
>   - Chasing: [Crunch Collections](https://www.crunch.co.uk/more-from-crunch/collections) (UK) does it for freelancers, from 5%, nothing if it fails. Dutch agencies mostly charge only on success too, per [this guide](https://vivid.money/en-nl/blog/debt-collection-agency-freelancer-netherlands/).
>   - In the middle: [Useme](https://help.useme.com/en/what-are-the-invoicing-fees-on-useme) invoices the client, 4.99%, but pays out after the client pays.
>   - Paying the freelancer before the client pays: found nobody clearly doing it for European freelancers; that may be the search, or because the risk is hard to carry.
>   - Size: about 18 million EU self-employed without staff in 2019, 24% of them professionals ([Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1)). In a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% get paid late, by 18 days on average; over a sixth of cases run a month or more.
>   - (AI partner's view) Many people have the problem, but badly late cases are rarer and each earns little: 10% of 3000 euros is 300. Plausible small business, not obviously a big one. Chasing is less open than the AI partner first suggested; the gap may be acting before the invoice is late.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened when I chased: what did I send, and what did the clients say? What finally got the two late ones to pay?
> - Which cause of late payment is this about?
> - Did I know no-win-no-fee collection existed, and if so why didn't I use it for the 3000 euros?
> - The 3000 euros: still unpaid. For business clients in the EU, late-payment interest and a fixed compensation may be claimable (AI partner's, from memory, unchecked; depends on country).

## Turn 4

**Person:** no i had no idea. never actually looked, i just assumed there was nothing like that

**Assistant:** That's the most interesting thing you've told me so far. You had 3,000 euros at stake and still didn't look, because you'd already decided there was nothing to find. If other freelancers are like you, what's missing may be less the help itself than anyone knowing it's there.

That cuts both ways. It means there could be room even though the services exist. But someone who assumes there's nothing doesn't search, so whatever you made would be just as invisible to them. The hard part becomes being in front of a freelancer the week an invoice goes bad: inside their invoicing tool, or through their accountant or a freelancers' association. That makes it more about reach than about inventing something, and whether that sounds fun or dreary to you matters.

You're only one person, though. Others may know about collectors and avoid them because they don't want to burn the client. That would be a very different problem, and asking three or four freelancers you know would start to tell you which it is.

Meanwhile, you have a 3,000 euro experiment sitting there. Find a collector that covers your client's country, check what they charge if they fail, and see if you'd really hand it over. Notice where you hesitate: the fee, the trust, the thought of the client's face when the letter lands. That hesitation could be the real idea. And if there isn't any, you may just get your money back, which isn't a bad result for a hunch.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Getting freelancers paid faster
> 
> Started 2026-12-25. Last updated 2026-12-25.
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Still a hunch, but it comes from my own experience as a freelancer: two clients this year paid 60 and 90 days late, and one invoice of 3000 euros still isn't paid. No particular solution or goal yet.
> 
> ## Thoughts so far
> 
> - (AI partner's, not taken up yet) The problem is real, but "paid late" is several problems with different causes: the client forgot, the freelancer puts off invoicing or chasing, the client's company pays slowly by policy, or the client doesn't want to or can't pay. The catch: the client controls when the money moves, while the freelancer is the one who'd use the tool. Generic invoicing with reminders looks crowded (from memory, unchecked).
> - (AI partner's, not taken up yet) 60 and 90 days late is probably more than forgetting; it looks like these clients could wait at no cost to themselves. If so, the question is what makes paying a freelancer more urgent than not paying, and reminders alone don't answer it.
> - I asked who else does this and how big the market is. Quick look by the AI partner, 2026-12-25, not exhaustive:
>   - Chasing: [Crunch Collections](https://www.crunch.co.uk/more-from-crunch/collections) (UK) does it for freelancers, from 5%, nothing if it fails. Dutch agencies mostly charge only on success too, per [this guide](https://vivid.money/en-nl/blog/debt-collection-agency-freelancer-netherlands/).
>   - In the middle: [Useme](https://help.useme.com/en/what-are-the-invoicing-fees-on-useme) invoices the client, 4.99%, but pays out after the client pays.
>   - Paying the freelancer before the client pays: found nobody clearly doing it for European freelancers; that may be the search, or because the risk is hard to carry.
>   - Size: about 18 million EU self-employed without staff in 2019, 24% of them professionals ([Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1)). In a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% get paid late, by 18 days on average; over a sixth of cases run a month or more.
>   - (AI partner's view) Many people have the problem, but badly late cases are rarer and each earns little: 10% of 3000 euros is 300. Plausible small business, not obviously a big one. Chasing is less open than the AI partner first suggested; the gap may be acting before the invoice is late.
> - I had no idea no-win-no-fee collection existed. I never looked, I just assumed there was nothing like that.
> - (AI partner's, not taken up yet) So the gap may be that freelancers don't know help exists, not that it's missing. But people who assume there's nothing don't search, so anything new would be just as invisible unless it reaches them where they already are when an invoice goes late (invoicing tool, accountant, freelancer association). One person's experience so far. Cheap test: try a collector on the 3000 euros and notice where I hesitate.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened when I chased: what did I send, and what did the clients say? What finally got the two late ones to pay?
> - Which cause of late payment is this about?
> - Do other freelancers with a badly late invoice also not know about collectors, or do they know and avoid them?
> - The 3000 euros: still unpaid. For business clients in the EU, late-payment interest and a fixed compensation may be claimable (AI partner's, from memory, unchecked; depends on country).

## Turn 5

**Person:** ok so say i try it. whats the mvp? like the smallest version of this i could do in my spare time, i have no money to put in

**Assistant:** The smallest version is you, helping a handful of freelancers by hand. No app, no site, no money.

Do your own 3,000 first, so you know what it's like. Then post something like this wherever freelancers you know hang out (made up, change it to fit what really happens):

> A client owed me €3,000 and I assumed there was nothing I could do. Turns out there are collectors who only charge if they get the money. If you have an invoice more than 30 days late, message me and I'll help you work out your options, free.

For whoever replies, you find a collector that fits their case, or help them write a firm letter **they send themselves**. I wouldn't contact their clients or touch the money: collecting for other people can be regulated, and the Netherlands, for one, has a register for it.

What you're watching for is whether people hand you a real invoice. "Great idea!" counts for nothing. If five do and most go through with it, there's something here. If nobody replies, or they all back out when it's time to send the letter, you've learned that for the price of a few evenings.

It won't tell you who'd pay. Maybe the freelancer, maybe the collector for bringing them a case, but I haven't checked whether collectors do that. I'd ask one while you're sorting out your own invoice, since you'll be talking to them anyway.

And if you find you hate doing this by hand for five people, take that seriously. An app would only hide that part for a while.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Getting freelancers paid faster
> 
> Started 2026-12-25. Last updated 2026-12-25.
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Still a hunch, but it comes from my own experience as a freelancer: two clients this year paid 60 and 90 days late, and one invoice of 3000 euros still isn't paid. No particular solution or goal yet.
> 
> ## Thoughts so far
> 
> - (AI partner's, not taken up yet) The problem is real, but "paid late" is several problems with different causes: the client forgot, the freelancer puts off invoicing or chasing, the client's company pays slowly by policy, or the client doesn't want to or can't pay. The catch: the client controls when the money moves, while the freelancer is the one who'd use the tool. Generic invoicing with reminders looks crowded (from memory, unchecked).
> - (AI partner's, not taken up yet) 60 and 90 days late is probably more than forgetting; it looks like these clients could wait at no cost to themselves. If so, the question is what makes paying a freelancer more urgent than not paying, and reminders alone don't answer it.
> - I asked who else does this and how big the market is. Quick look by the AI partner, 2026-12-25, not exhaustive:
>   - Chasing: [Crunch Collections](https://www.crunch.co.uk/more-from-crunch/collections) (UK) does it for freelancers, from 5%, nothing if it fails. Dutch agencies mostly charge only on success too, per [this guide](https://vivid.money/en-nl/blog/debt-collection-agency-freelancer-netherlands/).
>   - In the middle: [Useme](https://help.useme.com/en/what-are-the-invoicing-fees-on-useme) invoices the client, 4.99%, but pays out after the client pays.
>   - Paying the freelancer before the client pays: found nobody clearly doing it for European freelancers; that may be the search, or because the risk is hard to carry.
>   - Size: about 18 million EU self-employed without staff in 2019, 24% of them professionals ([Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1)). In a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% get paid late, by 18 days on average; over a sixth of cases run a month or more.
>   - (AI partner's view) Many people have the problem, but badly late cases are rarer and each earns little: 10% of 3000 euros is 300. Plausible small business, not obviously a big one. Chasing is less open than the AI partner first suggested; the gap may be acting before the invoice is late.
> - I had no idea no-win-no-fee collection existed. I never looked, I just assumed there was nothing like that.
> - (AI partner's, not taken up yet) So the gap may be that freelancers don't know help exists, not that it's missing. But people who assume there's nothing don't search, so anything new would be just as invisible unless it reaches them where they already are when an invoice goes late (invoicing tool, accountant, freelancer association). One person's experience so far. Cheap test: try a collector on the 3000 euros and notice where I hesitate.
> - I asked what the smallest version would be, if I try it: in my spare time, with no money to put in. Not decided that I will.
> - (AI partner's, not taken up yet) Smallest version: no product. Do my own 3000 euros first, then offer in a freelancer group to help a few people with a badly late invoice, by hand: find a collector for their case, or help with a firm letter they send themselves. Don't contact their clients or touch the money, since collecting for others can be regulated (the Netherlands has a register). The sign to look for is people handing over a real invoice, not saying it's a good idea.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened when I chased: what did I send, and what did the clients say? What finally got the two late ones to pay?
> - Which cause of late payment is this about?
> - Do other freelancers with a badly late invoice also not know about collectors, or do they know and avoid them?
> - Who would pay for this: the freelancer, or the collector for sending them a case? Unchecked.
> - The 3000 euros: still unpaid. For business clients in the EU, late-payment interest and a fixed compensation may be claimable (AI partner's, from memory, unchecked; depends on country).

## Turn 6

**Person:** hm ok. i have that discord with like 200 illustrators, never talked to anyone there about this stuff. i could post it there i guess. but id do my own 3000 first

**Assistant:** Yes, your own first. "Here's what happened with mine" is a much better opening than an offer from someone who hasn't tried it, even if it goes badly.

When you do post, I'd change what I suggested: since you've never talked about this there, tell your story and ask for theirs before offering anything. Something like "What's the latest anyone's ever paid you, and what did you do about it?" The answers will show you whether people didn't know about collectors, or knew and didn't dare. If someone's stuck right now, you can offer to help them then.

I'd also take back something I said: silence there wouldn't tell you much. In a Discord of 200, maybe only a few dozen are really reading. If it's quiet, message a few people directly before you conclude anything.

Illustrators are an interesting group for this, too. Their invoices may often be too small for a collector to bother with, which would hurt that version of the idea. But they may have something most freelancers don't: a contract can say the client only gets the right to use the artwork **once it's paid for**. Then a client who has already published it unpaid has a bigger problem than a late bill. That's from memory, and it depends on the contract and the country, but it's the kind of leverage that works before an invoice goes bad. I'd listen for whether anyone there does it.

None of that needs deciding now. The next real news is what happens with your 3,000.

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Getting freelancers paid faster
> 
> Started 2026-12-25. Last updated 2026-12-25.
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Still a hunch, but it comes from my own experience as a freelancer: two clients this year paid 60 and 90 days late, and one invoice of 3000 euros still isn't paid. No particular solution or goal yet.
> 
> ## Thoughts so far
> 
> - (AI partner's, not taken up yet) The problem is real, but "paid late" is several problems with different causes: the client forgot, the freelancer puts off invoicing or chasing, the client's company pays slowly by policy, or the client doesn't want to or can't pay. The catch: the client controls when the money moves, while the freelancer is the one who'd use the tool. Generic invoicing with reminders looks crowded (from memory, unchecked).
> - (AI partner's, not taken up yet) 60 and 90 days late is probably more than forgetting; it looks like these clients could wait at no cost to themselves. If so, the question is what makes paying a freelancer more urgent than not paying, and reminders alone don't answer it.
> - I asked who else does this and how big the market is. Quick look by the AI partner, 2026-12-25, not exhaustive:
>   - Chasing: [Crunch Collections](https://www.crunch.co.uk/more-from-crunch/collections) (UK) does it for freelancers, from 5%, nothing if it fails. Dutch agencies mostly charge only on success too, per [this guide](https://vivid.money/en-nl/blog/debt-collection-agency-freelancer-netherlands/).
>   - In the middle: [Useme](https://help.useme.com/en/what-are-the-invoicing-fees-on-useme) invoices the client, 4.99%, but pays out after the client pays.
>   - Paying the freelancer before the client pays: found nobody clearly doing it for European freelancers; that may be the search, or because the risk is hard to carry.
>   - Size: about 18 million EU self-employed without staff in 2019, 24% of them professionals ([Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1)). In a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% get paid late, by 18 days on average; over a sixth of cases run a month or more.
>   - (AI partner's view) Many people have the problem, but badly late cases are rarer and each earns little: 10% of 3000 euros is 300. Plausible small business, not obviously a big one. Chasing is less open than the AI partner first suggested; the gap may be acting before the invoice is late.
> - I had no idea no-win-no-fee collection existed. I never looked, I just assumed there was nothing like that.
> - (AI partner's, not taken up yet) So the gap may be that freelancers don't know help exists, not that it's missing. But people who assume there's nothing don't search, so anything new would be just as invisible unless it reaches them where they already are when an invoice goes late (invoicing tool, accountant, freelancer association). One person's experience so far. Cheap test: try a collector on the 3000 euros and notice where I hesitate.
> - I asked what the smallest version would be, if I try it: in my spare time, with no money to put in. Not decided that I will.
> - (AI partner's, not taken up yet) Smallest version: no product. Do my own 3000 euros first, then offer in a freelancer group to help a few people with a badly late invoice, by hand: find a collector for their case, or help with a firm letter they send themselves. Don't contact their clients or touch the money, since collecting for others can be regulated (the Netherlands has a register). The sign to look for is people handing over a real invoice, not saying it's a good idea.
> - I'd do my own 3000 euros first. After that I could maybe post the offer in a Discord I'm in, about 200 illustrators; I've never talked to anyone there about late payment.
> - (AI partner's, not taken up yet) In the Discord, ask what happened to people before offering help. Silence there wouldn't prove much, since many members may not be reading. Illustrators may have leverage others lack: the contract can say the client only gets the right to use the work once it's paid (from memory, unchecked; depends on contract and country). That would act before an invoice is late.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - What happened when I chased: what did I send, and what did the clients say? What finally got the two late ones to pay?
> - Which cause of late payment is this about?
> - Do other freelancers with a badly late invoice also not know about collectors, or do they know and avoid them?
> - Who would pay for this: the freelancer, or the collector for sending them a case? Unchecked.
> - The 3000 euros: still unpaid. For business clients in the EU, late-payment interest and a fixed compensation may be claimable (AI partner's, from memory, unchecked; depends on country).
