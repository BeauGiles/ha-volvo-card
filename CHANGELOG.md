# Changelog

## Unreleased

### Added

- **Seat and steering wheel heating, and the climate temperature**, in the Climate tile's panel and on the Polestar
  layout's Climate page. Tap a seat to step through its levels.
- **Charge schedule times you can change.** Tap them for an editor with a start and an end.
- **Charge limit mode**: Daily, Long trip or Custom, on cars that have it. When the car sets the limit itself, the
  card says so instead of just leaving the slider out.
- **"Waiting for car" and "Car refused the change"** by the charge limit, charge current and charge schedule.
- **Cold battery warning**, when the battery is or may get cold.
- Volvo C3 only: **this month's trips and distance** under the address (`show_trips: false` hides it), the **cabin air
  filter**'s condition, and Volvo's own **charging cable on the car from above**, with the charge flap open and a green
  glow while charging.
- The lock shows "Locking…", "Unlocking…" and "Lock jammed".

### Fixed

- A lock that's unavailable or unknown no longer shows as "Unlocked".
- A missing battery level, range or fuel level shows a dash instead of 0.
- The charge limit and charge current follow the car again after you change them on the card.
- Dismissing one car's maintenance banner no longer brings back another car's.
- The visual editor keeps "Custom" for the background and accent while you pick a colour, and keeps `device` when the
  car isn't in the registry.
- `images.exterior_side_left` and `images.exterior_back` work without `views.driving` and `views.climate`.
- The built-in Hedvig Letters Sans font loads. Cards without Volvo Novum or a `fontFamily` showed the browser's plain
  sans-serif font before, so their text looks a little different now.
- Volvo C3's climate temperature is found from `device:`, and half degrees aren't rounded.
- Charging says "Won't finish in time" or "Charging fault" when that's the case, an unavailable charging status no
  longer reads "Scheduled", and charging with the car unlocked at home reads "Charging", with "Unlocked" above it.
- With every window and a door open, the Polestar layout's Exterior tile names the door.
- A command that fails says so for every control, and no longer logs an error in the browser.
- On narrow cards, and on a Polestar 2 at any width, the charging text no longer runs into the cable.

### Changed

- The Charge and Climate tiles, the maintenance banner and the Polestar layout's name box work from the keyboard.
- The card redraws only when something it shows changes, and tells dashboards its real height.
- The − and + buttons on the Polestar layout send one command when you stop tapping, not one for each tap.
- A Polestar 2's picture from behind sits a little higher. If you set your own `overlay.cable_bottom` for one, add 8.1%
  to it, or set `overlay.back_raise: 0`.
- Removed the unused labels `aq_sensitive`, `aq_unhealthy`, `aq_very_unhealthy`, `aq_hazardous`, `due_now`,
  `timer_repeats` and `timer_once`.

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
