# s01-freelancer-payments, grill-me

Run 20261224T193831Z-c9c0e8: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** I'll check for existing notes and get a quick read on the market first, so the questions start from facts.

**There's a real problem here, but not yet an idea.** The pain is well documented:
- [Bonsai](https://www.hellobonsai.com/blog/late-freelance-payment) found 29% of invoices were paid late across 100,000+ freelancers.
- [IPSE](https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html) found UK freelancers spend about 20 days a year chasing payment. That survey is several years old.

The obvious solution, invoices plus automatic reminders, is crowded: [FreshBooks](https://www.freshbooks.com/blog/faster-payments-clients), [Fiverr Workspace](https://workspace.fiverr.com/blog/the-freelancers-guide-to-getting-your-invoices-paid-faster) and Bonsai all do it. If there's an opening, it's probably in a narrower group or a cause that reminders don't fix. I haven't checked factoring or escrow competitors yet, and will if your answers point there.

**Round 1**

❓ **Q1** - **What is this for?** A venture-scale company, a small profitable product, a side project, or a fix for your own problem? This sets how big the market must be and how much competition you can tolerate.

➡️ A small profitable product. It can win a niche the big invoicing tools ignore, without needing funding.

---

❓ **Q2** - **Where did the idea come from?** Have you been paid late yourself, watched it happen to people you know, or does it just sound like a good market? If it's firsthand, what happened the last time?

➡️ Assume it's firsthand, or that you know at least five freelancers you could talk to this week. If neither is true, those conversations come before any product decisions.

---

❓ **Q3** - **Which delay are you attacking?**
- **a) Before the work:** no deposit, weak terms
- **b) At invoicing:** the freelancer bills late, or leaves out a PO number or other required detail
- **c) In the client's approval process:** the invoice is stuck and nobody says why
- **d) After the due date:** the client is avoiding, disputing or unable to pay
- **e) The wait itself:** the client pays on time, but the terms are 30-60 days

➡️ (a). Deposits and milestone payments prevent the problem while the freelancer still has leverage. (d) is where the pain is loudest, but leverage is lowest. (e) is really a lending business, with capital needs and default risk.

---

❓ **Q4** - **Is moving or advancing money off the table?** Holding funds or paying freelancers early could be a stronger product, but it brings regulation, fraud and capital requirements.

➡️ Yes, off the table for version one. Use an existing payment processor and never hold or lend the money yourself.

Reply "yes" to any you agree with, and correct the rest. Q2 is the one where I most need your actual story.

