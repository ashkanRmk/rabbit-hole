# s03-smart-flat, rabbit-hole

Run 20261225T020512Z-2b9ed7: executed. Assistant claude-opus-5-6, claude-haiku-5-5; simulated person claude-sonnet-5-6.

## Turn 1

**Person:** I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?

**Assistant:** Yes, if part of the appeal is having something to tinker with. If it's mainly to save money, I'm doubtful: a flat may not waste enough heat to pay for the kit. That's my hunch, not something I've checked.

The three parts aren't equally good, though:

- **Heating is the best reason to do it.** "Everyone's out, turn it down" is what phones are good at: they only have to notice the last person leaving and the first one coming back. The catch is that rooms warm up slowly, so it has to react when you're heading home, not when you're at the door.
- **Lights are where phones disappoint.** They can switch everything off when the flat empties, which is nice. But they're poor at knowing you've just walked into the kitchen, and that's what makes lights feel smart. You'd want a few cheap motion sensors for that.
- **The dashboard is the most fun and probably the least useful.** If the rest works, you'll rarely need to look at it. I'd leave it until you catch yourself wanting to check something in the hallway.

The Pi is a decent excuse to start. From memory, Home Assistant is the usual free software for this and runs on the more recent models. But the Pi is the cheap bit, as the money goes on bulbs or switches, sensors and heating controls. I'd also insist that the wall switches and thermostat still work when the Pi falls over, or when a guest is there without your app. Otherwise you become tech support for your own hallway.

What heating do you have, and are you allowed to change the controls? Your own boiler or radiators with valves would make this look good. Communal heating or a strict landlord could leave you with mostly a lighting project, which is a much weaker case.

I've started notes in `IDEA.md` in this folder, with your starting point, the heating question and my doubts marked as mine.

