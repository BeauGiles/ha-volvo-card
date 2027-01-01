# Changelog

## 1.5.4

### Changed

- Compact layout: while plugged in, the car has the full card's Type 2 or CCS2 plug in place of the grey stub.

## 1.5.3

### Changed

- Every car now gets the redrawn Type 2 and CCS2 plugs, with their thinner cable.
- XC40: the open charge flap is smaller and lower and lies behind the car, with the charging glow over it.

### Fixed

- XC40: the door mirror stays behind the open charge flap.

## 1.5.2

### Added

- The list of warnings shows an icon beside each one, for what it is about.

## 1.5.1

### Fixed

- Polestar 2, model year 2023: the charging cable ended in the air beside the car, because Polestar shows
  this car smaller in the picture from behind. The picture is now scaled to match, in the compact layout too.
- The same car lay nose down when seen from above, with the cable and anything open drawn at the wrong end.
- Polestar 2: the open charge flap covered the plug and part of the tail light. The flap and both plugs are now
  drawn as they are on the car, beside the tail light, and the flap lies behind the car, in its own paint instead of
  always cream.

### Added

- `overlay`: `back_shift` moves the plugged-in picture from behind sideways, next to `back_scale` and `back_raise`.

Thanks to [@chrstnj](https://github.com/chrstnj) for the Polestar 2 fixes in this release ([#80](https://github.com/BeauGiles/ha-volvo-card/pull/80)).

## 1.5.0

### Added

- `hide: [away_location]`: the location only names a zone the car is in. Away from every zone, the location row is left out and the Polestar layout's Location tile has no location line. No street address is shown.

## 1.4.1

### Fixed

- Finds the Volvo C3 integration's tracker under its new name, **Parked location** (from 0.6.6b2). If your card sets `location:` yourself, change it to the new entity ID.

## 1.4.0

### Added

- **Font** in the visual editor: the default, Polestar Unica or your own. Polestar Unica isn't included: see
  [Card font](docs/appearance.md#card-font).
- Polestar layout, as in the app: a spinner on the tile while the car is locking or unlocking, climate is stopping or
  a new charge limit is on its way; the Charge tile lights up above a 90% limit, with a note about the battery.

### Changed

- Polestar layout: one weight and two sizes of type, with tighter letter spacing.
- Polestar layout: a tile's text is plain, not the accent colour, while the car is locking, unlocking or starting
  climate.
- Polestar layout: square card corners (`square_corners: false` rounds them again), and climate that isn't running
  reads "Off".

## 1.3.1

### Fixed

- Compact layout: a Polestar seen from above sat a little high. It's now midway between the lane lines while driving, and
  in the same place with something open.

## 1.3.0

### Added

- **Compact layout** (`layout: compact`): one short card for a dashboard that isn't about the car. It shows the battery,
  the range, the car, and one line with the thing most worth knowing, over a bar with a mark at the charge limit. The
  picture follows the car: from the side when parked, from behind with the cable in, and from above while driving or
  with something open. An alarm outlines the whole card in red. See
  [Compact layout](docs/appearance.md#compact-layout).
- `tap_action` for the compact layout: open a dashboard page, a link or an entity. It has no controls, so a tap never
  sends anything to the car.
- The visual editor offers both.

## 1.2.0

### Added

- **Seat and steering wheel heating, and the climate temperature**, in the Climate tile's panel and on the Polestar
  layout's Climate page. Tap a seat to step through its levels.
- **Charge schedule times you can change.** Tap them for an editor with a start and an end.
- **Charge limit mode**: Daily, Long trip or Custom, on cars that have it. When the car sets the limit itself, the
  card says so instead of just leaving the slider out.
- **"Waiting for car" and "Car refused the change"** by the charge limit and the charge schedule. The charge current
  shows a refusal too.
- **Cold battery warning**, when the battery is or may get cold.
- Volvo C3 only: **this month's trips and distance** under the address (`hide: [trips]` leaves it out), the **cabin air
  filter**'s condition, and Volvo's own **charging cable on the car from above**, with the charge flap open and a green
  glow while charging.
- The lock shows "Locking…", "Unlocking…" and "Lock jammed".
- The visual editor has a picker for each of the new entities.

### Fixed

- `images.exterior_side_left` and `images.exterior_back` work without `views.driving` and `views.climate`.
- The built-in Hedvig Letters Sans font loads. Cards without Volvo Novum or a `fontFamily` showed the browser's plain
  sans-serif font before, so their text looks a little different now.
- The visual editor keeps `device` when the car isn't in the registry.
- Volvo C3's climate temperature is found from `device:`, and half degrees aren't rounded.
- Charging says "Won't finish in time" or "Charging fault" when that's the case, and charging with the car unlocked at
  home reads "Charging", with "Unlocked" above it.
- With every window and a door open, the Polestar layout's Exterior tile names the door.
- A command that fails says so for every control, and no longer logs an error in the browser.
- On narrow cards, and on a Polestar 2 at any width, the charging text no longer runs into the cable.

### Changed

- The − and + buttons on the Polestar layout send one command when you stop tapping, not one for each tap.
- A Polestar 2's picture from behind sits a little higher. If you set your own `overlay.cable_bottom` for one, add 8.1%
  to it, or set `overlay.back_raise: 0`.
- Removed the unused labels `aq_sensitive`, `aq_unhealthy`, `aq_very_unhealthy`, `aq_hazardous`, `due_now`,
  `timer_repeats` and `timer_once`.

## 1.1.0

### Added

All in the visual editor:

- **What's shown:** each button, command, tile, chip, the maintenance banner and the address can be turned off (`hide`).
- **Charging:** show the time left, the finish time, both or neither (`charge_time`), and the power or not (`show_power`).
- **Alerts:** how long something can stay open before it's a warning (`open_warn_minutes`), and a warning when the
  battery is low and the car isn't plugged in (`low_battery_warning`).
- **Your own buttons and readings** from any entities (`custom_buttons`, `custom_readings`).
- A picker for every entity, showing what the card found by itself.
- The climate animation can be set to heating or cooling (`images.climate_effect`).
- Colour pickers for the background and accent, and sliders for the cable and charge port.

### Changed

- In a Sections dashboard the card has a smallest size, so it can't be squeezed until it's cut off.
- With both charging times shown, the Polestar layout's Charge page also says the time left.
- The card redraws only when something it shows changes, instead of on every change in Home Assistant.

### Fixed

- The charging time left counts down between the car's updates, so it agrees with "Done at". It used to repeat the
  sensor's last value, which can be up to an hour old.
- "Done at" and the time left are hidden once that time has passed, until the car sends a new estimate.
- A lock that's unavailable or unknown says "Lock unknown" instead of "Unlocked".
- A battery level or range the car hasn't given shows as a dash instead of 0.
- The visual editor's Custom background and accent colour can be picked; they used to snap back to the default.
- The charge limit and current follow the car again after you've moved the slider, and go back, saying so, when the
  change can't be sent.
- Plugged in and not charging, the Charge panel (Polestar layout: the Charge page) offers "Start charging".
- Dismissing the maintenance banner on one car no longer brings back another's, and it stays dismissed when Home
  Assistant restarts. It comes back when the service becomes overdue, or for the next service.
- A service warning without days or distance to go says "Maintenance due", not "Maintenance overdue".
- A paused charge says "Charging paused", and an unknown charging status "Plugged in", instead of "Scheduled".
- The charging power no longer starts its own line with a dot.
- Tapping the fuel level opens its history on cars with a fuel level sensor.
- The Charge and Climate tiles, the maintenance banner and the Polestar layout's name work from the keyboard.

## 1.0.3

### Fixed

- The weather icon by the outside temperature lines up with the numbers instead of sitting a few pixels low.

### Changed

- The docs name the released Volvo C3 0.6.0 and Polestar C3 0.7.0 instead of their betas.

## 1.0.2

### Changed

- Climate shows what the car is doing instead of guessing from the outside temperature: "Cooling to 22°C",
  "Heating to 22°C" or "Ventilating" on the Polestar layout, "Cooling · 12 min left" on the climate tile, and the
  matching `climate: app` animation. It reads the new Climate action sensor and the Climate switch's `action` and
  `target_temperature`, from Volvo C3 0.6.0b2 or Polestar C3 0.7.0b2. With an older integration it guesses as before.

## 1.0.1

### Fixed

- Saving a timer you edited changes that timer, instead of adding a new one. The editor now uses the
  integration's `change_climate_timer` action for existing timers. Needs Volvo C3 0.6.0b1 or Polestar C3 0.7.0b1
  or later.

## 1.0.0

The first release. The card started as a fork of a card for Home Assistant's official Volvo integration and is now
made for the [Volvo C3](https://github.com/BeauGiles/ha-volvo-c3) and
[Polestar C3](https://github.com/BeauGiles/ha-polestar-c3) integrations.

**Needs:** Volvo C3 0.6.0 or Polestar C3 0.7.0 or later for climate timers and the outside weather. Everything
else works with earlier versions, and with the official Volvo integration.

### What it does

- **Set up from the car's device.** Pick the car (`device:`) and the card finds its entities, pictures and model.
  The card picker's new card starts with the first Volvo it finds, else the first Polestar.
- **Two layouts.** The Volvo app look, with a control bar and Charge and Climate tiles, or `layout: polestar`:
  Polestar's big charge and range, the car from above, and Exterior, Climate, Charge and Location pages.
- **The car's own pictures** in its own colour: from the side when parked, from behind when plugged in, from above
  when something is open, and driving up a road while in use.
- **What's open,** drawn on the overhead view: doors, windows, the boot, the bonnet and the sunroof.
- **Charging:** the cable plugged into the charge port, a glow behind the car while charging, the charge target,
  time left, power, AC or DC, and scheduled charging. The Polestar 2's picture is scaled to match the XC40's.
- **Climate:** start and stop, time left, air purification, and the Volvo app's heating and cooling animation.
- **Climate timers:** each timer's time and days with an on/off switch, the next one on the Climate tile ("Today
  07:00"), and an editor to add, change and delete them, in 12 or 24 hour time as Home Assistant is set.
- **Outside weather:** the car's own weather icon and temperature.
- **Warnings and maintenance:** chips for warnings and anything left open too long, and a maintenance banner.
- **Controls:** lock, climate, and a menu (flash, honk and more), each asking for a second tap.
- **Offline:** "Car offline · seen 2 h ago", so old readings aren't taken for live ones.
- **Your look:** Volvo or Polestar orange or the car's paint colour, the theme's or the paint's background, your
  font, light and dark. A visual editor for the common settings.

### Also in this release

- Docs split into pages under [`docs/`](docs/), and an interactive [gallery](gallery/index.html) of every state for
  an XC40 and a Polestar 2, which the README's pictures are taken from.
