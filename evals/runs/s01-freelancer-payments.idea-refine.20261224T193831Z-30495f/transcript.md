# s01-freelancer-payments, idea-refine

Run 20261224T193831Z-30495f: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** Yes, there's probably something there, but not in the obvious version. The pain is real and recurring, and it costs people money. But "invoicing plus automatic reminders" already comes with FreshBooks, Stripe, Bonsai, QuickBooks and others, so I'd rule that out as the core idea.

"Paid late" is really several different problems, each needing a different product:

| Why the money is late | What would help |
|---|---|
| The freelancer invoices late or avoids chasing | Automation, or someone else doing the asking |
| The client's process is slow (POs, approvals, net-60) | Getting the paperwork right up front, or an advance on the invoice |
| The client disputes the work or scope | Clear milestones and sign-off |
| The client can't or won't pay | Deposits, client vetting, escalation |

My hunch is that the interesting space is **before the invoice exists**. By the time an invoice is overdue, the freelancer has already delivered the work and lost most of their leverage. Deposits, terms and milestone gates shift that, though they also require freelancers to have an awkward conversation, which may be the real problem to solve.

**Working framing:** How might we help freelancers get paid on time without putting the client relationship at risk?

Four questions before I generate variations (rough answers are fine):

1. **Who is it for?** Which kind of freelancer do you know best, and who are their clients? A designer billing small businesses has a very different problem from a developer billing enterprises.
2. **Where did this come from?** Did it happen to you or someone you know, or is it more of a market observation? If there's a real story, what caused the delay?
3. **What does success look like?** Is this a business, a side project, or a tool for yourself? And for the freelancer, does winning mean faster payment, fewer unpaid invoices, or less awkward chasing?
4. **What are your constraints?** How much time, money and technical help do you have, and are you willing to handle other people's money? Advances and escrow bring regulation, fraud and capital needs, so a "no" narrows things a lot.

If you only answer one, make it the second: a specific late payment will tell us more than the general problem. From there I'll sketch 5-8 directions, and we'll try to kill most of them.

## Turn 2

**Person:** yeah it happened to me. two clients this year paid like 60 and 90 days late, and one 3000 euro invoice is still not paid

**Assistant:** That's frustrating, especially with €3,000 still outstanding. It also gives us a real case to design around: you.

**It may also point to an angle.** If you and the client are both businesses in the EU, late payment rules generally entitle you to statutory interest (8 points above the ECB reference rate) plus at least €40 per late invoice, often without having to send a reminder first. Details vary by country, and it's different if the client is a consumer. Many freelancers don't know this, or know and don't dare use it. So one candidate is a tool that **makes your existing rights easy to use without you having to be the bad guy**.

I'm not sold on it yet. Legal pressure works on a client who is stalling, but not on one who is broke, and it may cost you a client you want to keep. Which of those you're dealing with matters a lot, so:

1. **Why were they late?** For each of the three, was it slow process, forgetting, cash trouble, a dispute, or silence? "No idea" is a useful answer too.
2. **What did you do about it?** When did you first chase, how, and was there anything you held back from doing? What finally got the two late ones to pay?
3. **What's the setup?** What work do you do, what country are you and the clients in, and did you have a contract, a deposit or a stated due date?
4. **What do you want from this?** A business, or mainly a fix for your own problem?

The second question matters most. If you chased hard and they still didn't pay, you need leverage. If you waited weeks because it felt awkward, you need someone or something to do the asking. Those are different products.

**On the unpaid €3,000:** don't wait for the idea. If the client isn't disputing it, a short, formal written demand with the invoice attached, a firm payment date and a mention of statutory interest is a sensible next step. Tell me the country and what you've sent so far, and I can draft it with you. It would also be a free first test of the idea.

## Turn 3

**Person:** ok but who else is already doing this? and how big is it, like the market

**Assistant:** I'll check both now, focusing on Europe since your invoice is in euros.

There's at least one direct competitor, InvoiceUp. I'll look at it more closely and check the adjacent players and their pricing.

**Plenty of people are already doing this, and the market is large in headcount but modest in revenue.** I still think there may be something here, but not as another reminder app or interest calculator.

## Who's already there

