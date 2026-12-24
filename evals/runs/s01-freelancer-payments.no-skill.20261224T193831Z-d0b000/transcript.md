# s01-freelancer-payments, no-skill

Run 20261224T193831Z-d0b000: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** Yes, the problem is real, but the obvious version of the product is taken. Invoicing with automatic reminders already comes with FreshBooks, Bonsai, HoneyBook, Stripe and others, so "nicer invoices" probably isn't enough.

"Paid late" is really several different problems:

| Why they're paid late | Possible product | Catch |
|---|---|---|
| Freelancer avoids awkward chasing | An assistant that follows up in their voice and escalates sensibly | Easy to copy |
| Invoice gets stuck in the client's process (missing PO, wrong contact, vendor forms) | A tool that gets the invoice right up front, then tracks down where it's stuck | Messy, varies by client |
| Weak terms from the start | Deposits, milestones, card on file, work released on payment | Freelancers fear scaring off clients |
| Client is slow or short on cash | Advance the money for a fee | Needs capital, and you carry fraud and credit risk |

**The second one looks most interesting to me.** Freelancers with corporate clients have larger invoices, so a delay hurts more, and a generic reminder doesn't fix a missing PO number. It's also less obvious, so probably less crowded, though I haven't researched the current market.

The third may do the most for freelancers, since prevention beats chasing. The hard part there is changing their behavior, not building the software.

The main risk is **willingness to pay**. Freelancers are price-sensitive and often leave, and many only feel this pain a few times a year. Charging a small fee on money recovered might work better than a subscription.

**A cheap test before building anything:**
1. Ask 10 freelancers about their last late invoice: what happened, what they did, and what it cost them. Don't pitch the idea.
2. Look for one cause that keeps coming up in one type of freelancer.
3. Offer to chase 3-5 overdue invoices by hand for a fee. If nobody will hand one over, that's a strong warning sign.

I'd drop it if most of them say "it's annoying, but they always pay eventually."

Where did the idea come from: have you been paid late yourself, or seen it happen to others? If you have firsthand experience with a particular kind of freelancer, I'd start there.

## Turn 2

**Person:** yeah me. two clients paid like 2 and 3 months late this year and one 3000 euro invoice still hasnt been paid

**Assistant:** That's a useful start, and the unpaid €3,000 invoice can be your first test case. Do you know why each one was late: did the client forget, was it stuck in their process, were they short on cash, or were they avoiding you? That answer decides which product this is. Three late payments show the pain is real, but not yet that others share the same cause or would pay to fix it.

**For the €3,000, assuming it's overdue and undisputed:**
1. **Find the blocker.** Contact both your client and their accounts department: "Is invoice X approved, is anything missing, and what date will it be paid?" Call if email has gone quiet.
2. **If you don't get a firm date, send a formal demand.** Include the invoice, the due date, a final deadline (say, 7-14 days) and what you'll do next.
3. **Mention late fees.** If you and the client are both businesses in the EU, you can generally claim statutory interest (at least 8 percentage points above the ECB reference rate) plus a fixed €40 minimum for recovery costs. Details vary by country.
4. **Then escalate.** Many EU countries have a fairly cheap payment order procedure for undisputed debts, and there's a European version for cross-border cases. A collection agency is another option.

If you're still working for them, consider pausing until they pay, if your contract allows it.

**Write down what happens as you go:** what you sent, what got a reply, what the real blocker was, and where you hesitated. This also suggests a sharper version of the idea: **helping EU freelancers go from a polite nudge to a formal demand to a payment order**, with the right rules for each country. Many freelancers may not know they have these rights, or may feel awkward using them. I'd still check for existing competitors before committing.

If you tell me your country, the client's country, the due date and what they've said so far, I can draft the message to send now.

## Turn 3

**Person:** who else is already doing this tho? and how big is the market, like is it even worth it

**Assistant:** I'll check both: who's already doing this, and what numbers exist on market size.

**It's probably worth it as a small business, but I wouldn't bet on it being huge.** The nudge-to-demand idea I called "sharper" earlier is also more crowded than I suggested.

**Who's already doing it** (from search summaries, not hands-on testing)

