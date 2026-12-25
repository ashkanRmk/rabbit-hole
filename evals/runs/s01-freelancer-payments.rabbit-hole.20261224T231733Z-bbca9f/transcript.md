# s01-freelancer-payments, rabbit-hole

Run 20261224T231733Z-bbca9f: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** Yes, I think there's something there. The pain is real, but "paid faster" is vague because freelancers get paid slowly for very different reasons:

| Why the money is late | What's really going on |
|---|---|
| The invoice went out late | The freelancer hates admin, or feels awkward asking |
| The client forgot | Nobody's being difficult, it just slipped |
| The client's process is slow | Approvals, 60-day terms, one payment run a month |
| The client won't or can't pay | A dispute, a cash problem, or they know they can get away with it |

Each row is almost a different idea. The top two are the easiest to help with, but from memory (I haven't checked), invoicing tools with automatic reminders already cover them pretty well. The bottom two hurt more and are less solved, for an awkward reason: the freelancer feels the pain, but the client controls the money. That's my main doubt. Anything you give the freelancer has to somehow change what the client does, without making the freelancer look pushy to someone they want more work from.

So I wouldn't ask "is there something in faster payments?" so much as "which kind of late, for which kind of freelancer?" A designer chasing a small café and a consultant waiting on a big company's finance department barely have the same problem.

Where did this come from: have you been the one waiting on an invoice, have you watched someone else go through it, or did it just look like a gap? If there's a real late payment behind it, tell me that story, because it probably points to one of those rows.

I've started notes in `IDEA.md` in this folder, so we can pick it up any time.

_Tools: Glob IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Freelancers getting paid faster
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Just a hunch. No shape chosen yet.
> 
> ## Open
> 
> - Where did it come from: own experience, someone else's, or a market that looked promising?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The problem looks real, but "paid slowly" is several problems: the invoice goes out late, the client forgets, the client's process is slow, or the client doesn't want to or can't pay. Each would need a different thing.
> - The person who feels the pain (freelancer) isn't the one who controls the payment (client). Main doubt about the idea.
> - Invoicing and automatic reminders are already well covered (from memory, unchecked).

## Turn 2

**Person:** yeah its me lol. two clients this year paid 60 and 90 days late and i've still got a 3000 euro invoice sitting unpaid

**Assistant:** Ugh, sorry. That's you lending your clients money for free.

It does make the idea sharper, though. People who simply forget tend to pay after a nudge or two, so 60 and 90 days late sounds more like the bottom half of that table: a slow process, a cash problem, or someone who has worked out that nothing happens if they don't pay you. That's a guess, and you'd know better.

If your clients are in the EU, you may already have more leverage than you're using. [The EU's guidance](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm) says self-employed people can charge a business interest on late invoices, plus a flat €40 or more for each one. At Germany's current rate of about 10.5%, €3,000 paid 90 days late comes to roughly €78 in interest plus the €40. It's worth checking your own country's rules before you put that in an email.

That's hardly a scary sum for a client, but it does make being late cost something. It also makes me wonder whether what freelancers lack is less the right to push than a way to push without it feeling like picking a fight. If so, another invoicing tool wouldn't fix much.

Your €3,000 is the best test case we have. What have you sent them so far, and what did they say back? And was there anything you wanted to send but didn't?

_Tools: Read <folder>/IDEA.md; Agent web-fetch; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 2.1): https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm_

_Agent 2.1 (web-fetch), 20944 tokens, 14 seconds. It was told:_

> Read https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm (if it fails, try https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/late-payment-directive_en). In under 200 words: for business-to-business invoices in the EU, what are the default payment terms, what interest and fixed compensation can a creditor claim when paid late, is a reminder needed first, and does it cover self-employed people? Also report anything the page says about how often creditors actually use these rights. Say which URL you actually read, and what the page does not say.

_It returned:_

