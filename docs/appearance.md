# Appearance

[← Back to the README](../README.md)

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

The card plays what the car reports (the Climate action sensor, Volvo C3 0.6.0 or later). Without it, or while the
car is only ventilating, it picks heating below 18 °C outside and cooling above, from the car's outside temperature
sensor (`device:` finds it, or set `entities.exterior_temperature`). Set `climate_effect: heating` or `cooling` to fix it.

```yaml
images:
  views:
    climate: app
  climate_effect: auto    # auto (default), heating or cooling
```

## Cable & pulse overlay (per-model tuning)

The charge cable (drawn as an SVG, so it stays sharp at any size) is positioned as an overlay on top of the
car photo. While the car charges, a green glow spreads from the charge port, behind the car and the plug (on an XC40
and a Polestar 2 it's in front of the flap, which lies further back). It's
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
   Presets live in [`src/overlays.ts`](../src/overlays.ts). Right now that list is short (`v60`, `xc40`, `xc90`, `polestar 2`, plus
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
     port_x: -18          # moves the flap, socket and plug right (+) or left (-), in drawing units
     port_y: -2           # ... and down (+) or up (-); the cable bends to meet them
     port_angle: 0        # turns the plug and port clockwise, in degrees
     port_tilt: 14        # leans the flap and socket further, so they lie against the body
     back_scale: 1        # shrinks the plugged-in picture from behind (Polestar 2: 0.72)
     back_raise: 0        # raises that picture, in percent of the card (Polestar 2: 8.1)
     back_shift: 0        # moves it right (+) or left (-), in percent of the card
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
see Polestar's picture at full size (and re-fit the cable to match). `back_raise` lifts it to leave room under the car for the charging text; move
`cable_bottom` by the same amount.

Polestar's pictures of a 2023 Polestar 2 show the car smaller. For those the preset uses `back_scale` 0.891,
`back_raise` -0.24 and `back_shift` 1.3, which puts the tail lights where the newer car has them, so the cable stays
the same.

## Polestar app layout

`layout: polestar` swaps the whole card for the Polestar app's home screen:

- Charge and range in large type top left, over a bar filled to the charge level (with a mark at the charge limit),
  the car's name, and a line saying what it's doing: "Ready to use", "Plugged in", "Charging · done at 14:20",
  "Charging done", or "Cooling to 22°C", "Heating to 22°C" or "Ventilating" while climate runs, as the car reports
  it (the Climate action sensor, Volvo C3 0.6.0 or Polestar C3 0.7.0 or later). The temperature is the one the
  car reports while it runs, else `climate_target_temperature`, else 22. With an older integration it says "Heating
  to" when it's colder outside than the target, "Cooling to" otherwise. While charging, the battery and range turn the accent colour and
  the name and status give way to when it'll be done and the charging power, as in the app.
- The car from above on the right, nose up (`exterior_top_transparent`, or `images.views.parked`). On a Polestar 2,
  open doors are drawn swung out in the accent colour, open windows as a line along the glass, and an open boot or
  bonnet filled in whole; plugged in, a charging cable hangs from the charge port. In use, lane markings slide past
  either side of the car. Until the picture loads, a large faint model number stands in for it, like the app.
- Four square tiles: Exterior (locked or unlocked, or what's open), Climate (time left; "Starting", then
  "Initializing" once the car has the request), Charge (the charge limit, or when charging will finish) and
  Location (the address or zone, with the outside temperature and an icon for the weather). A tile goes solid accent when it needs a look: the
  car unlocked or open, climate starting up or running, charging, or a charge limit above 90% (with a note about the
  battery when it goes above). A spinner stands in for a tile's icon while the car is carrying out a command.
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
    (see [Outside weather](controls.md#outside-weather)). With the car's location entities turned off it says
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

The type follows Polestar's identity: one weight, two sizes. The card's corners are square, as in the app; `square_corners: false` rounds them.

It follows the HA theme's light or dark mode (white or black, with grey tiles), or `background:` when set. The
accent is Polestar orange unless `accentColor` says otherwise. `header`, `controls` and `show_actions` don't apply.

## Compact layout

`layout: compact` is one short card, about as tall as two tile cards, for a dashboard that isn't about the car.

<img src="../assets/screenshot-compact.jpg" alt="Two compact cards side by side: an XC40 charging, seen from behind, and a Polestar 2 parked and locked, seen from the side" width="560">

```yaml
type: custom:volvo-car-card
device: lock.xc40_lock
name: XC40
layout: compact
background: car
tap_action:
  action: navigate
  navigation_path: /dashboard-garage/volvo
```

- **The battery and range**, over a bar filled to the battery level. Plugged in, a mark shows the charge limit. The bar is
  green while charging, and orange at 20% or less while not plugged in (`low_battery_warning` changes the 20; 0 turns
  it off). A petrol or diesel car shows its fuel instead.
- **The car**, from the side when parked, from behind when plugged in, and from above while it's driven or something is
  open. Open doors are drawn as in the other layouts, with an accent line along each on an XC40 or EX40. It gets smaller on a
  narrow card, to keep clear of the range.
- **One status line**, the first of these that applies:
  1. An alarm or a battery thermal event, in red, with a red outline around the card
  2. "Car offline · seen 2 h ago", with the car and its readings faded
  3. What's open, in orange
  4. "Driving"
  5. "Unlocked" or "Lock jammed", in orange
  6. A charging fault, or "Won't finish in time", in orange
  7. "90% at 04:10" while charging, in green (`charge_time: left` shows the time left instead)
  8. "Climate on · 12 min left", in blue
  9. "Starts 23:00", "Charging paused", "Charging done" or "Plugged in"
  10. "Locked"

It has no controls. A tap opens the battery's history, or does what `tap_action` says: `navigate` (with
`navigation_path`), `url` (with `url_path`), `more-info` (with an `entity`) or `none`.

It uses the dashboard's own font unless `fontFamily` is set. `background`, `accentColor`, `labels`, `images.show_openings`,
`images.fallback` and `hide` (`warnings`, `offline`, `openings`, `charge_target`) work as in the other layouts. The other
warnings, such as a service that's due, don't show here, and `header`, `controls`, `images.views` and `overlay` don't
apply.

## App-style header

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

## Card background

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

## Card font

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

### Polestar Unica

The visual editor's **Font** list offers Polestar Unica, which is the same as:

```yaml
fontFamily: "'Polestar Unica', 'Hedvig Letters Sans', sans-serif"
```

It's licensed, so the card doesn't ship it. With your own copy, put the font files and a CSS file with `@font-face`
rules for `"Polestar Unica"` in `config/www/fonts/`:

```css
@font-face {
  font-family: "Polestar Unica";
  src: url("YourFont-Regular.woff2") format("woff2");
  font-weight: 400;
}
```

Then add the CSS file as a dashboard resource (`/local/fonts/polestar-unica.css`, type Stylesheet). Home Assistant
serves `config/www/` without a login.