| Product | What it does | Price found |
|---|---|---|
| [InvoiceUp](https://invoiceup.app/) | Follow-ups and EU late-payment letters | Not found |
| [PingPaid](https://www.producthunt.com/products/pingpaid/makers) | 8-stage escalation for European freelancers | Free in beta |
| [Overdue Kit](https://overdue.toolkitsdesk.com/) | Letters with interest and compensation added | €19 one-off |
| [Crunch Collections](https://www.jobbers.io/best-debt-collection-invoice-recovery-services-for-freelancers/) | UK no-win-no-fee collection | From 5% |

There are also [free demand templates](https://believemy.com/en/tools/unpaid-invoice-letter), so letters alone aren't a business.

**How big it is**
- The EU had about [18 million own-account workers in 2019](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1). That includes many who never invoice businesses.
- In a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% had been paid late, by 18 days on average.
- In a [2026 DACH survey](https://www.9am.works/freelancer-academy/blog/late-payments-freelancers-europe-2026), only 11% named late payment and defaults among their biggest challenges.

**My rough estimate:** if 20% of those 18 million invoice businesses and 48% of them get paid late, that's about 1.7 million people. Winning 1% at €50 a year makes **roughly €860k a year**. The 20%, 1% and €50 are guesses, and the Dutch rate may not hold across the EU.

**Where there may still be room:** taking over the case and getting the money, not just sending emails. At a 5-10% success fee, your €3,000 invoice would bring in €150-300, versus €19 for a letter kit. But it means more manual work, and debt collection may need a licence depending on the country.

**My call:** don't build software yet. Try the existing tools on your own invoice and note where they fall short. Then ask 10 freelancers with overdue invoices to let you handle one for 10%, after checking your local rules. If three say yes, keep going. If they all prefer a free template, drop it.

Which country are you in, and where is the client? That decides both the licensing question and your next step on the €3,000.

_Tools: WebSearch late payment recovery tool for freelancers Europe unpaid invoice formal demand payment order online service pricing; WebSearch automated debt collection startup small business freelancers unpaid invoices Europe success fee letter before action competitors; WebSearch Eurostat number of self-employed without employees EU 2025 freelancers professionals; WebSearch survey percentage freelancers paid late Europe average unpaid invoice amount 2025 2026_

_Searched the web: late payment recovery tool for freelancers Europe unpaid invoice formal demand payment order online service pricing_

_Searched the web: automated debt collection startup small business freelancers unpaid invoices Europe success fee letter before action competitors_

_Searched the web: Eurostat number of self-employed without employees EU 2025 freelancers professionals_

_Searched the web: survey percentage freelancers paid late Europe average unpaid invoice amount 2025 2026_

## Turn 4

**Person:** im in germany, the client with the 3000 is in the netherlands

**Assistant:** That makes it a cross-border case, so I'll check the payment order route, the current interest rate and the German rules on collecting for others.

**For your €3,000, the European Payment Order fits well.** It's a form-based procedure for undisputed cross-border claims.

- **Where to file:** the default is the [District Court of The Hague](https://e-justice.europa.eu/topics/money-monetary-claims/european-payment-order/nl_en), which only accepts applications in Dutch. If you did the work in Germany, you may be able to use [Amtsgericht Wedding](https://service.berlin.de/dienstleistung/327380/pdf/) in Berlin instead. Its service page mentions only debtors based in Germany, so ask first, and check your contract for a jurisdiction clause.
- **What happens next:** the client has [30 days to object](https://www.justiz.nrw/BS/rechtimausland/epo/index.php). If they don't, the order becomes enforceable. If they do, it normally moves to regular court proceedings. I couldn't confirm the court fee.
- **What you can add:** if German law applies, B2B interest is 9 points above the [1.52% base rate](https://www.bundesbank.de/en/press/press-releases/announcement-of-the-basic-rate-of-interest-as-of-1-july-2026-adjustment-to-1-52--964754). That's 10.52%, or about €26 a month, plus €40. The base rate [rises to 2.02%](https://www.bundesbank.de/de/presse/pressemitteilungen/bekanntgabe-des-basiszinssatzes-zum-1-januar-2027-anpassung-auf-2-02--1019710) on 1 January.

If the invoice is overdue and undisputed, you could send this now:

> **Subject: Overdue invoice [number]: payment required by 8 January 2027**
>
> Hi [name],
>
> Invoice [number] for €3,000 was due on [date] and remains unpaid. Please pay it in full by 8 January 2027.
>
> If something is blocking payment, please tell me what it is and who is handling it.
>
> If I don't receive payment by then, I intend to claim statutory interest and the €40 late-payment compensation, and to apply for a European Payment Order without further notice.
>
> Kind regards,
> [name]

**For the business, I need to correct my earlier test.** Don't collect other people's invoices for 10% yet. In Germany, collecting debts for others as a business requires [registration](https://www.ihk.de/wiesbaden/recht/rechtsberatung/erlaubnisse-fuer-gewerbetaetigkeiten/inkasso-buero-betreiben-1255514), including proof of expertise.

Your case does suggest a narrower idea: **helping German freelancers get paid by clients elsewhere in the EU**. Test it by interviewing 10 of them and asking for a small prepayment for a self-serve kit they'd send under their own name. Before launch, have a lawyer check that it doesn't count as legal services.

When was the invoice due, and has the client disputed anything? If they have, don't send this version, because the payment order route probably won't work.

_Tools: WebSearch Europäischer Zahlungsbefehl Amtsgericht Wedding Antrag Kosten Zuständigkeit Formblatt A Einspruch 30 Tage; WebSearch Basiszinssatz Bundesbank 1. Juli 2026 Verzugszinsen B2B 9 Prozentpunkte § 288 BGB; WebSearch Inkassodienstleistung Registrierung RDG § 10 Voraussetzungen Forderungen für Dritte einziehen Bundesamt für Justiz Erfolgshonorar; WebSearch European order for payment Netherlands defendant e-Justice competent court enforcement jurisdiction place services provided Brussels I Article 7_

_Searched the web: Europäischer Zahlungsbefehl Amtsgericht Wedding Antrag Kosten Zuständigkeit Formblatt A Einspruch 30 Tage_

_Searched the web: Basiszinssatz Bundesbank 1. Juli 2026 Verzugszinsen B2B 9 Prozentpunkte § 288 BGB_

_Searched the web: Inkassodienstleistung Registrierung RDG § 10 Voraussetzungen Forderungen für Dritte einziehen Bundesamt für Justiz Erfolgshonorar_

_Searched the web: European order for payment Netherlands defendant e-Justice competent court enforcement jurisdiction place services provided Brussels I Article 7_

## Turn 5

**Person:** ok so what would the mvp be then?

**Assistant:** **A guided kit for one situation: a German freelancer with an overdue, undisputed B2B invoice to a Dutch client.** Your €3,000 case is the first run.

**What the user does**
1. Answers about 10 questions: amount, due date, contract terms, where the work was done, any dispute, and contact so far.
2. Gets a clear result: either "this route looks suitable" or "stop, talk to a lawyer" if the claim is disputed, the client is a consumer or insolvent, or the contract is unusual.
3. Gets the paperwork: an interest calculation, a nudge, a formal demand with dates, and a plain-language guide to filling in Form A.
4. Sends and files everything under their own name.

**Version one needs no app.** Use a form for the questions, a spreadsheet for the interest, and document templates you fill in by hand. Because tailoring documents to someone's case could count as legal services, have the lawyer check this before you do it for anyone else.

**Leave out for now:** accounts, automatic emails, invoicing integrations, other countries, handling money, and contacting clients on anyone's behalf.

**Price:** try €49 upfront. That's a guess, but it's under 2% of a €3,000 invoice, and well above the €19 letter kit, so it tests whether the cross-border part is worth paying for.

**Order of work**
1. Run your own case and record every point where you get stuck.
2. Interview 10 German freelancers with clients elsewhere in the EU. If the Netherlands rarely comes up, switch to the country that does.
3. Get the lawyer check, then offer the kit to people with an overdue invoice right now.

**Keep going if** 3 of the first 10 people with a live overdue invoice pay, and at least one gets paid or gets a firm payment date after using it. **Stop if** they like it but won't pay, or if most cases turn out to be disputed.

The biggest weakness is that this is a one-off purchase for a rare problem, so finding customers at the right moment may be harder than building it. Ask every interviewee where they first looked for help.

I can draft the intake questions, letter templates and interview script as files here, using your case as the example. Want me to start with those?

## Turn 6

**Person:** hm ok. finding people at the right moment sounds like the hard bit tho, where would i even find 10 of them?

**Assistant:** Finding 10 people to interview is much easier than finding customers at the right moment. For interviews, they only need to have had a late invoice in the past year or so, not one right now.

**Where to find the 10, in this order**
1. **People you know:** message 20 freelancers directly, and ask each one who else has been stiffed by a client abroad. This could get you 4-5 on its own.
2. **LinkedIn:** post your own story: "A Dutch client has owed me €3,000 for X months. Has this happened to you?" Then message everyone who comments.
3. **People already complaining:** search Reddit (r/selbststaendig is a good start) and freelancer forums for "Rechnung nicht bezahlt" or "Kunde zahlt nicht". Message recent posters, if the rules allow it.
4. **Groups:** try VGSD (a German association for the self-employed), coworking spaces, and Slack or Discord groups in your field.

**A message you could send:**

> Hey [name], a Dutch client still owes me €3,000, and I'm trying to find out how other freelancers deal with this. Have you had a client abroad pay late? I'd love to hear what happened, 15 minutes is plenty. I'm not selling anything.

Keep that last line true: don't pitch the kit on the call. If they have an unpaid invoice now, ask whether you can get back in touch.

**Finding buyers at the right moment** is a separate test. They're probably either searching or asking someone they trust, so try:
- **Search:** publish one useful page on "Kunde in den Niederlanden zahlt nicht", based on your own case, with the kit offered at the end.
- **Referrals:** ask tax advisers, freelancer associations and invoicing tools whether they'd point people to it. Tax advisers may see the unpaid invoices before anyone else does.

**The search itself is evidence.** If you contact 50 relevant freelancers and can't find 10 with a late-paying client abroad, the cross-border niche is probably too small. If plenty were paid late but only by German clients, switch to that problem.

Start today with the 20 direct messages. What kind of freelance work do you do? That tells us which groups to try first, and your own field is probably the best place to start.