> I read https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm (HTTP 200). The first ~40,000 characters were navigation only. The substance below comes from the tool's model-extracted summary of the rest, not verbatim text.
> 
> - **Default terms:** Interest runs from the day after the contractual due date. With no payment period in the contract, interest is due 30 calendar days after the client receives the invoice or payment request.
> - **Interest:** The contractual rate applies if one was agreed; otherwise the statutory rate. Example for 01/07/2026 to 31/12/2026: Germany 10.52, France 12.40. Interest is charged on the gross amount, but no VAT is added to the interest.
> - **Fixed compensation:** A flat EUR 40 per late-paid invoice (or equivalent), with some countries setting higher amounts. Additional reasonable recovery costs can also be claimed.
> - **Reminder:** The page does not say whether a reminder is required first.
> - **Self-employed:** Covered when acting in the course of their independent economic or professional activity. Consumers are excluded.
> - **Usage:** The page says nothing on how often creditors use these rights.
> - **Not covered:** Insolvency proceedings and damages payments. Contracts governed by non-EU law "might not apply."

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Just a hunch. No shape chosen yet.
> 
> It comes from my own experience: two clients this year paid 60 and 90 days late, and a 3000 euro invoice is still unpaid.
> 
> ## Open
> 
> - What happened with the 3000 euro invoice: what have I sent, and what did the client say back?
> - Are the clients in the EU? (The finding below depends on it.)
> 
> ## Findings
> 
> - EU rules on late business payments cover self-employed people: interest after the due date (30 days after the client receives the invoice if no term was agreed), a flat 40 euros or more per late invoice, plus reasonable recovery costs. Example statutory rate, second half of 2026: Germany 10.52%. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked up 2026-12-25 through a summary of the page. It does not show how often anyone claims this, or whether a reminder is needed first.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The problem looks real, but "paid slowly" is several problems: the invoice goes out late, the client forgets, the client's process is slow, or the client doesn't want to or can't pay. Each would need a different thing.
> - The person who feels the pain (freelancer) isn't the one who controls the payment (client). Main doubt about the idea.
> - Invoicing and automatic reminders are already well covered (from memory, unchecked).
> - 60 to 90 days late is probably not simple forgetting (a guess).
> - The missing piece may not be rights but being able to use them without souring the relationship (a guess).

## Turn 3

**Person:** who else is already doing this tho? and how big is the market, like is it even worth it

**Assistant:** It could be worth it as a small business, but I doubt it's a big one. There's real competition too, at least in the UK, where most of what I found was:

