# Volvo Car Card

A Home Assistant dashboard card for Volvo and Polestar cars, made for the
[Volvo C3](https://github.com/BeauGiles/ha-volvo-c3) and [Polestar C3](https://github.com/BeauGiles/ha-polestar-c3)
integrations. It shows the car the way the Volvo and Polestar apps do: the car's own pictures, battery and range,
what's open, charging, climate, warnings and the main controls.

<img src="assets/screenshot-xc40.jpg" alt="Two Volvo layout cards for an XC40: charging from behind with the cable plugged in, and the overhead view with a door and the boot open" width="560">

<img src="assets/screenshot-polestar-2.jpg" alt="Polestar 2 cards: the Polestar layout while charging with Done and Power, and the Volvo layout with a door and a window drawn open in orange" width="560">

**Install:** HACS → Frontend → ⋮ → Custom repositories → `https://github.com/BeauGiles/ha-volvo-card`, category
*Dashboard*. Then add the card and pick your car, in the visual editor or in YAML:

```yaml
type: custom:volvo-car-card
device: lock.xc40_lock   # any entity of the car, or its device id
```

<img src="assets/card-picker.jpg" alt="A new card as it starts out: an XC40, parked and locked, with the app-style header, controls and address" width="280">

## What it does

- **Two layouts.** The Volvo app look (the default) with a control bar and Charge and Climate tiles, or
  `layout: polestar`: the Polestar app's big charge and range, the car from above, and four tiles that each open
  a page (Exterior, Climate, Charge, Location).
- **The car's own pictures** from the integration's Car images sensor, in your car's colour: from the side when
  parked, from behind when plugged in.
- **What's open.** An open door, window, boot, bonnet or sunroof switches to the overhead view with it drawn
  open, built from Volvo's own picture layers. The XC40 adds orange lines for the bonnet and boot, and a Polestar 2
  is drawn with its openings in orange.
- **In use.** While the car is being driven it drives up a road, nose first, with the lane markings sliding past.
- **Charging.** The cable and a charging glow, the charge target, the time left and when it'll be done, the power,
  AC or DC, and when a scheduled charge starts.
- **Climate.** Start and stop, time left, and the Volvo app's heating and cooling animation (`views.climate: app`).
- **Climate timers.** One row per timer the car has, with its time, days and an on/off switch, when the next one
  has the car ready, and an editor to add, change and delete them.
- **Warnings.** Chips for warnings and anything left open too long, and a maintenance banner you can dismiss.
- **Controls.** Lock, climate, and a "…" menu (Flash, honk and more), each asking for a second tap to confirm.
- **Offline.** "Car offline · seen 2 h ago" while the car is offline, so old readings aren't taken for live ones.
- **Your look.** The Volvo app's orange or Polestar orange, or your car's paint colour; the theme's background,
  the paint's, or your own; your own font. Light and dark.
- **Visual editor** for the common settings; everything else stays in YAML.

It also works with Home Assistant's official Volvo integration, as the card it's forked from did; see
[Where this card comes from](#where-this-card-comes-from).

## Set up from the car's device (Volvo C3 and Polestar C3)

With the [Volvo C3](https://github.com/BeauGiles/ha-volvo-c3) or
[Polestar C3](https://github.com/BeauGiles/ha-polestar-c3) integration, name the car and the card finds the rest:

```yaml
type: custom:volvo-car-card
name: XC40
device: lock.xc40_abc123_lock   # any entity of the car, or its device id
header: app
controls: true
```

`device` takes any one of the car's entities (or the device id from **Settings → Devices**). The card then fills in
every setting below from that car's entities, the Car images sensor and the warnings included, matching each by
the integration's own key rather than its entity id. So it keeps working when entity ids differ between installs
or change after a rename. Anything you set under `entities` or `images` still wins, for example to use a
different sensor for one setting, or `warnings: []` to turn the badge off.

## Warnings, charge target and climate time (optional) — added in this fork

These show up by themselves with `device:`; with a hand-written config, set the entities shown.

- **Warnings badge** (`warnings`, a list of `binary_sensor.*` / `update.*` entities). When any of them is on, a
  chip in the top-right corner of the photo names it ("Tyre warning"), or says "2 warnings". Tapping it opens the
  one warning, or lists them all, each opening its own entity. With `device:` the list is: alarm triggered,
  battery thermal event, any door open, bonnet, boot, tyre warning, 12V battery low, brake fluid, engine coolant,
  oil level, washer fluid, light failure, service due, and a software update being available.
- **Charge target.** While plugged in and below it, the battery level reads "69% → 90%" (`target_soc`).
- **When a scheduled charge starts.** While the car waits to charge, the status line and the Charge tile say
  "Starts 23:00" (`charge_schedule_start`, a `time.*` entity; with `charge_schedule`, a `switch.*`, only while the
  schedule is on).
- **AC or DC.** While charging, the status line reads "Charging · DC 48.2 kW" (`charging_type`).
- **Climate time left.** While climate is running, the Climate tile says "Running · 12 min left"
  (`climate_time_left`). While only air purification runs, it says "Purifying" and lights up, as in the
  Polestar app (the Volvo app shows purification separately).
- **Starting climate.** After you start climate, the tile says "Starting…" and the fan button spins until the car
  says it's running (`climate_active`, the Climate active sensor), then "Running". It keeps saying "Starting…" for up
  to 90 seconds after the command comes back, while the car catches up. A start the car never reports running (or
  that's still starting after 3 minutes, or that the integration rejects) shows "Didn't start" on the tile and
  "Climate didn't start" on the warning chip for 15 minutes or until the next tap. Tapping while it's starting
  cancels the start. The card keeps track of this itself, so reloading the page forgets it.
- **Each open door, window and flap.** With the car's own sensor for each (`door_fl` … `door_rr`, `window_fl` …
  `window_rr`, `sunroof`, `tailgate`, `hood`, `fuel_flap`, `charge_port`), a small line above the lock status names
  what's open ("Front left door, front right door open", "All windows open", and "+1" for any more). In the
  Polestar layout, as in the Polestar app, the Exterior tile names an open door, boot or bonnet but stays on
  "Locked" for open windows (they show on the picture), and the Exterior page lists what's open. Something open is
  only a warning, on the warning badge, once it looks left open: a door, the boot or the bonnet open while the car is
  locked, or anything open for 10 minutes (windows and the sunroof included, locked or not, so airing the car out
  doesn't warn). Never while the car is being driven, and never the charge port while the cable is in. The badge
  then names it ("Rear left window open") in place of "Any door open". With Volvo C3's Car images sensor, the picture also switches to the
  overhead view with the open doors, boot and sunroof drawn open and the open windows marked, as in the Volvo app
  (the bonnet and flaps have no picture of their own). On an XC40 or EX40, an open bonnet also switches to the
  overhead view with an accent-coloured line along its front edge, and an open boot gets one along the end of the
  lid. A Polestar 2 has no such layers, so the card draws the open
  doors, windows, boot and bonnet over Polestar's own overhead picture instead, as the Polestar layout does.
  `images.show_openings: false` keeps the usual picture.
- **In use.** While the car is in use (the In use sensor of Volvo C3 or Polestar C3), the car drives up a road, nose
  first, with the lane markings sliding past, like the Polestar app, and the status line says "In use". A Volvo uses
  Volvo C3's overhead picture; a Polestar 2 is drawn from Polestar's. Setting `views.driving` to a picture other than
  `top_view…` or `exterior_top…` shows that picture instead.
- **Which tyre.** The tyre warning names the wheel and its pressure: "Tyre warning · Rear right low (205 kPa)"
  (`tyre_warning`'s per-wheel attributes; Polestar C3's pressure sensors as `tyre_pressure_fl` … `_rr`).
- **Which light.** The light warning names the failed bulbs: "Light warning · Brake light left, Turn indicator front
  right" (the warning sensor's per-light attributes; past two it adds "+2").
- **When the service is due.** The service warning reads "Maintenance due · 12 days · 800 km" (`days_to_service`,
  `distance_to_service`), or "Maintenance overdue" once either has run out. In the Volvo layout it's a banner under the
  button bar, like the Volvo app's; × hides it until the warning changes, and tapping it opens the warning.
- **A failed charging change.** When the car couldn't apply a charging or climate timer change in the last 24
  hours, the badge says "Charging change failed" (`charging_error`).
- **Offline.** While the car is offline, the header says "Car offline · seen 2 h ago" so older readings aren't taken
  for live ones (`online`, Volvo C3's Online or Polestar C3's Available sensor, and `connection` for since when). Not while it's being driven, when it often drops offline: then the
  card shows it in use.
- **Cabin air.** While air purification runs, a chip shows the cabin's PM2.5: "Air 7 µg/m³" (`air_quality`).
- **The car's model** comes from its device (Volvo C3 shows "XC40 (2023)", read as "XC40"), so `model:` is only needed
  to override it. With the Vehicle info sensor turned on (both integrations leave it off), the card also reads the
  tank size (for the fuel %) and the powertrain from it.

## Using [Volvo C3](https://github.com/BeauGiles/ha-volvo-c3) instead of the official Volvo integration

Entity IDs are always config, never code (see [Card config](#card-config) below), so the card works with the
Volvo C3 integration (domain `volvo_au`) by pointing it at that integration's entities. A few things work
differently, and better:

- **Pictures need no setup.** The integration's **Car images** sensor (`sensor.<car>_car_images`) holds every
  picture of your car as built (paint, wheels and trim), re-read once a day. Set `images.car_images` to it and the
  card uses its `exterior_back` and `exterior_side_left` pictures. The links aren't signed or short-lived, and they
  load in the browser straight from Volvo, so there's no template sensor and no `volvo.get_image_url` call.
  To show a different picture, name its attribute under `images.views` (see
  [Picking the pictures](#picking-the-pictures)).
- **The car's own colour.** With `accentColor: car`, the accent is the paint colour the Car images sensor reports.
- **Climate control is a switch, not two buttons.** Point `entities.climatisation` at `switch.<car>_climatization`
  and the card reads and toggles its real state.
- **Fuel level is a sensor.** Cars with an engine have `sensor.<car>_fuel_level` in %; set `entities.fuel_level`
  to it instead of `fuel_amount` + `fuel_tank_capacity_l`. Volvo C3 only makes Fuel level when it knows the
  tank size; `device:` also picks up Fuel amount, so the car is still recognised as petrol, diesel or plug-in
  hybrid without it (the fuel % then needs `fuel_tank_capacity_l`).
- **Engine remote start** (cars with an engine that support it): `button.<car>_engine_remote_start` and
  `_engine_remote_stop`, with `sensor.<car>_engine_remote_start` as `engine_status` (the card treats "starting"
  and "running" as on).

Entity names come from the car's name in Home Assistant (for example `sensor.xc40_abc123_battery`), so check
**Developer Tools → States** for your exact IDs. The mapping:

| card setting | Volvo C3 entity |
|---|---|
| `images.car_images` | `sensor.<car>_car_images` |
| `battery` | `sensor.<car>_battery` |
| `distance_to_empty_battery` | `sensor.<car>_range` |
| `distance_to_empty_tank` | `sensor.<car>_fuel_range` (cars with an engine) |
| `fuel_level` | `sensor.<car>_fuel_level` (cars with an engine) |
| `fuel_amount` | `sensor.<car>_fuel_amount` (cars with an engine; litres) |
| `charging_connection_status` | `sensor.<car>_charger_connection` |
| `charging_status` | `sensor.<car>_charging_status` |
| `charging_time_left` | `sensor.<car>_time_to_full` |
| `charging_power` | `sensor.<car>_charging_power` |
| `lock` | `lock.<car>_lock` |
| `unlock_boot` | `lock.<car>_tailgate_lock` |
| `location` | `device_tracker.<car>_location` |
| `location_address` | `sensor.<car>_location_address` |
| `climatisation` | `switch.<car>_climatization` |
| `air_purification` | `switch.<car>_air_purification` |
| `flash` / `honk` / `honk_flash` | `button.<car>_flash` / `_honk` / `_honk_flash` |
| `start_engine` / `stop_engine` | `button.<car>_engine_remote_start` / `_engine_remote_stop` |
| `engine_status` | `sensor.<car>_engine_remote_start` |
| `target_soc` | `number.<car>_target_soc` |
| `charge_current_limit` | `number.<car>_charge_current_limit` |
| `charging_type` | `sensor.<car>_charging_type` |
| `charge_schedule_start` / `charge_schedule` | `time.<car>_charge_schedule_start` / `switch.<car>_charge_schedule` |
| `climate_time_left` | `sensor.<car>_climate_time_remaining` |
| `warnings` | a list of the car's warning `binary_sensor.*` (and `update.<car>_software_update`) |

```yaml
type: custom:volvo-car-card
name: XC40
header: app
controls: true
entities:
  battery: sensor.xc40_abc123_battery
  distance_to_empty_battery: sensor.xc40_abc123_range
  charging_connection_status: sensor.xc40_abc123_charger_connection
  charging_status: sensor.xc40_abc123_charging_status
  charging_time_left: sensor.xc40_abc123_time_to_full
  charging_power: sensor.xc40_abc123_charging_power
  lock: lock.xc40_abc123_lock
  unlock_boot: lock.xc40_abc123_tailgate_lock
  location: device_tracker.xc40_abc123_location
  location_address: sensor.xc40_abc123_location_address
  climatisation: switch.xc40_abc123_climatization
  air_purification: switch.xc40_abc123_air_purification
  flash: button.xc40_abc123_flash
  honk: button.xc40_abc123_honk
  honk_flash: button.xc40_abc123_honk_flash
  target_soc: number.xc40_abc123_target_soc
  charge_current_limit: number.xc40_abc123_charge_current_limit
images:
  car_images: sensor.xc40_abc123_car_images
```

## Using [Polestar C3](https://github.com/BeauGiles/ha-polestar-c3)

The Polestar C3 integration (domain `polestar`) talks to the same backend, so the card works the same way:

- **Pictures need no setup.** Its **Car images** sensor (`sensor.<car>_car_images`, from 0.6.11b1) holds the
  studio pictures the Polestar app shows, re-read once a day. Its `exterior_side_left` and `exterior_back`
  attributes are the side and rear views on a clear background, so `images.car_images` is all the card needs.
  Set `model: Polestar 2` and the cable and glow line up with the charge port on the left rear wing. To show a
  different picture, name its attribute under `images.views` (see [Picking the pictures](#picking-the-pictures)).
- **Polestar orange by default.** With `model` set to any Polestar (`Polestar 2`, `Polestar 3`, `Polestar 4`,
  `Polestar 5`, or `P2` and so on), the accent is Polestar's orange `#fe7c0c` without setting `accentColor`.
  Polestar doesn't report a paint colour, so `accentColor: car` has no effect.
- **Charging states.** Polestar's detailed charging status is understood: paused or scheduled sessions show
  **Scheduled**, "Charge level good to go" shows **Done**, and discharging to a home or devices (V2H, V2L)
  doesn't count as charging.

Entity IDs depend on when the car was added, so check **Developer Tools → States**. The usual mapping:

| card setting | Polestar C3 entity |
|---|---|
| `images.car_images` | `sensor.<car>_car_images` |
| `battery` | `sensor.<car>_battery_level` |
| `distance_to_empty_battery` | `sensor.<car>_range` |
| `charging_connection_status` | `sensor.<car>_charger_connection` |
| `charging_status` | `sensor.<car>_charging_status` |
| `charging_time_left` | `sensor.<car>_time_to_full_charge` |
| `charging_power` | `sensor.<car>_charging_power` |
| `lock` | `lock.<car>_lock` |
| `unlock_boot` | `lock.<car>_boot_lock` |
| `location` | `device_tracker.<car>_location` |
| `location_address` | `sensor.<car>_location_address` |
| `climatisation` | `switch.<car>_climate` |
| `air_purification` | `switch.<car>_air_purification` |
| `flash` / `honk` / `honk_flash` | `button.<car>_flash_lights` / `_honk` / `_honk_and_flash` |
| `target_soc` | `number.<car>_target_soc` |
| `charge_current_limit` | `number.<car>_charging_amp_limit` |
| `charging_type` | `sensor.<car>_charging_type` |
| `charge_schedule_start` / `charge_schedule` | `time.<car>_charge_timer_start` / `switch.<car>_charge_timer` |
| `climate_time_left` | `sensor.<car>_climate_time_remaining` |
| `warnings` | a list of the car's warning `binary_sensor.*` (and `update.<car>_software_update`) |

```yaml
type: custom:volvo-car-card
name: Polestar 2
model: Polestar 2
header: app
controls: true
entities:
  battery: sensor.polestar_2_abc123_battery_level
  distance_to_empty_battery: sensor.polestar_2_abc123_range
  charging_connection_status: sensor.polestar_2_abc123_charger_connection
  charging_status: sensor.polestar_2_abc123_charging_status
  charging_time_left: sensor.polestar_2_abc123_time_to_full_charge
  charging_power: sensor.polestar_2_abc123_charging_power
  lock: lock.polestar_2_abc123_lock
  unlock_boot: lock.polestar_2_abc123_boot_lock
  climatisation: switch.polestar_2_abc123_climate
  air_purification: switch.polestar_2_abc123_air_purification
  flash: button.polestar_2_abc123_flash_lights
  honk: button.polestar_2_abc123_honk
  honk_flash: button.polestar_2_abc123_honk_and_flash
  target_soc: number.polestar_2_abc123_target_soc
  charge_current_limit: number.polestar_2_abc123_charging_amp_limit
images:
  car_images: sensor.polestar_2_abc123_car_images
```

A [Home Assistant](https://www.home-assistant.io/) Lovelace card for vehicles exposed by the
[Volvo integration](https://www.home-assistant.io/integrations/volvo/), styled after the layout of
the official Volvo app. Works with combustion, plug-in hybrid, and full-electric Volvos — the card
figures out which stats to show based on which entities you give it, so the same card works whether
you drive a gas XC60 or an electric EX30.

The car render is pulled automatically for your specific vehicle from your Volvo account (see
[The image backend](#the-image-backend-required-separately--not-part-of-the-hacs-install) below),
cropped the same way as in the app, alongside a headline range/battery stat, a secondary fuel/
electric stat, lock/charging status text, and (for PHEV/BEV) a charging pulse animation and
charge-cable overlay when plugged in.

## Picking the pictures

The card shows one picture while parked and another while plugged in. From a Car images sensor (Volvo C3 or
Polestar C3) those are its `exterior_side_left` and `exterior_back` attributes. To use any other of its pictures,
name the attribute (the sensor lists them all in **Developer Tools → States**):

```yaml
images:
  car_images: sensor.polestar_2_abc123_car_images   # or let `device:` find it
  views:
    parked: exterior_front_three_quarters_transparent
    plugged_in: exterior_rear_three_quarters_transparent
```

The cable overlay and the `model` presets are tuned for the default rear view, so with a different
`plugged_in` picture you may need your own `overlay` values. `images.exterior_side_left` /
`images.exterior_back` still win when set.

Two more states have their own picture when you set them:

- **`driving`** while the car is in use. The card reads the car's **In use** sensor, or a usage mode of
  `driving` when there isn't one; both come from `device:`, or set `entities.in_use` / `entities.usage_mode`.
- **`climate`** while climate runs and the car isn't plugged in. `climate: app` is the animated overhead view
  described below.

Driving comes first, then plugged in, then climate, then parked. Without `driving` or `climate`, those states
show the parked or plugged-in picture as before.

```yaml
images:
  views:
    driving: top_view_complete_default    # the Volvo app's overhead view
    climate: exterior_studio_front
```

Overhead pictures get their own fit, clear of the text. Volvo C3's (any name starting `top_view`, such as
`top_view_complete_default`) stand upright on the right of the card. Polestar C3's `exterior_top_transparent`
lies across the card between the header and the status line; use it rather than `exterior_top`, which has a white
backdrop. Front and three-quarter pictures (Volvo C3's `exterior_studio_front`,
`exterior_studio_three_quarters_front_left` and `exterior_studio_three_quarters_rear_left`; Polestar C3's
`exterior_front`, `exterior_front_three_quarters` and `exterior_rear_three_quarters`, with or without
`_transparent`) show the whole car, centred between the header and the status line. Every other picture uses the
wide crop the side view uses.

### Climate like the Volvo app

`climate: app` shows the overhead view while climate runs, with the Volvo app's animation on the cabin: red
heating, blue cooling, or air cleaning while only air purification runs. It works plugged in too (the cable
isn't drawn over the overhead view). It needs Volvo C3's Car images sensor, which has the animation frames
(`top_view_component_heating`, `…_cooling` and `…_aircleaning`); without them the card shows its usual picture.

The card picks heating below 18 °C outside and cooling above, from the car's outside temperature sensor
(`device:` finds it, or set `entities.exterior_temperature`). Set `climate_effect: heating` or `cooling` to fix it.

```yaml
images:
  views:
    climate: app
  climate_effect: auto    # auto (default), heating or cooling
```

## Screenshots

![Every card state: parked, plugged in, charging, a door and the boot open, climate on, and the Polestar layout](assets/volvo-card-overview.jpg)

| | Light | Dark |
|---|---|---|
| Parked | ![Parked, light mode](assets/light-mode-parked.jpg) | ![Parked, dark mode](assets/dark-mode-parked.jpg) |
| Plugged in | ![Plugged in, light mode](assets/light-mode-plugged-in.jpg) | ![Plugged in, dark mode](assets/dark-mode-plugged-in.jpg) |
| Charging | ![Charging, light mode](assets/light-mode-charging.jpg) | ![Charging, dark mode](assets/dark-mode-charging.jpg) |

The pictures come from the card's gallery, [`gallery/`](gallery/index.html): every state the card can show, for an
XC40 and a Polestar 2, with made-up data, and the cards work (lock, climate, charging, the timers). To open it, run
`python3 -m http.server` in the repo and go to `http://localhost:8000/gallery/`. To take the README's pictures
again after changing the card, build it (`npm run build`) and run `node --experimental-websocket gallery/shoot.mjs`,
which writes them into `assets/`. It opens Google Chrome off screen for a moment.

## Installation

There are two ways to install the card. Pick whichever you're more comfortable with — both end up
in the same place.

### Option 1: Add as a custom repository (recommended if you have HACS)

1. Open **HACS** in your Home Assistant sidebar, then go to the **Frontend** section.
2. Click the **⋮** menu (top right) → **Custom repositories**.
3. Paste in this repository's URL, set **Category** to `Dashboard`, then click **Add**.
4. Search for **Volvo Car Card** in HACS → Frontend, open it, and click **Download**.
5. Reload your browser tab (or restart Home Assistant) so the new card is picked up.

### Option 2: Add manually (no HACS needed)

1. Download `volvo-car-card.js` from this repository (**Code → Download ZIP**, then unzip, or grab
   the file directly from the [repo](.)).
2. Copy `volvo-car-card.js` into the `www` folder inside your Home Assistant `config` directory
   (create a `www` folder there if it doesn't exist yet — e.g. `config/www/volvo-car-card.js`).
3. In Home Assistant, go to **Settings → Dashboards**, click the **⋮** menu (top right) →
   **Resources**.
4. Click **Add Resource**, set the URL to `/local/volvo-car-card.js` and the type to
   **JavaScript Module**, then click **Create**.

### Add the card to a dashboard

The card has a visual editor. Add it from the card picker ("Volvo Car Card") and it starts set up for the first
Volvo C3, Polestar C3 or Volvo integration car it finds, in the app layout. The editor covers the car, name, header,
button bar, background (theme, paint colour or your own), accent, font, and which picture to show when parked,
plugged in, driving or running climate (picked from the car's own pictures). Everything else, such as `entities:`,
`labels:` and overlay tuning, stays in YAML, and the editor keeps what's already there.

Once installed (via either option above), edit any dashboard, click **Add Card**, choose
**Manual**, and paste in a config like the one below — or add it as `type: custom:volvo-car-card`
directly (see config below).

## Card config

Set `device` (see [Set up from the car's device](#set-up-from-the-cars-device-volvo-c3-and-polestar-c3)) or
`entities`, or both. Every entity is optional — **which entities you set determines the vehicle type**:

- Set `battery` + `distance_to_empty_battery` **and** `fuel_amount` + `distance_to_empty_tank` → **hybrid** UI (charging states, fuel + electric sub-stats).
- Set only the battery ones → **BEV** UI (charging states, no fuel line).
- Set only the fuel ones → **ICE** UI (no charging states, no pulse/cable, just range + fuel %).

```yaml
type: custom:volvo-car-card
name: XC90                      # optional label above the header
entities:
  battery: sensor.volvo_xc90_battery
  distance_to_empty_battery: sensor.volvo_xc90_distance_to_empty_battery
  distance_to_empty_tank: sensor.volvo_xc90_distance_to_empty_tank
  fuel_amount: sensor.volvo_xc90_fuel_amount
  fuel_tank_capacity_l: 50          # static number — no HA entity for this
  charging_connection_status: sensor.volvo_xc90_charging_connection_status
  charging_status: sensor.volvo_xc90_charging_status
  lock: lock.volvo_xc90_lock
  location: device_tracker.volvo_xc90_location
  start_climatisation: button.volvo_xc90_start_climatisation   # optional — adds a climate button to the tap dialog
  stop_climatisation: button.volvo_xc90_stop_climatisation      # optional — needed to turn climate back off
images:
  car_images: sensor.xc40_abc123_car_images      # Volvo C3 / Polestar C3: supplies both pictures below by itself
  exterior_back: sensor.volvo_xc90_images        # entity whose `exterior_back` attribute holds a URL
  exterior_side_left: sensor.volvo_xc90_images    # entity whose `exterior_side_left` attribute holds a URL
  fallback: /local/assets/volvo-xc90.png          # shown if the attribute is empty
```

For an EV, just drop the `fuel_amount` / `distance_to_empty_tank` / `fuel_tank_capacity_l` keys.
For a gas-only car, drop the `battery` / `distance_to_empty_battery` /
`charging_connection_status` / `charging_status` keys.

Entity IDs are never hardcoded in the card — HA generates them per-vehicle/per-account, so they're
always config, not code. This also means the card works with more than one Volvo: add one card
instance per vehicle, each pointing at that vehicle's own entities.

Tapping the card opens a small dialog with a lock toggle (shown when `lock` is set) and a climate
toggle (shown when either `start_climatisation` or `stop_climatisation` is set — the Volvo
integration exposes these as momentary `button.*` entities, not a single on/off switch, so the card
tracks the on/off state itself and presses whichever button matches).

The dialog opens over the card itself. To turn it off (for example if you use `controls: true` or
your own buttons), set `show_actions: false` at the top level of the card config.

Range units follow your distance sensors: when Home Assistant shows them in miles, the card says
`mi`. The `Unlocked` status needs the `lock` entity. `location` is optional: when it's set and
working, `Unlocked` only shows while the car is at `home`; when it isn't set, or is unavailable or
unknown, `Unlocked` shows wherever the car is.

The lock, climate fan and lightning bolt icons come from the
[Volvo Cars design system](https://designsystem.volvocars.com/web/components/icon/library/) icon
library, via [ruudmens' fork](https://github.com/ruudmens/ha-volvo-card). The XC90 cable preset
and the range-unit, `Unlocked` and dialog fixes come from that fork too.

## Cable & pulse overlay (per-model tuning)

The charge cable (drawn as an SVG, so it stays sharp at any size) is positioned as an overlay on top of the
car photo. While the car charges, a green glow spreads from the charge port, behind the car, the flap and the plug. It's
drawn in the cable's frame, so it moves with the plug and needs no tuning of its own. The cable ends in a Type 2 plug, or the bigger CCS2 one while the Charging type sensor says DC, in the open
charge flap on the rear wing. The charge port, though, isn't in the same spot on every car's crop — so the same fixed
position doesn't line up for every model. The card handles this two ways, and you can use either or
both:

1. **Built-in model presets.** Set `model` to a known model name and the card applies a preset
   tuned for it:
   ```yaml
   type: custom:volvo-car-card
   model: v60
   entities:
     ...
   ```
   Presets live in [`src/overlays.ts`](src/overlays.ts). Right now that list is short (`v60`, `xc40`, `xc90`, `polestar 2`, plus
   the default the card was originally tuned against) — if you measure a model that isn't in there,
   a PR adding it helps the next person with the same car.

   The name is forgiving: case, spaces, underscores and dashes are ignored, so `Polestar 2`,
   `polestar_2` and `Polestar2` all match. `P2` also works for the Polestar 2, and `XC40 Recharge`
   and `EX40` use the XC40 preset.
2. **Manual override.** Set any of the `overlay` values yourself — this takes precedence over
   whatever the `model` preset (or the default) would otherwise use, so you can fix it immediately
   without waiting on a preset:
   ```yaml
   overlay:
     cable_bottom: 22px   # distance from the bottom of the card
     cable_width: 58%     # cable width, as % of card width
     port_x: -19          # moves the flap, socket and plug right (+) or left (-), in drawing units
     port_y: -2           # ... and down (+) or up (-); the cable bends to meet them
     port_angle: 12       # turns the plug and port clockwise, in degrees
     port_tilt: 14        # leans the flap and socket further, so they lie against the body
     back_scale: 1        # shrinks the plugged-in picture from behind (Polestar 2: 0.72)
   ```

To find the right values for your own car: open your dashboard's browser dev tools, select the
`.cable` element, and nudge its `bottom`/`width` in the
inspector until the plug lines up with the charge port. Whatever
values you land on are exactly what goes into `overlay` above.

Give `cable_bottom` as a percentage too (of the card's height, e.g. `14.2%`) rather than pixels: the card is
square, so all-percentage values stay lined up on a phone and on a wide dashboard. To move the plug, change
`cable_bottom` (up or down) or `cable_width` (left or right; a wider cable also sits slightly higher). For small moves of the plug alone, onto the body
beside the tail light, use `port_x` and `port_y`: they leave the rest of the cable where it is. The drawing is
340 units wide, so one unit is a little under half a pixel on a typical card.

`back_scale` evens out how close the pictures are shot. Polestar's picture from behind is taken about 1.4 times
closer than Volvo's, so on its own a Polestar 2 looks much bigger than an XC40. The Polestar 2 preset shrinks it to
0.72, about the point where the car stands on the ground, and places the cable for the smaller car. Set it to `1` to
see Polestar's picture at full size (and re-fit the cable to match).

## Translations

The card ships in English. There are only a handful of on-screen labels — the status text over the
car photo (`Unlocked`, `Locked`, `Scheduled`, `Charging`) and the action-dialog buttons (`Lock`,
`Unlock`, `Climate`) — so instead of bundling full locale files, you can override just the ones you
want via a `labels` block in the card config. Anything you don't set stays in English:

```yaml
type: custom:volvo-car-card
name: XC90
entities:
  ...
labels:
  unlocked: Ontgrendeld
  locked: Vergrendeld
  scheduled: Gepland
  charging: Opladen
  lock: Vergrendel
  unlock: Ontgrendel
  climate: Klimaat
  electric: elektrisch
  fuel: brandstof
  fuel_level: Brandstof
  time_left: resterend
```

## Polestar app layout (optional) — added in this fork

`layout: polestar` swaps the whole card for the Polestar app's home screen:

- Charge and range in large type top left, over a bar filled to the charge level (with a mark at the charge limit),
  the car's name, and a line saying what it's doing: "Ready to use", "Plugged in", "Charging · done at 14:20",
  "Charging done", or "Cooling to 22°C" while climate runs (from `climate_target_temperature` when the car has it,
  else 22; "Heating to" when it's colder outside). While charging, the battery and range turn the accent colour and
  the name and status give way to when it'll be done and the charging power, as in the app.
- The car from above on the right, nose up (`exterior_top_transparent`, or `images.views.parked`). On a Polestar 2,
  open doors are drawn swung out in the accent colour, open windows as a line along the glass, and an open boot or
  bonnet filled in whole; plugged in, a charging cable hangs from the charge port. In use, lane markings slide past
  either side of the car. Until the picture loads, a large faint model number stands in for it, like the app.
- Four square tiles: Exterior (locked or unlocked, or what's open), Climate (time left; "Starting", then
  "Initializing" once the car has the request), Charge (the charge limit, or when charging will finish) and
  Location (the address or zone, with the outside temperature and an icon for the weather). A tile goes solid accent when it needs a look: the
  car unlocked or open, climate starting up or running, charging.
- Tapping a tile (or its "···") opens its page, with a back arrow:
  - **Exterior:** a larger car from above, "Locked / Doors closed" or what's open, and an Unlock bar at the bottom
    Its ^ opens Lock and Lock with reduced alarm. The windows pill opens (▲) or
    closes (▼) all windows, and the boot button on the car asks before it unlocks the boot.
  - **Charge:** a block filled to the charge level, − and + for the charge limit and charge current, and the charge
    schedule switch with its times.
  - **Climate:** the cabin (`interior_1`), and Climate and Air quality tabs. Climate has a large Start, or an
    accent-coloured Stop while it runs, with the app's note under it ("Runs for 30 minutes at 22°C. The air purifier
    runs for the last 5 minutes."; the car's climate temperature setting replaces 22°C when it has one), then the
    climate timers. Air quality shows PM2.5 with the app's rating (Good up to 15, Moderate up to 49, Bad from 50
    µg/m³, Unknown with no reading), the reading and when it was taken ("at 13:50"), with Start/Stop for the air
    purifier when the car has one. Below that, as in the app, Outside air quality (each pollutant's rating and
    concentration) and Outside pollen (each pollen type, None to Very high), then the suburb and when the provider
    updated it. These come from the attributes of the car's Weather condition sensor (Volvo C3 0.5.16b10 and
    Polestar C3 0.6.11b9 or later) and only show what the provider has for that place. The **i** at the top right
    opens the app's Air quality info: what the air purifier does, the PM2.5 indicators and what outside air quality
    is. While only air purification runs, the Climate tile and the
    status line under the name say "Purifying", the tile lights up, and the page opens on Air quality.
  - **Location:** the address on two lines, since when it's parked and the outside temperature, the map, and a
    Flash bar whose ^ opens Lights and horn, and Horn. The weather icon comes from the car's own Weather condition sensor
    (see [Outside weather](#outside-weather)). With the car's location entities turned off it says
    "Location off" and keeps the lights and horn.
- Tapping the car's name opens the **car** page: the car from the side with its odometer, year model and software,
  then statistics (last trip and since reset: distance, average speed and consumption), car status (overall
  health, next service, the lights grouped as the app lists them, e.g. "Brake lights 3/3", and brake fluid, washer
  fluid and coolant) and specifications (drivetrain, battery capacity, year model).

```yaml
type: custom:volvo-car-card
device: lock.polestar_2_lock
name: Mjölnir
layout: polestar
```

It follows the HA theme's light or dark mode (white or black, with grey tiles), or `background:` when set. The
accent is Polestar orange unless `accentColor` says otherwise. `header`, `controls` and `show_actions` don't apply.

## App-style header (optional) — added in this fork

By default the header is range-first, and while a hybrid is charging it swaps the electric line
for the fuel level. Set `header: app` to get the layout of the Volvo Cars app instead: battery %
on top, electric range and fuel range below — always, including while charging.

Add `charging_time_left` to show the remaining charging time on the right of the status line
while charging ("1 h 17 min left"). Point it at the integration's `estimated_charging_time`
sensor (minutes); a non-numeric sensor is shown as-is.

Add `charging_power` to show live charging power next to the status text while charging
("Charging · 11.3 kW"). Point it at any power sensor, in W or kW — it's converted and rounded
to one decimal kW automatically.

```yaml
type: custom:volvo-car-card
header: app
entities:
  ...
  charging_time_left: sensor.volvo_xc60_estimated_charging_time
  charging_power: sensor.volvo_xc60_charging_power
labels:            # optional, all have English defaults
  electric: electric
  fuel: fuel
  fuel_level: Fuel
  time_left: left
```

Set `appHeaderStat: range` to swap which stat is the big number: total range on top, and a
bare percentage below it — no lightning icon, no "electric" wording. Only affects BEV/ICE in
`header: app`; hybrids keep the default (they still need the icon/wording to tell electric and
fuel range apart).

```yaml
type: custom:volvo-car-card
header: app
appHeaderStat: range
entities:
  ...
```

## Card background (optional) — added in this fork

Set `background` to any CSS `background` value (a color, gradient, etc.) to override the card's
background — e.g. to recreate the Volvo app's dark-blue tint. It's per card instance, so a
dashboard with more than one `volvo-car-card` (different vehicles, different integrations) can
style each one differently, or leave the rest on the dashboard theme's default:

```yaml
type: custom:volvo-car-card
background: '#141d27'
entities:
  ...
```

Only the header/photo area and the "…" controls bar pick it up — the Charge/Climate tiles and
the charge-settings sliders stay the theme's normal gray on purpose, same as the official apps'
own tiles. The controls bar needs no separate setting: it's a translucent overlay, so it tints
itself automatically from whatever `background` sits behind it. Status text over the photo
already carries a drop shadow for legibility against a colorful background.

Overlay text color automatically follows whichever background is actually in effect: dark text
over a light `#rrggbb`/`#rgb` color, white text otherwise (a gradient or other non-hex value
falls back to following the HA theme mode instead, since its brightness can't be measured). So
a manufacturer color that's naturally dark in one theme mode and naturally light in the other —
Fjord Blue vs. Dune, say — reads correctly either way with no extra config. A single color
applies to both modes; pass an object instead to use a different one per mode (e.g. a lighter
tint of the same color in light mode, like the official app's own blue-grey):

```yaml
type: custom:volvo-car-card
background:
  dark: '#141d27'    # Fjord Blue, dark mode
  light: '#d9e2e8'   # a lighter tint for light mode
entities:
  ...
```

```yaml
type: custom:volvo-car-card
background:
  dark: '#3a342a'    # Dune, darkened for dark mode
  light: '#e3dbcb'   # Dune as its actual light color
entities:
  ...
```

Or let the card work it out from the car's paint colour (the `paint_colour` the Volvo C3 Car images sensor reports):
a pale tint of the paint in light mode and a deep shade of it in dark mode. Fjord Blue (`#677F9C`) gives `#DEE3E9`
and `#242C37`. Without a paint colour it falls back to the theme's background. `car` also works as either mode's
value in the object form.

```yaml
type: custom:volvo-car-card
background: car
```

A mode left out of the object falls back to the dashboard theme's default card background,
the same as leaving `background` unset entirely.

For a manufacturer's own bright accent color (e.g. Polestar's `#fe7c0c`), use `accentColor`
instead of `background` — that's how their own apps actually use it: as a highlight on an
otherwise normal dark card, not a full-bleed wash. It overrides the card's default orange
everywhere that color is already used — the climate/engine "on" state, the Charge/Climate tile
"on" highlight, and the charge-settings slider thumbs:

```yaml
type: custom:volvo-car-card
accentColor: '#fe7c0c'
entities:
  ...
```

With `background` set, the button bar under the car is a shade of that colour (a little darker in light mode,
a little lighter in dark mode) instead of a neutral grey, and in light mode the Charge and Climate tiles carry a
faint tint of it. In light mode the warning and air quality chips are light, with darker amber text.

`background` and `accentColor` are independent — set either, both, or neither.

Without `accentColor`, a Polestar `model` (`Polestar 2`, `Polestar 3`, `Polestar 4`, `Polestar 5`, `P2` and so on)
uses Polestar's orange `#fe7c0c`. Every other car uses the Volvo app's orange `#fb6608`. Like the apps, the card
uses the accent for what needs attention: the Lock button fills with it while the car is unlocked, and the
maintenance banner has an edge in it. Setting `accentColor` always wins. The card used the paint colour (Volvo C3)
or teal (`#38f2e9`) before; set `accentColor: car` or `'#38f2e9'` to keep either.

`accentColor: car` uses the car's paint colour from the Car images sensor (Volvo C3). Without one, as on a Polestar,
it falls back to the orange.

## Card font (optional) — added in this fork

The card uses **Volvo Novum** when it's available, and the built-in Hedvig Letters Sans when it isn't
(`"Volvo Novum", "Hedvig Letters Sans", sans-serif`). Volvo Novum is licensed, so the card doesn't ship it: to
use it, put the font files under `config/www/` and add a dashboard CSS resource with `@font-face` rules for
`"Volvo Novum"` (or load it from a theme). Without it, every device shows Hedvig.

Set `fontFamily` only to use another typeface, with a fallback:

```yaml
type: custom:volvo-car-card
fontFamily: "'My Font', 'Hedvig Letters Sans', sans-serif"
```

It applies to the whole card: header, tiles, chips, buttons and warnings.

## Controls and tiles (optional) — added in this fork

`controls: true` adds the row of buttons from the Volvo Cars app under the car photo, plus two tiles:

Every command the card sends (lock, unlock, climate on and off, remote start and stop, each "…" chip, and on the
Polestar layout the bars, their ^ choices, the purifier and the charge schedule switch) asks for a second tap within 4
seconds: "Tap again to confirm: Unlock". After the second tap the same spot says "Sending: Unlock", then "Sent: Unlock"
once Home Assistant has taken the command, or "Didn't send: Unlock · car offline" if it refused it, with the reason
when the integration gives one. "Sent" means the integration accepted it, not that the car has done it. With Polestar
C3's Last command sensor (`last_command`, found by `device:`), "Sent" turns into "Done: Unlock" once the car reports
it carried the command out. Sliders and the charge limit steppers are settings, not commands, and
change straight away.

- **Lock / unlock** (`lock`).
- **Climate** (`start_climatisation` / `stop_climatisation`, or `climatisation` for integrations
  that expose it as a single switch — see [Using Volvo C3](#using-volvo-c3-instead-of-the-official-volvo-integration)).
  The official integration has no climate-status entity, so without `climatisation` the card tracks
  on/off itself, the same way the existing tap dialog does; with `climatisation` it reads the
  switch's real state instead.
- **Remote start** (`start_engine` / `stop_engine`, with state from `engine_status`).
- **"…" menu** (`flash`, `honk`, `honk_flash`, `lock_reduced`, `unlock_boot`, `air_purification`).
  `lock_reduced` is the car's Lock with reduced alarm button.
  `unlock_boot` works with either an integration's `lock.*` tailgate entity (calls
  `lock.unlock`) or a momentary `button.*` "unlock trunk" entity — whichever domain you
  point it at. `air_purification` is a `switch.*` toggle, read and toggled the same way
  as `climatisation`.
  Window, boot and sunroof buttons join it when the car has them (`open_windows`, `close_windows`, `open_boot`,
  `close_boot`, `open_sunroof`, `close_sunroof`: Volvo C3's Open/Close windows, Open/Close boot and sunroof
  buttons, Polestar C3's Open/Close windows and Open/Close tailgate). A chip whose
  entity is unavailable is left out.
- **Charge tile**: "Done at 19:58" while charging (needs `charging_time_left`), otherwise
  "Plugged in" / "Unplugged". Tapping it opens a panel with sliders for `target_soc` /
  `charge_current_limit`, the charge schedule (`charge_schedule`, with its times from `charge_schedule_start` /
  `charge_schedule_end`) as a switch, and while the cable is in, Stop charging and, when the schedule is on, Override
  charge schedule to charge now (`charging_switch`, the car's Charging switch). With none of these it opens the charging status history. In the Polestar layout,
  Stop charging is a bar at the bottom of the Charge page, with Override charge schedule under its ^.
- **Climate tile**: running / not running / purifying, with the icon and title in the accent color while
  running — matching the fan button's own "on" highlight, not just the text. With `air_purification`, tapping it
  opens a panel with Start/Stop climate and Purify air/Stop purifying, and Purify air leaves the "…" menu. Without
  it, tapping the tile starts or stops the climate. The fan button in the bar only ever starts or stops the climate.

A button only appears when its entity is configured.

"Tap again to confirm" shows over the middle of the car picture, and screen readers hear it, and each command
as it's sent, through a hidden live region.

Every control shows a brief spinner while its service call is in flight, confirming the tap
actually sent something (HA's `callService` resolves once the call reaches the backend, not once
the car has acted on it, so this confirms "sent", not "done" — there's no reliable way to tell the
difference from here).

Like the Volvo app, the accent marks what needs attention: the lock button is a filled accent disc while the car is
unlocked (and the engine button while a remote start runs). Climate running keeps a plain button; its fan spins
continuously instead, on both the control-bar button and the Climate tile.

Tapping any of the header stats (battery/range, electric/fuel sub-line, the status text, the
charging-time-left text) opens that entity's own history/more-info dialog instead of the
lock/climate popup — only the car photo itself opens the popup.

```yaml
type: custom:volvo-car-card
header: app
controls: true
locale: pl               # plural forms and clock; defaults to the HA user language
entities:
  # ...existing entities...
  charging_time_left: sensor.volvo_xc60_estimated_charging_time
  start_engine: button.volvo_xc60_start_engine
  stop_engine: button.volvo_xc60_stop_engine
  engine_status: binary_sensor.volvo_xc60_engine_status
  flash: button.volvo_xc60_flash
  honk: button.volvo_xc60_honk
  honk_flash: button.volvo_xc60_honk_flash
  unlock_boot: lock.volvo_xc60_tailgate_lock              # or a button.* "unlock trunk" entity
  air_purification: switch.volvo_xc60_air_purification
  target_soc: number.volvo_xc60_target_soc               # slider, under the Charge tile
  charge_current_limit: number.volvo_xc60_charge_current_limit
labels:
  minutes: { one: minuta, few: minuty, many: minut, other: minuty }
  charge_done_at: Gotowe o
  # all labels: start_car, stop_car, more, flash, honk, honk_flash, confirm, charge,
  # charge_done_at, charge_plugged_in, charge_not_plugged_in, climate_running, climate_not_running,
  # target_soc, charge_current_limit, done, unlock_boot, purify_air, starts_at, warnings
```

Slider bounds (`min`/`max`/`step`) come from each `number.*` entity itself — same as HA's own
more-info dialog — so there's nothing to configure beyond pointing at the right entity.

### "Scheduled" vs "Done" vs plain idle

The status text over the car reads the `charging_status` entity's own text, not just whether
it's plugged in. "Scheduled" is the fallback for "connected but not charging" (waiting on a
timer); an entity that instead reports the session finished (containing "done", "complete", or
"finished" — e.g. Volvo C3's "Done", which can happen well under 100% when charging to a
lower target, or Polestar C3's "Charge level good to go") shows **Done** instead, and one that
reports "idle", discharging (V2H, V2L) or an error falls back to the plain locked/unlocked text
rather than implying a schedule is pending. Override the "Done" wording
with `labels.done`.

## Climate timers

With the Climate timers option of [Volvo C3](https://github.com/BeauGiles/ha-volvo-c3) or
[Polestar C3](https://github.com/BeauGiles/ha-polestar-c3) on, the card lists the car's climate timers by itself, so
there's no grid of tile cards to write and keep up to date. It finds the car's timer switches (one per slot, up to
8) from `device:`, or from the car of the entities you set under `entities`, and shows one row per slot that holds a
timer, earliest in the day first, as the Polestar app lists them:

- the time the car is ready, large ("05:25")
- the days under it, as the app writes them: "Thursday" for a one-off on one day, "Every Thu, Fri" for a timer that
  repeats, "Thu, Fri" for a one-off on several days
- a cloud icon while a change hasn't reached the car yet (`sync_status: pending`)
- an on/off switch, which turns the timer on or off in the car; a timer that's off is greyed out

Empty slots aren't shown. When the car has the Next climate timer sensor, the line under the heading says when the
next timer has the car ready ("Next Tue 07:00"); tap it for its history. While nothing runs, the Climate tile says when the next
timer has the car ready ("Today 14:00", "Tomorrow 07:00", "Wednesday 07:00") instead of "Not running", in both
layouts (labels `today` and `tomorrow`).

Tap a timer to edit it, as in the Volvo and Polestar apps: the time the car should be ready (on your Home
Assistant clock, 24 hour or 12 hour, from **Profile → Time format**), the days (M T W T F S S,
at least one), Repeat weekly, and On. **Save** sends it to the car with the integration's `set_climate_timer`
action, and **Delete** (tap twice) removes it with `delete_climate_timer`. **Add**, at the right of the heading, opens the same editor for
the first empty slot, and is greyed out when every slot holds a timer. If the car or the integration turns a change
down, the editor stays open and says why.

In the Volvo layout the timers are in the Climate tile's panel: tap the Climate tile (`controls: true`) to see them,
under Start climate and Purify air. In the Polestar layout they're on the Climate page.

To hide them, set `show_climate_timers: false` (or turn off **Climate timers** in the visual editor). To pick the
switches yourself, list them under `entities`:

```yaml
type: custom:volvo-car-card
device: lock.xc40_abc123_lock
entities:
  climate_timers:
    - switch.xc40_abc123_climate_timer_1
    - switch.xc40_abc123_climate_timer_2
  next_climate_timer: sensor.xc40_abc123_next_climate_timer
```

The wording can be changed under `labels`: `climate_timers`, `next_climate_timer`, `timer_repeats`, `timer_once`,
`timer_pending`, `every_day`, `add_timer`, `new_timer`, `edit_timer`, `ready_at`, `repeat_weekly`, `timer_on`,
`save`, `delete`, `delete_confirm`, `pick_a_day`, `no_free_slot`, `every`, `am` and `pm`. Day names follow `locale`. On the
Polestar layout, `climate_info` changes the note under Start and Stop (`{temp}` is the temperature), and `aq_bad`
and `aq_unknown` the air quality ratings. `outside_air_quality`, `outside_pollen`, `aq_in`, `aq_updated`,
`pollen_none` to `pollen_very_high`, and `aq_info_title` and the other `aq_info_` labels change the outside air
quality and pollen lists and the info page.

## Outside weather

With the Weather condition sensor of Volvo C3 or Polestar C3 (`sensor.<car>_weather_condition`), an icon for the
weather outside the car (sunny, partly cloudy, cloudy, rainy, snowy) shows next to the outside temperature: on the
Polestar layout's Location tile, Climate page and Location page, and at the top of the Volvo layout's Climate panel
("☀ 23°C outside"). The card finds the sensor on the car's device; `entities.weather_condition` picks another, and
`weather_condition: ""` leaves it out. It uses the sensor's own icon. While the sensor is unknown (the car hasn't
sent a condition) or unavailable, there's no icon.

A car without that sensor uses a Home Assistant weather entity instead: `entities.weather`, or else the first one
Home Assistant has (a daily one before an hourly one). Set `weather: ""` to leave it off.

## Address row (optional) — added in this fork

The Volvo API gives GPS coordinates (the integration's `device_tracker`) but no address.
Point `entities.location_address` at any sensor whose state is a readable address. If that sensor
has a `parked_since` attribute (an ISO timestamp), the row also shows "Last parked today at 17:08".
Tapping the row opens the `location` entity, which has a map.

One way to build that sensor is a trigger-based template that reverse-geocodes with OpenStreetMap Nominatim
whenever the tracker's coordinates change. It treats moves under 150 m as GPS jitter, so
`parked_since` doesn't reset on every poll:

```yaml
rest_command:
  nominatim_reverse:
    url: "https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat={{ lat }}&lon={{ lon }}"
    headers:
      User-Agent: "HomeAssistant-volvo-address/1.0"

template:
  - trigger:
      - trigger: state
        entity_id: device_tracker.volvo_xc60_location
        attribute: latitude
      - trigger: state
        entity_id: device_tracker.volvo_xc60_location
        attribute: longitude
    action:
      - variables:
          lat: "{{ state_attr('device_tracker.volvo_xc60_location', 'latitude') | float(0) }}"
          lon: "{{ state_attr('device_tracker.volvo_xc60_location', 'longitude') | float(0) }}"
          plat: "{{ state_attr('sensor.volvo_xc60_address', 'latitude') | float(0) }}"
          plon: "{{ state_attr('sensor.volvo_xc60_address', 'longitude') | float(0) }}"
          # lat == 0: the integration is briefly unavailable (no position) — not a move
          moved: "{{ lat != 0 and (plat == 0 or distance(lat, lon, plat, plon) > 0.15) }}"
      - action: rest_command.nominatim_reverse
        data: { lat: "{{ lat }}", lon: "{{ lon }}" }
        response_variable: geo
        continue_on_error: true
    sensor:
      - name: "Volvo XC60 address"
        unique_id: volvo_xc60_address
        state: >-
          {% set a = geo.content.address if geo is defined and geo.status == 200 else {} %}
          {{ ([[a.road | default(''), a.house_number | default('')] | select | join(' '),
               a.city | default(a.town | default(a.village | default('')))] | select | join(', '))[:250] or 'unknown' }}
        attributes:
          parked_since: >-
            {{ now().isoformat() if moved else state_attr('sensor.volvo_xc60_address', 'parked_since') or now().isoformat() }}
          latitude: "{{ lat if moved else plat }}"
          longitude: "{{ lon if moved else plon }}"
```

## The image backend (required separately — not part of the HACS install)

The Volvo integration can hand back a signed, temporary render URL for your car
(`volvo.get_image_url`), but a Lovelace card is pure frontend JS — it can't call HA service actions,
so it can't fetch that image itself. That has to happen in your own `configuration.yaml` (or a
packages file), once, and the card just reads whatever URL/path the result ends up at.

**Known issue: server-side downloading gets blocked (HTTP 403).** Volvo's image CDN
(`cas.volvocars.com`) sits behind Akamai bot protection. HA's own `downloader.download_file`
action (and `curl` from the HA host) gets rejected with a 403 from `AkamaiGHost`, even though the
exact same URL opens fine in a real browser. This isn't a bug in this card or in `volvo.get_image_url`
— the URL is valid, but Akamai fingerprints the *request*, not just the URL, and HA's backend HTTP
client doesn't look enough like a browser to pass. **Don't route the image through
`downloader.download_file`** — it will fail for most users.

### Recommended: point the card straight at the live URL

Have your template sensor expose the raw signed URL as an attribute, and point the card's `images`
config directly at it. The image then loads in the *browser* viewing your dashboard, which is a real
browser and isn't blocked by Akamai — and the browser's normal HTTP cache means it isn't
re-fetched from Volvo on every dashboard load anyway, just when the cache expires or the URL
changes.

```yaml
template:
  - trigger:
      - trigger: homeassistant
        event: start
      - trigger: time_pattern
        hours: "/12"   # re-pull periodically in case Volvo rotates the signed URL
    action:
      - action: volvo.get_image_url
        data:
          entry: <VOLVO_CONFIG_ENTRY_ID>
          images:
            - exterior_back
            - exterior_side_left
        response_variable: volvo_images
    sensor:
      - name: "Volvo Images"
        unique_id: volvo_images
        state: "ok"
        attributes:
          exterior_back: >-
            {{ volvo_images.images | selectattr('type','eq','exterior_back') | map(attribute='url') | first | default('') }}
          exterior_side_left: >-
            {{ volvo_images.images | selectattr('type','eq','exterior_side_left') | map(attribute='url') | first | default('') }}
```

```yaml
images:
  exterior_back: sensor.volvo_images
  exterior_side_left: sensor.volvo_images
  fallback: /local/assets/volvo-xc90.png
```

Notes:
- `volvo.get_image_url` returns `{"images": [{"type": "exterior_back", "url": "..."}, ...]}` — a
  list keyed by `type`, not a flat dict.
- The URL is signed and time-limited, so re-pulling periodically (not just on HA start) keeps it
  from going stale — the `time_pattern` trigger above does this every 12 hours; adjust to taste.

### Alternative: a fully static, manually-downloaded image

If you'd rather not depend on Volvo's servers at dashboard-load time at all — e.g. for a fully
offline dashboard, or if your browser is *also* blocked by Akamai for some reason — you can fetch
the render once by hand and serve it as a static file instead:

1. Call `volvo.get_image_url` once from **Developer Tools → Actions** in HA (or use the template
   above and check the resulting sensor's attributes) to get the current signed URL.
2. Open that URL in a normal desktop browser tab and save the image (right-click → Save Image As).
3. Copy the saved file into `config/www/assets/`, e.g.
   `config/www/assets/volvo-xc90-exterior-back.png` (`config/www/...` maps to `/local/...`).
4. Point `exterior_back` / `exterior_side_left` at it directly as a plain path — no entity needed,
   the card accepts either an entity ID *or* a literal path/URL for these:
   ```yaml
   images:
     exterior_back: /local/assets/volvo-xc90-exterior-back.png
     exterior_side_left: /local/assets/volvo-xc90-exterior-side-left.png
   ```

Since this is a manual, one-time step, you'll need to repeat it if you ever want a fresher render
(e.g. after a repaint/respec in your Volvo account) — the URL itself doesn't need to be re-fetched
automatically since you're no longer depending on it after the download.

If you don't want to set any of this up, just omit `images` from the card config (or point
`fallback` at a static image you host yourself) — everything else still works.

## Where this card comes from

This card started as a fork of [RafalSzy/ha-volvo-card](https://github.com/RafalSzy/ha-volvo-card), itself a fork
of [ruudmens/ha-volvo-card](https://github.com/ruudmens/ha-volvo-card). Their options still work, so a card set up
for either behaves the same here. RafalSzy's notes on what that fork added:

> **RafalSzy's fork of [ruudmens/ha-volvo-card](https://github.com/ruudmens/ha-volvo-card)**
> is kept for a 2025 Volvo XC60 T6 PHEV and adds an optional layout that matches the
> Volvo Cars app. Everything else is identical to upstream, and the defaults are unchanged:
> without the new options the card behaves exactly like the original.
>
> <img src="assets/app-style-card.png" alt="Volvo Car Card with app-style header, controls, tiles and address row (Polish labels)" width="360">
>
> *2025 XC60 PHEV while charging: `header: app`, `controls: true`, `location_address`, with Polish labels. The address is a placeholder.*
>
> **What this fork adds**
>
> | option | what it does |
> |---|---|
> | `header: app` | Battery-first header like the Volvo Cars app. A hybrid always shows battery %, electric range and fuel range, **also while charging** (upstream hides the battery and shows total range + fuel % while charging). |
> | `entities.charging_time_left` | While charging, shows the remaining time on the right of the status line, e.g. `1 h 17 min left`. Point it at the integration's `estimated_charging_time` sensor. |
> | `labels.electric` / `fuel` / `fuel_level` / `time_left` | Makes the header lines translatable, like the existing status labels. |
> | `controls: true` | The Volvo Cars app controls under the car: lock/unlock, climate, remote start and a "…" menu (Flash, honk). Also adds **Charge** ("Done at 19:58") and **Climate** tiles. Every command needs a second tap to confirm. |
> | `entities.location_address` | An address row under the card like the app ("Ks. Budkiewicza 28A, Ząbki · Last parked today at 17:08"), from any sensor holding an address (+ optional `parked_since` attribute). |
> | `labels.minutes` + `locale` | Proper plural forms for the minutes left, e.g. Polish "1 minuta / 2 minuty / 50 minut". |
>
> Sections marked **"added in this fork"** below are not in the original repository; everything else is the original README.
>
> Full description: [App-style header](#app-style-header-optional--added-in-this-fork) and [Controls and tiles](#controls-and-tiles-optional--added-in-this-fork) and [Address row](#address-row-optional--added-in-this-fork) below.
>
> **Status:** the header and charging time are proposed upstream in [ruudmens/ha-volvo-card#8](https://github.com/ruudmens/ha-volvo-card/pull/8). The controls exist only in this fork for now.
> If it is merged, this fork is no longer needed. Switch back to the original repository in HACS.
>
> **Install (RafalSzy's fork):** HACS → Frontend → ⋮ → Custom repositories → `https://github.com/RafalSzy/ha-volvo-card`,
> category *Dashboard*. HACS then takes updates only from that fork, never from upstream.
>
> **Keeping up with upstream** (in a local clone):
> `git fetch upstream && git merge upstream/main && npm run build`, then commit and push to `main`.
> HACS will offer the update.

## Development

```
npm install
npm run build     # outputs volvo-car-card.js at the repo root
npm run watch      # rebuild on change
```
