### Turn 1

PERSON: had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

ASSISTANT: Yes, I think there's something there, but "paid faster" hides several different problems, and they aren't equally good ones to work on.

Sometimes the money is late because the freelancer sent the invoice late, or feels awkward chasing it. Sometimes the client's accounts department pays in 60 days because it can. Sometimes the client is unhappy, or broke, or never meant to pay. From the freelancer's chair these all feel the same, but a tool that fixes one does nothing for the others.

My hunch is that the root of most of it is power. The freelancer has usually handed over the work before the money arrives, and doesn't want to sour things with someone who might hire them again. That's also why I'd be wary of the obvious version, invoices with automatic reminders. Plenty of invoicing tools already do that, and a reminder doesn't give anyone a new reason to pay. The more interesting ground is probably earlier, in what gets agreed before the work starts, though that's also where a freelancer who needs the job feels least able to push.

So the problem is real, but I'm not yet sure there's an opening in it for you. Where did this come from: did you, or someone you know, get stuck waiting on a payment? If so, tell me what actually happened, because the reason it was late would tell us which of these you're really looking at.

### Turn 2

PERSON: yeah me. two clients paid like 60 and 90 days late this year and i still have a 3000 euro one that hasnt been paid at all

ASSISTANT: Ugh, that's a rotten year, and €3,000 is a lot to be missing.

I'd keep the two late ones apart from the unpaid one. The late clients did pay in the end, so you were effectively lending them money for free. With the third, you don't know if it's coming at all. The first is a cash flow problem and the second is closer to debt collection, and I doubt one product does both well.

The unpaid one matters more than the idea right now, so don't let it drift. If you and the client are both businesses in the EU, you can generally charge statutory interest on late invoices plus a fixed €40 or so for recovery costs, and there's a simplified court route for undisputed debts in many countries. That's from memory and the details vary by country, so check before you quote it at anyone.

It also makes me curious about something: if freelancers already have rights like that and hardly use them, the gap may not be tools at all. It may be that using them feels like declaring war on a client.

So what happened with the €3,000 one? What have they said, and how hard have you pushed?

### Turn 3

PERSON: who else is already doing this tho? like how big is the market for this kind of thing

ASSISTANT: I'll look it up rather than go from memory.

Those are only search summaries, so I'll open the main pages before I quote any of it.

Plenty of people feel the problem, but the market of people who'd pay to fix it looks much smaller.

**How many people:** Eurostat counted [18 million people working for themselves without employees](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/ddn-20200615-1) in the EU in 2019, but that includes farmers and shopkeepers. Professional and technical work was 14%, so about 2.5 million. If 1% of them paid €10 a month (my invented numbers), that's around €3 million a year: good for a small business, thin for a big one.

**How often it hurts:** in a [Dutch survey of 600 freelancers](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments), 48% get paid late, by 18 days on average. Your 60 and 90 days are at the nasty end, and many people may just shrug at 18.

**Who's there**, from a quick look rather than a full survey:

| Approach | Example | What I found |
|---|---|---|
| Chase the client for you | [PingPaid](https://www.producthunt.com/products/pingpaid/makers), [Nudgi](https://www.producthunt.com/posts/nudgi) | Both launched this year, with almost no response on Product Hunt |
| Pay you now, collect later | [Aria](https://www.pymnts.com/smbs/2023/embedded-invoice-financing-bridges-cash-flow-gap-european-freelancers-smbs/) | Over €100M of invoices financed by 2023, a significant portion through freelancer marketplaces |
| Expose slow payers | [Satago](https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid) | Launched in 2013; I haven't checked what became of it |

Aria stands out for me: it got to freelancers through platforms they already used. Selling to them one by one is hard, because most only think about late payment while it's happening to them, and then forget. So I'd stay away from another reminder app. [A UK report](https://www.ipse.co.uk/policy/research/financial-wellbeing/late-payment-within-the-self-employed-sector.html) has a more interesting gap: only 16% put late payment penalties, such as interest, in their contracts.

How much the size matters depends on what you want from this. Are you after a proper company, a side income, or mostly for this to stop happening to you?

### Turn 4

PERSON: probably a side thing at most. i dont have any money to put into it, and im not sure i even want a company

ASSISTANT: Then I'd drop it as a product. Paying people upfront takes capital, chasing debts for others brings legal rules and angry phone calls, and reminder apps are crowded and hard to sell. Even a small paid tool means support and finding customers, which is a lot like the company you're not sure you want.

Compare it with what you're owed: at €10 a month, you'd need 25 people paying for a full year just to take in €3,000. Getting that invoice paid is probably the best-paid work anywhere near this idea.

What I'd keep is the smaller version: fix it for yourself first. Ask for part of the money upfront, tie the final handover to the final payment where the work allows it, and put the late fee in the contract, so that mentioning it later isn't a personal attack. None of that is new, and it won't move a big client with fixed payment terms. But you'd find out which bits clients accept and which ones make them flinch, and that's the part I'd be curious about.

If it works, you could write up what you said and how clients reacted, and share it with other freelancers. That costs nothing, and if people start asking you for more, you'll have a much better reason to build something than you do today. If nobody does, you still get paid sooner.

So for me it's a no to the business and a yes to the problem. The one thing I wouldn't park is the €3,000. If you want, tell me where it stands and we can work out what to say to them next.

### Turn 5

PERSON: ok but if i did try it as a side thing, what would the mvp be?

ASSISTANT: I wouldn't build any software yet. The smallest version is you helping five freelancers, by hand, with an invoice that's late right now. They tell you what happened, and you write the next message for them to send themselves, so you're never the one collecting the debt.

Something like this (details invented):

> Hi Marta, invoice 014 for €1,800 was due on 3 November and is still open. Could you confirm by Thursday what date it will be paid? If something about the work is holding it up, tell me and we'll sort it out. I'll have to pause new work until it's settled.

It asks for a date, brings any hidden complaint into the open, and has a consequence that isn't a legal threat. My bet is that people don't lack reminders, they lack the right words and the nerve to send them.

That's still a guess, though, and any real MVP would rest on three things we don't know:

- **Does the wording change anything?** If clients pay late because their accounts department always does, better messages won't help much.
- **Would anyone pay for it?** Ask for a small amount, say €15, from the second or third person on. "Great idea" tells you very little, but €15 tells you something.
- **Can you find people at the right moment?** They only care while an invoice is late. If finding five is a slog, that's probably your answer.

If people pay and you keep writing the same few messages, those messages are your product, perhaps just a paid template pack. If every case is different, it's a service, and you'd have to decide if you want that job.

Your €3,000 invoice can be case number one. If you'd like to take this away with you, I can put the idea, the open questions and this test into a short handoff note.

### Turn 6

PERSON: hm ok. the pause new work line is good, i never say anything like that. could try it on the 3000 one first. i'll leave it there for now, thanks

ASSISTANT: Good place to start. Just use that line only if there's still work to pause with them. If the job's finished, ask for a payment date and say what you'll do if it passes, as long as you'd really do it.

Good luck with it, I hope the €3,000 lands soon.

[The person ended the conversation.]