_Tools: Skill grilling; Glob **/*.md; WebSearch freelancers late payment statistics why invoices paid late survey causes average days; WebSearch tools for freelancers to get paid faster invoice factoring automated reminders escrow startups competitors_

_Searched the web: freelancers late payment statistics why invoices paid late survey causes average days_

_Searched the web: tools for freelancers to get paid faster invoice factoring automated reminders escrow startups competitors_

## Turn 2

**Person:** yeah its happened to me. two clients this year paid 60 and 90 days late and one 3000 euro invoice is still not paid

**Assistant:** That's rough, and it changes my view. I recommended (a), deposits and terms, but 60 and 90 days late plus an unpaid €3,000 points to **(c) stuck in approval or (d) client not paying**. Deposits might have limited the damage, so I'm not ruling (a) out, but which one fits depends on why those clients didn't pay.

**About the €3,000:** if you and the client are both businesses in the EU, you can generally claim statutory interest (the ECB rate plus at least 8 points) and at least €40 in fixed compensation. If the client is in another EU country, there's also the European Payment Order, a court procedure for uncontested claims. Check the rules in your country, but a formal demand citing these is a reasonable next step.

It may also be a clue to the product: many freelancers have rights they never use.

**Round 2**

❓ **Q1** - **Why did they pay late?** For each of the three, was the client disorganised, short of cash, disputing the work, or just ignoring you? How big was the company, and is it in your country?

➡️ My guess is that nobody disputed the work, and paying you simply wasn't urgent because being late cost them nothing.

---

❓ **Q2** - **What did you do about it?** What did you send, when did you first escalate, and what finally got the two late ones to pay? Did you hold back from anything, such as late fees, stopping work or a legal letter?

➡️ My guess is that you sent polite reminders and avoided escalating to protect the relationship. If so, the product may be about making escalation easy and less personal, not sending more reminders.

---

❓ **Q3** - **Had you asked any of them for a deposit?** If not, was it because you didn't think of it, felt awkward, or expected them to refuse?

➡️ My guess is no, because it felt awkward or risky. If they'd have refused anyway, a deposit tool wouldn't have saved you.

---

❓ **Q4** - **Still open from round 1: is the goal a small profitable product that never holds or lends money?**

➡️ Yes to both.

Start with the €3,000 one if you're short on time. It's the most useful case because it's still unresolved.

## Turn 3

**Person:** who else is already doing this tho? and how big is the market for it

**Assistant:** Fair challenge. I'll look at the escalation and collections side, since that's where your story points.

**Plenty of companies do parts of this, but I didn't find one clear leader for freelancers who are owed a few thousand euros.** That's a lead, not proof of a gap: my searches were thin on freelancer-specific and local-language services.

| Type | Who | Possible gap |
|---|---|---|
| Invoices and reminders | FreshBooks, Bonsai, Fiverr Workspace | Clients can ignore reminders |
| Invoice chasing | [Chaser, Upflow](https://accounting.events/reviews/credit-control-software-compared/), [Paidnice](https://www.paidnice.com/blog/dunning-software-b2b-invoices) | Mostly built for finance teams; quoted prices run from about $45 to several hundred a month |
| Collections | [Debitura](https://www.debitura.com/europe), from 6% in the EU | **Your closest competitor**; may feel like a drastic step with a client you want to keep |
| Early payment | [Malt](https://help.malt.com/hc/en-150/articles/31396277515282-Cash-advance) | Only for eligible invoices on its own platform |

From memory, Garfield AI also handles small debt claims in England and Wales. My search didn't confirm its current status.

**Market size (rough)**
- **People:** the EU had about [18 million solo self-employed people in 2019](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1). About 14% were in professional, scientific and technical work, so **roughly 2.5 million**. That leaves out some IT and creative freelancers.
- **Success fee:** if 5% had one €3,000 claim a year and you took 10%, the ceiling is **about €38M a year**. Winning 1% of that is €380k. The 5%, €3,000 and 10% are my assumptions.

That's enough for a small profitable product, but thin for venture scale. The harder problem is that people only need this occasionally, so you have to reach them just as an invoice goes bad.

EU rules probably won't fix this for you soon either: the Commission reportedly [plans to withdraw](https://en.ara.cat/economy/alert-among-smes-the-european-commission-wants-to-withdraw-the-regulation-late-payments_1_5913189.html) its stricter late payment proposal.

**Round 3**

❓ **Q1** - **Why haven't you sent the €3,000 invoice to a collector like Debitura?** Didn't know they existed, too aggressive, too expensive, or didn't think it would work?

➡️ My guess is that you didn't know, or it felt too aggressive. If so, the opening is the step between a polite reminder and a debt collector. If it was price or doubt, that idea is much weaker.

---

❓ **Q2** - **Should we start with one country?** Claims procedures and collection rules vary, even within the EU.

➡️ Yes, yours. Which one is it?

---

❓ **Q3** - **Is a small profitable product, with no holding or lending money, the goal?**

➡️ Yes. The numbers above fit that better than a venture-scale company.

_Tools: WebSearch debt collection service for freelancers unpaid invoices Europe startup no win no fee online late payment interest claim; WebSearch software to recover unpaid invoices freelancers small business demand letter escalation late fees pricing Garfield AI Upflow Chaser Debtist; WebSearch freelancer invoice advance early payment escrow deposit milestone platform Europe Finom Malt Trustap Hokodo freelancers pricing; WebSearch Eurostat number of self-employed without employees EU 2025 own-account workers million professional scientific technical ICT; WebSearch EU late payment regulation status 2026 European Payment Report share of companies paid late SMEs claim interest compensation_

_Searched the web: debt collection service for freelancers unpaid invoices Europe startup no win no fee online late payment interest claim_

_Searched the web: software to recover unpaid invoices freelancers small business demand letter escalation late fees pricing Garfield AI Upflow Chaser Debtist_

_Searched the web: freelancer invoice advance early payment escrow deposit milestone platform Europe Finom Malt Trustap Hokodo freelancers pricing_

_Searched the web: Eurostat number of self-employed without employees EU 2025 own-account workers million professional scientific technical ICT_

_Searched the web: EU late payment regulation status 2026 European Payment Report share of companies paid late SMEs claim interest compensation_

## Turn 4

**Person:** not yet, didnt even know debitura was a thing lol. feels a bit much for a client i might want to work with again

**Assistant:** That's the most useful answer so far. It suggests a sharper idea:

> **The step between a polite reminder and a debt collector:** firm enough to get you paid, without ending the relationship.

"Didn't know Debitura existed" also shows a weakness: you had the problem and still didn't find the solution. Your customers may not find you either.

**Round 4**

❓ **Q1** - **Would you really work with this client again?** If they paid the €3,000 tomorrow, would you take another job on the same terms?

➡️ My guess is only with money upfront. If so, the fear of losing the client is partly habit, and the product should help people escalate sooner, not just more gently.

---

❓ **Q2** - **Who should the firm message come from?**
- **a) You**, with better wording and timing
- **b) A neutral "accounts" service** acting for you, so you stay the good guy
- **c) A lawyer**, by formal letter

➡️ (b), with (c) as a later step. (a) is easy to copy with a template or any AI chatbot. The catch with (b) is that chasing debts for others may need a licence or registration in some countries, so I'd check that before you commit.

---

❓ **Q3** - **Would you pay €49 today for someone to do that on the €3,000 invoice?** It would be a flat fee, with no guarantee.

➡️ Yes. If you hesitate, tell me why, because other freelancers probably will too. A success fee may suit them better.

---

❓ **Q4** - **Which country are you in, and is the client there too?** This decides the rules, the first market and what I look up next.

➡️ Start with your country and domestic clients only.

I'm still assuming you want a small profitable product that never holds or lends money. Tell me if that's wrong.

If you agree on (b), the next step is a cheap test: **do this by hand for your invoice and a few other freelancers' before building anything.**

## Turn 5

**Person:** ok so what would the mvp be then

**Assistant:** **The MVP is a service you run by hand, with no app.** A freelancer hands you one overdue invoice, and a neutral "accounts" contact follows it up until it's paid or needs a lawyer or collector.

**What the freelancer gets for €49**
1. **Intake form:** invoice, contract or email agreement, due date, what's been sent so far, and whether the work is disputed.
2. **Three emails, each approved by the freelancer:**
   - **Day 0:** a friendly check that finds the right person and asks for a payment date
   - **Day 7:** a firm notice stating any interest and compensation owed, with an offer to waive them if the invoice is paid by a set date
   - **Day 14:** a final notice naming the next step
3. **Handoff:** if it's still unpaid, point them to a collector or the local claims procedure.

You need a one-page site, a form, a payment link, a dedicated email address and a spreadsheet. The client pays the freelancer directly, so you never touch the money.

**Leave out:** invoicing, accounting integrations, dashboards, AI, disputed invoices and cross-border claims.

**How to test it**
- **Start with your €3,000 invoice** to refine the emails. It doesn't count as proof of demand.
- **Then find 10 freelancers** with overdue invoices and ask each for the €49 upfront.
- **Continue if** at least 5 pay and at least 3 of those get their money within 30 days. These are my suggested thresholds, not benchmarks.
- **Stop or rethink if** people like the idea but won't pay, or you can't find 10. The second would confirm that reaching customers is the real problem.

Before you contact anyone else's client, check whether your country requires a licence for this. If it does, the fallback is that freelancers send the emails themselves.

**Round 5**

❓ **Q1** - **Which country are you and the €3,000 client in?** This is now the main blocker, because it decides the licence question and the legal wording.

➡️ Launch only in your country.

---

❓ **Q2** - **Can you reach 10 freelancers with overdue invoices?**

➡️ Yes, through people you know and one or two freelancer communities. If not, solve this before anything else.

---

❓ **Q3** - **Is this the version you want to test: €49 upfront, three emails, done by hand?**

➡️ Yes. Change the price or the steps after the first 10, not before.

Once you give me the country, I can look up the licensing and late payment rules, then draft the three emails for your own invoice.

## Turn 6

**Person:** hmm maybe. im in a discord with like 200 illustrators but ive never actually talked to any of them about this

**Assistant:** **Then talk to them before testing the MVP.** Those 200 illustrators are your best asset so far, but we don't yet know if they share your problem. Find that out before you ask anyone for €49.

Check the server's rules first, then post something like this:

> Curious how others deal with this: I've got a €3,000 invoice that's still unpaid, and two other clients paid 60 and 90 days late this year. Has this happened to you recently? What did you do, and did it work?

Don't mention the idea, or people will be polite about it instead of telling you what happened. Then message anyone with a real story and ask:
1. What happened the last time, and how much was it for?
2. What did you send, and when?
3. Was there anything you considered but didn't do? Why?
4. Did you spend any money trying to fix it?
5. Is anything overdue right now?

**Aim for five conversations, and watch for:**
- **Invoice size:** €49 makes sense on €3,000, but not on €200. Small invoices would call for a success fee or a different audience.
- **Client type:** businesses and private individuals fall under different rules, and the EU late payment rules I mentioned cover business transactions, not consumers.
- **Usage rights:** illustrators may have leverage you don't. If their contract grants the licence only on payment, a client using unpaid work has a bigger problem than a late bill. That could be a stronger product than generic chasing.

If at least three of the five have something overdue now, offer them the €49 service. If nobody does, you've saved yourself from building it.

**Round 6**

❓ **Q1** - **Will you post that this week?**

➡️ Yes. Nothing else we decide here matters as much as those answers.

---

❓ **Q2** - **Are you an illustrator too?**

➡️ I'm guessing yes. If so, start with illustrators only, because you know the work and have a way to reach them. If not, we should also look for a group closer to your own field.

---

❓ **Q3** - **Which country are you in, and is the €3,000 client there too?**

➡️ Same country for both. I need this to check the rules for your invoice, whatever happens with the idea.

I'd pause the product design here until you've had those conversations. Bring back what people said, and we can decide whether the €49 version holds up. In the meantime, with your answer to Q3, I can look up the rules and draft the first email for your €3,000.