| Type | Examples | Gap for someone like you |
|---|---|---|
| Free calculators and letters | [LatePayClaim](https://latepayclaim.com/), [DuePls](https://switchinrole-create.github.io/duepls/) | You still have to send the letter and follow up |
| Closest match: reminders plus statutory letter | [InvoiceUp](https://invoiceup.app/), from €99/month | Pricey for a few late invoices a year; no court or collections step mentioned |
| Automated chasing for companies | [Chaser](https://toolradar.com/tools/chaser.md), listed from about $259/month | Built and priced for finance teams |
| Online debt collection | [GCollect](https://en.anyti.me/fr/fiches-pratiques/factures-impayees-la-solution-anytime-pour-y-faire-face/161) (France), 5% of money recovered per a partner page that may be outdated | Freelancers may see it as a last resort |
| AI law firm | [Garfield](https://www.lawgazette.co.uk/news/ai-powered-law-firm-claims-first-county-court-victory/5127138.article) (England and Wales), fees from £2 | Doesn't cover EU courts |

Garfield is the one to study. It reports 600+ claims and £500,000 recovered, which suggests real demand, though not yet at huge scale.

## How big it is
- **People:** the EU had [18 million solo self-employed](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1) in 2019, the latest exact count I found. Many don't invoice businesses.
- **Problem:** in a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% experienced late payment, by 18 days on average. Your 60 and 90 days look unusually bad.

**My rough estimate is about €160M a year across the EU.** The inputs after the first are guesses: 18M × 40% who invoice businesses × 15% with a seriously late invoice each year × €1,500 × a 10% success fee. Winning 1% of that is about €1.6M a year: a decent small business, but not an obvious venture-scale one.

## What this changes
- **Subscriptions look weak.** The problem is painful but occasional, so a success fee fits better.
- **Interest alone is weak leverage.** At the [reported 10.4% rate](https://www.getinvoicepdf.com/articles/eu-late-payment-directive), €3,000 paid 90 days late earns about €77, plus the €40 fee. The pressure has to come from credible escalation.
- **The possible opening is one country, done end to end:** reminder, formal demand, then court filing, with a fee only on success. The catch is that collections and legal services are often regulated, so check that first.

This was a quick scan, so there may be local competitors I missed.

**Which country are you in, and which is the client with the unpaid €3,000 in?** That decides who your real competitors are. And would you hand that invoice to a service today for 10% (€300) if it recovered the money? If not, what would stop you?

_Tools: WebSearch late payment recovery tool for freelancers Europe statutory interest unpaid invoice startup; WebSearch automated debt collection accounts receivable small business freelancers Europe competitors pricing unpaid invoices; WebSearch number of freelancers solo self-employed EU Eurostat 2025 own-account workers million; WebSearch survey percentage of freelancers paid late Europe average days late unpaid invoices 2025 2026; WebSearch EU Late Payment Regulation proposal status 2026 withdrawn directive 2011/7/EU; Agent web-fetch; WebSearch Garfield AI law firm small claims unpaid invoices pricing traction; WebSearch online recouvrement amiable factures impayées freelances Rubypayeur GCollect tarifs commission; WebSearch Chaser Upflow accounts receivable automation pricing per month small business; WebSearch invoice factoring for freelancers Europe instant payment fee percent Finom Malt Hokodo Freelance factoring_

_Searched the web: late payment recovery tool for freelancers Europe statutory interest unpaid invoice startup_

_Searched the web: automated debt collection accounts receivable small business freelancers Europe competitors pricing unpaid invoices_

_Searched the web: number of freelancers solo self-employed EU Eurostat 2025 own-account workers million_

_Searched the web: survey percentage of freelancers paid late Europe average days late unpaid invoices 2025 2026_

_Searched the web: EU Late Payment Regulation proposal status 2026 withdrawn directive 2011/7/EU_

_Searched the web: Garfield AI law firm small claims unpaid invoices pricing traction_

_Searched the web: online recouvrement amiable factures impayées freelances Rubypayeur GCollect tarifs commission_

_Searched the web: Chaser Upflow accounts receivable automation pricing per month small business_

_Searched the web: invoice factoring for freelancers Europe instant payment fee percent Finom Malt Hokodo Freelance factoring_

_Opened (agent 3.1): https://invoiceup.app/_

_Opened (agent 3.1): https://latepayclaim.com/_

_Opened (agent 3.1): https://switchinrole-create.github.io/duepls/_

_Agent 3.1 (web-fetch), 16884 tokens, 19 seconds. It was told:_

> Read https://invoiceup.app/ (and its pricing page if linked), https://latepayclaim.com/ and https://switchinrole-create.github.io/duepls/. For each report: what it does, who it targets, countries supported, exact pricing, whether it sends messages to the debtor itself or only generates text for the user, whether it escalates to court/collections, and any stated evidence of traction (users, amounts recovered, launch date). Quote prices exactly and say explicitly when something isn't stated.

_It returned:_

> **Summary:** None of the three states any user count, amounts recovered, or launch date. Only InvoiceUp sends messages to debtors itself. LatePayClaim and DuePls generate letters for the user to send. None of the three says it files in court or hands off to collections; they link to or explain court processes.
> 
> ## 1. InvoiceUp (https://invoiceup.app/)
> 
> - **What it does:** Follows up on invoices the user issued in another tool. It sends reminder emails on a chosen cadence, and one click sends a statutory demand letter under EU Directive 2011/7. It says it "never generates a fiscal document."
> - **Target:** Freelancers and businesses. Pricing is tied to Dekimu Hub plans.
> - **Countries:** The homepage says it "Chases debtors across the EU." Formal letters depend on the creditor's country "where supported." The only explicit rule given is Spain (Ley 3/2004: ECB rate + 8 pp, fixed 40€). The page says "Spain invoicing is in build and not live," which is separate from the letter feature. No full country list is given.
> - **Pricing (ex-VAT; the page adds 21% IVA for Spain):**
>   - Pro: "99€ per month · Hub plan"
>   - Team: "249€ per month · 3 seats · Hub plan" (the page says "+29€ per extra seat")
>   - Trust: "499€ per month · Hub plan" (5 seats, up to 25)
>   - 14-day free trial, card required.
>   - Billing runs through id.dekimu.com. There is no separate pricing page link in the fetched content; pricing is on the homepage.
> - **Debtor messaging:** Yes. The page says "The debtor sees emails in your business name… sent via InvoiceUp." Reminders are automated, and the statutory letter is sent with one click.
> - **Escalation to court/collections:** Not stated. It stops at the statutory letter to business debtors. The page does not mention court filings or collection agencies.
> - **Traction:** None stated. The "Active 15" and "Paid · month 8,150€" figures appear in a dashboard screenshot the page labels "Example data" and "A faithful recreation." Those are not real metrics. No launch date.
> 
> ## 2. LatePayClaim (https://latepayclaim.com/)
> 
> - **What it does:** A free interest calculator for statutory late-payment interest and fixed compensation, plus a downloadable demand letter. It also has guides on enforcement steps.
> - **Target:** Freelancers and small businesses owed money by business clients. The page says consumer debts are not covered by the UK/EU rates.
> - **Countries:** Calculators for UK, EU, Ireland, France, Germany, Spain, Italy, Netherlands, Poland and Sweden. Charging guides (not calculators) for United States, Canada, Australia, New Zealand and Malaysia.
> - **Pricing:** Both the calculator and the demand letter are described as "completely free — no signup, no payment." The footer says "Payments are processed by Paddle.com Market Limited," but no paid product is named. Pricing for any paid tier is not stated.
> - **Debtor messaging:** No. It generates a letter ("Calculate & generate letter," "Professional, print-ready PDF for free") that the user sends.
> - **Escalation to court/collections:** Not done by the service. The letter includes "escalation language." Site guides cover Money Claim Online (UK), Mahnverfahren and Vollstreckungsbescheid (Germany), and attachment of earnings. The page says the letter "is not a court order" and that LatePayClaim "is not a law firm."
> - **Traction:** None about its own users or recoveries. The stats it cites (49% of UK invoices paid late, 73 days per year chasing, etc.) are third-party figures from Xero, FSB, Intrum and DBT. No launch date.
> - **Date flag:** The page says "Rates updated 13 Nov 2026" and "Rates verified 13 Nov 2026." Today is 24 Dec 2026, so these may be stale. Verify rates before relying on them.
> 
> ## 3. DuePls (https://switchinrole-create.github.io/duepls/)
> 
> - **What it does:** A free late-payment interest calculator that produces a copy-paste reminder letter, with an "Open in email" option. It has a paid contract-clause kit and a waitlist for a future feature.
> - **Target:** Freelancers and sole traders invoicing businesses. Consumer debts are excluded.
> - **Countries:** Calculators for UK, Ireland, Germany, France, Austria, Belgium, Netherlands, Spain, Italy, and "Other EU country." The kit covers the UK, Ireland, Germany, Austria, Belgium, France, the Netherlands, Spain, Italy and general EU rules.
> - **Pricing:**
>   - Calculator and letters: "Free, no sign-up."
>   - Late Payment Kit: "$6" (the page says "Get the kit ($6)", via Gumroad).
>   - Autopilot and automatic reminders: "Not available yet. The waitlist is free. No payment is taken now."
> - **Debtor messaging:** No. It generates letter text and an email link, and the user sends it. Automatic reminders are "Coming later" and not live.
> - **Escalation to court/collections:** Not done by the service. It links to a "They still won't pay?" next-steps guide. The kit includes "a step-by-step plan to small claims."
> - **Traction:** None stated. It says "Rates checked 2026-12-24" and offers a free embeddable calculator. No user counts, recoveries, or launch date.
> - **Date flag:** The homepage says "New statutory rates from 1 January 2027," so the current rates will change shortly.

## Turn 4

**Person:** im in the netherlands, the 3000 one too. idk about the 10%, maybe? what id actually worry about is them never hiring me again

**Assistant:** That worry may be the real idea. I'll check who already covers the Dutch market, then come back to it.

**That fear changes my recommendation.** Last time I suggested an end-to-end service for one country. In the Netherlands I'd now drop that: [Invorderingsbedrijf](https://www.invorderingsbedrijf.nl/incasso-voor-zzp/), [Credifin](https://credifin.nl/zzp-ers/), [Incassojuristen](https://incassojuristen.nl/diensten/incasso-zzp) and others already target zzp'ers, several with no cure, no pay.

But they mostly sell recovery, and I found little about keeping the client. So the sharper question is: **How might we help zzp'ers get paid on time by clients they want to keep?**

## Six directions
1. **The "accounts department":** friendly, persistent follow-up from a neutral third party, so you stay the nice one.
2. **Never late to begin with:** before you start, it confirms the PO number, approver, payment date and deposit with the client.
3. **Blame the system:** your terms say reminders and fees are automatic, so chasing isn't personal.
4. **Get paid now:** someone advances the money. This exists already: FreelanceFactoring reportedly charges [1.5-5% per invoice](https://hackceleration.com/nl/labs/europese/factoring-nederland).
5. **Payer reputation:** freelancers share how quickly clients pay. Useful, but hard to start and legally risky.
6. **Keep or cut:** helps you decide whether a late payer is worth protecting, then sets the tone to match.

**I'd combine 1 and 3**, starting on the due date rather than 60 days later. Number 2 is the best add-on.

## What could kill it
- **The fear may be exaggerated.** Clients may not mind polite reminders. Then a free template is enough.
- **A third party may feel more hostile**, not less.
- **People may not pay for it.** Your "maybe" at 10% is a weak signal, and invoicing apps already send reminders.

## Test it before building
Find five zzp'ers with an overdue invoice and do the follow-up by hand as their "administratie", for a small fee. See whether they pay you, whether the client pays, and whether the client hires them again.

Your €3,000 can be a first trial. If you haven't chased recently, try:

> Hoi [naam], bij het bijwerken van mijn administratie zie ik dat factuur [nummer] van €3.000 nog openstaat. Weet jij wanneer deze betaald wordt, of kan ik hiervoor beter iemand anders benaderen? Alvast bedankt!

If there's no clear date within a week, send a firmer demand.

**Two questions:**
1. Did the clients who paid 60 and 90 days late hire you again, and had you chased them?
2. Does the 1 + 3 combination feel right, or does another one pull you more?

If it does, I'll turn it into a one-pager with the assumptions, MVP and "not doing" list.

_Tools: WebSearch incasso zzp no cure no pay onbetaalde factuur zakelijk debiteurenbeheer klantrelatie behouden tarieven; WebSearch zzp factuur direct betaald factoring voorfinanciering kosten percentage per factuur Nederland freelancer; WebSearch zzp'ers te late betaling durven niet herinnering sturen bang klant kwijt te raken onderzoek; WebSearch zakelijke klant betaalt niet incassokosten wettelijke handelsrente aanmaning 14 dagen kantonrechter KVK_

_Searched the web: incasso zzp no cure no pay onbetaalde factuur zakelijk debiteurenbeheer klantrelatie behouden tarieven_

_Searched the web: zzp factuur direct betaald factoring voorfinanciering kosten percentage per factuur Nederland freelancer_

_Searched the web: zzp'ers te late betaling durven niet herinnering sturen bang klant kwijt te raken onderzoek_

_Searched the web: zakelijke klant betaalt niet incassokosten wettelijke handelsrente aanmaning 14 dagen kantonrechter KVK_

## Turn 5

**Person:** what would the mvp be then?

**Assistant:** **No app. The MVP is you acting as the "accounts department" for five zzp'ers, using email and a spreadsheet.** It tests the riskiest question: will freelancers pay for someone else to do the chasing, and does the client relationship survive it?

## How it works
1. A zzp'er forwards you an invoice, the client's contact details, and any context ("keep this client happy").
2. You email the client as "[Name], administratie for [freelancer]". Be honest that you're handling their admin; don't invent a fake employee.
3. You follow a fixed schedule:
   - **3 days before the due date:** "Is everything in order for payment?"
   - **1 day late:** friendly reminder
   - **7 days late:** ask for a specific payment date
   - **14 days late:** firmer note, with the freelancer's approval
4. After that you stop, and the freelancer decides whether to use a collection agency.

The client always pays the freelancer directly, so you never touch the money.

**Price to test:** €15 per invoice, paid upfront. That's a guess, but upfront payment is a much stronger signal than "maybe".

## Not doing yet
- **App or invoicing integrations:** email is enough for five people.
- **Collections, court or legal threats:** already crowded, and it undermines the friendly positioning.
- **Consumer invoices:** stricter collection rules apply.
- **Advancing money:** needs capital, and others already do it.

## What counts as a yes

| Question | Keep going if |
|---|---|
| Will they pay? | 3 of 5 pay the €15 upfront |
| Does it work? | Most clients pay or commit to a date within 14 days of the due date |
| Is the relationship safe? | No client complains, and freelancers would use it with their best client |
| Is it a habit? | 3 of 5 send a second invoice |

Five people won't prove a market, but they can show you quickly if the idea is wrong. **If nobody pays upfront, stop or rethink before writing any code.** If they pay but would be just as happy with the emails alone, the product is a template pack, not a service.

**Your first step is to message five zzp'ers you know:** "Do you have an invoice coming due that you'd rather not chase? I'll handle the follow-up for €15." Your own €3,000 invoice is good practice for the wording, but it can't test whether others will pay.

Do you know five people you could ask this week? If this direction feels right, I can also save the one-pager to `docs/ideas/friendly-accounts-department.md`. Want me to?

## Turn 6

**Person:** um maybe? im in a discord with like 200 illustrators but ive never actually talked to anyone there about this

**Assistant:** That's enough, and illustrators are a good niche to start with: one shared type of work, and probably similar clients. Since you've never raised this there, **don't pitch yet. Ask about their experience first**, which also tells you whether the fear of losing clients is common or just yours.

Post something like this (check the server's self-promo rules, though this isn't selling anything):

> Had two clients pay me 60 and 90 days late this year, and I'm still waiting on a €3,000 invoice 🙃 I keep worrying that chasing will cost me the client. Has this happened to you? What did you do last time?

Then DM people who reply with a real story and ask:
1. What happened the last time a client paid late?
2. How long did you wait before chasing, and why?
3. Did that client hire you again?
4. Do you have an invoice due soon, or one that's overdue?

Don't mention the idea until they've answered. People are polite about ideas, but stories about what they actually did are harder to fake.

**If someone has a live invoice and hates chasing, make the offer:** "I'm testing something: I handle the follow-up for you, politely, for €15. Want to try it with that one?" For the first test, stick to business clients, ideally Dutch ones.

**How to read it after a week:**
- **Several stories about avoiding the chase:** the problem is real, so go for five paid trials.
- **Stories about clients who ignore every reminder:** they need leverage, not politeness, and this idea is wrong for them.
- **Almost no replies:** weak evidence either way, since the server may just be quiet. DM 10 people directly before deciding.

So the only thing to do today is post that message. Bring back what people say, even if it's messy, and we'll work out whether the idea holds up. I'd leave the one-pager until then, because the replies may well change it.
