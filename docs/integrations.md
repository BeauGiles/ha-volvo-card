# Volvo C3 and Polestar C3

[← Back to the README](../README.md)

## Using [Volvo C3](https://github.com/BeauGiles/ha-volvo-c3) instead of the official Volvo integration

Entity IDs are always config, never code (see [Card config](configuration.md#card-config) below), so the card works with the
Volvo C3 integration (domain `volvo_au`) by pointing it at that integration's entities. A few things work
differently, and better:

- **Pictures need no setup.** The integration's **Car images** sensor (`sensor.<car>_car_images`) holds every
  picture of your car as built (paint, wheels and trim), re-read once a day. Set `images.car_images` to it and the
  card uses its `exterior_back` and `exterior_side_left` pictures. The links aren't signed or short-lived, and they
  load in the browser straight from Volvo, so there's no template sensor and no `volvo.get_image_url` call.
  To show a different picture, name its attribute under `images.views` (see
  [Picking the pictures](appearance.md#picking-the-pictures)).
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
| `location` | `device_tracker.<car>_parked_location` (`_location` before Volvo C3 0.6.6b2) |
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
| `charge_schedule_end` | `time.<car>_charge_schedule_stop` |
| `target_soc_mode` | `select.<car>_target_soc_setting_type` |
| `climate_target_temperature` | `number.<car>_climate_temperature` |
| `heat_front_left`, ... | `select.<car>_front_left_seat`, ... |
| `cold_battery` | `sensor.<car>_cold_battery_status` |
| `trips_this_month` / `distance_this_month` | `sensor.<car>_trips_this_month` / `_distance_this_month` |
| `cabin_air_filter` | `sensor.<car>_cabin_air_filter` |
| `climate_time_left` | `sensor.<car>_climate_time_remaining` |
| `climate_action` | `sensor.<car>_climate_action` |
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
  location: device_tracker.xc40_abc123_parked_location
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
  different picture, name its attribute under `images.views` (see [Picking the pictures](appearance.md#picking-the-pictures)).
- **Polestar orange by default.** With `model` set to any Polestar (`Polestar 2`, `Polestar 3`, `Polestar 4`,
  `Polestar 5`, or `P2` and so on), the accent is Polestar's orange `#fe7c0c` without setting `accentColor`.
  Polestar doesn't report a paint colour, so `accentColor: car` has no effect.
- **Charging states.** Polestar's detailed charging status is understood: paused sessions show **Charging paused**, scheduled
  ones **Scheduled**, "Charge level good to go" shows **Done**, and discharging to a home or devices (V2H, V2L)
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
| `charge_schedule_end` | `time.<car>_charge_timer_stop` |
| `target_soc_mode` | `select.<car>_target_soc_setting_type` |
| `climate_target_temperature` | `number.<car>_climate_target_temperature` |
| `heat_front_left`, ... | `select.<car>_climate_front_left_seat`, ... |
| `cold_battery` | `sensor.<car>_cold_battery_status` |
| `climate_time_left` | `sensor.<car>_climate_time_remaining` |
| `climate_action` | `sensor.<car>_climate_action` |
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
[the image backend](official-volvo-integration.md#car-pictures-the-image-backend)),
cropped the same way as in the app, alongside a headline range/battery stat, a secondary fuel/
electric stat, lock/charging status text, and (for PHEV/BEV) a charging pulse animation and
charge-cable overlay when plugged in.
