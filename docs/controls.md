# Controls, climate timers and weather

[← Back to the README](../README.md)

## Controls and tiles

`controls: true` adds the row of buttons from the Volvo Cars app under the car photo, plus two tiles:

Nearly every command the card sends (lock, unlock, climate on and off, remote start and stop, each "…" chip, and on the
Polestar layout the bars, their ^ choices, the purifier and the charge schedule switch) asks for a second tap within 4
seconds: "Tap again to confirm: Unlock". After the second tap the same spot says "Sending: Unlock", then "Sent: Unlock"
once Home Assistant has taken the command, or "Didn't send: Unlock · car offline" if it refused it, with the reason
when the integration gives one. "Sent" means the integration accepted it, not that the car has done it. With Polestar
C3's Last command sensor (`last_command`, found by `device:`), "Sent" turns into "Done: Unlock" once the car reports
it carried the command out. Sliders, the − and + buttons, the charge limit mode, heating levels and the charge
schedule's times are settings, not commands, and change without a second tap.

- **Lock / unlock** (`lock`). Shows "Locking…" or "Unlocking…" until the car answers, and "Lock jammed" if it says
  so. While the lock is unavailable the button is greyed out.
- **Climate** (`start_climatisation` / `stop_climatisation`, or `climatisation` for integrations
  that expose it as a single switch — see [Using Volvo C3](integrations.md#using-volvo-c3-instead-of-the-official-volvo-integration)).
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
  "Plugged in" / "Unplugged", or "Charging fault" / "Won't finish in time". Tapping it opens a panel with sliders for `target_soc` /
  `charge_current_limit`, the charge schedule (`charge_schedule`, with its times from `charge_schedule_start` /
  `charge_schedule_end`) as a switch, and while the cable is in, Start or Stop charging or, when the schedule is on, Override
  charge schedule to charge now (`charging_switch`, the car's Charging switch). With none of these it opens the charging status history. In the Polestar layout,
  that's a bar at the bottom of the Charge page; while charging on a schedule, Override charge schedule is under its ^.
  See [Charge settings](#charge-settings).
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

### Charge settings

In the Charge tile's panel, and on the Polestar layout's Charge page:

- **Charge limit mode** (`target_soc_mode`): Daily, Long trip or Custom, on cars that have it. On a Polestar the limit
  can only be changed in Custom, so in the other modes the card says that instead of showing the slider. On a Volvo,
  changing the limit switches to Custom.
- **Charge schedule times.** Tap them to change the start and end. With Volvo C3 and Polestar C3 both go to the car in
  one `set_charge_timer` command; other integrations' two `time.*` entities are set one after the other.
- **Waiting for car** shows by a charge limit or schedule change until the car confirms it, and **Car refused the
  change** when it turned one down in the last day (from the `charging_error` sensor and the schedule's
  `sync_status`).

### Climate settings

In the Climate tile's panel, and on the Polestar layout's Climate page: the temperature
(`climate_target_temperature`), and a button for each heated seat and the steering wheel (`heat_front_left`,
`heat_front_right`, `heat_rear_left`, `heat_rear_right`, `heat_steering_wheel`). Tap one to step through Off, 1, 2 and
3. A Volvo uses changes the next time the climate starts. What the car doesn't have isn't shown.

### "Scheduled" vs "Done" vs plain idle

The status text over the car reads the `charging_status` entity's own text, not just whether
it's plugged in. "Scheduled" is the fallback for "connected but not charging" (waiting on a
timer); an entity that instead reports the session finished (containing "done", "complete", or
"finished" — e.g. Volvo C3's "Done", which can happen well under 100% when charging to a
lower target, or Polestar C3's "Charge level good to go") shows **Done** instead, and one that
reports "idle", discharging (V2H, V2L) an error, or nothing at all (unknown, unavailable)
falls back to the plain locked/unlocked text rather than implying a schedule is pending. A paused session says
**Charging paused** (`labels.paused`). Override the "Done" wording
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
at least one), Repeat weekly, and On. **Save** sends it to the car with the integration's `change_climate_timer`
action (`set_climate_timer` for a new timer), and **Delete** (tap twice) removes it with `delete_climate_timer`. **Add**, at the right of the heading, opens the same editor for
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

The wording can be changed under `labels`: `climate_timers`, `next_climate_timer`, `timer_pending`, `every_day`, `add_timer`, `new_timer`, `edit_timer`, `ready_at`, `repeat_weekly`, `timer_on`,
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
