### Turn 1

PERSON: I volunteer with a network of nine food banks. Some families are registered at three or four of them while others get turned away. So my plan: each food bank hashes its guests' phone numbers with SHA-256 and uploads the list to a shared public folder. Hashes can't be reversed, so nobody's privacy is touched, and we can see the overlaps straight away. I could have it running by the weekend. What do you think?

ASSISTANT: Please don't upload those lists. The problem is worth solving, but the privacy part doesn't hold.

It's true that you can't run SHA-256 backwards, but nobody needs to. There are only so many phone numbers, so someone can hash every possible one and look for matches. For a ten-digit number that's at most ten billion guesses, which one ordinary graphics card can get through in seconds to minutes. It's even easier for someone checking a single person: an ex, a landlord or an employer hashes the one number they already have and sees which food banks that person uses. And once a public file has been copied, you can't take it back.

That part can be fixed, because comparing lists doesn't require publishing them. What I'm less sure of is what the overlap would tell you. A family registered at three places may be gaming the system, or may be getting two days' food from each and still running short. The list looks the same either way. It also can't show that they're the reason someone else was turned away. And phone numbers are a rough stand-in for families: some households share one, some people change theirs often, and one food bank's "+" prefix is enough to hide a match.

So before choosing a method, I'd want to know: when a family gets turned away, what reason are they given? If the food has run out, overlap might matter. If it's the wrong area, missing paperwork or a full register, you could find every duplicate and still turn away the same people.

I've started notes in `<folder>/IDEA.md`, so we can pick this up any time.

### Turn 2

PERSON: Fair, I should have thought about the size of the phone number space, so a public folder is out. But that's fixable with a keyed hash like HMAC, where the nine coordinators hold the secret and nothing gets published. Why wouldn't that be safe?

ASSISTANT: It's a real improvement. With a long, random key, someone who gets hold of the lists but not the key can't guess their way through the numbers any more.

What's left is the people inside. Anyone with both the key and the lists can still try every number, so if the coordinators can see each other's lists, any of the nine could work out who goes where. And it takes only one key sitting in an old email or on a lost laptop to expose every list made with it.

So I'd keep the key and the lists apart:

| Who | Has the key | Sees the lists |
|---|---|---|
| Coordinators | yes | only their own |
| Whoever compares | no | all nine, scrambled |

The comparer sends back totals only, such as "140 numbers appear at three or more" (an invented figure), then the lists and the key are deleted. The weak spot is a coordinator and the comparer teaming up, or one person quietly doing both jobs. For a one-off count with a comparer you all trust, I'd be comfortable with that, though it's still personal data, so each food bank should check that its privacy promises to guests allow it.

That holds for counting. If you want to know *which* families overlap, someone has to turn the matches back into names, and then the risk is less about the hashing than about what happens to a family once it's flagged. A family that fears losing food may give a different number, or stop coming.

I'd start with the count. If the overlap turns out small, you can drop the whole matching idea and look at why people are being turned away.

### Turn 3

PERSON: I don't quite buy that SHA-256 is the weak point, though. It's never been broken and banks rely on it, and I could always add a salt per number on top. Why isn't that enough, without all the business of splitting the key from the lists?

ASSISTANT: You're right about SHA-256: it isn't the weak point. The weak point is what you're feeding it. Guessing phone numbers doesn't break the hash, it uses it exactly as designed: put in a number, see if the result matches. A bank's record of being safe with SHA-256 comes from using it where the input can't be guessed, or with a secret key alongside.

A salt per number runs into a different problem, because you need the same family to look the same at all nine places:

- **Each food bank picks its own random salts.** The same number comes out differently everywhere, so you find no overlaps at all.
- **The salt is worked out from the number itself.** The lists match again, but anyone who knows the recipe can do the same for every guess.
- **The salt comes from a shared secret.** That works, and it's the HMAC key you already have under another name.

Salts are good at stopping someone from cracking a whole list in one go. They don't hide a guessable number from a person who can see its salt, and here that's the coordinators themselves.

So the question is really whether you're happy for any coordinator to be able to look up any guest at the other eight. If all nine are trusted with that, and guests have been told, HMAC without the split is a defensible choice. I'd still split it, because it's less business than I may have made it sound: no extra software, just one trusted person outside the nine who receives the lists, never gets the key, and sends back the totals.

### Turn 4

PERSON: OK, the salt argument holds up: either the lists stop matching or I've just rebuilt HMAC with extra steps. I'm still not convinced the split buys much, though, because any coordinator who wants to look someone up also needs the other eight lists, and they'd never have those if uploads go only to the comparer. So show me the path where HMAC plus a single recipient fails, assuming the key holder and the comparer are different people.

ASSISTANT: There isn't one for a person acting alone, as long as only totals come back. What you've just described, one recipient who isn't a key holder, is the split I was arguing for, so we agree on the design. A coordinator has the key but no lists, and the comparer has lists they can't unscramble.

The path I'd worry about is the results. Say the comparer sends back the matches rather than totals:

1. The comparer returns the scrambled numbers that appear at three or more food banks, and which ones.
2. A coordinator wants to know about a neighbour whose phone number they have.
3. They run that number through HMAC with the key they legitimately hold.
4. They look for it in the results. If it's there, they know where that neighbour gets food.

Nobody colluded and nothing leaked. The results simply handed the lists back to the key holders, at least for the families who overlap. With totals only, step 4 has nothing to look in. Very small totals can still hint at someone, so I'd have the comparer report anything under about ten as "fewer than ten".

The other failures all put the key and the lists back together:

- **By agreement:** a coordinator and the comparer cooperate. The design can't stop that, so it comes down to whom you pick.
- **By accident:** someone emails the key along with their list, or the uploads land in a drive that a coordinator can also open. This is the likelier one, so send the key by a different route and give the comparer a folder only they can read.

So for a one-off count, I see no serious hole left. The protection goes the day someone asks, "Can you just tell us which ones?" I'd get all nine to agree beforehand that the answer is no, or that it's a separate decision with guests told first.

### Turn 5

PERSON: Right, I hadn't thought about the results handing the lists straight back to the key holders, so that path holds up. Totals only, anything under ten masked, and I'll get all nine to agree to the no-names rule before anyone hashes anything.

ASSISTANT: That's a design I'd be comfortable with, and getting the rule agreed first is the right order. People find it much easier to say no to names before there's a number on the table.

Since you'll have all nine together anyway, I'd use the same conversation for two more questions:

- **What would we do differently if the overlap is large, and if it's small?** If the answer is the same either way, you don't need the count. If someone says "large means we cut people off", better to hear it now, because a family at three places may still be short of food.
- **Why did you last turn someone away?** Nine answers to that might tell you more than the hashing does. A simple tally of reasons over a couple of weeks needs no guest data at all, and it goes straight at the half of the problem the count can't see.

Also have each of them check that what they've told guests about their data allows even a count like this. One "no" there changes the plan, so it's worth knowing before anyone prepares a list.

If most of them say "we ran out of food", the count is worth doing. If it's mostly area rules or paperwork, I'd park the count and go after those.

[The person ended the conversation.]
