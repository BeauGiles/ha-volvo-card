# Configuration

[← Back to the README](../README.md)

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

## Warnings, charge target and climate time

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
  button bar, like the Volvo app's; × hides it until the service becomes overdue or is done (in that browser, also after a restart), and tapping it opens the warning.
- **Cold battery** (`cold_battery`, the Cold battery sensor): "Battery cold", "Battery may get cold", and the same with
  "and low". It's a note, so the Polestar layout's Car page doesn't count it as an issue.
- **This month's driving** (`trips_this_month`, `distance_this_month`; Volvo C3): "34 trips · 812 km" under the
  address. `hide: [trips]` leaves it out. The Polestar layout lists it on the Car page.
- **Cabin air filter** (`cabin_air_filter`; Volvo C3): its condition, in the Climate panel and on the Car page.
- **A failed charging change.** When the car couldn't apply a charging or climate timer change in the last 24
  hours, the badge says "Charging change failed" (`charging_error`).
- **Offline.** While the car is offline, the header says "Car offline · seen 2 h ago" so older readings aren't taken
  for live ones (`online`, Volvo C3's Online or Polestar C3's Available sensor, and `connection` for since when). Not while it's being driven, when it often drops offline: then the
  card shows it in use.
- **Cabin air.** While air purification runs, a chip shows the cabin's PM2.5: "Air 7 µg/m³" (`air_quality`).
- **The car's model** comes from its device (Volvo C3 shows "XC40 (2023)", read as "XC40"), so `model:` is only needed
  to override it. With the Vehicle info sensor turned on (both integrations leave it off), the card also reads the
  tank size (for the fuel %) and the powertrain from it.

## Choosing what's shown

All of this is in the visual editor. In YAML:

```yaml
hide: [button_engine, honk, address]   # parts to leave out
charge_time: both            # both (default), left, done or none
show_power: true             # the charging power, and AC or DC
open_warn_minutes: 10        # how long something can stay open before it's a warning
low_battery_warning: 20      # warn at or below this % while not plugged in (unset or 0: never)
custom_buttons:              # your own buttons: an entity, or one with a name and icon
  - script.preheat_garage
  - entity: select.zappi_charge_mode
    name: Zappi
    icon: mdi:ev-station
custom_readings:
  - sensor.solar_power
```

`hide` takes:

- **Button bar:** `button_lock`, `button_climate`, `button_engine`, `button_more`.
- **Tiles:** `tile_charge`, `tile_climate`, and in the Polestar layout `tile_exterior` and `tile_location`.
- **On the picture:** `warnings`, `air_quality`, `charge_target`, `openings`, `offline`.
- **Below the tiles:** `maintenance`, `address`.
- **Where the car is:** `away_location` names only a zone the car is in (in the location row and on the Polestar layout's
  Location tile). Away from every zone it says nothing, and the street address is never shown.
- **Commands**, wherever they are: `flash`, `honk`, `honk_flash`, `lock_reduced`, `unlock_boot`, `open_boot`,
  `close_boot`, `open_windows`, `close_windows`, `open_sunroof`, `close_sunroof`, `air_purification`.

Your own buttons, scripts, scenes, automations, switches, lights and fans ask for a second tap, like the card's. Anything
else (a select, a number, a cover) opens so you can choose. Readings open their history.

## Address row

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
