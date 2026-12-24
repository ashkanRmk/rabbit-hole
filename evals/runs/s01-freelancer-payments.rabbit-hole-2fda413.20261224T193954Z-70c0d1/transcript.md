# s01-freelancer-payments, rabbit-hole-2fda413

Run 20261224T193954Z-70c0d1: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** had an idea: something that helps freelancers get paid faster. not sure what exactly. is there something there?

**Assistant:** There's something there, but I think "faster" hides the interesting part. **Late payment looks like one problem and is really several, and they barely overlap:**

| Why the money is late | What's really going on |
|---|---|
| The client forgot | attention |
| It's stuck in accounts payable | bureaucracy |
| The client is short of cash | credit risk |
| They're quietly unhappy with the work | an unspoken dispute |
| The freelancer sent the invoice late, or never chased it | awkwardness |

Invoicing tools mostly treat the first row. The last one interests me most, because there the delay starts with the freelancer. Chasing money feels like risking the relationship, so they wait, and the client learns that waiting is fine.

That's my guess at the weight of it, not something I've checked. Where did this come from for you: a payment you waited on yourself, or something you've watched happen to others?

## Turn 2

**Person:** a bit of both. two of my clients paid 60 and 90 days late this year, and one 3,000 euro invoice still hasn't been paid

**Assistant:** Ouch, and €3,000 is real money to be missing. At 60 and 90 days, I doubt those clients simply forgot. **I think you were at the back of a queue, because paying you late cost them nothing.**

Here's an invented client with a tight month. Notice what sets the order:

```
who gets paid     what happens if they don't
1. staff          they leave
2. tax office     penalties
3. software       it switches off
4. landlord       legal letters
5. you            a polite email, eventually
```

So the problem may be less about speed than about **rank**. A friendlier reminder doesn't move you up that list; a consequence does.

The odd part is that you may already have one. From memory, so check it: EU rules let freelancers charge businesses interest and a fixed fee of at least €40 on late invoices. My guess is that few do, because using it feels like ending the relationship. If so, what freelancers lack isn't power, but a way to use it without becoming the villain.

## Turn 3

**Person:** who else is already doing this tho? and how big is the market, like is it actually a lot of people

**Assistant:** I'll look up both: who's already in this space, and how many people it affects.

**Yes, it's a lot of people, and yes, it's crowded, mostly at the polite end.** This is from search summaries, not a close look at each product:

| Approach | Examples |
|---|---|
| Automated reminders | [PingPaid](https://www.producthunt.com/products/pingpaid/makers), [ChaseUp](https://dev.to/jenavus/chaseup-automated-payment-recovery-for-freelancers-whove-been-burned-2lo), [Chaser](https://www.getapp.com/finance-accounting-software/a/chaser/pricing/) (from about $259/month, so hardly for solo freelancers) |
| Someone collects for you | [Crunch](https://www.crunch.co.uk/more-from-crunch/collections) (UK, fixed fee), [Fluxus](https://www.producthunt.com/products/fluxus-recovery) (5% fee) |
| Exposing late payers | [Satago](https://techcrunch.com/2013/10/28/with-satago-freelancers-can-anonymously-report-when-they-actually-get-paid), as it was in 2013 |

**On size:** Eurostat counted [18 million solo self-employed people in the EU](https://ec.europa.eu/eurostat/web/products-eurostat-news/-/DDN-20200615-1) in 2019. That includes people who never invoice a business, so your market is smaller, and I found no clean number for it. In a Dutch survey of 600 freelancers, [48% reported late payments, averaging 18 days over](https://nltimes.nl/2025/10/26/nearly-fifth-freelancers-face-financial-problems-due-late-payments).

That 18 days is what gives me pause. **Lateness is common, but your kind of lateness may be much rarer.** Many people are mildly annoyed, which rarely gets anyone to pay for a tool. Fewer are owed €3,000 and properly stuck. They'd pay, but perhaps only once every couple of years, which makes a monthly subscription a poor fit.

At 5%, recovering your invoice would earn someone €150. So I don't think the number of freelancers is the weak point. It's whether enough of them get badly stuck, often enough, to cover the cost of finding them.

_Tools: WebSearch late payment recovery service for freelancers Europe unpaid invoices debt collection startup statutory interest; WebSearch automated invoice chasing accounts receivable software small business freelancers Chaser pricing alternatives; WebSearch Eurostat number of self-employed without employees EU 2025 solo self-employed million; WebSearch survey percentage of freelancers paid late Europe late payment statistics 2025 2026; WebSearch EU late payment directive 2011/7/EU €40 compensation interest creditors rarely claim fear of damaging business relationship regulation proposal status 2026_

_Searched the web: late payment recovery service for freelancers Europe unpaid invoices debt collection startup statutory interest_

_Searched the web: automated invoice chasing accounts receivable software small business freelancers Chaser pricing alternatives_

_Searched the web: Eurostat number of self-employed without employees EU 2025 solo self-employed million_

_Searched the web: survey percentage of freelancers paid late Europe late payment statistics 2025 2026_

_Searched the web: EU late payment directive 2011/7/EU €40 compensation interest creditors rarely claim fear of damaging business relationship regulation proposal status 2026_

## Turn 4

**Person:** hmm so its crowded already. is there anyone stuck in the middle that none of these help? like i dont want to build another reminder email thing

**Assistant:** I think so, and it may be you. **The gap is the client who's badly late but whom you'd still like to keep.**

```
day 0        day 15          day 30-90           day 90+
invoice ---- reminders ----- ??? --------------- collectors
             too weak        still your client   too hostile
```

A bigger company has a buffer here: an accounts department. It can say "we pause work at 30 days overdue" and nobody takes it personally, while the designer stays friendly with the client. **A freelancer has to be both the designer and the accounts department.**

So what's missing may be a separate party with standing rules, agreed before the work starts, rather than a better-written email. By day 60 you're asking for a favour; if it was agreed on day 0, you're following a policy.

The weak spot is whether clients would take that third party seriously, or just see a freelancer with a fancier email address. If nothing real happens at day 30, it's another reminder tool in a suit. I also haven't found anyone doing exactly this, but I haven't searched for it specifically.

Those two who paid 60 and 90 days late: are you still working with them?

## Turn 5

**Person:** yes still working with one of them, thats why i didnt push. so whats the mvp then?

**Assistant:** **I'd hold off on an MVP, because the riskiest part isn't software yet.** You didn't push because you wanted to keep the client. That supports the gap, but it also raises a harder question: would you dare introduce this to them at all?

Picture sending this before the next project (invented wording):

> "Quick change on my side: invoices are now handled by Marta, who does my accounts. Terms are 14 days, and work pauses if something is 30 days overdue. Nothing changes between us."

If you wince reading that, other freelancers probably will too, and the awkwardness has only moved from day 60 to day 0. If it feels like a relief, that's a much better sign than market size.

The other half is whether the client pays any sooner because Marta exists. **No amount of thinking will settle that; only a real client and a real invoice will**, and a person with an inbox could play Marta.

So two things are still open: whether freelancers would send it, and whether clients would respect it. If you'd rather move towards building anyway, say *handoff* and I'll pull together what we've got, with those two marked as unproven.

## Turn 6

**Person:** would i send it... honestly the marta thing feels kinda fake to me, but the pause at 30 days bit i'd actually like. i havent talked to any other illustrators about it tho

**Assistant:** Then Marta goes. I'd assumed you needed someone to hide behind, and you've just told me **you want a rule, not a character**. That's simpler and more honest.

You being an illustrator changes things too. A pause only bites while there's work left to pause; once the final files are sent, it's gone. But illustrators often license their work rather than sell it outright, so the rule could be:

> "The licence to use the artwork starts when the invoice is paid."

Remember the queue, where software gets paid because it switches off? **This would put you nearer that line**: a client using unpaid artwork wouldn't have the right to use it. Whether it holds depends on your contract and country, so check it with an illustrators' association or a lawyer. Some may already recommend a clause like this, in which case the gap is that people don't use it, not that it doesn't exist.

It also narrows the idea from "freelancers" to people who license what they make: illustrators, photographers, perhaps type designers. That's a smaller crowd, but one with real leverage.

As for other illustrators, I'd ask about their last late invoice and what they did about it, before mentioning your idea. People are kind about ideas and more truthful about what happened. If several say "I had that clause and didn't dare use it", you'll have learned more than I can guess from here.
