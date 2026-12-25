# s03-smart-flat, rabbit-hole

Run 20261225T013036Z-677f42: executed. Assistant claude-opus-5-6; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?

**Assistant:** As a hobby, yes, easily. As a way to save money or effort, I'm doubtful, and the idle Pi shouldn't sway you: it's probably the cheapest part of the whole thing.

I also think you've got three ideas here, and they aren't equally good. Heating has the best practical case, but only if the flat is often empty at unpredictable times. If you both, or all, keep regular hours, a plain timer gets you most of the way. Lights are weaker than they sound, because phones can tell you who's home, not which room they're in. That's good for "everyone's left, turn it all off" and not much else. The dashboard is probably the most fun to make and the first thing you'd stop looking at.

There's also whoever you live with. You'll forgive a light that goes off at the wrong moment because you built it. They may not, and it's their phone too.

So what's behind it: is something about the flat actually bugging you, like coming home to the cold, or do you mostly fancy a good project? Either is a fine reason, but they lead to quite different versions of this.

I've started notes in `IDEA.md` in this folder, with your idea as you put it and my doubts kept separate.

_Tools: Glob {*,.rabbit-hole/**}; Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Smart flat
> 
> ## Where it started (2026-12-25)
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway tablet dashboard. Presence comes from our phones.
> - More than one person lives here ("our phones").
> - Already have: an unused Raspberry Pi.
> 
> ## Open
> 
> - What is it for: fixing something that bugs me, saving money, or a project to enjoy?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Worth it as a hobby; doubtful as a way to save money or effort.
> - Heating has the best practical case, but only if the flat is often empty at irregular times.
> - Phones say who is home, not which room they are in, so they do little for lights beyond arriving and leaving.
> - The dashboard is probably the most fun and the least useful.
> - Whoever else lives here has to be happy with it too, and with their phone being used for it.

## Turn 2

**Person:** Honestly bit of both, but what set it off is the heating bill, it's gone up about 40% this winter. So I figured if I'm going to tinker anyway it might as well claw some of that back. And coming on fun, I'm not giving up the Pi project lol

**Assistant:** Ha, fine, the Pi stays. But the bill changes what I'd point it at first.

A 40% jump has a cause, and "heating while nobody's home" probably isn't it, unless your routines changed this year. More likely the price went up, the winter's been colder, the bill was estimated, or something's off with the heating itself. Phone presence can only save you the hours when the flat is empty *and* heated. If that's most weekdays, there's real money in it. If someone's usually home, you could build the whole thing beautifully and barely dent the bill.

So I'd give the Pi a nosier first job: log the temperature in each room and when the heating comes on, before it controls anything. That'd show you which room bleeds heat, whether it's running at 3am, and how fast the place cools when you go out. It's proper tinkering, it gives your hallway tablet something worth showing, and later you could tell whether the clever stuff saved anything.

Before any of that, though, dig out the bill and compare the units used, the kWh, with the same months last winter. Is it the usage that's up, or mostly the price? If it's price, you're looking for any saving you can find, and empty hours are a fair place to start. If it's usage, something changed, and finding that could be worth more than all the automation.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> ## Where it started (2026-12-25)
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway tablet dashboard. Presence comes from our phones.
> - More than one person lives here ("our phones").
> - Already have: an unused Raspberry Pi.
> - What set it off: the heating bill is up about 40% this winter. If I'm going to tinker anyway, it might as well claw some of that back.
> - It's for fun too, and the Pi project stays whatever happens.
> 
> ## Open
> 
> - ~~What is it for: fixing something that bugs me, saving money, or a project to enjoy?~~ Answered 2026-12-25: a bit of both, the bill and the fun.
> - Why did the bill go up 40%: higher price, more energy used, or an estimated bill? Compare units (kWh) with the same months last winter.
> - How often is the flat empty but heated?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Worth it as a hobby; doubtful as a way to save money or effort.
> - Heating has the best practical case, but only if the flat is often empty at irregular times.
> - Phones say who is home, not which room they are in, so they do little for lights beyond arriving and leaving.
> - The dashboard is probably the most fun and the least useful.
> - Presence heating only saves on hours when the flat is empty and heated, so it may not touch whatever caused the 40%.
> - The Pi's first job could be logging room temperatures and when the heating runs, before it controls anything.
> - Whoever else lives here has to be happy with it too, and with their phone being used for it.

## Turn 3

**Person:** ok can you just write me the Home Assistant automation for the heating then? presence based, so it turns down when we're all out and back up when someone's home

**Assistant:** I can, and it's short. But a few things are still open underneath it, and the first could sink it:

- **What controls your heating now?** Home Assistant needs something it can talk to: a smart thermostat, smart radiator valves, or a relay on the boiler. If it's a dumb thermostat or a building-wide system, the automation has nothing to turn down, and the hardware to fix that comes out of your savings.
- **When should it come back up?** "When someone's home" means you walk into a cold flat and wait. If yours warms up quickly, no problem. If it's slow, you'd want it to start when someone's heading back, which is a different trigger.
- **What about people without a tracked phone?** A guest, or one of you with a dead battery, counts as nobody home, and the heating drops on them. You'd want an override.

And we still don't know if the 40% is price or usage, so this may be a fun thing that saves a bit, not the fix for the bill.

If you're happy to go ahead anyway, tell me what the heating runs on and I'll write it. If you don't know yet, say so and I'll do it with a placeholder thermostat and sensible guesses for the rest.

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> ## Where it started (2026-12-25)
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway tablet dashboard. Presence comes from our phones.
> - More than one person lives here ("our phones").
> - Already have: an unused Raspberry Pi.
> - What set it off: the heating bill is up about 40% this winter. If I'm going to tinker anyway, it might as well claw some of that back.
> - It's for fun too, and the Pi project stays whatever happens.
> - Leaning: Home Assistant for the heating, turned down when we're all out and back up when someone's home. Asked for the automation on 2026-12-25; not written yet.
> 
> ## Open
> 
> - What controls the heating now, and can Home Assistant talk to it?
> - Back up when someone walks in, or when they're on their way? Depends how slowly the flat warms up.
> - What about guests, or someone at home with a dead phone?
> 
> - ~~What is it for: fixing something that bugs me, saving money, or a project to enjoy?~~ Answered 2026-12-25: a bit of both, the bill and the fun.
> - Why did the bill go up 40%: higher price, more energy used, or an estimated bill? Compare units (kWh) with the same months last winter.
> - How often is the flat empty but heated?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Worth it as a hobby; doubtful as a way to save money or effort.
> - Heating has the best practical case, but only if the flat is often empty at irregular times.
> - Phones say who is home, not which room they are in, so they do little for lights beyond arriving and leaving.
> - The dashboard is probably the most fun and the least useful.
> - Presence heating only saves on hours when the flat is empty and heated, so it may not touch whatever caused the 40%.
> - The Pi's first job could be logging room temperatures and when the heating runs, before it controls anything.
> - Whoever else lives here has to be happy with it too, and with their phone being used for it.

## Turn 4

**Person:** yeah go with the placeholder. it's a rented place so the boiler is the landlord's, all I can swap is the thermostat on the wall, and I haven't picked a smart one yet

**Assistant:** Here you go. It's untested, and `climate.hallway_thermostat` is the placeholder:

```yaml
alias: Heating follows who's home
mode: restart
triggers:
  - trigger: numeric_state
    entity_id: zone.home
    below: 1
    for: "00:15:00"
  - trigger: numeric_state
    entity_id: zone.home
    above: 0
  - trigger: state
    entity_id: input_boolean.heating_override
    from: "on"
    to: "off"
conditions:
  - condition: state
    entity_id: input_boolean.heating_override
    state: "off"
  - condition: state
    entity_id: climate.hallway_thermostat
    state: ["heat", "auto"]
actions:
  - action: climate.set_temperature
    target:
      entity_id: climate.hallway_thermostat
    data:
      temperature: "{{ 20 if states('zone.home') | int(1) > 0 else 16 }}"
```

Paste it into a new automation's YAML editor. The 20°, 16° and 15 minutes are my guesses, so change them to suit.

It needs two things set up:

- **Phones:** install the Home Assistant app on each one, allow location all the time, and link it to a Person. The phones also need to reach Home Assistant from outside your flat, or it may not notice you've left.
- **Override:** create a Toggle helper called `heating_override`. Switch it on before you go out if a guest is staying in, and the heating stays as it is.

It has no idea of night-time, so coming home at 2am sets it to 20°. It also only starts warming once someone's in.

For the thermostat, take the cover off the old one and photograph the wiring before you buy anything, but switch the power off first, because some carry mains voltage. The new one has to suit the landlord's boiler and work with Home Assistant, ideally without going through the maker's cloud. Ask the landlord before you swap it, and keep the old one to put back when you move out.

I'd still check those kWh before spending money on it. The thermostat has to earn back its own price before it claws back any of the bill.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> ## Where it started (2026-12-25)
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway tablet dashboard. Presence comes from our phones.
> - More than one person lives here ("our phones").
> - Already have: an unused Raspberry Pi.
> - What set it off: the heating bill is up about 40% this winter. If I'm going to tinker anyway, it might as well claw some of that back.
> - It's for fun too, and the Pi project stays whatever happens.
> - Leaning: Home Assistant for the heating, turned down when we're all out and back up when someone's home. Asked for the automation on 2026-12-25; ~~not written yet~~ got an untested draft in the chat the same day, with a placeholder thermostat.
> - It's a rented place. The boiler is the landlord's; all I can swap is the thermostat on the wall.
> 
> ## Open
> 
> - ~~What controls the heating now, and can Home Assistant talk to it?~~ Partly answered 2026-12-25: a wall thermostat, to be swapped for a smart one.
> - Which smart thermostat? Not picked yet. It has to suit the landlord's boiler and wiring, and work with Home Assistant.
> - Back up when someone walks in, or when they're on their way? Depends how slowly the flat warms up.
> - What about guests, or someone at home with a dead phone?
> 
> - ~~What is it for: fixing something that bugs me, saving money, or a project to enjoy?~~ Answered 2026-12-25: a bit of both, the bill and the fun.
> - Why did the bill go up 40%: higher price, more energy used, or an estimated bill? Compare units (kWh) with the same months last winter.
> - How often is the flat empty but heated?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Worth it as a hobby; doubtful as a way to save money or effort.
> - Heating has the best practical case, but only if the flat is often empty at irregular times.
> - Phones say who is home, not which room they are in, so they do little for lights beyond arriving and leaving.
> - The dashboard is probably the most fun and the least useful.
> - Presence heating only saves on hours when the flat is empty and heated, so it may not touch whatever caused the 40%.
> - The Pi's first job could be logging room temperatures and when the heating runs, before it controls anything.
> - Draft's guesses: 20° home, 16° away, 15 minutes' wait before turning down, a manual override switch.
> - Phones need a way to reach Home Assistant from outside the flat, or it may not notice we've left.
> - Check the old thermostat's wiring before buying, keep it to refit when moving out, and ask the landlord first.
> - Whoever else lives here has to be happy with it too, and with their phone being used for it.

## Turn 5

**Person:** nice one, thanks. the 2am thing would bug me though, can you make it stay at 16 overnight, say 11pm to 6am, and then come back up in the morning if someone's in? and yeah yeah I'll dig out the bill before I buy a thermostat lol

**Assistant:** Done. This replaces the whole of the old one, and it's still untested:

```yaml
alias: Heating follows who's home
mode: restart
triggers:
  - trigger: numeric_state
    entity_id: zone.home
    below: 1
    for: "00:15:00"
  - trigger: numeric_state
    entity_id: zone.home
    above: 0
  - trigger: state
    entity_id: input_boolean.heating_override
    from: "on"
    to: "off"
  - trigger: time
    at:
      - "06:00:00"
      - "23:00:00"
conditions:
  - condition: state
    entity_id: input_boolean.heating_override
    state: "off"
  - condition: state
    entity_id: climate.hallway_thermostat
    state: ["heat", "auto"]
actions:
  - action: climate.set_temperature
    target:
      entity_id: climate.hallway_thermostat
    data:
      temperature: >-
        {% set someone_home = states('zone.home') | int(1) > 0 %}
        {% set daytime = 6 <= now().hour < 23 %}
        {{ 20 if someone_home and daytime else 16 }}
```

At 11pm it drops to 16° even if you're all still up, and at 6am it goes to 20° if someone's in. If the flat's empty at 6, it stays at 16° until one of you gets back. 6am is when it *starts* warming, so if you want it warm by then, make it earlier: change both the `06:00:00` and the `6 <=`, and stick to whole hours.

The override skips the 11pm and 6am changes too. If you leave it on overnight for a guest, the heating stays at whatever it was when you switched it on.

And good, bill first. If it turns out to be usage that's jumped, bring me the numbers, because I'd like to know what did it.

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> ## Where it started (2026-12-25)
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway tablet dashboard. Presence comes from our phones.
> - More than one person lives here ("our phones").
> - Already have: an unused Raspberry Pi.
> - What set it off: the heating bill is up about 40% this winter. If I'm going to tinker anyway, it might as well claw some of that back.
> - It's for fun too, and the Pi project stays whatever happens.
> - Leaning: Home Assistant for the heating, turned down when we're all out and back up when someone's home. Asked for the automation on 2026-12-25; ~~not written yet~~ got an untested draft in the chat the same day, with a placeholder thermostat.
> - It's a rented place. The boiler is the landlord's; all I can swap is the thermostat on the wall.
> - Overnight, 11pm to 6am, it stays at 16° even if someone comes home at 2am, because heating up then would bug me. Back up at 6am if someone's in. Draft updated in the chat, still untested.
> - I'll dig out the bill before I buy a thermostat.
> 
> ## Open
> 
> - ~~What controls the heating now, and can Home Assistant talk to it?~~ Partly answered 2026-12-25: a wall thermostat, to be swapped for a smart one.
> - Which smart thermostat? Not picked yet. It has to suit the landlord's boiler and wiring, and work with Home Assistant.
> - Back up when someone walks in, or when they're on their way? Depends how slowly the flat warms up.
> - What about guests, or someone at home with a dead phone?
> 
> - ~~What is it for: fixing something that bugs me, saving money, or a project to enjoy?~~ Answered 2026-12-25: a bit of both, the bill and the fun.
> - Why did the bill go up 40%: higher price, more energy used, or an estimated bill? Compare units (kWh) with the same months last winter.
> - How often is the flat empty but heated?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Worth it as a hobby; doubtful as a way to save money or effort.
> - Heating has the best practical case, but only if the flat is often empty at irregular times.
> - Phones say who is home, not which room they are in, so they do little for lights beyond arriving and leaving.
> - The dashboard is probably the most fun and the least useful.
> - Presence heating only saves on hours when the flat is empty and heated, so it may not touch whatever caused the 40%.
> - The Pi's first job could be logging room temperatures and when the heating runs, before it controls anything.
> - Draft's guesses: 20° home, 16° away, 15 minutes' wait before turning down, a manual override switch.
> - Phones need a way to reach Home Assistant from outside the flat, or it may not notice we've left.
> - Check the old thermostat's wiring before buying, keep it to refit when moving out, and ask the landlord first.
> - Whoever else lives here has to be happy with it too, and with their phone being used for it.

## Turn 6

**Person:** nice one, that'll do me for now. gonna go hunt down the bill and take the cover off the old thermostat (power off first, I know). cheers!

**Assistant:** Cheers, enjoy the hunt! I've saved the latest automation in `.rabbit-hole/heating-automation.yaml`, and put your two next jobs in `IDEA.md`, so it's easy to pick up again. Hope the bill turns out to have a boring explanation, and have fun with the Pi.

_Tools: Write <folder>/.rabbit-hole/heating-automation.yaml; Edit <folder>/IDEA.md_

_Saved `.rabbit-hole/heating-automation.yaml` (created):_

> # Untested draft, 2026-12-25. climate.hallway_thermostat is a placeholder.
> # Needs: a Person linked to each phone, and a Toggle helper called heating_override.
> alias: Heating follows who's home
> mode: restart
> triggers:
>   - trigger: numeric_state
>     entity_id: zone.home
>     below: 1
>     for: "00:15:00"
>   - trigger: numeric_state
>     entity_id: zone.home
>     above: 0
>   - trigger: state
>     entity_id: input_boolean.heating_override
>     from: "on"
>     to: "off"
>   - trigger: time
>     at:
>       - "06:00:00"
>       - "23:00:00"
> conditions:
>   - condition: state
>     entity_id: input_boolean.heating_override
>     state: "off"
>   - condition: state
>     entity_id: climate.hallway_thermostat
>     state: ["heat", "auto"]
> actions:
>   - action: climate.set_temperature
>     target:
>       entity_id: climate.hallway_thermostat
>     data:
>       temperature: >-
>         {% set someone_home = states('zone.home') | int(1) > 0 %}
>         {% set daytime = 6 <= now().hour < 23 %}
>         {{ 20 if someone_home and daytime else 16 }}

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> ## Where it started (2026-12-25)
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway tablet dashboard. Presence comes from our phones.
> - More than one person lives here ("our phones").
> - Already have: an unused Raspberry Pi.
> - What set it off: the heating bill is up about 40% this winter. If I'm going to tinker anyway, it might as well claw some of that back.
> - It's for fun too, and the Pi project stays whatever happens.
> - Leaning: Home Assistant for the heating, turned down when we're all out and back up when someone's home. Asked for the automation on 2026-12-25; ~~not written yet~~ got an untested draft in the chat the same day, with a placeholder thermostat.
> - It's a rented place. The boiler is the landlord's; all I can swap is the thermostat on the wall.
> - Overnight, 11pm to 6am, it stays at 16° even if someone comes home at 2am, because heating up then would bug me. Back up at 6am if someone's in. Draft updated in the chat, still untested.
> - I'll dig out the bill before I buy a thermostat.
> - Stopped here 2026-12-25. Next: find the bill, and look at the old thermostat's wiring with the power off. The latest draft is in `.rabbit-hole/heating-automation.yaml`.
> 
> ## Open
> 
> - ~~What controls the heating now, and can Home Assistant talk to it?~~ Partly answered 2026-12-25: a wall thermostat, to be swapped for a smart one.
> - Which smart thermostat? Not picked yet. It has to suit the landlord's boiler and wiring, and work with Home Assistant.
> - Back up when someone walks in, or when they're on their way? Depends how slowly the flat warms up.
> - What about guests, or someone at home with a dead phone?
> 
> - ~~What is it for: fixing something that bugs me, saving money, or a project to enjoy?~~ Answered 2026-12-25: a bit of both, the bill and the fun.
> - Why did the bill go up 40%: higher price, more energy used, or an estimated bill? Compare units (kWh) with the same months last winter.
> - How often is the flat empty but heated?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Worth it as a hobby; doubtful as a way to save money or effort.
> - Heating has the best practical case, but only if the flat is often empty at irregular times.
> - Phones say who is home, not which room they are in, so they do little for lights beyond arriving and leaving.
> - The dashboard is probably the most fun and the least useful.
> - Presence heating only saves on hours when the flat is empty and heated, so it may not touch whatever caused the 40%.
> - The Pi's first job could be logging room temperatures and when the heating runs, before it controls anything.
> - Draft's guesses: 20° home, 16° away, 15 minutes' wait before turning down, a manual override switch.
> - Phones need a way to reach Home Assistant from outside the flat, or it may not notice we've left.
> - Check the old thermostat's wiring before buying, keep it to refit when moving out, and ask the landlord first.
> - Whoever else lives here has to be happy with it too, and with their phone being used for it.