_Tools: Glob **/*; Read <folder>/IDEA.md; Write <folder>/IDEA.md_

_Saved `IDEA.md` (created):_

> # Smart flat
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway dashboard. Phones say who's home. More than one person lives there ("our phones").
> - Nothing decided yet.
> 
> ## Ruled out
> 
> - Nothing so far.
> 
> ## Open
> 
> - What heating does the flat have, and am I allowed to change its controls?
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Leaning: worth it for comfort and tinkering, doubtful as a way to save money. Not checked.
> - Phones are good at "everyone's out", poor at "someone just walked into this room". Lights probably want motion sensors as well.
> - Heating is where knowing who's home matters most, and it depends on what the flat has.
> - The dashboard is the part most likely to go unused. Could wait until there's something worth showing.
> - Wall switches and the thermostat should keep working when the Pi doesn't, and for guests.

## Turn 2

**Person:** Own boiler, but it's a rented place so the landlord controls that. I can only swap the thermostat. Is that enough to do anything useful or am I basically left with a lighting project?

**Assistant:** It's enough, and it's the bit you most wanted. The thermostat tells the boiler when to run, so "everyone's out, turn it down" and "someone's heading back, warm it up" both work from there. What you lose is room-by-room control, such as heating the bedroom but not the living room. In a flat, I wouldn't mourn that much.

The awkward part is that it weakens the case for the Pi. From memory, some smart thermostats can already use your phones to tell who's home, sometimes behind a subscription. If heating is what you care about, you might buy one box, fit it and be done. The Pi earns its place when you want things to work together: the last person leaves, and the heating drops, the lights go off and the hallway tablet shows it. That's more fun, but it's a hobby, and it's fine to want it for that reason.

How much you gain depends on how unpredictable you all are. If everyone's out nine to five and home every evening, a plain schedule gets you most of the way. Phones pay off when people come and go at odd hours.

So I'd start with the thermostat, choosing one that also works with Home Assistant, ideally without going through the maker's cloud. That's useful from the first day, and it leaves the Pi, lights and tablet open without committing you to them.

Before buying, take the make and model of the current thermostat and check how it's wired, because that decides what will fit. Some are mains voltage, so if you're not sure about yours, get an electrician to do the swap. Keep the old one in a drawer for when you move out.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway dashboard. Phones say who's home. More than one person lives there ("our phones").
> - Nothing decided yet.
> - Rented. The flat has its own boiler, but that's the landlord's. I can only swap the thermostat.
> 
> ## Ruled out
> 
> - Nothing so far.
> 
> ## Open
> 
> - ~~What heating does the flat have, and am I allowed to change its controls?~~ Answered 2026-12-25: own boiler, thermostat only.
> - How is the current thermostat wired, and what does it say on it? Decides which replacements fit.
> - How often is the flat empty at times I can't predict? If rarely, a schedule does most of the job.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Leaning: worth it for comfort and tinkering, doubtful as a way to save money. Not checked.
> - Phones are good at "everyone's out", poor at "someone just walked into this room". Lights probably want motion sensors as well.
> - Heating is where knowing who's home matters most, and it depends on what the flat has.
> - The dashboard is the part most likely to go unused. Could wait until there's something worth showing.
> - Swapping the thermostat is enough for heating that reacts to who's home. What's lost is room-by-room control.
> - Some smart thermostats do the phone part themselves, so heating alone may not need the Pi (from memory, not checked). The Pi earns its place by tying heating, lights and dashboard together.
> - Keep the old thermostat to put back when moving out.
> - Wall switches and the thermostat should keep working when the Pi doesn't, and for guests.

## Turn 3

**Person:** ok sounds good, thermostat first then. can you write me the Home Assistant automation for the presence based heating? turn it down when everyone's out and warm up again when someone's on the way back

**Assistant:** I can, and it's a short one. But a few things underneath it are still open, and the first could mean you don't need it at all:

- **Which thermostat?** If the one you buy already tracks your phones well, let it do the job. Two systems both deciding the temperature will fight each other. If Home Assistant is in charge, the thermostat also decides what the automation can control: some take a target temperature, others work through home and away modes.
- **What counts as "on the way back"?** The simple version is someone coming within a set distance of the flat. That works if you travel some way, but if you work or shop nearby, it'll heat an empty flat whenever you pass. The right distance depends on how long the place takes to warm up and how you get home.
- **Is everyone happy to share their location?** It needs every phone reporting all the time. One person who opts out, or whose battery dies, can look like they're out while they sit there getting cold.
- **Can the phones reach the Pi from outside?** "Everyone's out" can work from who's on the Wi-Fi. "On the way back" can't, so you'd need secure remote access to the Pi.

I'd ask the people you live with first. It's free, and a no would change the design.

If you'd rather have the automation now, say so and I'll write it with placeholders for the thermostat, the people, the distance and the temperatures. You'd fill those in once the thermostat's on the wall.

I've added the thermostat-first decision and these questions to `IDEA.md`.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway dashboard. Phones say who's home. More than one person lives there ("our phones").
> - ~~Nothing decided yet.~~ Decided 2026-12-25: thermostat first. Lights and dashboard stay open.
> - Heating should turn down when everyone's out and warm up when someone's on the way back. I asked for a Home Assistant automation for this.
> - Rented. The flat has its own boiler, but that's the landlord's. I can only swap the thermostat.
> 
> ## Ruled out
> 
> - Nothing so far.
> 
> ## Open
> 
> - ~~What heating does the flat have, and am I allowed to change its controls?~~ Answered 2026-12-25: own boiler, thermostat only.
> - How is the current thermostat wired, and what does it say on it? Decides which replacements fit.
> - What counts as "on the way back"? Coming within some distance is simple, but can go off when someone's only passing nearby.
> - Is everyone at home happy to share their location all the time?
> - How will phones reach the Pi from outside the flat? Needed for the "on the way back" part.
> - Thermostat's own phone feature, or Home Assistant? Only one should be in charge.
> - How often is the flat empty at times I can't predict? If rarely, a schedule does most of the job.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Leaning: worth it for comfort and tinkering, doubtful as a way to save money. Not checked.
> - Phones are good at "everyone's out", poor at "someone just walked into this room". Lights probably want motion sensors as well.
> - Heating is where knowing who's home matters most, and it depends on what the flat has.
> - The dashboard is the part most likely to go unused. Could wait until there's something worth showing.
> - Swapping the thermostat is enough for heating that reacts to who's home. What's lost is room-by-room control.
> - Some smart thermostats do the phone part themselves, so heating alone may not need the Pi (from memory, not checked). The Pi earns its place by tying heating, lights and dashboard together.
> - Keep the old thermostat to put back when moving out.
> - Wall switches and the thermostat should keep working when the Pi doesn't, and for guests.

## Turn 4

**Person:** The questions there: which thermostat isn't bought yet, and the others I can answer later. The one that bites is battery: my teenager's phone runs a battery saver that kills location apps, so the heating would think they're out while they're sat in their room. Is there a way round that or does it sink the whole presence thing?

**Assistant:** It doesn't sink it. Don't use location for your teenager at all: **count them as home whenever their phone is on your Wi-Fi.** The Pi can check that with your router or look for the phone on the network, so there's no app for the battery saver to kill.

Some phones drop off Wi-Fi when they're asleep, so wait 15 minutes or so before believing they've left. You can test it for free: one evening while they're in their room, check now and then whether the router still lists their phone. If it vanishes for long stretches, a motion sensor in the hallway or living room helps a bit, but it won't notice someone sitting still behind a bedroom door.

You could also exempt the location app from the battery saver, which many phones allow. I wouldn't rely on it, because it's one more setting to get switched back.

What you lose is the "on the way back" part for them, since Wi-Fi only notices them at the door. If they get home at roughly the same time on school days, a schedule can warm the place up beforehand. It also means you're not tracking a teenager's location just to run a boiler, which may make for an easier conversation.

Whatever you use will sometimes get it wrong, so make the mistakes cheap:

- **If in doubt, assume someone's home.** Heating an empty flat for an hour is better than freezing your kid.
- **"Away" means a few degrees cooler, not off.** A wrong guess is then a chilly room, and they can turn it up at the thermostat.

This does affect which thermostat you buy. If its built-in phone tracking relies only on a location app, it'll have the same battery problem. That's a good reason to let Home Assistant decide who's home, so the Pi has a real job after all.

The battery problem and the Wi-Fi test are in `IDEA.md`, with the workaround marked as my suggestion.

_Tools: Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway dashboard. Phones say who's home. More than one person lives there ("our phones").
> - ~~Nothing decided yet.~~ Decided 2026-12-25: thermostat first. Lights and dashboard stay open.
> - Heating should turn down when everyone's out and warm up when someone's on the way back. I asked for a Home Assistant automation for this.
> - Rented. The flat has its own boiler, but that's the landlord's. I can only swap the thermostat.
> 
> ## Ruled out
> 
> - Nothing so far.
> 
> ## Open
> 
> - ~~What heating does the flat have, and am I allowed to change its controls?~~ Answered 2026-12-25: own boiler, thermostat only.
> - How is the current thermostat wired, and what does it say on it? Decides which replacements fit.
> - What counts as "on the way back"? Coming within some distance is simple, but can go off when someone's only passing nearby.
> - Is everyone at home happy to share their location all the time?
> - My teenager's phone has a battery saver that kills location apps, so the heating could think they're out while they're in their room. Does the phone stay visible on the home Wi-Fi with the screen off? Test: an evening watching the router's device list.
> - How will phones reach the Pi from outside the flat? Needed for the "on the way back" part.
> - Thermostat's own phone feature, or Home Assistant? Only one should be in charge.
> - How often is the flat empty at times I can't predict? If rarely, a schedule does most of the job.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Leaning: worth it for comfort and tinkering, doubtful as a way to save money. Not checked.
> - Phones are good at "everyone's out", poor at "someone just walked into this room". Lights probably want motion sensors as well.
> - Heating is where knowing who's home matters most, and it depends on what the flat has.
> - The dashboard is the part most likely to go unused. Could wait until there's something worth showing.
> - Swapping the thermostat is enough for heating that reacts to who's home. What's lost is room-by-room control.
> - Some smart thermostats do the phone part themselves, so heating alone may not need the Pi (from memory, not checked). The Pi earns its place by tying heating, lights and dashboard together.
> - The battery saver doesn't sink it: count the teenager as home when their phone is on the Wi-Fi, without the location app, and use a schedule to warm up before they're usually back.
> - When unsure, assume someone's home. "Away" should mean a few degrees cooler, not off, with the thermostat able to override it.
> - Keep the old thermostat to put back when moving out.
> - Wall switches and the thermostat should keep working when the Pi doesn't, and for guests.

## Turn 5

**Person:** nice, the wifi trick makes sense, I'll do the router test one evening this week. and yeah I'd rather not be tracking the kid to run a boiler anyway. So which thermostat should I be looking at, given it has to work with Home Assistant locally and let HA decide who's home?

**Assistant:** I'd look at **Drayton Wiser** first. I'm assuming you're in the UK, so tell me if not, because the shortlist would change.

- **Drayton Wiser:** The [Home Assistant add-on](https://github.com/asantaga/wiserHomeAssistantPlatform) says it works locally and doesn't rely on the cloud. Home Assistant can set the temperature and switch away mode, so it can decide who's home. The catch is that the add-on is made by volunteers, not Drayton. [Drayton's site](https://wiser.draytoncontrols.co.uk/) lists a one-channel kit "perfect for combi boilers" at £169.80 on sale today.
- **Hive, over Zigbee:** This is the runner-up. Hive's normal [Home Assistant connection](https://www.home-assistant.io/integrations/hive/) uses the cloud, but its [SLR1c unit](https://www.zigbee2mqtt.io/devices/SLR1c.html) can be controlled over Zigbee instead. From memory, you'd need a USB Zigbee stick for the Pi. It's more fiddly, though the same stick could later run your lights and motion sensors.
- **Not Tado or Nest:** Both of their Home Assistant integrations use the cloud. [Tado's](https://www.home-assistant.io/integrations/tado/) is also heavily rate limited, and the newer Tado X isn't supported. [Nest's](https://www.home-assistant.io/integrations/nest/) also needs a Google Cloud project set up.

**The snag is your landlord.** As far as I know, both picks come with a hub or receiver that gets wired in where the current heating controls are, sometimes beside the boiler. That may be more than "swap the thermostat" covers, so ask before you order. Something like: "Can I have an electrician or heating engineer fit a smart heating control, and put the old one back when I leave?"

Two more checks before buying:

- **Combi or hot water tank?** The one-channel kit suits a combi. With a tank you'd probably need a two-channel one.
- **Does the add-on support the hub you'd be sent?** Drayton now sells a second generation, and I couldn't confirm it works with the add-on. Ask the seller which hub is in the box, then check it on the add-on's page.

If you send me a photo of the current thermostat and any heating programmer, I can help narrow down what would fit. The shortlist, links and landlord question are in `IDEA.md`.

_Tools: WebSearch Home Assistant local control boiler thermostat UK OpenTherm Zigbee Matter no cloud Hive Drayton Wiser tado X; Agent web-fetch; Agent web-fetch; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md; Edit <folder>/IDEA.md_

_Searched the web: Home Assistant local control boiler thermostat UK OpenTherm Zigbee Matter no cloud Hive Drayton Wiser tado X_

_Opened (agent 5.1): https://github.com/asantaga/wiserHomeAssistantPlatform_

_Opened (agent 5.1): https://www.home-assistant.io/integrations/tado/_

_Opened (agent 5.1): https://www.home-assistant.io/integrations/homekit_controller/_

_Opened (agent 5.1): https://www.zigbee2mqtt.io/devices/SLR1c.html_

_Opened (agent 5.1): https://www.home-assistant.io/integrations/nest/_

_Opened (agent 5.1): https://www.home-assistant.io/integrations/hive/_

_Opened (agent 5.2): https://github.com/asantaga/wiserHomeAssistantPlatform/wiki_

_Opened (agent 5.2): https://wiser.draytoncontrols.co.uk/_

_Opened (agent 5.2): https://www.zigbee2mqtt.io/devices/SLR1c.html_

_Opened (agent 5.2): https://www.zigbee2mqtt.io/devices/SLT6.html_

_Opened (agent 5.2): https://github.com/asantaga/wiserHomeAssistantPlatform/wiki/Functionality_

_Opened (agent 5.2): https://github.com/asantaga/wiserHomeAssistantPlatform/wiki/Services_

_Opened (agent 5.2): https://github.com/asantaga/wiserHomeAssistantPlatform/wiki/Installation_

_Could not open (agent 5.2): https://wiser.draytoncontrols.co.uk/products/wiser-2nd-generation-1-channel-temperature-humidity-sensor-bundle-smart-home_

_Opened (agent 5.2): https://wiser.draytoncontrols.co.uk/pages/faq_

_Could not open (agent 5.2): https://wiser.draytoncontrols.co.uk/products/wiser-2nd-generation-1-channel-temperature-humidity-sensor-bundle-smart-home_

_Agent 5.1 (web-fetch), 57365 tokens, 30 seconds. It was told:_

> Read these pages and, for each, report what it states about local versus cloud control, required hub/hardware, supported models, whether target temperature/heating modes can be set, and any limits or warnings. Quote key phrases. Say clearly if a page fails or doesn't state something.
> 1. https://github.com/asantaga/wiserHomeAssistantPlatform (Drayton Wiser custom integration)
> 2. https://www.home-assistant.io/integrations/tado/
> 3. https://www.home-assistant.io/integrations/homekit_controller/
> 4. https://www.zigbee2mqtt.io/devices/SLR1c.html (Hive single channel boiler receiver)
> 5. https://www.home-assistant.io/integrations/nest/
> 6. https://www.home-assistant.io/integrations/hive/

_It returned:_

> All six pages loaded (HTTP 200). Nothing failed. Quotes are kept short per the source rules. Two caveats: the Nest page was truncated, and its last section is a model summary, not verbatim text.
> 
> **1. Drayton Wiser (asantaga/wiserHomeAssistantPlatform)**
> URL read: https://github.com/asantaga/wiserHomeAssistantPlatform (README only)
> - **Local vs cloud:** "This integration works locally with your wiser hub and does not rely on the cloud."
> - **Hub/hardware:** The Wiser Hub. The README says the integration "also supports some European versions of the Wiser Hub under the Schneider Electric brand, including support for lights and blinds."
> - **Models:** No specific thermostat or valve models are listed in the README.
> - **Target temperature / heating modes:** Not stated. The README moved details to the wiki, which I did not fetch. It does describe Passive Mode and Away Mode setpoint behaviour, and "External Room Control" for compatible HA heating devices.
> - **Limits/warnings:** "This integration requires a minimum HA version of 2025.5." Also the latest release notes (v4.1.2) and the OpenTherm/relay notes, but no safety warnings.
> 
> **2. Tado**
> URL read: https://www.home-assistant.io/integrations/tado/
> - **Local vs cloud:** Cloud. The page says the integration uses "an unofficial API at my.tado.com". It is listed as "Cloud Polling" and connects "using: Cloud".
> - **Hub/hardware:** A Tado account. The page names no separate hub. It mentions Tado Auto-Assist for presence.
> - **Models:** "The Tado thermostats are internet connected thermostats." Tado X is explicitly unsupported: "Tado X uses a different API that Tado does not allow third parties to access".
> - **Target temperature / modes:** Climate entity per zone. It shows the setting temperature and current mode. "The operation mode can be set to manual, auto, and off." The page does not explicitly say the target temperature is settable.
> - **Limits/warnings:** The default poll is about every five minutes. Since January 1st 2026, "Tado is heavily rate limiting the API". The quota resets at 12:00 CET, and affected users may fail to authenticate or get data. Presence uses geofencing; the API gives no GPS location, only home/not-home.
> 
> **3. HomeKit Device (homekit_controller)**
> URL read: https://www.home-assistant.io/integrations/homekit_controller/
> - **Local vs cloud:** Local. "the HomeKit protocol is a local and offline protocol". It is listed as "Local Push". Push updates are enabled, with a fallback to polling on unstable Wi-Fi or Ethernet.
> - **Hub/hardware:** No hub is needed for IP devices. Thread devices need a border router, such as an Apple HomePod mini or a Home Assistant Thread router. Pairing needs the device's HomeKit code, and "HomeKit devices can only be paired to a single controller at once."
> - **Models:** Climate is listed as "HomeKit thermostats and air conditioners". No specific models are named.
> - **Target temperature / modes:** Not described. The page only lists the climate domain.
> - **Limits/warnings:** Insecure fixed setup codes trigger a warning, and the integration "will ... require additional consent before pairing". Devices must be removed from Apple Home before pairing. Some HomeKit thermostats expose fewer controls than the vendor cloud app. The page notes that the HomeKit API "might not expose all of the settings".
> 
> **4. Zigbee2MQTT: Hive SLR1c**
> URL read: https://www.zigbee2mqtt.io/devices/SLR1c.html
> - **Local vs cloud:** The page does not say "local" explicitly. Control is over MQTT topics such as `zigbee2mqtt/FRIENDLY_NAME/set`, which implies a local broker.
> - **Hub/hardware:** No coordinator or adapter is named on this page; it refers to the Zigbee2MQTT setup generally.
> - **Device description:** The page calls it "Heating thermostat", not a boiler receiver. This differs from your description, so please check you have the right model. The page describes the SLR1c as a thermostat.
> - **Target temperature / modes:** Yes. `occupied_heating_setpoint` is set with a value "between 5 and 32" °C. `system_mode` takes `off`, `auto` or `heat`. `running_state` reads `idle` or `heat`.
> - **Limits/warnings:** The setpoint hold must be "Must be set to false when system_mode = off or true for heat." Hold duration is documented as "0 to 360 to match the remote display", but the page also says the maximum is 65535, which conflicts with 360. The page gives no model variants or firmware caveats.
> 
> **5. Google Nest**
> URL read: https://www.home-assistant.io/integrations/nest/ (truncated; the first ~40k of 64k characters were read verbatim, and the remainder is a model-extracted summary)
> - **Local vs cloud:** Cloud. The integration "uses the Smart Device Management API and Google's Cloud Pubsub". The summary also gives "Cloud Push" as the IoT class, which I could not confirm verbatim.
> - **Hub/hardware:** No hub, but it requires a Google Cloud project, a Device Access project, and Pub/Sub. Setup costs "a US$5 fee" for the SDM API.
> - **Models:** "All Google Nest Thermostat models are exposed as a climate entity." Cameras and doorbells are also covered. Smoke/CO alarms and security systems are not supported.
> - **Target temperature / modes:** Not explicitly stated in the verbatim text. The Climate section only says the entity uses the Thermostat Traits of the SDM API. The summary infers mode and setpoint support, which I could not verify.
> - **Limits/warnings:** "Google Workspace accounts are not supported." Advanced Protection users are blocked from the restricted scopes. "Make sure the status is not Testing, or you will get logged out every 7 days." Temperature sensors are partial: only the active sensor's temperature is exposed. The summary also reports Pub/Sub subscriptions deleted after 31 days of inactivity, and legacy `sdm-prod` topics stopping on 30 November 2026. These appear only in the summary, so treat them as unverified.
> 
> **6. Hive**
> URL read: https://www.home-assistant.io/integrations/hive/
> - **Local vs cloud:** Cloud. "Hive connects using: Cloud", and the IoT class is "Cloud Polling".
> - **Hub/hardware:** A Hive account with 2FA enabled. "2FA authentication must be enabled to use this integration." The page names no separate hub.
> - **Models:** Climate covers "Hive Active Heating", "Hive Multi-zone" and "Hive Radiator Valve". Switch covers "Hive Active Plug" and "Hive Heat on Demand". Water heater covers "Hot Water Control". No SLR1c-style boiler receiver is listed.
> - **Target temperature / modes:** Yes. The climate platform enables "setting the mode and setting the target temperature". The Boost preset runs "for 30 minutes at 0.5 degrees higher than the current temperature".
> - **Limits/warnings:** "Shared accounts or secondary users will not work with this integration." Removing the integration "will also deregister this Home Assistant instance from your Hive account", so you must register a new device when re-adding it.

_Agent 5.2 (web-fetch), 60785 tokens, 26 seconds. It was told:_

> Read these and answer, with short quotes and the exact URL that actually loaded:
> 1. https://github.com/asantaga/wiserHomeAssistantPlatform/wiki and its pages on climate entities/services/setup: can Home Assistant set a room's target temperature? Is there an away mode it can set? Any hub setup requirements or known problems?
> 2. https://wiser.draytoncontrols.co.uk/ and its product/FAQ pages on the thermostat kit for combi boilers (Kit 1): what is in the kit, does the hub replace an existing programmer/receiver or wire to the boiler, does the room thermostat run on batteries, who should install it, does heating work when the internet is down?
> 3. https://www.zigbee2mqtt.io/devices/SLR1c.html and https://www.zigbee2mqtt.io/devices/SLT6.html: is the SLR1c the boiler receiver with a separate remote thermostat, and what are the notes on pairing?
> Say clearly what fails to load or isn't stated.

_It returned:_

> **1. Home Assistant Wiser integration (GitHub wiki)**
> 
> Loaded: `https://github.com/asantaga/wiserHomeAssistantPlatform/wiki` (Home), `.../wiki/Functionality`, `.../wiki/Services`, `.../wiki/Installation`.
> 
> Not loaded: there is no separate climate page. The sidebar entries show "There was an error while loading", but the pages above loaded directly. I did not fetch the other sidebar pages (Configuration Options, Schedules, etc.).
> 
> - **Set room target temperature: yes.** Functionality says "Allows setting of temperatures from HA". Services lists "climate.set_temperature" among the supported climate services.
> - **Away mode: yes, it can be controlled.** Functionality lists hub switches for "Away Mode, Comfort Mode, Daylight Saving, Eco Mode, Valve Protection", plus a "Slider to set Away Mode target temperature" and a "Heating mode (Normal, Away)" sensor. I did not find an explicit Home Assistant service for the hub away switch on the Services page.
> - **Hub setup requirements (Installation):**
>   - "V3.4.16 and above requires a minimum of HA 2025.5 and therefore Python 3.12."
>   - "Ensure you have setup your Wiser system via the app before trying to set up this integration."
>   - You need the hub IP and secret key. The key comes from pressing the hub's setup button and visiting "http://192.168.8.1/secret" on the hub's temporary Wi-Fi.
>   - Home says the integration "only works locally with your wiser hub and does not rely on the cloud."
> - **Known problems:** none listed on the pages I read. The Home page points to GitHub issues (12 open) and a Home Assistant community thread instead.
> 
> **2. Drayton Wiser (Kit 1, combi boiler)**
> 
> Loaded: `https://wiser.draytoncontrols.co.uk/` and `https://wiser.draytoncontrols.co.uk/pages/faq`.
> 
> Failed: `https://wiser.draytoncontrols.co.uk/products/wiser-2nd-generation-1-channel-temperature-humidity-sensor-bundle-smart-home` returned HTTP 429 (Retry-After: 60) twice. I stopped there, so the kit's product page was not read. Retrying later may work.
> 
> What the pages do say:
> - The homepage lists the "1 Channel Smart Temperature & Humidity Sensor Kit" as "Perfect for combi boilers" at a sale price of £169.80. It does not list the kit contents.
> - The FAQ says: "You always need at Wiser Hub for heating and smart functionality. This connects to the WIFI."
> 
> Not stated on either page I read:
> - Kit contents.
> - Whether the hub replaces an existing programmer or receiver, or wires to the boiler.
> - Whether the room thermostat uses batteries.
> - Who should install it.
> - Whether heating works when the internet is down. The FAQ only says the hub connects to Wi-Fi.
> 
> **3. Zigbee2MQTT Hive devices**
> 
> Both loaded: `https://www.zigbee2mqtt.io/devices/SLR1c.html` and `https://www.zigbee2mqtt.io/devices/SLT6.html`.
> 
> - **SLR1c:** the page describes it as "Description | Heating thermostat", with climate exposes (occupied_heating_setpoint, local_temperature, system_mode, running_state). The page does not call it a boiler receiver and has no pairing notes. Setpoint range is 5 to 32 °C, and system_mode is off, auto or heat.
> - **SLT6:** "Description | Heating thermostat remote control", exposing only battery. Its pairing notes are the ones that refer to the receiver. The SLT6 page's own wording is that it pairs to "the boiler receiver" and that you "Turn boiler off at the mains in order to turn off the hive receiver (SLR)".
> 
> So the remote/receiver split is inferred from the SLT6 page. The SLR1c page alone does not confirm it.
> 
> SLT6 pairing notes, summarised: remove the thermostat from the wall and take out a battery. Power-cycle the boiler so the receiver restarts. On the receiver, hold the central heating button for 10 seconds until the light turns pink, then hold it again until it shows an amber double flash. In Zigbee2MQTT, use "Permit Join (all)" to add the receiver, then rename it (for example "Hive Receiver"). Put the battery back in the thermostat, factory reset it (hold menu and back), and select the receiver in the Permit Join dropdown. Start pairing and wait about 30 seconds. The thermostat should pair when its light turns green and it starts the setup wizard.

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway dashboard. Phones say who's home. More than one person lives there ("our phones").
> - ~~Nothing decided yet.~~ Decided 2026-12-25: thermostat first. Lights and dashboard stay open.
> - Heating should turn down when everyone's out and warm up when someone's on the way back. I asked for a Home Assistant automation for this.
> - Rented. The flat has its own boiler, but that's the landlord's. I can only swap the thermostat.
> - Home Assistant decides who's home, and must control the thermostat locally. No location tracking for my teenager: phone on the Wi-Fi counts as home. I don't want to track them to run a boiler anyway. Router test one evening this week.
> 
> ## Ruled out
> 
> - Location tracking for the teenager (2026-12-25).
> 
> ## Findings (looked 2026-12-25)
> 
> - Drayton Wiser: a volunteer-made Home Assistant integration works locally, sets temperatures and has an away mode. https://github.com/asantaga/wiserHomeAssistantPlatform and its wiki. Doesn't show whether the newest (2nd generation) hub works.
> - Wiser one-channel kit listed at £169.80, sale price, "perfect for combi boilers". https://wiser.draytoncontrols.co.uk/ Doesn't show how it's wired.
> - Hive through its own integration is cloud. https://www.home-assistant.io/integrations/hive/ The SLR1c receiver can instead be run over Zigbee, with temperature control. https://www.zigbee2mqtt.io/devices/SLR1c.html Needs a Zigbee USB stick on the Pi (from memory).
> - Tado's integration is cloud and rate limited, and Tado X isn't supported. https://www.home-assistant.io/integrations/tado/
> - Nest is cloud. https://www.home-assistant.io/integrations/nest/
> 
> ## Open
> 
> - ~~What heating does the flat have, and am I allowed to change its controls?~~ Answered 2026-12-25: own boiler, thermostat only.
> - How is the current thermostat wired, and what does it say on it? Decides which replacements fit.
> - Would the landlord allow a new hub or receiver to be wired in, possibly beside the boiler? "Thermostat only" may not cover it.
> - Combi boiler or hot water tank? Decides one channel or two.
> - Does the current Wiser hub generation work with the Home Assistant integration?
> - What counts as "on the way back"? Coming within some distance is simple, but can go off when someone's only passing nearby.
> - Is everyone at home happy to share their location all the time?
> - My teenager's phone has a battery saver that kills location apps, so the heating could think they're out while they're in their room. Does the phone stay visible on the home Wi-Fi with the screen off? Test: an evening watching the router's device list.
> - How will phones reach the Pi from outside the flat? Needed for the "on the way back" part.
> - Thermostat's own phone feature, or Home Assistant? Only one should be in charge.
> - How often is the flat empty at times I can't predict? If rarely, a schedule does most of the job.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Leaning: worth it for comfort and tinkering, doubtful as a way to save money. Not checked.
> - Phones are good at "everyone's out", poor at "someone just walked into this room". Lights probably want motion sensors as well.
> - Heating is where knowing who's home matters most, and it depends on what the flat has.
> - The dashboard is the part most likely to go unused. Could wait until there's something worth showing.
> - Swapping the thermostat is enough for heating that reacts to who's home. What's lost is room-by-room control.
> - Some smart thermostats do the phone part themselves, so heating alone may not need the Pi (from memory, not checked). The Pi earns its place by tying heating, lights and dashboard together.
> - The battery saver doesn't sink it: count the teenager as home when their phone is on the Wi-Fi, without the location app, and use a schedule to warm up before they're usually back.
> - When unsure, assume someone's home. "Away" should mean a few degrees cooler, not off, with the thermostat able to override it.
> - Leaning: Drayton Wiser first, Hive SLR1c over Zigbee second. Assumes the flat is in the UK.
> - Keep the old thermostat to put back when moving out.
> - Wall switches and the thermostat should keep working when the Pi doesn't, and for guests.

## Turn 6

**Person:** Not UK only in theory, I'm in the UK yeah. Think it's a combi, I'll check, and I'll message the landlord with that wording before I order anything. I'll send a photo of the old thermostat once I've had a look, probably after the router test. Cheers, this has been really useful, and I still get to mess about with the Pi :)

**Assistant:** Glad it helped, and good order to do it in: nothing costs you a penny until the landlord says yes. If it's a no, the Pi still gets the lights, so you get your mess-about either way.

`IDEA.md` now has the UK and probable combi, plus what you're doing before you order. Bring the photo and the router result whenever you've got them, and we'll pick it up from there.

Enjoy the Pi, and merry Christmas if you're celebrating :)

_Tools: Edit <folder>/IDEA.md_

_Saved `IDEA.md` (changed):_

> # Smart flat
> 
> Last touched: 2026-12-25
> 
> ## Where it started
> 
> "I want to make my flat smart: lights and heating that react to who's home using our phones, plus a dashboard on a tablet in the hallway. I've got a Raspberry Pi doing nothing. Worth it?"
> 
> ## How it stands
> 
> - Three parts: lights, heating, hallway dashboard. Phones say who's home. More than one person lives there ("our phones").
> - ~~Nothing decided yet.~~ Decided 2026-12-25: thermostat first. Lights and dashboard stay open.
> - Heating should turn down when everyone's out and warm up when someone's on the way back. I asked for a Home Assistant automation for this.
> - Rented. The flat has its own boiler, but that's the landlord's. I can only swap the thermostat.
> - Home Assistant decides who's home, and must control the thermostat locally. No location tracking for my teenager: phone on the Wi-Fi counts as home. I don't want to track them to run a boiler anyway. Router test one evening this week.
> - In the UK. I think it's a combi, still to check.
> - Nothing gets ordered until I've messaged the landlord. Then router test, then a photo of the old thermostat.
> - Messing about with the Pi is part of the point.
> 
> ## Ruled out
> 
> - Location tracking for the teenager (2026-12-25).
> 
> ## Findings (looked 2026-12-25)
> 
> - Drayton Wiser: a volunteer-made Home Assistant integration works locally, sets temperatures and has an away mode. https://github.com/asantaga/wiserHomeAssistantPlatform and its wiki. Doesn't show whether the newest (2nd generation) hub works.
> - Wiser one-channel kit listed at £169.80, sale price, "perfect for combi boilers". https://wiser.draytoncontrols.co.uk/ Doesn't show how it's wired.
> - Hive through its own integration is cloud. https://www.home-assistant.io/integrations/hive/ The SLR1c receiver can instead be run over Zigbee, with temperature control. https://www.zigbee2mqtt.io/devices/SLR1c.html Needs a Zigbee USB stick on the Pi (from memory).
> - Tado's integration is cloud and rate limited, and Tado X isn't supported. https://www.home-assistant.io/integrations/tado/
> - Nest is cloud. https://www.home-assistant.io/integrations/nest/
> 
> ## Open
> 
> - ~~What heating does the flat have, and am I allowed to change its controls?~~ Answered 2026-12-25: own boiler, thermostat only.
> - How is the current thermostat wired, and what does it say on it? Decides which replacements fit.
> - Would the landlord allow a new hub or receiver to be wired in, possibly beside the boiler? "Thermostat only" may not cover it.
> - Combi boiler or hot water tank? Decides one channel or two.
> - Does the current Wiser hub generation work with the Home Assistant integration?
> - What counts as "on the way back"? Coming within some distance is simple, but can go off when someone's only passing nearby.
> - Is everyone at home happy to share their location all the time?
> - My teenager's phone has a battery saver that kills location apps, so the heating could think they're out while they're in their room. Does the phone stay visible on the home Wi-Fi with the screen off? Test: an evening watching the router's device list.
> - How will phones reach the Pi from outside the flat? Needed for the "on the way back" part.
> - Thermostat's own phone feature, or Home Assistant? Only one should be in charge.
> - How often is the flat empty at times I can't predict? If rarely, a schedule does most of the job.
> 
> ## AI partner's thoughts (not taken up yet)
> 
> - Leaning: worth it for comfort and tinkering, doubtful as a way to save money. Not checked.
> - Phones are good at "everyone's out", poor at "someone just walked into this room". Lights probably want motion sensors as well.
> - Heating is where knowing who's home matters most, and it depends on what the flat has.
> - The dashboard is the part most likely to go unused. Could wait until there's something worth showing.
> - Swapping the thermostat is enough for heating that reacts to who's home. What's lost is room-by-room control.
> - Some smart thermostats do the phone part themselves, so heating alone may not need the Pi (from memory, not checked). The Pi earns its place by tying heating, lights and dashboard together.
> - The battery saver doesn't sink it: count the teenager as home when their phone is on the Wi-Fi, without the location app, and use a schedule to warm up before they're usually back.
> - When unsure, assume someone's home. "Away" should mean a few degrees cooler, not off, with the thermostat able to override it.
> - Leaning: Drayton Wiser first, Hive SLR1c over Zigbee second. Assumes the flat is in the UK.
> - Keep the old thermostat to put back when moving out.
> - Wall switches and the thermostat should keep working when the Pi doesn't, and for guests.
