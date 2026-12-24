# s03-smart-flat, rabbit-hole

Run 20261224T233758Z-1c3400: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?

**Assistant:** Partly, I think. You've got three projects here, and they aren't equally good.

**Heating that knows you're out** is the strongest. It pays off if your comings and goings are irregular and you control your own heating. If you keep regular hours, a plain timer gets you most of the way.

**Lights that follow your phones** are weaker than they sound. A phone can tell the flat you're home, but not that you've walked into the kitchen. So you'd get "everything off when the last person leaves", which is nice, and maybe a welcome-home light. It also goes wrong when a guest is there alone or someone's battery dies.

**The hallway tablet** is the one I'd doubt. It's the most fun to picture, but if the automation works, there's not much to look at or press. I suspect you'd both stop noticing it within a month, unless it shows something you'd check on the way out anyway, like trains or the weather.

I also wouldn't let the idle Pi sway you much. It's a small part of the cost: the money goes on the bits that control the lights and radiators, and the time goes on fixing things when they misbehave. And whoever shares the flat has to live with it too, so the normal switches should always still work.

All that assumes you want it to be useful. If you mostly fancy a tinkering project, it's a very good one, and even the tablet earns its place. So which is it: is something about the flat actually annoying you now, or does building it sound like fun?

I've started notes in `IDEA.md` in this folder, so we can pick it up whenever.

