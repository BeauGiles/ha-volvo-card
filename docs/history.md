# History and development

[← Back to the README](../README.md)

## Where this card comes from

This card started as a fork of [RafalSzy/ha-volvo-card](https://github.com/RafalSzy/ha-volvo-card), itself a fork
of [ruudmens/ha-volvo-card](https://github.com/ruudmens/ha-volvo-card). Their options still work, so a card set up
for either behaves the same here. RafalSzy's notes on what that fork added:

> **RafalSzy's fork of [ruudmens/ha-volvo-card](https://github.com/ruudmens/ha-volvo-card)**
> is kept for a 2025 Volvo XC60 T6 PHEV and adds an optional layout that matches the
> Volvo Cars app. Everything else is identical to upstream, and the defaults are unchanged:
> without the new options the card behaves exactly like the original.
>
> <img src="../assets/app-style-card.png" alt="Volvo Car Card with app-style header, controls, tiles and address row (Polish labels)" width="360">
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
> Full description: [App-style header](appearance.md#app-style-header) and [Controls and tiles](controls.md#controls-and-tiles) and [Address row](configuration.md#address-row) below.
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