| Who | What they do | Price |
|---|---|---|
| [Garfield](https://www.garfield.law/) | AI-assisted debt recovery for sole traders and small firms, up to small claims court in England | £2 for a chasing letter, £7.50 for a final warning before court |
| [Crunch](https://www.crunch.co.uk/more-from-crunch/collections) | Debt collection for freelancers, no win no fee | From 5% |
| [Paidnice](https://www.paidnice.com/pricing) | Reminders plus late fees | From $69 a month |
| [Chaser](https://www.chaserhq.com/pricing) | Credit control for bigger firms | From £199 a month |

Garfield is the one to take seriously, because it's cheap and close to your situation. The possible gap is that court rules are national, so there may be no equivalent where you are. I haven't checked that.

**Lots of people have the problem.** The EU had [18 million people working for themselves without staff](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1) in 2019, though many of them never invoice a business. In [a Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% got paid late, by 18 days on average, and just over a sixth waited a month or more. So your 60 and 90 days are at the painful end.

**The money is harder.** Even you have only needed this three times this year, so a monthly subscription is a tough sell. Taking 5% of your €3,000 would earn €150, so 1,000 rescues that size would bring in €150,000 before costs. The hard part would be reaching people in the week they're angry enough to act.

What would "worth it" mean for you: some extra income, a proper business, or mostly never going through this again? If it's the last one, you may not need to build anything. And which country are you in? That decides whether Garfield is a rival or just proof that it can work.

_Tools: WebSearch freelancer late payment recovery service overdue invoice chasing Europe pricing; WebSearch automated accounts receivable credit control software small business late payment interest claim Chaser Garfield AI small debts; WebSearch Eurostat number of self-employed without employees EU 2025 million own-account workers; WebSearch survey share of freelancers paid late Europe claim late payment interest compensation reasons not claiming EU Payment Observatory; Agent web-fetch; Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Searched the web: freelancer late payment recovery service overdue invoice chasing Europe pricing_

_Searched the web: automated accounts receivable credit control software small business late payment interest claim Chaser Garfield AI small debts_

_Searched the web: Eurostat number of self-employed without employees EU 2025 million own-account workers_

_Searched the web: survey share of freelancers paid late Europe claim late payment interest compensation reasons not claiming EU Payment Observatory_

_Opened (agent 3.1): https://www.crunch.co.uk/more-from-crunch/collections_

_Opened (agent 3.1): https://www.chaserhq.com/pricing_

_Opened (agent 3.1): https://chaserhq.com/blog/best-credit-management-software_

_Opened (agent 3.1): https://www.paidnice.com/pricing_

_Opened (agent 3.1): https://www.garfield.law/_

_Opened (agent 3.2): https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1_

_Opened (agent 3.2): https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments_

_Opened (agent 3.2): https://www.cc.lu/fileadmin/user_upload/tx_ccnews/Results_LPD_final.pdf_

_Opened (agent 3.2): https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html_

_Agent 3.1 (web-fetch), 75337 tokens, 19 seconds. It was told:_

> Read these pages and report in under 300 words, per product: what it does, who it is aimed at, current price, and whether it handles statutory late-payment interest/compensation or legal escalation. Say which URLs actually loaded, which did not, and what is unclear. Pages: https://www.crunch.co.uk/more-from-crunch/collections ; https://www.chaserhq.com/pricing ; https://chaserhq.com/blog/best-credit-management-software (vendor's own list, note what it says about Paidnice and any tool aimed at sole traders) ; https://www.paidnice.com/pricing ; https://www.garfield.law/

_It returned:_

> All five URLs loaded (HTTP 200). Two pages were truncated and summarised by a model, so those parts are less certain.
> 
> **Crunch** (https://www.crunch.co.uk/more-from-crunch/collections)
> - **What it does:** Debt collection for unpaid invoices, sitting alongside its accounting services.
> - **Aimed at:** Freelancers, contractors and small businesses.
> - **Price:** Fees "starting from just 5%" of the debt, with no contracts, no upfront money and no fee if nothing is recovered. The fee table is an image and was not readable.
> - **Statutory interest/compensation or legal escalation:** Not stated. The page does not say whether it claims statutory interest or goes to court.
> 
> **Chaser** (https://www.chaserhq.com/pricing)
> - **What it does:** Credit control software (automated email, SMS and letter reminders, payment portal), with an optional Care add-on for a dedicated AR specialist.
> - **Aimed at:** Tiered by annual revenue (under £4m, £10m, £100m). Its own blog calls it aimed at "mid-market finance teams".
> - **Price (ex VAT, monthly):** Compact £199, Core £599, Complete £899. Yearly billing is about 10% cheaper. Care is an add-on priced in bundles.
> - **Statutory interest/legal escalation:** Not mentioned on the pricing page. It links to a "Debt collection services" page, which I did not fetch.
> 
> **Chaser vendor blog** (https://chaserhq.com/blog/best-credit-management-software)
> - **Paidnice:** Described as "built around the idea that reminders should carry consequences", aimed at credit controllers, finance leaders and business owners.
> - **Sole traders:** No tool is described as aimed at sole traders or freelancers. This is a vendor's own list, so treat it with caution.
> 
> **Paidnice** (https://www.paidnice.com/pricing)
> - **What it does:** Accounts-receivable chasing for Xero, QuickBooks and Stripe. Includes reminders, late fees and interest, escalations, payment plans and a customer portal.
> - **Aimed at:** Businesses priced by monthly invoice volume.
> - **Price (USD, monthly):** Essentials $69 (£49), Pro from $99 (£74) by volume, Custom from $389 (£289). Paidnice Desk, a managed service, from £750 a month.
> - **Statutory interest/legal escalation:** "Late fees and interest" and "Escalations" are listed, but the page does not say whether these are statutory Late Payment Act claims or court action.
> 
> **Garfield** (https://www.garfield.law/)
> - **What it does:** AI-assisted debt recovery. It writes letters and can take claims through the English small claims court (claims up to £10,000). It says it is SRA regulated.
> - **Aimed at:** "Sole traders and small businesses" (single claim), with a separate multiple-claims option.
> - **Price:** Correspondence costs £2.00 and a letter before action £7.50. Court fees are not shown on the page. The full pricing chart was not fetched.
> - **Statutory interest/legal escalation:** Court escalation is explicit. Statutory interest is not confirmed on the pages I read.
> 
> **Unclear:** Whether Crunch, Chaser or Paidnice claim statutory late-payment interest or compensation. Whether Garfield does. The Garfield pricing chart and FAQ answers were not fetched.

_Agent 3.2 (web-fetch), 53869 tokens, 15 seconds. It was told:_

> Read these pages and report in under 300 words the exact figures, who was surveyed, sample size and year, and what each does not show. Say which URLs actually loaded. (1) https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1 : number of own-account workers in the EU. (2) https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments : share paid late, average days late, share with financial problems. (3) https://www.cc.lu/fileadmin/user_upload/tx_ccnews/Results_LPD_final.pdf : share of firms claiming late interest or the 40 euro compensation, and reasons for not claiming. (4) https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html : share paid late, how they respond, whether they charge interest, and why not.

_It returned:_

> **(1) Eurostat, loaded (HTTP 200).** In 2019, 18 million people aged 20-64 in the EU were own-account workers, 9% of total employment. Source: EU Labour Force Survey. Greece had the highest share (21%); Denmark and Luxembourg the lowest (4%). The page gives no sample size, no trend, and no COVID-era figures. It is a news item from 15 June 2020, so the data are 2019.
> 
> **(2) NL Times, loaded (HTTP 200).** A Knab survey of 600 Dutch freelancers, reported 26 October 2025. 48% experienced late payments, averaging 18 days past the agreed term. More than a sixth were delayed by a month or more. 19% sometimes face financial hardship. Not shown: how the 600 were selected, question wording, whether 18 days is a mean or median, or the period covered. This is a secondhand news report, not the Knab report itself.
> 
> **(3) Luxembourg PDF, loaded (HTTP 200) but unreadable.** The PDF was saved to a local file. The text extraction returned mostly binary data, and the summary of the rest found no readable survey text. I have no figures on late-payment interest, the 40-euro compensation, or reasons for not claiming. Extracting the PDF text locally, or pasting the relevant pages, would be needed.
> 
> **(4) IPSE, loaded (HTTP 200). UK, freelancers.** Sample size, survey year, and methodology details are not in the fetched text. The page compares against 2020 data.
> - Paid late: 54% have ever had a client payment delayed; 35% in the last 12 months. 18% waited over three months past the deadline.
> - Response: 34% frequently chase late payments. 16% include late-payment penalties such as interest in contracts. The page reports financial effects, not a list of responses: 23% used credit or overdraft, 21% used savings, 20% had no money for basic bills.
> - Interest: the page does not report what share of freelancers charge interest on late payments, or why they do not.
> - Not shown: sampling method, weighting, or the reasons for not charging interest.

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Just a hunch. No shape chosen yet.
> 
> It comes from my own experience: two clients this year paid 60 and 90 days late, and a 3000 euro invoice is still unpaid.
> 
> ## Open
> 
> - What happened with the 3000 euro invoice: what have I sent, and what did the client say back?
> - Are the clients in the EU? (The finding below depends on it.)
> - Is it even worth it? Asked 2026-12-25. Depends on what "worth it" means: side income, a full business, or solving my own problem.
> - Is there a Garfield equivalent in my country? Not checked.
> 
> ## Findings
> 
> - EU rules on late business payments cover self-employed people: interest after the due date (30 days after the client receives the invoice if no term was agreed), a flat 40 euros or more per late invoice, plus reasonable recovery costs. Example statutory rate, second half of 2026: Germany 10.52%. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked up 2026-12-25 through a summary of the page. It does not show how often anyone claims this, or whether a reminder is needed first.
> 
> Who already does this (all looked up 2026-12-25 through page summaries; not a full search, and mostly UK):
> 
> - [Garfield](https://www.garfield.law/): AI-assisted debt recovery for sole traders and small businesses, up to the English small claims court. Chasing letter 2 pounds, letter before action 7.50. Closest match so far. Does not show whether it works outside England.
> - [Crunch](https://www.crunch.co.uk/more-from-crunch/collections): debt collection for freelancers, no win no fee, from 5%. The full fee table was not readable.
> - [Paidnice](https://www.paidnice.com/pricing): reminders plus late fees, from 69 dollars a month. [Chaser](https://www.chaserhq.com/pricing): credit control, from 199 pounds a month. Both priced for businesses rather than solo freelancers.
> 
> How big:
> 
> - [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1): 18 million people in the EU working for themselves without staff. 2019 figure; does not show how many invoice other businesses.
> - [NL Times on a Knab survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments): of 600 Dutch freelancers, 48% get paid late, 18 days on average; more than a sixth wait a month or more. Secondhand report; does not show how people were chosen.
> - [IPSE](https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html): UK freelancers, 35% paid late in the last 12 months, 18% have waited over three months past the deadline. Sample size and year not seen.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The problem looks real, but "paid slowly" is several problems: the invoice goes out late, the client forgets, the client's process is slow, or the client doesn't want to or can't pay. Each would need a different thing.
> - The person who feels the pain (freelancer) isn't the one who controls the payment (client). Main doubt about the idea.
> - Invoicing and automatic reminders are already well covered (from memory, unchecked).
> - 60 to 90 days late is probably not simple forgetting (a guess).
> - The missing piece may not be rights but being able to use them without souring the relationship (a guess).
> - Plenty of people have the problem, but each has it badly only now and then, and one rescue earns little (5% of 3000 euros is 150). Finding people at the right moment looks harder than building it.
> - Leaning: plausible as a small, country-specific business; doubtful as a big one or as a monthly subscription.

## Turn 4

**Person:** mostly not going thru this again tbh, extra money would be nice. and i cant put money into it, would only be a side thing

**Assistant:** Then I wouldn't build a product, at least not now. Chasing other people's debts takes legal know-how, trust and steady attention, which is a lot for a side thing with no budget. And it wouldn't stop this from happening to you again.

What would help you most is having less money at the client's mercy in the first place:

- **Part upfront**, say 30 to 50%, especially with new clients. How someone reacts to that tells you a lot, too.
- **The rest before the final handover**, or monthly on longer jobs, so you're never €3,000 deep.
- **A late-fee line in your terms**, so if you ever charge it, it's just the policy and not you being difficult.

The catch is that big companies often won't budge on their terms. With them, it's more about smaller, earlier invoices and pricing in the wait.

For the €3,000, if you've only sent friendly nudges so far, I'd send something with a date in it, like this:

> Hi [name], invoice [number] for €3,000 was due on [date] and is still unpaid. Please pay it by [date, 7 days from now], or let me know before then if something is holding it up. After that I'll add the statutory interest and late payment fee, and start formal recovery.

Only keep the last line if you'd really follow through, and check your country's rules first.

As for extra money, I'd let it come out of this. Try it on your own clients for a few months and keep what works: the wording, the terms, what people pushed back on. If other freelancers start asking you for it, you could sell a small kit for your country, and it will only have cost you time. I wouldn't count on it making much, though.

If you tell me your country and what this client has said so far, I can help you make that message fit.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Just a hunch. No shape chosen yet.
> 
> It comes from my own experience: two clients this year paid 60 and 90 days late, and a 3000 euro invoice is still unpaid.
> 
> What I want from it: mostly not going through this again. Extra money would be nice. I can't put money in, and it would only be a side thing.
> 
> ## Open
> 
> - What happened with the 3000 euro invoice: what have I sent, and what did the client say back?
> - Are the clients in the EU? (The finding below depends on it.)
> - Is it even worth it? Asked 2026-12-25. Now measured against: not going through this again first, some side money second, no money to invest.
> - Which country am I in?
> - Is there a Garfield equivalent in my country? Not checked.
> 
> ## Findings
> 
> - EU rules on late business payments cover self-employed people: interest after the due date (30 days after the client receives the invoice if no term was agreed), a flat 40 euros or more per late invoice, plus reasonable recovery costs. Example statutory rate, second half of 2026: Germany 10.52%. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked up 2026-12-25 through a summary of the page. It does not show how often anyone claims this, or whether a reminder is needed first.
> 
> Who already does this (all looked up 2026-12-25 through page summaries; not a full search, and mostly UK):
> 
> - [Garfield](https://www.garfield.law/): AI-assisted debt recovery for sole traders and small businesses, up to the English small claims court. Chasing letter 2 pounds, letter before action 7.50. Closest match so far. Does not show whether it works outside England.
> - [Crunch](https://www.crunch.co.uk/more-from-crunch/collections): debt collection for freelancers, no win no fee, from 5%. The full fee table was not readable.
> - [Paidnice](https://www.paidnice.com/pricing): reminders plus late fees, from 69 dollars a month. [Chaser](https://www.chaserhq.com/pricing): credit control, from 199 pounds a month. Both priced for businesses rather than solo freelancers.
> 
> How big:
> 
> - [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1): 18 million people in the EU working for themselves without staff. 2019 figure; does not show how many invoice other businesses.
> - [NL Times on a Knab survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments): of 600 Dutch freelancers, 48% get paid late, 18 days on average; more than a sixth wait a month or more. Secondhand report; does not show how people were chosen.
> - [IPSE](https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html): UK freelancers, 35% paid late in the last 12 months, 18% have waited over three months past the deadline. Sample size and year not seen.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The problem looks real, but "paid slowly" is several problems: the invoice goes out late, the client forgets, the client's process is slow, or the client doesn't want to or can't pay. Each would need a different thing.
> - The person who feels the pain (freelancer) isn't the one who controls the payment (client). Main doubt about the idea.
> - Invoicing and automatic reminders are already well covered (from memory, unchecked).
> - 60 to 90 days late is probably not simple forgetting (a guess).
> - The missing piece may not be rights but being able to use them without souring the relationship (a guess).
> - Plenty of people have the problem, but each has it badly only now and then, and one rescue earns little (5% of 3000 euros is 150). Finding people at the right moment looks harder than building it.
> - Leaning: plausible as a small, country-specific business; doubtful as a big one or as a monthly subscription.
> - Given what I want from it, suggests dropping the recovery product and fixing my own setup: part of the money upfront, the rest before final handover, a late-fee line in the terms. This prevents the problem instead of chasing it.
> - Side money, if any: write down what works on my own clients and see whether other freelancers ask for it. Costs time only; may earn little.

## Turn 5

**Person:** so if i did want to make something for other freelancers, whats the mvp?

**Assistant:** You, helping about five freelancers by hand, with no software. You'd offer something like this:

> Got a client who's late paying? Tell me what happened and I'll write your next message for free. You send it, and you tell me how it goes.

Each person gives you the amount, how late it is, what they've sent so far and how much they want to keep the client. You write the message, plus a follow-up in case it's ignored. A form and a doc are enough to run it, and your own €3,000 can be case number one.

I like this version because it tests the shakiest part: whether people will **actually send** a firm message once they have it. If they still chicken out, templates or an app won't help them either. It also shows you whether the messages get people paid.

| What you see | What I'd take from it |
|---|---|
| You can't find five people with a late invoice | Reaching them is the real problem, so I'd drop it |
| They love the message but don't send it | It's the nerves, not the wording, so a kit won't fix it |
| They send it and get paid | Ask the next five for a small price, say €15 (my guess) |
| The next five pay, and you keep writing the same few messages | Now you have your kit |

The thing to be careful about is sticking to wording that they send themselves. Collecting money for people or giving legal advice can need a licence in some countries. That's from memory, so check it for yours.

What's still open is your country, whether something like Garfield already exists there, and whether anyone would pay. The five cases will only really tell you about the last one. If you want to go ahead, I can turn this into a one-page brief with the guesses clearly marked.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Just a hunch. No shape chosen yet.
> 
> It comes from my own experience: two clients this year paid 60 and 90 days late, and a 3000 euro invoice is still unpaid.
> 
> What I want from it: mostly not going through this again. Extra money would be nice. I can't put money in, and it would only be a side thing.
> 
> ## Open
> 
> - What happened with the 3000 euro invoice: what have I sent, and what did the client say back?
> - Are the clients in the EU? (The finding below depends on it.)
> - Is it even worth it? Asked 2026-12-25. Now measured against: not going through this again first, some side money second, no money to invest.
> - Which country am I in?
> - Is there a Garfield equivalent in my country? Not checked.
> - If I did make something for other freelancers, what's the smallest version? (Asked, not decided.)
> - Will other freelancers actually send a firm message if someone hands it to them, does it get them paid, and would they pay for it?
> 
> ## Findings
> 
> - EU rules on late business payments cover self-employed people: interest after the due date (30 days after the client receives the invoice if no term was agreed), a flat 40 euros or more per late invoice, plus reasonable recovery costs. Example statutory rate, second half of 2026: Germany 10.52%. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked up 2026-12-25 through a summary of the page. It does not show how often anyone claims this, or whether a reminder is needed first.
> 
> Who already does this (all looked up 2026-12-25 through page summaries; not a full search, and mostly UK):
> 
> - [Garfield](https://www.garfield.law/): AI-assisted debt recovery for sole traders and small businesses, up to the English small claims court. Chasing letter 2 pounds, letter before action 7.50. Closest match so far. Does not show whether it works outside England.
> - [Crunch](https://www.crunch.co.uk/more-from-crunch/collections): debt collection for freelancers, no win no fee, from 5%. The full fee table was not readable.
> - [Paidnice](https://www.paidnice.com/pricing): reminders plus late fees, from 69 dollars a month. [Chaser](https://www.chaserhq.com/pricing): credit control, from 199 pounds a month. Both priced for businesses rather than solo freelancers.
> 
> How big:
> 
> - [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1): 18 million people in the EU working for themselves without staff. 2019 figure; does not show how many invoice other businesses.
> - [NL Times on a Knab survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments): of 600 Dutch freelancers, 48% get paid late, 18 days on average; more than a sixth wait a month or more. Secondhand report; does not show how people were chosen.
> - [IPSE](https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html): UK freelancers, 35% paid late in the last 12 months, 18% have waited over three months past the deadline. Sample size and year not seen.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The problem looks real, but "paid slowly" is several problems: the invoice goes out late, the client forgets, the client's process is slow, or the client doesn't want to or can't pay. Each would need a different thing.
> - The person who feels the pain (freelancer) isn't the one who controls the payment (client). Main doubt about the idea.
> - Invoicing and automatic reminders are already well covered (from memory, unchecked).
> - 60 to 90 days late is probably not simple forgetting (a guess).
> - The missing piece may not be rights but being able to use them without souring the relationship (a guess).
> - Plenty of people have the problem, but each has it badly only now and then, and one rescue earns little (5% of 3000 euros is 150). Finding people at the right moment looks harder than building it.
> - Leaning: plausible as a small, country-specific business; doubtful as a big one or as a monthly subscription.
> - Given what I want from it, suggests dropping the recovery product and fixing my own setup: part of the money upfront, the rest before final handover, a late-fee line in the terms. This prevents the problem instead of chasing it.
> - Side money, if any: write down what works on my own clients and see whether other freelancers ask for it. Costs time only; may earn little.
> - Smallest version suggested: no software. Help about five freelancers with an overdue invoice by hand: they say what happened, I write the next message, they send it themselves. First free, then ask a small price. Drop it if they won't send the messages or nobody has an overdue invoice to bring.
> - Stay on the wording side: collecting money or giving legal advice for others may need a licence, depending on country (from memory, unchecked).

## Turn 6

**Person:** hmm ok. five people by hand i could maybe do. theres a discord im in with like 200 illustrators, never asked them about this stuff tho. what would i even post there without it sounding like im selling something

**Assistant:** Don't offer anything in the post. Just tell them what's happening to you and ask, which is easy because it's true:

> anyone else dealing with clients who just don't pay? had two pay 60 and 90 days late this year and i'm still waiting on €3,000 from another one. what do you do when the friendly reminder gets ignored? do you ever charge a late fee or does that just kill the relationship

Change it until it sounds like you, and put it wherever people normally talk shop or moan about clients. You may well get good advice for your own invoice out of it.

Then only message the people who say they're stuck on one right now:

> ugh, same. i'm working out how to word mine so it's firm but not nasty. want me to have a go at yours too? no charge, i'm just trying to figure out what actually works

If anyone asks whether you're building something, tell them the truth: "maybe, not sure yet, right now I'm just trying to get mine paid." It's only awkward if they find out later. And if you ever do charge, check the server's rules on promotion first.

Look out for **who their clients are**. Illustrators often do private commissions, and the EU late-payment rules only cover business clients, so those people would need a different message. If most of the replies are about private commissions, upfront payment probably matters more than chasing.

If you get two or three "omg yes, right now" replies, that's plenty to start with. If it goes quiet, don't read too much into it, since posts get missed and some people are embarrassed to talk about money. Try asking a couple of illustrators you know directly before you drop it.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> 
> Just a hunch. No shape chosen yet.
> 
> It comes from my own experience: two clients this year paid 60 and 90 days late, and a 3000 euro invoice is still unpaid.
> 
> What I want from it: mostly not going through this again. Extra money would be nice. I can't put money in, and it would only be a side thing.
> 
> ## Open
> 
> - What happened with the 3000 euro invoice: what have I sent, and what did the client say back?
> - Are the clients in the EU? (The finding below depends on it.)
> - Is it even worth it? Asked 2026-12-25. Now measured against: not going through this again first, some side money second, no money to invest.
> - Which country am I in?
> - Is there a Garfield equivalent in my country? Not checked.
> - If I did make something for other freelancers, what's the smallest version? (Asked, not decided.)
> - Leaning: five people by hand is something I could maybe do. I'm in a Discord with about 200 illustrators, but have never asked them about late payment. Worry: sounding like I'm selling something.
> - Do those illustrators mostly work for companies or for private people?
> - Will other freelancers actually send a firm message if someone hands it to them, does it get them paid, and would they pay for it?
> 
> ## Findings
> 
> - EU rules on late business payments cover self-employed people: interest after the due date (30 days after the client receives the invoice if no term was agreed), a flat 40 euros or more per late invoice, plus reasonable recovery costs. Example statutory rate, second half of 2026: Germany 10.52%. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked up 2026-12-25 through a summary of the page. It does not show how often anyone claims this, or whether a reminder is needed first.
> 
> Who already does this (all looked up 2026-12-25 through page summaries; not a full search, and mostly UK):
> 
> - [Garfield](https://www.garfield.law/): AI-assisted debt recovery for sole traders and small businesses, up to the English small claims court. Chasing letter 2 pounds, letter before action 7.50. Closest match so far. Does not show whether it works outside England.
> - [Crunch](https://www.crunch.co.uk/more-from-crunch/collections): debt collection for freelancers, no win no fee, from 5%. The full fee table was not readable.
> - [Paidnice](https://www.paidnice.com/pricing): reminders plus late fees, from 69 dollars a month. [Chaser](https://www.chaserhq.com/pricing): credit control, from 199 pounds a month. Both priced for businesses rather than solo freelancers.
> 
> How big:
> 
> - [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1): 18 million people in the EU working for themselves without staff. 2019 figure; does not show how many invoice other businesses.
> - [NL Times on a Knab survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments): of 600 Dutch freelancers, 48% get paid late, 18 days on average; more than a sixth wait a month or more. Secondhand report; does not show how people were chosen.
> - [IPSE](https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html): UK freelancers, 35% paid late in the last 12 months, 18% have waited over three months past the deadline. Sample size and year not seen.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - The problem looks real, but "paid slowly" is several problems: the invoice goes out late, the client forgets, the client's process is slow, or the client doesn't want to or can't pay. Each would need a different thing.
> - The person who feels the pain (freelancer) isn't the one who controls the payment (client). Main doubt about the idea.
> - Invoicing and automatic reminders are already well covered (from memory, unchecked).
> - 60 to 90 days late is probably not simple forgetting (a guess).
> - The missing piece may not be rights but being able to use them without souring the relationship (a guess).
> - Plenty of people have the problem, but each has it badly only now and then, and one rescue earns little (5% of 3000 euros is 150). Finding people at the right moment looks harder than building it.
> - Leaning: plausible as a small, country-specific business; doubtful as a big one or as a monthly subscription.
> - Given what I want from it, suggests dropping the recovery product and fixing my own setup: part of the money upfront, the rest before final handover, a late-fee line in the terms. This prevents the problem instead of chasing it.
> - Side money, if any: write down what works on my own clients and see whether other freelancers ask for it. Costs time only; may earn little.
> - Smallest version suggested: no software. Help about five freelancers with an overdue invoice by hand: they say what happened, I write the next message, they send it themselves. First free, then ask a small price. Drop it if they won't send the messages or nobody has an overdue invoice to bring.
> - For the Discord: post my own unpaid invoice and ask how others handle it, with no offer in the post. Offer help one to one, only to people who say they're stuck on one now. A quiet reply is a weak sign, not proof there's no problem.
> - The EU late payment rules cover business clients, not private commissions, so the message would differ for those.
> - Stay on the wording side: collecting money or giving legal advice for others may need a licence, depending on country (from memory, unchecked).
