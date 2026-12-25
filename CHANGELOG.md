# Changelog

## Unreleased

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

### Changed

- The card redraws only when something it shows changes, instead of on every change in Home Assistant.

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
