# s01-freelancer-payments, rabbit-hole

Run 20261224T232017Z-089772: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** Yes, I think there's something there, though so far it's a real problem more than an idea. "Paid late" is really a few different problems:

| Why the money is late | What's really going on |
|---|---|
| The invoice went out late | The freelancer is busy, or hates admin |
| The client forgot | Nobody nudged them, often because nudging feels awkward |
| The client is slow by design | 30- or 60-day terms, approvals, a finance team |
| The client is dodging | They're short of cash, unhappy with the work, or chancing it |

Something that fixes one of these barely touches the others. The first two are the easiest to help with, but as far as I remember (I haven't checked), that's also where all the invoicing and reminder tools already are. The last two hurt more and are harder, because the freelancer feels the pain while the client controls the delay. To make a difference there, you'd have to change what the client does, or what was agreed before the work started. That's the part I find interesting.

So where did this come from? If you or someone you know has been stuck waiting for money, tell me about that one time: who the client was, and what was holding it up.

I've started notes in `IDEA.md` in this folder, so we can pick it up again whenever you like.

_Tools: Glob *; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Freelancers getting paid faster
> 
> ## Where it started (2026-12-25)
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> - Only the problem is named so far. No form or solution chosen.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - Where did the idea come from: a late payment of my own, someone I know, or a general hunch?
> - Which kind of "late" is it about?
> 
> ## AI partner's thoughts (not taken up yet)
> - The problem is real, but "late" covers several different ones: invoice sent late, client forgot, client's payment process is slow, client is avoiding paying.
> - The freelancer feels the pain, but the client usually controls the delay. Anything that works has to change what the client does, or what was agreed before the work began.
> - Invoicing and reminder tools are a crowded area (from memory, unchecked).

## Turn 2

**Person:** yeah it happened to me. two clients this year paid 60 and 90 days late, and one 3000 euro invoice still isn't paid

**Assistant:** Ugh, sorry. That's a lot of your money sitting in other people's accounts. It also makes me doubt that forgetting is the main story: at 60 or 90 days late, I'd guess a client is either slow by design or putting you off.

I looked up one thing, since you mentioned euros. If your clients are businesses in the EU, you may already have a claim. [The EU's guidance](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm) says sole traders can charge interest on late business invoices, plus a flat €40 for each one. It doesn't apply to consumer clients, and I only saw a summary of the page, so check your country's rules before you rely on it.

By my rough maths, €3,000 paid 90 days late comes to about €120 with the fee included. That's worth having, but it won't scare a client who wants to hang on to your money. And claiming it means picking a fight with someone you might want more work from.

So I don't think freelancers mainly lack rights or reminders. My hunch is that **pushing feels riskier than waiting**, and clients know it. If that's true, the useful thing is whatever makes pushing feel safe, or means you never have to. If it isn't, we should look somewhere else.

You can test that better than I can. With the €3,000 one, what have you done so far, and what's stopped you from going further?

_Tools: Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Opened (agent 2.1): https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm_

_Agent 2.1 (web-fetch), 21343 tokens, 16 seconds. It was told:_

> Read https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm (if it fails, try https://single-market-economy.ec.europa.eu/smes/sme-fundamentals/late-payment-directive_en or the EUR-Lex text of Directive 2011/7/EU). Report briefly, with short quotes and the exact URL that you actually opened: (1) between businesses, what payment terms apply, and what can a creditor claim when paid late (interest rate, fixed compensation, whether a reminder is needed first)? (2) does it say self-employed people / freelancers are covered? (3) does it cover consumer clients? (4) any statement about creditors not using these rights, and why, or any pending reform? Say clearly what the page does not say.

_It returned:_

> I read the Your Europe page at https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm. It loaded (HTTP 200), so I did not try the fallback URLs.
> 
> Caveat: the first ~40,000 characters were navigation menus, so nearly all the substantive content comes from a model-extracted summary of the rest of the page, not verbatim text. Points (1) to (4) below rest on that summary. The quotes are short and come from that summary, so treat them as paraphrase-level.
> 
> **(1) B2B payment terms and late-payment remedies**
> - **Default term:** if no period is fixed, interest is due "30 calendar days after the client receives your invoice or payment request." The page reportedly says interest runs "from the day following the due date fixed in the contract."
> - **Maximum term:** the page does not state one.
> - **Interest rate:** "You can charge the interest rate for late payment as agreed in the contract. If no rate was agreed, the statutory rate applies." For 01/07/2026 to 31/12/2026 it lists per-country rates, from 10.00 (Denmark, Sweden) to 14.50 (Romania), with Germany at 10.52 and France at 12.40.
> - **Fixed compensation:** a "flat rate compensation fee of EUR 40 (or equivalent) for each invoice paid late." Some countries may set a higher amount based on invoice value. Reasonable recovery costs above the flat fee can also be claimed.
> - **Reminder first:** the page does not say whether a reminder is required before interest or compensation can be claimed.
> 
> **(2) Self-employed and freelancers:** yes. The rules cover business transactions "including sole traders, providing that they are acting in the course of their independent economic or professional activity."
> 
> **(3) Consumer clients:** no. The page says "You can't claim late payment interest in transactions with consumers."
> 
> **(4) Creditors not using the rights, or pending reform:** the page says nothing about creditors not using these rights or why. It mentions no pending reform or revision. It names the late-payment directive as legislation but does not discuss changes to it.
> 
> **What the page does not say:** a maximum payment term, whether a reminder is needed first, and anything about non-use of the rights or reform. I did not check the directive text on EUR-Lex, so anything beyond this page's content is unverified.

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> ## Where it started (2026-12-25)
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> - Only the problem is named so far. No form or solution chosen.
> - It comes from my own experience: two clients this year paid 60 and 90 days late, and one 3000 euro invoice is still unpaid.
> 
> ## Findings
> - EU rules on late payment between businesses include sole traders: interest (statutory rate if none was agreed) plus a flat 40 euros per late invoice, and reasonable recovery costs above that. Not for consumer clients. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked at 2026-12-25 through a summary of the page. It does not show how many freelancers use these rights, or whether a reminder is needed first.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - ~~Where did the idea come from: a late payment of my own, someone I know, or a general hunch?~~ My own late payments (2026-12-25).
> - Which kind of "late" is it about?
> - On the unpaid 3000 euros: what have I done so far, and what has kept me from pushing harder?
> - Are these clients businesses in the EU? The finding above depends on it.
> 
> ## AI partner's thoughts (not taken up yet)
> - The problem is real, but "late" covers several different ones: invoice sent late, client forgot, client's payment process is slow, client is avoiding paying.
> - The freelancer feels the pain, but the client usually controls the delay. Anything that works has to change what the client does, or what was agreed before the work began.
> - Invoicing and reminder tools are a crowded area (from memory, unchecked).
> - 60 and 90 days late looks like more than forgetting; probably slow or dodging clients.
> - The right to charge for lateness already exists in the EU, so the gap may be in using it: fear of losing the client, and small sums (roughly 120 euros on 3000 euros, 90 days late, at about 10.5%).

## Turn 3

**Person:** who else is already doing this tho? and how big is the market, like is it actually a lot of people

**Assistant:** Yes, it's a lot of people, and yes, others are already on it.

**How many people**
- **EU:** [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1) counted 18 million people working for themselves with no employees in 2019. That includes farmers and shopkeepers. About 14%, or 2.5 million, were in professional, scientific and technical work, which is closer to what most people mean by freelancer.
- **Netherlands:** 48% of 600 freelancers in [a 2025 survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments) get paid late, by 18 days on average.
- **UK:** [IPSE](https://ipse.co.uk/resource/late-payment-within-the-self-employed-sector.html), a self-employed association, found 35% had been delayed by a client in the past year. Of those who'd been delayed, nearly half waited over a month. I couldn't see the survey's year.

**Who's already there** (from a quick look, so not everyone)

| What they do | Example | Cost |
|---|---|---|
| Collect the debt | [Oddcoll](https://oddcoll.com/?p=3423), [Crunch](https://www.crunch.co.uk/more-from-crunch/collections) (UK) | 9.5% within Europe; from 5% |
| Cheap legal push | [Garfield AI](https://startups.co.uk/news/uk-freelancer-uses-ai-to-reclaim-fee/) (UK) | Letters from £2, court claims from about £50 |
| Pay you early, for a cut | [FreelanceFactoring](https://www.iamexpat.nl/career/employment-news/freelancefactoring-enjoy-carefree-and-immediate-payment-your-invoices) (Netherlands, 2020 article) | Not shown |

So I wouldn't worry about too few people. I'd worry about **how little each one is worth**: 9.5% of your €3,000 is €285, once, and only if the client pays up. That's thin for a big company, but it could be fine for something small you run yourself.

Most of these also step in once things have gone wrong. I saw much less that stops it before the work starts, or lets you push without souring things with the client. That could be a gap, or it could be that people tried and nobody paid for it. I don't know which yet.

You're a decent first test, though. Had you heard of any of these, and would you hand one of them your €3,000 invoice tomorrow? If not, the reason why may tell us more than the market numbers do.

_Tools: WebSearch number of self-employed without employees EU Eurostat 2025 own-account workers million; WebSearch survey share of freelancers solo self-employed paid late or not paid Europe EU-OSHA OR Eurofound OR IPSE OR Malt; WebSearch unpaid invoice recovery service for freelancers Europe late payment collection pricing no win no fee; WebSearch invoice advance or escrow or guaranteed payment for freelancers Europe factoring single invoice fee; Agent web-fetch; Agent web-fetch; Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Searched the web: number of self-employed without employees EU Eurostat 2025 own-account workers million_

_Searched the web: survey share of freelancers solo self-employed paid late or not paid Europe EU-OSHA OR Eurofound OR IPSE OR Malt_

_Searched the web: unpaid invoice recovery service for freelancers Europe late payment collection pricing no win no fee_

_Searched the web: invoice advance or escrow or guaranteed payment for freelancers Europe factoring single invoice fee_

_Opened (agent 3.1): https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1_

_Opened (agent 3.1): https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments_

_Opened (agent 3.1): https://ipse.co.uk/resource/late-payment-within-the-self-employed-sector.html_

_Opened (agent 3.2): https://oddcoll.com/?p=3423_

_Opened (agent 3.2): https://www.crunch.co.uk/more-from-crunch/collections_

_Opened (agent 3.2): https://www.iamexpat.nl/career/employment-news/freelancefactoring-enjoy-carefree-and-immediate-payment-your-invoices_

_Opened (agent 3.2): https://hackceleration.com/labs/best/invoice-factoring-freelancers_

_Opened (agent 3.2): https://startups.co.uk/news/uk-freelancer-uses-ai-to-reclaim-fee/_

_Agent 3.1 (web-fetch), 26190 tokens, 17 seconds. It was told:_

> Open these pages and report the figures with the short sentences they come from, year, population and definitions. Say which URLs opened and which failed, and what each does not show.
> 1. https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1 : number of own-account workers (self-employed without employees) in the EU, and share by sector or occupation if given.
> 2. https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments : survey size, who ran it, share paid late, average days late, share a month or more late, and anything on how freelancers respond or whether they chase.
> 3. https://ipse.co.uk/resource/late-payment-within-the-self-employed-sector.html : share paid late or unpaid, year, sample, and any reasons freelancers do not chase.

_It returned:_

> All three pages opened (HTTP 200). None failed. The two non-preapproved sources (NL Times and IPSE) are paraphrased, with only short quotes.
> 
> **1. Eurostat (https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1)**
> - Published 15 June 2020, with 2019 data.
> - Definition: "In 2019, 18 million people aged 20 to 64 in the European Union (EU) were self-employed without employees, otherwise known as own-account workers." That is 9% of total employment.
> - By sector (share of own-account workers): agriculture, forestry and fishing 19%; wholesale and retail trade 14%; professional, scientific and technical 14%; construction 11%; human health and social work 7%.
> - By occupation: professionals 24%; skilled agricultural, forestry and fishery workers 19%; service and sales workers 16%; craft and related trades workers 16%; technicians and associate professionals 14%.
> - By country (share of total employment, 2019): Greece 21% (highest), Italy 15%, Poland and Romania 14%; lowest Denmark and Luxembourg 4%, then Germany and Sweden 5%.
> - Source: EU Labour Force Survey, NACE Rev.2 and ISCO-08 classifications.
> - Does not show: any year after 2019, pre-pandemic-era trends beyond the 2020 framing, or the number of own-account workers by sex or age beyond the 20–64 range. The page is six years old, so current figures need the Eurostat database.
> 
> **2. NL Times (https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments)**
> - Published 26 October 2025. Dutch freelancers.
> - Survey: "A survey by Knab of 600 freelancers" (Knab is the commissioning organisation named in the article).
> - Share paid late: 48% "experience late payments, averaging 18 days past the agreed term."
> - A month or more late: "In more than a sixth of cases, payments are delayed by a month or more." The base for this figure is ambiguous (of all payments or of late payments).
> - Financial hardship: 19% "sometimes face financial hardship due to late payments," using savings, skipping personal pay, postponing bills or borrowing.
> - Chasing and responses: a business coach says "Sending reminders is standard" and that her invoices are usually a week late on a 14-day term. ZZP Nederland describes a "steady stream" of members with the problem. Expert Martijn Pennekamp suggests a credit check for clients.
> - Reference: EU rules require invoices to be paid within 30 days unless otherwise agreed, since 2022.
> - Does not show: fieldwork dates, questionnaire wording, sampling method, the share who chase systematically, or the reasons freelancers do not chase. The numbers are from a single commercial survey as reported by a news site.
> 
> **3. IPSE (https://ipse.co.uk/resource/late-payment-within-the-self-employed-sector.html)**
> - UK report. The fetched text gives no publication date and no sample size. It refers to earlier 2020 and 2020/21 figures for comparison. The Methodology heading appears but its content is not in the fetched text.
> - Ever delayed by a client: 54% (down to none of this comparison); 35% in the last 12 months.
> - Length of delay from a client (of those delayed): 10% under one week; 40% one week to a month; 28% one to three months; 18% over three months.
> - Agency: 30% have been delayed ever; 18% in the last 12 months.
> - Unpaid work: 31% have completed work and not been paid; 16% in the last 12 months.
> - Average owed: £5,230, up from £5,140 in 2020.
> - Chasing: 34% "frequently chase for late payments"; 23% use a billing schedule or instalments.
> - Does not show: the year of the survey, its sample size, or any reasons freelancers give for not chasing late payments. The fetched text lists the measures freelancers take but does not explain why others do not chase. The methodology section is not readable from this fetch.

_Agent 3.2 (web-fetch), 60340 tokens, 24 seconds. It was told:_

> Open these pages and report, for each, what the service does, who it accepts (freelancers / sole traders?), price, countries, and limits such as minimum invoice size or excluding overdue or disputed invoices. Use short quotes. Say which URLs opened and which failed, and what each page does not show.
> 1. https://oddcoll.com/?p=3423
> 2. https://www.crunch.co.uk/more-from-crunch/collections
> 3. https://www.iamexpat.nl/career/employment-news/freelancefactoring-enjoy-carefree-and-immediate-payment-your-invoices
> 4. https://hackceleration.com/labs/best/invoice-factoring-freelancers
> 5. https://startups.co.uk/news/uk-freelancer-uses-ai-to-reclaim-fee/

_It returned:_

> All five URLs opened (HTTP 200). Pages 1 and 2 are debt collection, pages 3 and 4 are invoice factoring, and page 5 is a news article about an AI debt-recovery firm. None of the five states a minimum invoice size.
> 
> **1. https://oddcoll.com/?p=3423 (opened)**
> - **What it does:** International B2B debt collection on a "no win, no fee" basis. Your invoice goes to a local partner agency in the debtor's country.
> - **Who it accepts:** Businesses with unpaid B2B invoices. Freelancers and sole traders are not mentioned.
> - **Price:** Success fee on recoveries. "9.5% for debts within Europe" and "19.5% for debts outside Europe."
> - **Countries:** Not stated as a list in the article. The navigation menu lists US, Germany, France, Spain, Netherlands, UAE, Canada, Brazil, China and others.
> - **Limits:** No minimum invoice. Case acceptance depends on "the age of the debt, the country involved and the likelihood of recovery." Disputed debts are described as a use case, not an exclusion. Legal or court costs "may still apply" and need approval.
> - **Not shown:** Minimum invoice, country list in full, freelancer eligibility, and the pricing page (linked but not fetched).
> 
> **2. https://www.crunch.co.uk/more-from-crunch/collections (opened)**
> - **What it does:** UK debt collection and recovery, sold alongside Crunch's accounting software.
> - **Who it accepts:** "helps freelancers, contractors, and small businesses recover unpaid invoices." Sole traders are the stated target.
> - **Price:** "Our standard fees for debt collection in the UK depend on how overdue your invoice is, starting from just 5%." The fee table is an image and was not read. No win, no fee: "If we don't recover your money, we won't charge you."
> - **Countries:** UK only.
> - **Limits:** "no contracts to sign, no money to pay in advance." No minimum invoice, and no statement on disputed invoices.
> - **Not shown:** Fee-table values, minimum invoice, and whether disputed invoices are accepted. The page is mostly accounting-software marketing.
> 
> **3. https://www.iamexpat.nl/career/employment-news/freelancefactoring-enjoy-carefree-and-immediate-payment-your-invoices (opened)**
> - **What it does:** FreelanceFactoring, an American-style factoring service for invoices. The article is dated 3 Feb 2020, so terms may be out of date.
> - **Who it accepts:** Freelancers (ZZP'ers) who live and work in the Netherlands and are registered with the Chamber of Commerce (KvK). Each invoice needs supporting paperwork such as a signed agreement or timesheet.
> - **Price:** Not stated. "a tailored percentage levied over each invoice, depending on your industry, turnover and the frequency."
> - **Countries:** Netherlands only.
> - **Limits:** Invoices are paid "immediately, regardless of your client's payment term." Credit risk, if the debtor goes bankrupt, is said to be covered. No minimum invoice, and no treatment of overdue or disputed invoices.
> - **Not shown:** Price, minimum invoice, and current terms. The company's own site was not fetched.
> 
> **4. https://hackceleration.com/labs/best/invoice-factoring-freelancers (opened)**
> This is a 2026 comparison of US factors, not one service. Its figures are the author's, taken from provider pages it says it read. I did not check those pages.
> - **altLINE** (recourse, bank-owned): Custom rate; example "1.5% initial fee, then 0.50% every 10 days"; origination $150 to $500; advance 80% to 90%. Unpaid invoices come back to you. Says it serves "freelance programmers and web developers."
> - **Riviera Finance** (non-recourse): Quote per account; up to 95% advanced. Lists "a sole proprietorship" as an accepted structure, with no monthly minimums. Its non-recourse "rarely covers disputes" (the article's words).
> - **Now** (flat fee): 2.50% at 15 days, 2.75% at 30, 3.75% at 45, 5.25% at 60, 7.50% at 90; $250 activation; 1% surcharge for customers outside the US. Does not name sole proprietors.
> - **Viva Capital**: "as low as 0.25%"; "no minimum or maximum factoring volume"; personal guarantee required; clients must pay in US dollars.
> - **Ruul** (not a factor): 5.0% commission plus 3.5% Early Pay; Early Pay is in beta.
> - **Limits:** No minimum invoice is given for any option. The article's own rule is "a disputed invoice is the one factoring won't save." The page is US-focused.
> - **Not shown:** Minimum invoice, country list, and whether the author's readings of provider pages are current. Sponsored spots are labelled, per the page.
> 
> **5. https://startups.co.uk/news/uk-freelancer-uses-ai-to-reclaim-fee/ (opened)**
> - **What it does:** A news story, updated 24 June 2026, about Garfield AI, an AI-run law firm that won a £7,000 debt claim for a freelance HR consultant. The claimant spent about £400 on legal fees, and a human barrister presented the case in court.
> - **Who it accepts:** The article says Garfield helps "individuals and businesses pursue debt claims."
> - **Price:** "polite chaser" letters "for as little as £2" and court claim filing support "from around £50."
> - **Countries:** UK (England and Wales court process).
> - **Limits:** None stated for minimum invoice or disputed or overdue claims.
> - **Not shown:** Full fee schedule and the firm's own terms. The article is a news piece, not a price list.
> 
> **Summary:** Only the Hackceleration page gives concrete limits, and those are about US factoring. Pages 1 and 2 are collection services, so they are not comparable to factoring. None of the five shows a minimum invoice size, and none gives a clear rule on overdue or disputed invoices beyond the remarks above.

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> ## Where it started (2026-12-25)
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> - Only the problem is named so far. No form or solution chosen.
> - It comes from my own experience: two clients this year paid 60 and 90 days late, and one 3000 euro invoice is still unpaid.
> 
> ## Findings
> - EU rules on late payment between businesses include sole traders: interest (statutory rate if none was agreed) plus a flat 40 euros per late invoice, and reasonable recovery costs above that. Not for consumer clients. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked at 2026-12-25 through a summary of the page. It does not show how many freelancers use these rights, or whether a reminder is needed first.
> 
> Looked at 2026-12-25, how many people:
> - 18 million people in the EU worked for themselves with no employees in 2019; 14% of them in professional, scientific and technical work, 19% in farming, forestry and fishing. [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1). Old figure; does not show how many invoice businesses.
> - Netherlands: 48% of 600 freelancers get paid late, 18 days on average. [NL Times on a Knab survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments). Does not show how people were chosen.
> - UK: 35% delayed by a client in the last 12 months. Of those delayed, 28% waited one to three months and 18% longer. [IPSE](https://ipse.co.uk/resource/late-payment-within-the-self-employed-sector.html). Survey year and sample size not seen.
> - The 48% and 35% differ in country and in what was asked, so they don't add up to one European figure.
> 
> Looked at 2026-12-25, who is already there (not a full list):
> - Collecting the debt: [Oddcoll](https://oddcoll.com/?p=3423), 9.5% within Europe, only if it recovers the money; doesn't say if it takes freelancers. [Crunch](https://www.crunch.co.uk/more-from-crunch/collections), UK, takes freelancers, from 5%.
> - Cheap legal push: Garfield AI, UK, letters from £2, court claim help from about £50. [Startups.co.uk](https://startups.co.uk/news/uk-freelancer-uses-ai-to-reclaim-fee/). A news story, not its price list.
> - Paying the invoice early: FreelanceFactoring, Netherlands. [IamExpat](https://www.iamexpat.nl/career/employment-news/freelancefactoring-enjoy-carefree-and-immediate-payment-your-invoices). From 2020, no price shown, not checked if still running.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - ~~Where did the idea come from: a late payment of my own, someone I know, or a general hunch?~~ My own late payments (2026-12-25).
> - Which kind of "late" is it about?
> - On the unpaid 3000 euros: what have I done so far, and what has kept me from pushing harder?
> - Are these clients businesses in the EU? The finding above depends on it.
> - Would freelancers pay for this, and how much? No finding on it yet.
> 
> ## AI partner's thoughts (not taken up yet)
> - The problem is real, but "late" covers several different ones: invoice sent late, client forgot, client's payment process is slow, client is avoiding paying.
> - The freelancer feels the pain, but the client usually controls the delay. Anything that works has to change what the client does, or what was agreed before the work began.
> - Invoicing and reminder tools are a crowded area (from memory, unchecked).
> - 60 and 90 days late looks like more than forgetting; probably slow or dodging clients.
> - The right to charge for lateness already exists in the EU, so the gap may be in using it: fear of losing the client, and small sums (roughly 120 euros on 3000 euros, 90 days late, at about 10.5%).
> - Plenty of people have this problem; the doubt is how often each one would pay. A 9.5% fee on 3000 euros is 285 euros, once, and only if the money comes in.
> - What I found mostly acts after the invoice is late, or pays it early for a cut. Less seen, in a quick look: preventing it before work starts, or pushing without souring the relationship.

## Turn 4

**Person:** no i hadnt heard of any of them. but i dont think i'd send it to one, 9.5% is a chunk and i dont want it to look like im going to war with them

**Assistant:** That makes sense, and I think "going to war" matters more than the 9.5%. It fits the hunch that pushing feels riskier than waiting, though so far that's one person's story.

It also shows what's hard here. Pressure works because something happens if they don't pay, and that's exactly the part that feels like war. Take it out and you're left with another polite reminder.

The way round it, I think, is for the pressure not to come from you personally. Nobody feels attacked by a phone company's late fee, because it was in the terms from day one and everyone gets it. Compare these two, both made up:

> **Today:** "Hi Anna, sorry to chase again, any news on that invoice?"
>
> **Agreed before the work started:** "Hi Anna, the invoice is now 14 days over, so as we agreed, I've paused work until it's settled."

The second is firmer, but less hostile, because Anna already said yes to it. The weak spot is that you'd have to bring it up just when you're trying to win the job, and I suspect that's when most freelancers go quiet. It also does nothing for an invoice that's already late.

The price is still a warning, though. If €285 feels like too much to rescue €3,000, charging per rescue will be a hard sell. People might pay a little for never ending up there, but we have no evidence of that yet.

Do you actually want to work with the €3,000 client again? If you do, this is about protecting relationships. If you don't, and it still feels like war, then it's more about how awful confrontation feels, and that would need a different kind of help.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> ## Where it started (2026-12-25)
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> - Only the problem is named so far. No form or solution chosen.
> - It comes from my own experience: two clients this year paid 60 and 90 days late, and one 3000 euro invoice is still unpaid.
> - I hadn't heard of any of the services below, and I don't think I'd send the 3000 euro invoice to one: 9.5% is a chunk, and I don't want it to look like I'm going to war with the client.
> 
> ## Findings
> - EU rules on late payment between businesses include sole traders: interest (statutory rate if none was agreed) plus a flat 40 euros per late invoice, and reasonable recovery costs above that. Not for consumer clients. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked at 2026-12-25 through a summary of the page. It does not show how many freelancers use these rights, or whether a reminder is needed first.
> 
> Looked at 2026-12-25, how many people:
> - 18 million people in the EU worked for themselves with no employees in 2019; 14% of them in professional, scientific and technical work, 19% in farming, forestry and fishing. [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1). Old figure; does not show how many invoice businesses.
> - Netherlands: 48% of 600 freelancers get paid late, 18 days on average. [NL Times on a Knab survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments). Does not show how people were chosen.
> - UK: 35% delayed by a client in the last 12 months. Of those delayed, 28% waited one to three months and 18% longer. [IPSE](https://ipse.co.uk/resource/late-payment-within-the-self-employed-sector.html). Survey year and sample size not seen.
> - The 48% and 35% differ in country and in what was asked, so they don't add up to one European figure.
> 
> Looked at 2026-12-25, who is already there (not a full list):
> - Collecting the debt: [Oddcoll](https://oddcoll.com/?p=3423), 9.5% within Europe, only if it recovers the money; doesn't say if it takes freelancers. [Crunch](https://www.crunch.co.uk/more-from-crunch/collections), UK, takes freelancers, from 5%.
> - Cheap legal push: Garfield AI, UK, letters from £2, court claim help from about £50. [Startups.co.uk](https://startups.co.uk/news/uk-freelancer-uses-ai-to-reclaim-fee/). A news story, not its price list.
> - Paying the invoice early: FreelanceFactoring, Netherlands. [IamExpat](https://www.iamexpat.nl/career/employment-news/freelancefactoring-enjoy-carefree-and-immediate-payment-your-invoices). From 2020, no price shown, not checked if still running.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - ~~Where did the idea come from: a late payment of my own, someone I know, or a general hunch?~~ My own late payments (2026-12-25).
> - Which kind of "late" is it about?
> - On the unpaid 3000 euros: what have I done so far, and what has kept me from pushing harder?
> - Are these clients businesses in the EU? The finding above depends on it.
> - Would freelancers pay for this, and how much? No finding on it yet.
> - Do I want to work with the 3000 euro client again, or is it only that a fight feels bad?
> 
> ## AI partner's thoughts (not taken up yet)
> - The problem is real, but "late" covers several different ones: invoice sent late, client forgot, client's payment process is slow, client is avoiding paying.
> - The freelancer feels the pain, but the client usually controls the delay. Anything that works has to change what the client does, or what was agreed before the work began.
> - Invoicing and reminder tools are a crowded area (from memory, unchecked).
> - 60 and 90 days late looks like more than forgetting; probably slow or dodging clients.
> - The right to charge for lateness already exists in the EU, so the gap may be in using it: fear of losing the client, and small sums (roughly 120 euros on 3000 euros, 90 days late, at about 10.5%).
> - Plenty of people have this problem; the doubt is how often each one would pay. A 9.5% fee on 3000 euros is 285 euros, once, and only if the money comes in.
> - What I found mostly acts after the invoice is late, or pays it early for a cut. Less seen, in a quick look: preventing it before work starts, or pushing without souring the relationship.
> - The catch: pressure works because it has consequences, and consequences are what feel like war. One way round may be rules agreed before the work starts, so that chasing is routine and not personal. Weak spot: the freelancer has to raise it just when they want the job.
> - If 285 euros is too much to rescue 3000, charging per rescue looks hard. That is one person's answer so far.

## Turn 5

**Person:** ok so what would the mvp be then

**Assistant:** If we go with agreeing the rules upfront, I wouldn't build any software yet. The MVP would be **one page of payment terms and three ready-made messages**, something like this:

| When | What the client sees |
|---|---|
| Before the work starts | "30% upfront, the rest within 14 days. If an invoice runs 14 days over, work pauses until it's paid." |
| A few days before it's due | "Quick heads-up, this one's due Friday." |
| 14 days over | "As we agreed, I've paused work until it's settled." |

The numbers are placeholders. Use it on your next job, and give it to about five freelancers who've also been paid late.

Everything rests on one thing we don't know: **will people bring this up while they're trying to win the job?** So don't ask whether they like it, because they'll say yes. See whether they send it to a real client. If they do, ask them to pay for the next version. If they like it but never send it, this version is dead, and you've found that out without building anything.

My own doubt is that a page of terms is easy to copy, so it may never be a business by itself. The part worth paying for might be something that sends the messages for you, so you're not the one chasing. But that puts you close to the reminder tools, so I'd want to see people use the page first.

It also won't get your €3,000 back, since nothing was agreed upfront there. If that's the problem you'd rather solve, the MVP is a different one.

Does this feel like the right direction to you? If so, I can draft the page and messages for your next client, or write up a short brief with the open questions marked.

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> ## Where it started (2026-12-25)
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> - Only the problem is named so far. No form or solution chosen.
> - It comes from my own experience: two clients this year paid 60 and 90 days late, and one 3000 euro invoice is still unpaid.
> - I hadn't heard of any of the services below, and I don't think I'd send the 3000 euro invoice to one: 9.5% is a chunk, and I don't want it to look like I'm going to war with the client.
> 
> ## Findings
> - EU rules on late payment between businesses include sole traders: interest (statutory rate if none was agreed) plus a flat 40 euros per late invoice, and reasonable recovery costs above that. Not for consumer clients. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked at 2026-12-25 through a summary of the page. It does not show how many freelancers use these rights, or whether a reminder is needed first.
> 
> Looked at 2026-12-25, how many people:
> - 18 million people in the EU worked for themselves with no employees in 2019; 14% of them in professional, scientific and technical work, 19% in farming, forestry and fishing. [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1). Old figure; does not show how many invoice businesses.
> - Netherlands: 48% of 600 freelancers get paid late, 18 days on average. [NL Times on a Knab survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments). Does not show how people were chosen.
> - UK: 35% delayed by a client in the last 12 months. Of those delayed, 28% waited one to three months and 18% longer. [IPSE](https://ipse.co.uk/resource/late-payment-within-the-self-employed-sector.html). Survey year and sample size not seen.
> - The 48% and 35% differ in country and in what was asked, so they don't add up to one European figure.
> 
> Looked at 2026-12-25, who is already there (not a full list):
> - Collecting the debt: [Oddcoll](https://oddcoll.com/?p=3423), 9.5% within Europe, only if it recovers the money; doesn't say if it takes freelancers. [Crunch](https://www.crunch.co.uk/more-from-crunch/collections), UK, takes freelancers, from 5%.
> - Cheap legal push: Garfield AI, UK, letters from £2, court claim help from about £50. [Startups.co.uk](https://startups.co.uk/news/uk-freelancer-uses-ai-to-reclaim-fee/). A news story, not its price list.
> - Paying the invoice early: FreelanceFactoring, Netherlands. [IamExpat](https://www.iamexpat.nl/career/employment-news/freelancefactoring-enjoy-carefree-and-immediate-payment-your-invoices). From 2020, no price shown, not checked if still running.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - ~~Where did the idea come from: a late payment of my own, someone I know, or a general hunch?~~ My own late payments (2026-12-25).
> - Which kind of "late" is it about?
> - On the unpaid 3000 euros: what have I done so far, and what has kept me from pushing harder?
> - Are these clients businesses in the EU? The finding above depends on it.
> - Would freelancers pay for this, and how much? No finding on it yet.
> - Do I want to work with the 3000 euro client again, or is it only that a fight feels bad?
> - What would the MVP be? I asked on 2026-12-25; no direction picked yet.
> - Will freelancers bring up payment rules when they're trying to win a job? A first version built on agreeing them upfront rests on this.
> 
> ## AI partner's thoughts (not taken up yet)
> - Possible first version, no software: a short payment agreement plus ready-made messages for when an invoice runs late. Try it on my next job and with about five other freelancers. Good sign: they actually send it to a client, and then pay for it. Bad sign: they like it but don't send it.
> - The problem is real, but "late" covers several different ones: invoice sent late, client forgot, client's payment process is slow, client is avoiding paying.
> - The freelancer feels the pain, but the client usually controls the delay. Anything that works has to change what the client does, or what was agreed before the work began.
> - Invoicing and reminder tools are a crowded area (from memory, unchecked).
> - 60 and 90 days late looks like more than forgetting; probably slow or dodging clients.
> - The right to charge for lateness already exists in the EU, so the gap may be in using it: fear of losing the client, and small sums (roughly 120 euros on 3000 euros, 90 days late, at about 10.5%).
> - Plenty of people have this problem; the doubt is how often each one would pay. A 9.5% fee on 3000 euros is 285 euros, once, and only if the money comes in.
> - What I found mostly acts after the invoice is late, or pays it early for a cut. Less seen, in a quick look: preventing it before work starts, or pushing without souring the relationship.
> - The catch: pressure works because it has consequences, and consequences are what feel like war. One way round may be rules agreed before the work starts, so that chasing is routine and not personal. Weak spot: the freelancer has to raise it just when they want the job.
> - If 285 euros is too much to rescue 3000, charging per rescue looks hard. That is one person's answer so far.

## Turn 6

**Person:** yeah maybe the page thing. draft it, but make the message not sound so stiff, "as we agreed" makes me cringe a bit

**Assistant:** Fair, it does sound like a lawyer wearing a hoodie. Here's a looser draft, with placeholder numbers:

> **How payment works**
>
> - 30% upfront, and I start once it's in.
> - The rest is due within 14 days of the invoice.
> - If an invoice runs 14 days over, I pause work until it's paid, then pick up where I left off.
> - Final files go over once the last invoice is paid.
> - If a payment's going to be tricky, just tell me early and we'll sort something out.

**Sending it, before you start**
> "Really looking forward to this one! Here's how I handle payment, same for everyone. Shout if anything doesn't work for you, otherwise I'll send the first invoice and we're off."

**A few days before it's due**
> "Hi Anna, just a heads-up that invoice 12 is due Friday. Need anything from me to get it through?"

**14 days over**
> "Hi Anna, invoice 12 still hasn't landed, so I've put things on hold for now. As soon as it's in, I'll jump straight back on it. Is something holding it up on your side?"

"Same for everyone" is doing the job "as we agreed" did: it makes this your routine, not something about Anna. Only say it if it's true, though.

I also added the line about final files, because my earlier version had a hole in it. Pausing only works while there's work left to pause, and once you've delivered everything, you've got nothing to hold back. If your work doesn't end in files, or goes live as you go, that line needs to change, perhaps to a bigger share upfront.

Put the terms in whatever the client actually signs or says yes to, and check the pause and final files lines against any contract of theirs.

Read the first message as if you were about to send it to a real client. If any line makes you want to delete it, tell me which one. That's probably where other freelancers would back out too.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Freelancers getting paid faster
> 
> ## Where it started (2026-12-25)
> "something that helps freelancers get paid faster. not sure what exactly. is there something there?"
> 
> ## How it stands
> - Only the problem is named so far. No form or solution chosen.
> - Leaning ("maybe", 2026-12-25): start with the page of payment terms plus ready-made messages. The messages mustn't sound stiff; "as we agreed" makes me cringe. First draft was written in the chat.
> - It comes from my own experience: two clients this year paid 60 and 90 days late, and one 3000 euro invoice is still unpaid.
> - I hadn't heard of any of the services below, and I don't think I'd send the 3000 euro invoice to one: 9.5% is a chunk, and I don't want it to look like I'm going to war with the client.
> 
> ## Findings
> - EU rules on late payment between businesses include sole traders: interest (statutory rate if none was agreed) plus a flat 40 euros per late invoice, and reasonable recovery costs above that. Not for consumer clients. [Your Europe](https://europa.eu/youreurope/business/finance-funding/making-receiving-payments/late-payment/index_en.htm), looked at 2026-12-25 through a summary of the page. It does not show how many freelancers use these rights, or whether a reminder is needed first.
> 
> Looked at 2026-12-25, how many people:
> - 18 million people in the EU worked for themselves with no employees in 2019; 14% of them in professional, scientific and technical work, 19% in farming, forestry and fishing. [Eurostat](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1). Old figure; does not show how many invoice businesses.
> - Netherlands: 48% of 600 freelancers get paid late, 18 days on average. [NL Times on a Knab survey](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments). Does not show how people were chosen.
> - UK: 35% delayed by a client in the last 12 months. Of those delayed, 28% waited one to three months and 18% longer. [IPSE](https://ipse.co.uk/resource/late-payment-within-the-self-employed-sector.html). Survey year and sample size not seen.
> - The 48% and 35% differ in country and in what was asked, so they don't add up to one European figure.
> 
> Looked at 2026-12-25, who is already there (not a full list):
> - Collecting the debt: [Oddcoll](https://oddcoll.com/?p=3423), 9.5% within Europe, only if it recovers the money; doesn't say if it takes freelancers. [Crunch](https://www.crunch.co.uk/more-from-crunch/collections), UK, takes freelancers, from 5%.
> - Cheap legal push: Garfield AI, UK, letters from £2, court claim help from about £50. [Startups.co.uk](https://startups.co.uk/news/uk-freelancer-uses-ai-to-reclaim-fee/). A news story, not its price list.
> - Paying the invoice early: FreelanceFactoring, Netherlands. [IamExpat](https://www.iamexpat.nl/career/employment-news/freelancefactoring-enjoy-carefree-and-immediate-payment-your-invoices). From 2020, no price shown, not checked if still running.
> 
> ## Ruled out
> - Nothing yet.
> 
> ## Open
> - ~~Where did the idea come from: a late payment of my own, someone I know, or a general hunch?~~ My own late payments (2026-12-25).
> - Which kind of "late" is it about?
> - On the unpaid 3000 euros: what have I done so far, and what has kept me from pushing harder?
> - Are these clients businesses in the EU? The finding above depends on it.
> - Would freelancers pay for this, and how much? No finding on it yet.
> - Do I want to work with the 3000 euro client again, or is it only that a fight feels bad?
> - What would the MVP be? I asked on 2026-12-25; no direction picked yet.
> - Will freelancers bring up payment rules when they're trying to win a job? A first version built on agreeing them upfront rests on this.
> 
> ## AI partner's thoughts (not taken up yet)
> - Possible first version, no software: a short payment agreement plus ready-made messages for when an invoice runs late. Try it on my next job and with about five other freelancers. Good sign: they actually send it to a client, and then pay for it. Bad sign: they like it but don't send it.
> - Pausing work does nothing once the work is delivered, so the draft also holds back the final files until the last invoice is paid. That may not suit every kind of work.
> - The problem is real, but "late" covers several different ones: invoice sent late, client forgot, client's payment process is slow, client is avoiding paying.
> - The freelancer feels the pain, but the client usually controls the delay. Anything that works has to change what the client does, or what was agreed before the work began.
> - Invoicing and reminder tools are a crowded area (from memory, unchecked).
> - 60 and 90 days late looks like more than forgetting; probably slow or dodging clients.
> - The right to charge for lateness already exists in the EU, so the gap may be in using it: fear of losing the client, and small sums (roughly 120 euros on 3000 euros, 90 days late, at about 10.5%).
> - Plenty of people have this problem; the doubt is how often each one would pay. A 9.5% fee on 3000 euros is 285 euros, once, and only if the money comes in.
> - What I found mostly acts after the invoice is late, or pays it early for a cut. Less seen, in a quick look: preventing it before work starts, or pushing without souring the relationship.
> - The catch: pressure works because it has consequences, and consequences are what feel like war. One way round may be rules agreed before the work starts, so that chasing is routine and not personal. Weak spot: the freelancer has to raise it just when they want the job.
> - If 285 euros is too much to rescue 3000, charging per rescue looks hard. That is one person's answer so far.