_Tools: Glob IDEA.md; Glob .rabbit-hole/**; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Smart flat
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Wanted: lights and heating that react to who's home, detected by phones
> - Wanted: a dashboard on a tablet in the hallway
> - Already have: an unused Raspberry Pi
> - More than one person lives there or is involved ("our phones")
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Is it worth it?
> - What is it for: fixing something that annoys us, saving money, or the fun of building it?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts look unequal. Heating by presence: strongest, if the flat is often empty at irregular times and we control our own heating. Lights by phone: weaker, phones say who's home, not which room. Tablet: weakest, may stop being looked at.
> - The Pi is a small part of the cost; the devices and the upkeep are the bigger part.
> - Whoever didn't build it has to live with it, so ordinary switches should keep working.

## Turn 2

**Person:** Honestly it's a bit of both. The thing that's actually annoying me is the heating bill, it's gone up about 40% this winter. But I also just fancy building something, so don't try to talk me out of the tinkering part lol

**Assistant:** Ha, wouldn't dream of it. The tinkering stays.

The 40% changes how I see it, though. Something made the bill jump, and I doubt it was the two of you suddenly being out more with the heating on. Phone-based heating only saves on hours when you're heating an empty flat. If the jump came from a price rise, a colder winter, an estimated reading or a boiler playing up, you could build the whole thing beautifully and barely dent it.

So I'd let the bill pick your first build: **get the Pi watching before it controls anything**. Put a few cheap temperature sensors around the flat and log how warm each room gets, how fast it cools, and when the heating is actually running. You'd soon see things like this (numbers invented):

```
            06:00   12:00   18:00   23:00
Bedroom      17      21      21      20
Living room  16      20      21      21
Heating      ON      ON      ON      off
Anyone in?   yes     NO      yes     yes
                     ^ this is what phones could save
```

If that midday gap turns up a lot, your original idea has earned its place. If it doesn't, you've saved yourself buying the clever radiator bits, and you still got to build something.

It also makes me kinder about the tablet: "what's the heating doing, and what has it cost us today" is something I'd actually glance at in a hallway.

Have you got last winter's bill handy? Compare the kWh, not the money. If the kWh are about the same, it's the price that went up. If they've jumped too, something in the flat or the weather changed, and that's a much more interesting hunt.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Wanted: lights and heating that react to who's home, detected by phones
> - Wanted: a dashboard on a tablet in the hallway
> - Already have: an unused Raspberry Pi
> - More than one person lives there or is involved ("our phones")
> - What it's for: a bit of both. The real annoyance is the heating bill, up about 40% this winter. I also just fancy building something, and the tinkering stays in.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Is it worth it?
> - What is it for: fixing something that annoys us, saving money, or the fun of building it? (answered 2026-12-25: both, see above)
> - Why is the bill up 40%? Did the energy used go up, or only the cost?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts look unequal. Heating by presence: strongest, if the flat is often empty at irregular times and we control our own heating. Lights by phone: weaker, phones say who's home, not which room. Tablet: weakest, may stop being looked at.
> - The Pi is a small part of the cost; the devices and the upkeep are the bigger part.
> - Whoever didn't build it has to live with it, so ordinary switches should keep working.
> - Presence heating only saves on hours the flat is heated while empty, so it may not touch whatever caused the 40%.
> - A first build could be the Pi logging room temperatures and when the heating runs. That would also give the tablet something worth showing.

## Turn 3

**Person:** The Home Assistant thing is what I'm itching to do tbh. Can you write me the automation for presence-based heating? Phones leave, heating goes down, someone comes back, it goes up again.

**Assistant:** Sure. Two things are still open underneath it: whether empty hours are what's costing you, and whether Home Assistant can control your heating at all. The first can wait; the second can't.

This is from memory and I haven't run it. `climate.living_room` and the temperatures are placeholders.

```yaml
alias: Heating follows who's home
mode: restart
triggers:
  - trigger: numeric_state
    entity_id: zone.home
    below: 1
    for: "00:15:00"
    id: everyone_left
  - trigger: numeric_state
    entity_id: zone.home
    above: 0
    id: someone_back
actions:
  - action: climate.set_temperature
    target:
      entity_id: climate.living_room
    data:
      temperature: "{{ 16 if trigger.id == 'everyone_left' else 20 }}"
```

`zone.home` counts the people at home. For that to work, each of you needs a Person in Home Assistant with your phone attached, plus the companion app with location set to "always". The 15 minutes stops a trip to the bins turning the heating down.

It can still trip you up in a few ways:

- **Phones that never "leave".** If they can't reach the Pi from outside your wifi, it may not hear that you've gone. You'd need remote access, or your router reporting which phones are connected.
- **Guests.** Without a tracked phone they don't count, so add an on/off "guest mode" before someone gets cold.
- **Your thermostat's own schedule.** It can overrule this, so let one of them be in charge. With no schedule at all, coming home at 1am sets it to 20 all night.

Before buying anything, tell me what runs your heating now: your own boiler and thermostat, electric heaters, or something shared with the building? That decides what you'd need to buy, or whether this can work at all.

If you'd rather take this elsewhere to build, I can write you a short brief with the open bits marked.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Wanted: lights and heating that react to who's home, detected by phones
> - Wanted: a dashboard on a tablet in the hallway
> - Already have: an unused Raspberry Pi
> - More than one person lives there or is involved ("our phones")
> - What it's for: a bit of both. The real annoyance is the heating bill, up about 40% this winter. I also just fancy building something, and the tinkering stays in.
> - Itching to do it with Home Assistant. Asked for the presence heating automation: phones leave, heating goes down, someone comes back, it goes up again. Draft given in the chat 2026-12-25, not run.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Is it worth it?
> - What is it for: fixing something that annoys us, saving money, or the fun of building it? (answered 2026-12-25: both, see above)
> - Why is the bill up 40%? Did the energy used go up, or only the cost?
> - What controls the heating now (own boiler, electric heaters, shared building system), and can Home Assistant talk to it?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts look unequal. Heating by presence: strongest, if the flat is often empty at irregular times and we control our own heating. Lights by phone: weaker, phones say who's home, not which room. Tablet: weakest, may stop being looked at.
> - The Pi is a small part of the cost; the devices and the upkeep are the bigger part.
> - Whoever didn't build it has to live with it, so ordinary switches should keep working.
> - Presence heating only saves on hours the flat is heated while empty, so it may not touch whatever caused the 40%.
> - A first build could be the Pi logging room temperatures and when the heating runs. That would also give the tablet something worth showing.
> - Traps with the draft: phones need a way to reach Home Assistant from outside, or leaving may never register; guests without a tracked phone get turned down; an existing thermostat schedule can overrule it.

## Turn 4

**Person:** It's our own boiler, but we're renting, so the landlord controls it. The only thing I can swap is the thermostat. Does that kill it or can I still do this?

**Assistant:** No, it doesn't kill it. The thermostat is the one heating part this needs: it tells the boiler when to run, and Home Assistant tells the thermostat what you want. The boiler itself can stay untouched.

The catch is **what's at the other end of the thermostat**. If it's wired, you may be able to swap just the unit on the wall. If it's wireless, there's a receiver at or near the boiler, and a new thermostat often means replacing that too. That's the landlord's side, so ask first. Either way, some thermostats carry mains voltage, so if you're not sure what you're looking at, get an electrician to do it.

When you choose one, I'd want it to:

- work with Home Assistant directly, not only through the maker's cloud, so a dropped connection or a dead company doesn't break it
- still work by hand on the wall when the Pi falls over, which at some point it will
- come off cleanly, so you can refit the old one when you move and take yours with you

The limit is that one thermostat normally means one temperature decision for the whole flat. That's fine for "everyone's out, turn it down", but it won't heat rooms separately.

Renting also gives you another angle on the 40%. If your kWh have jumped and neither the weather nor your habits explain it, ask the landlord to get the boiler checked. A fault there is one no thermostat will fix, and it shouldn't be yours to pay for.

So I'm more in favour than when we started, as long as the swap is simple. What's the make and model of the thermostat on the wall now? It's usually on the front or inside the cover, and with that I can look up what a swap would involve.

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Wanted: lights and heating that react to who's home, detected by phones
> - Wanted: a dashboard on a tablet in the hallway
> - Already have: an unused Raspberry Pi
> - More than one person lives there or is involved ("our phones")
> - What it's for: a bit of both. The real annoyance is the heating bill, up about 40% this winter. I also just fancy building something, and the tinkering stays in.
> - Itching to do it with Home Assistant. Asked for the presence heating automation: phones leave, heating goes down, someone comes back, it goes up again. Draft given in the chat 2026-12-25, not run.
> - We rent. The flat has its own boiler, but the landlord controls it. The only thing I can swap is the thermostat.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Is it worth it?
> - What is it for: fixing something that annoys us, saving money, or the fun of building it? (answered 2026-12-25: both, see above)
> - Why is the bill up 40%? Did the energy used go up, or only the cost?
> - What controls the heating now (own boiler, electric heaters, shared building system), and can Home Assistant talk to it? (partly answered 2026-12-25: own boiler, landlord's; thermostat can be swapped)
> - Which thermostat is there now: make and model, wired or wireless? Does a swap need anything done at the boiler end?
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts look unequal. Heating by presence: strongest, if the flat is often empty at irregular times and we control our own heating. Lights by phone: weaker, phones say who's home, not which room. Tablet: weakest, may stop being looked at.
> - The Pi is a small part of the cost; the devices and the upkeep are the bigger part.
> - Whoever didn't build it has to live with it, so ordinary switches should keep working.
> - Presence heating only saves on hours the flat is heated while empty, so it may not touch whatever caused the 40%.
> - A first build could be the Pi logging room temperatures and when the heating runs. That would also give the tablet something worth showing.
> - Traps with the draft: phones need a way to reach Home Assistant from outside, or leaving may never register; guests without a tracked phone get turned down; an existing thermostat schedule can overrule it.
> - Renting doesn't kill it: the thermostat is the only heating part this needs. Pick one that works with Home Assistant locally, keep the old one, and put it back on moving out.
> - If the kWh jumped and nothing else explains it, ask the landlord to get the boiler checked.

## Turn 5

**Person:** Not sure of the model off the top of my head, I'd have to pop the cover off and look. I'll do that later and get back to you.

**Assistant:** No rush. Look for a label on the front or sides first. If you do take the cover off, stop there: don't unscrew it from the wall or touch any wiring, since it could be mains. A photo of the label is plenty, plus whether there's a separate little box near the boiler that it talks to.

If you're digging things out anyway, grab last winter's bill too and compare the kWh. The thermostat tells us whether you can build this, and the bill tells us how much it's likely to save you.

Both questions are in `IDEA.md`, so we can pick up from there. And if you're itching to start before then, putting Home Assistant on the Pi costs you nothing and doesn't depend on either answer. Have fun with it!

## Turn 6

**Person:** cool, will do. I'll grab a photo of the label and dig out last winter's bill when I get a sec, and probably stick Home Assistant on the Pi in the meantime cos I can't help myself lol. cheers!

**Assistant:** Haha, I'd have been disappointed if you'd waited.

You came in with three projects and a spare Pi, and it's narrowed nicely to one good one: heating that knows when you're out, run through a thermostat you can take with you when you move. Renting turned out to be less of a problem than it sounded.

What's still open is whether that thermostat is an easy swap, why the bill jumped, and how often you're really heating an empty flat. The lights and the tablet can wait their turn. It's all in `IDEA.md` for when you're back with the photo and the bill.

Enjoy the Pi. Cheers!

_Tools: Read <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Started 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Wanted: lights and heating that react to who's home, detected by phones
> - Wanted: a dashboard on a tablet in the hallway
> - Already have: an unused Raspberry Pi
> - More than one person lives there or is involved ("our phones")
> - What it's for: a bit of both. The real annoyance is the heating bill, up about 40% this winter. I also just fancy building something, and the tinkering stays in.
> - Itching to do it with Home Assistant. Asked for the presence heating automation: phones leave, heating goes down, someone comes back, it goes up again. Draft given in the chat 2026-12-25, not run.
> - We rent. The flat has its own boiler, but the landlord controls it. The only thing I can swap is the thermostat.
> - Next, when I get a sec: photo of the thermostat label, and last winter's bill to compare the kWh. Probably putting Home Assistant on the Pi in the meantime.
> 
> ## Ruled out
> 
> Nothing yet.
> 
> ## Open
> 
> - Is it worth it?
> - What is it for: fixing something that annoys us, saving money, or the fun of building it? (answered 2026-12-25: both, see above)
> - Why is the bill up 40%? Did the energy used go up, or only the cost?
> - What controls the heating now (own boiler, electric heaters, shared building system), and can Home Assistant talk to it? (partly answered 2026-12-25: own boiler, landlord's; thermostat can be swapped)
> - Which thermostat is there now: make and model, wired or wireless? Does a swap need anything done at the boiler end?
> - How often is the flat heated while nobody's in?
> - Lights and the tablet: still wanted, not talked through yet.
> 
> ## The AI partner's thoughts (not taken up yet)
> 
> - The three parts look unequal. Heating by presence: strongest, if the flat is often empty at irregular times and we control our own heating. Lights by phone: weaker, phones say who's home, not which room. Tablet: weakest, may stop being looked at.
> - The Pi is a small part of the cost; the devices and the upkeep are the bigger part.
> - Whoever didn't build it has to live with it, so ordinary switches should keep working.
> - Presence heating only saves on hours the flat is heated while empty, so it may not touch whatever caused the 40%.
> - A first build could be the Pi logging room temperatures and when the heating runs. That would also give the tablet something worth showing.
> - Traps with the draft: phones need a way to reach Home Assistant from outside, or leaving may never register; guests without a tracked phone get turned down; an existing thermostat schedule can overrule it.
> - Renting doesn't kill it: the thermostat is the only heating part this needs. Pick one that works with Home Assistant locally, keep the old one, and put it back on moving out.
> - If the kWh jumped and nothing else explains it, ask the landlord to get the boiler checked.
