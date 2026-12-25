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

**Requirements:** Home Assistant with [Volvo C3](https://github.com/BeauGiles/ha-volvo-c3) or
[Polestar C3](https://github.com/BeauGiles/ha-polestar-c3). Climate timers and the outside weather need Volvo C3
0.6.0 or Polestar C3 0.7.0 or later. Home Assistant's official Volvo integration works too, with a little setup:
see [Using the official Volvo integration](docs/official-volvo-integration.md). What's changed:
[CHANGELOG](CHANGELOG.md).

<img src="assets/dark-mode-parked.jpg" alt="A new card as it starts out: an XC40, parked and locked, with the app-style header, controls and address" width="280">

## What it does

- **Three layouts.** The Volvo app look (the default) with a control bar and Charge and Climate tiles, or
  `layout: polestar`: the Polestar app's big charge and range, the car from above, and four tiles that each open
  a page (Exterior, Climate, Charge, Location). `layout: compact` is one short card for a busy dashboard: level, range,
  the car and one status line.
- **The car's own pictures** from the integration's Car images sensor, in your car's colour: from the side when
  parked, from behind when plugged in.
- **What's open.** An open door, window, boot, bonnet or sunroof switches to the overhead view with it drawn
  open, built from Volvo's own picture layers. The XC40 adds orange lines for the bonnet and boot, and a Polestar 2
  is drawn with its openings in orange.
- **In use.** While the car is being driven it drives up a road, nose first, with the lane markings sliding past.
- **Charging.** The cable and a charging glow, the charge target, the time left and when it'll be done, the power,
  AC or DC, and when a scheduled charge starts. Change the limit, its mode, the current and the schedule.
- **Climate.** Start and stop, time left, the temperature, seat and steering wheel heating, and the Volvo app's heating and cooling animation (`views.climate: app`).
- **Climate timers.** One row per timer the car has, with its time, days and an on/off switch, when the next one
  has the car ready, and an editor to add, change and delete them.
- **Warnings.** Chips for warnings and anything left open too long, and a maintenance banner you can dismiss.
- **Controls.** Lock, climate, and a "…" menu (Flash, honk and more), each asking for a second tap to confirm.
- **Offline.** "Car offline · seen 2 h ago" while the car is offline, so old readings aren't taken for live ones.
- **Your look.** The Volvo app's orange or Polestar orange, or your car's paint colour; the theme's background,
  the paint's, or your own; your own font. Light and dark.
- **Visual editor** for nearly everything: what's shown, alerts, your own buttons and readings, colours, pictures, the
  cable's place and every entity. Only the wording (`labels`) and a few picture links stay in YAML.

It also works with Home Assistant's official Volvo integration, as the card it's forked from did; see
[Where this card comes from](docs/history.md#where-this-card-comes-from).

## Documentation

- [Installation](docs/installation.md): HACS or by hand, and adding the card to a dashboard
- [Configuration](docs/configuration.md): every card option, setting up from the car's device, warnings, the address row and translations
- [Volvo C3 and Polestar C3](docs/integrations.md): what the card uses from each integration
- [Appearance](docs/appearance.md): the Polestar layout, app-style header, background, font, pictures and the cable overlay
- [Controls, climate timers and weather](docs/controls.md): the controls and tiles, climate timers and outside weather
- [Screenshots](docs/screenshots.md): every state in light and dark, and the card gallery
- [Live gallery](https://beaugiles.github.io/ha-volvo-card/gallery/): try every state of the card in your browser, no Home Assistant needed
- [Using the official Volvo integration](docs/official-volvo-integration.md): the car pictures setup it needs
- [History and development](docs/history.md): where the card comes from, and building it
