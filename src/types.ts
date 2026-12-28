import type { CompactTapAction } from "./compact";

export interface HomeAssistant {
  states: {
    [entityId: string]: {
      state: string;
      attributes: Record<string, any>;
      last_changed?: string;
    };
  };
  /** The entity registry as the frontend sees it (enabled entities only). Used by `device:`. */
  entities?: {
    [entityId: string]: {
      entity_id: string;
      device_id?: string | null;
      translation_key?: string | null;
      platform?: string;
    };
  };
  devices?: { [deviceId: string]: { name?: string | null; name_by_user?: string | null; model?: string | null } };
  locale?: { language?: string; time_format?: string };
  config?: { unit_system?: { length?: string } };
  themes?: {
    darkMode: boolean;
  };
  /** The state as Home Assistant shows it, translated and with its unit. */
  formatEntityState?(stateObj: unknown): string;
  callService(domain: string, service: string, serviceData?: Record<string, unknown>): Promise<unknown>;
}

export interface VolvoCardEntities {
  battery?: string;
  distance_to_empty_battery?: string;
  distance_to_empty_tank?: string;
  fuel_amount?: string;
  fuel_tank_capacity_l?: number;
  /** Fuel level sensor in % (e.g. Volvo C3's `sensor.<car>_fuel_level`). Used instead of
   *  `fuel_amount` / `fuel_tank_capacity_l` when set. */
  fuel_level?: string;
  charging_connection_status?: string;
  charging_status?: string;
  lock?: string;
  location?: string;
  start_climatisation?: string;
  stop_climatisation?: string;
  /** Alternative to start_climatisation/stop_climatisation for integrations that expose
   *  climate control as a single on/off switch (e.g. Volvo C3's `switch.*_climatization`)
   *  rather than momentary start/stop buttons. Takes precedence when set — the card reads
   *  the switch's real state instead of guessing it locally. */
  climatisation?: string;
  /** Remaining charging time, e.g. the Volvo integration's `estimated_charging_time` sensor (minutes).
   *  Shown on the right of the status line while charging, like the Volvo app ("1 h 17 min left"). */
  charging_time_left?: string;
  /** Live charging power sensor (any Watt or kW unit). Shown next to "Charging" as
   *  "Charging · 11.3 kW", rounded to one decimal kW. */
  charging_power?: string;
  /** Optional remote-control entities used by `controls: true`. */
  start_engine?: string;
  stop_engine?: string;
  engine_status?: string;
  flash?: string;
  honk?: string;
  honk_flash?: string;
  /** Sensor whose state is a human-readable address (e.g. from reverse geocoding) and whose
   *  optional `parked_since` attribute (ISO time) says since when the car stands there. */
  location_address?: string;
  /** `number.*` entity for the charge-limit target (%). Tapping the Charge tile opens a
   *  slider for it (and/or `charge_current_limit`) instead of that entity's history. */
  target_soc?: string;
  /** `select.*` for the charge limit's mode: `daily`, `long_trip` or `custom` (cars with charge limit presets). */
  target_soc_mode?: string;
  /** Whether the battery is, or is about to be, cold (Volvo C3 / Polestar C3's Cold battery sensor). A warning. */
  cold_battery?: string;
  /** Volvo C3: this month's trips and distance, under the address; and the cabin air filter's condition, in the
   *  Climate panel. */
  trips_this_month?: string;
  distance_this_month?: string;
  cabin_air_filter?: string;
  /** `number.*` entity for the charge current limit (A). See `target_soc`. */
  charge_current_limit?: string;
  /** Unlock-boot/tailgate action shown in the "…" menu. Either a `lock.*` entity
   *  (calls lock.unlock — e.g. Volvo C3's tailgate lock) or a momentary `button.*`
   *  entity (e.g. Polestar's "Unlock trunk"), detected from the entity_id's domain. */
  unlock_boot?: string;
  /** Cabin/air purification toggle (`switch.*`), shown in the "…" menu — reads and
   *  toggles its real on/off state, the same way `climatisation` does. */
  air_purification?: string;
  /** `binary_sensor.*` / `update.*` entities that count as warnings (door open, tyre warning,
   *  service due, 12V battery low, software update...). Any that is "on" shows a badge on the
   *  car photo. Filled in by `device:`; set it to `[]` to turn the badge off. */
  warnings?: string[];
  /** The car's climate timer switches (Volvo C3 / Polestar C3 Climate timers option). Found by `device:`, or from the
   *  device of the other entities set here; set it only to pick them by hand. */
  climate_timers?: string[];
  /** When the next switched-on climate timer has the car ready (a timestamp sensor). */
  next_climate_timer?: string;
  /** A `weather.*` entity whose condition shows as an icon by the outside temperature on the Polestar layout's
   *  Location tile. Defaults to Home Assistant's first weather entity (a daily one before an hourly one). */
  weather?: string;
  /** The car's Weather condition sensor (Volvo C3 / Polestar C3), whose icon shows by the outside temperature. Found
   *  by `device:`; set `""` to leave it out. */
  weather_condition?: string;
  /** Charging type sensor (AC / DC), shown on the status line while charging. */
  charging_type?: string;
  /** `time.*` entity with the charge schedule's start time. While the car waits to charge,
   *  the card says "Starts 11:00". */
  charge_schedule_start?: string;
  /** `switch.*` that turns the charge schedule on and off. When set, "Starts …" only shows
   *  while it is on. */
  charge_schedule?: string;
  /** Start and stop charging (a switch). */
  charging_switch?: string;
  /** `time.*` entity with the charge schedule's end time (Polestar layout: "11:00–14:00"). */
  charge_schedule_end?: string;
  /** `number.*` climate target temperature, set in the Climate panel or page. Polestar layout: "Cooling to 22°C"
   *  (22 when unset). */
  climate_target_temperature?: string;
  /** `select.*` heating levels (`off`, `level1` to `level3`) the climate uses, set in the Climate panel or page. */
  heat_front_left?: string;
  heat_front_right?: string;
  heat_rear_left?: string;
  heat_rear_right?: string;
  heat_steering_wheel?: string;
  /** Polestar layout's Car page and Exterior page. */
  lock_reduced?: string;
  odometer?: string;
  software_version?: string;
  trip_auto?: string;
  trip_manual?: string;
  avg_consumption?: string;
  avg_speed?: string;
  avg_speed_auto?: string;
  light_status?: string;
  brake_fluid?: string;
  washer_fluid?: string;
  coolant?: string;
  /** Climate time remaining (minutes). The Climate tile says "Running · 12 min left". */
  climate_time_left?: string;
  /** "on" while the car is being used (Volvo C3 and Polestar C3's In use sensor). */
  in_use?: string;
  /** The car's usage mode; "driving" counts as in use when there's no `in_use` sensor. */
  usage_mode?: string;
  /** "on" once the car says climate is running (Volvo C3 / Polestar C3's Climate active sensor). Until then a
   *  started climate shows as "Starting…". */
  climate_active?: string;
  /** What the running climate is doing: heating, cooling or ventilating (Volvo C3 0.6.0 / Polestar C3 0.7.0
   *  Climate action sensor). Polestar layout: "Cooling to 22°C"; picks the `climate: app` animation. Without it the
   *  card guesses from the outside temperature. */
  climate_action?: string;
  /** Outside temperature, for `images.views.climate: app` (heating or cooling animation). */
  exterior_temperature?: string;
  /** Doors, windows and other openings (`binary_sensor.*`, "on" = open). Each open one is its own
   *  warning ("Rear left window open") and, with Volvo C3's Car images sensor, shows on the overhead view. */
  door_fl?: string;
  door_fr?: string;
  door_rl?: string;
  door_rr?: string;
  window_fl?: string;
  window_fr?: string;
  window_rl?: string;
  window_rr?: string;
  sunroof?: string;
  tailgate?: string;
  hood?: string;
  fuel_flap?: string;
  charge_port?: string;
  /** Tyre warning (`binary_sensor.*`) with per-wheel `<wheel>_warning` (and Volvo C3's `<wheel>_pressure_kpa`)
   *  attributes, and Polestar C3's per-wheel pressure sensors. The warning chip names the wheel. */
  tyre_warning?: string;
  tyre_pressure_fl?: string;
  tyre_pressure_fr?: string;
  tyre_pressure_rl?: string;
  tyre_pressure_rr?: string;
  /** Days and distance to the next service, added to the service warning: "Service required · 12 days · 800 km". */
  days_to_service?: string;
  distance_to_service?: string;
  /** Polestar C3's Last command sensor: lets the card say "Done" once the car confirms a command. */
  last_command?: string;
  /** When the car last failed to apply a charging or climate timer change (a timestamp). A warning for 24 hours. */
  charging_error?: string;
  /** The car's connection: Volvo C3 / Polestar C3's Connection sensor (its `offline_since` attribute), and the
   *  Online / Available sensor. While the car is offline the card says so and since when. */
  connection?: string;
  online?: string;
  /** Air quality (PM2.5) inside the car, shown as a chip while air purification runs. */
  air_quality?: string;
  /** Vehicle info sensor (disabled by default in both integrations): its tank size and powertrain fill in
   *  `fuel_tank_capacity_l` and the car type when they aren't set. */
  vehicle_info?: string;
  /** Window, boot and sunroof buttons for the "…" menu. Each asks for a second tap to confirm. */
  open_windows?: string;
  close_windows?: string;
  open_boot?: string;
  close_boot?: string;
  open_sunroof?: string;
  close_sunroof?: string;
}

export interface VolvoCardImages {
  /** One entity holding every picture of the car as attributes, e.g. Volvo C3's or
   *  Polestar C3's `sensor.<car>_car_images`. Supplies `exterior_back` and `exterior_side_left` (and, from Volvo C3, the
   *  car's paint colour for `accentColor: car`); the two settings below still win when set. */
  car_images?: string;
  exterior_back?: string;
  exterior_side_left?: string;
  fallback?: string;
  /** Which of the `car_images` sensor's pictures to show (attribute names, see the sensor in
   *  Developer Tools → States). `parked` defaults to `exterior_side_left`, `plugged_in` to
   *  `exterior_back`. The cable overlay is tuned for the default rear view. */
  /** Which Car images picture to show in each state (an attribute name of the Car images sensor). `driving`
   *  is used while the car is in use and `climate` while climate runs unplugged; both fall back to `parked`.
   *  `climate: app` shows the overhead view with the Volvo app's animated heating or cooling (or air
   *  cleaning, while air purification runs), plugged in or not, when the Car images sensor has those frames. */
  views?: { parked?: string; plugged_in?: string; driving?: string; climate?: string };
  /** For `climate: app`: which animation to play. `auto` (default) picks heating below 18 °C outside
   *  (from `exterior_temperature`) and cooling above; without a reading it plays heating. */
  climate_effect?: "auto" | "heating" | "cooling";
  /** Show the overhead view with the open doors, windows, boot and sunroof drawn (Volvo C3's Car images sensor
   *  has the pictures). Defaults to true; set false to keep the usual picture. */
  show_openings?: boolean;
}

export interface VolvoCardOverlay {
  cable_bottom?: string;
  cable_width?: string;
  /** No longer used: the charging glow is drawn at the charge port (see renderChargeGlow). Kept so old configs still load. */
  pulse_left?: string;
  pulse_top?: string;
  /** Moves the charge port end (flap, socket and plug) within the cable drawing, in its 340 × 232 units: right and
   *  down are positive. */
  port_x?: number;
  port_y?: number;
  /** Turns the plug and port, in degrees clockwise. */
  port_angle?: number;
  /** Leans the flap and socket a further amount, in degrees clockwise, so they lie against the body. */
  port_tilt?: number;
  /** Moves the open flap alone, away from the socket, in the drawing's units: right and down are positive. */
  flap_x?: number;
  flap_y?: number;
  /** Shrinks (below 1) the plugged-in picture from behind, about where the car meets the ground, for a car whose
   *  rear picture is shot closer than Volvo's (Polestar's is about 1.4 times closer). 1 leaves it as it is. */
  back_scale?: number;
  /** Raises that picture, as a percentage of the card, to leave room under the car for the status text. */
  back_raise?: number;
}

export interface VolvoCardLabels {
  unlocked?: string;
  locked?: string;
  /** The lock is unavailable or unknown, so the card can't say which it is. */
  lock_unknown?: string;
  scheduled?: string;
  /** The warning when the battery is low and the car isn't plugged in. */
  low_battery?: string;
  /** Plugged in with charging paused. */
  paused?: string;
  charging?: string;
  lock?: string;
  unlock?: string;
  climate?: string;
  /** The lock while the car hasn't answered yet, or jammed. */
  locking?: string;
  unlocking?: string;
  jammed?: string;
  /** Header sub-labels and the charging-time suffix. */
  electric?: string;
  fuel?: string;
  fuel_level?: string;
  time_left?: string;
  /** Minutes word when less than an hour is left. A string, or plural forms keyed by
   *  Intl.PluralRules category, e.g. { one: "minuta", few: "minuty", many: "minut" }. */
  minutes?: string | Record<string, string>;
  /** Controls bar and tiles (`controls: true`). */
  start_car?: string;
  stop_car?: string;
  more?: string;
  flash?: string;
  honk?: string;
  honk_flash?: string;
  confirm?: string;
  charge?: string;
  charge_done_at?: string;
  charge_plugged_in?: string;
  charge_not_plugged_in?: string;
  /** The charger or the car reports a fault, and the car says it won't reach the target in time. */
  charge_fault?: string;
  charge_wont_finish?: string;
  /** The charge limit's mode, and what it means for the slider. */
  mode_daily?: string;
  mode_long_trip?: string;
  mode_custom?: string;
  limit_locked?: string;
  limit_to_custom?: string;
  /** A charge limit or schedule change that the car hasn't confirmed, or turned down. */
  waiting_for_car?: string;
  waiting_car_offline?: string;
  car_refused?: string;
  /** The charge schedule editor. */
  edit_schedule?: string;
  end?: string;
  same_times?: string;
  /** Climate settings: the temperature and the heating levels. */
  climate_settings?: string;
  temperature?: string;
  heat_front_left?: string;
  heat_front_right?: string;
  heat_rear_left?: string;
  heat_rear_right?: string;
  heat_steering_wheel?: string;
  heat_off?: string;
  heat_on?: string;
  heat_level?: string;
  next_start_only?: string;
  /** Cold battery warnings. */
  cold?: string;
  cold_and_low_soc?: string;
  cold_predicted?: string;
  cold_and_low_soc_predicted?: string;
  /** Volvo C3: "34 trips · 812 km", "This month", and the cabin air filter. */
  trip?: string;
  trips?: string;
  this_month?: string;
  cabin_air_filter?: string;
  filter_excellent?: string;
  filter_good?: string;
  filter_moderate?: string;
  filter_poor?: string;
  climate_running?: string;
  climate_off?: string;
  limit_advice?: string;
  limit_advice_polestar?: string;
  close?: string;
  climate_not_running?: string;
  purifying?: string;
  climate_starting?: string;
  climate_stopping?: string;
  /** The Climate tile after a start gave up without the car reporting climate running. */
  climate_failed?: string;
  /** The warning chip for the same. */
  climate_failed_warning?: string;
  /** Compact layout. */
  driving?: string;
  climate_on?: string;
  climate_is_starting?: string;
  /** Polestar layout. */
  ready_to_use?: string;
  in_use?: string;
  power?: string;
  charging_done?: string;
  cooling_to?: string;
  heating_to?: string;
  ventilating?: string;
  /** Climate tile while the car reports heating or cooling ("Cooling · 12 min left"). */
  heating?: string;
  cooling?: string;
  initializing?: string;
  exterior?: string;
  location?: string;
  limit?: string;
  doors_closed?: string;
  all_windows?: string;
  parked_since?: string;
  set_limits?: string;
  schedule?: string;
  start?: string;
  stop?: string;
  back?: string;
  open_map?: string;
  location_off?: string;
  location_off_help?: string;
  lock_reduced?: string;
  windows?: string;
  unlock_boot_text?: string;
  cancel?: string;
  air_quality_tab?: string;
  pm25?: string;
  aq_good?: string;
  aq_moderate?: string;
  at?: string;
  lights_and_horn?: string;
  horn?: string;
  more_options?: string;
  statistics?: string;
  last_trip?: string;
  since_reset?: string;
  distance?: string;
  average_speed?: string;
  average_consumption?: string;
  car_status?: string;
  car_health?: string;
  no_issues?: string;
  issues?: string;
  service?: string;
  lights?: string;
  fluids?: string;
  brake_fluid?: string;
  washer_fluid?: string;
  coolant?: string;
  specifications?: string;
  drivetrain?: string;
  battery_capacity?: string;
  model_year?: string;
  software?: string;
  lights_brake?: string;
  lights_fog?: string;
  lights_position?: string;
  lights_high_beam?: string;
  lights_low_beam?: string;
  lights_drl?: string;
  lights_turn?: string;
  lights_plate?: string;
  lights_side_marker?: string;
  parked_today?: string;
  parked_yesterday?: string;
  parked_on?: string;
  target_soc?: string;
  charge_current_limit?: string;
  /** Shown instead of "Scheduled" when the charging-status entity's own text says the
   *  session already finished (e.g. Volvo C3's "Done", reached at a target below 100%). */
  done?: string;
  unlock_boot?: string;
  start_charging?: string;
  stop_charging?: string;
  override_schedule?: string;
  charge_schedule?: string;
  purify_air?: string;
  sending?: string;
  sent?: string;
  not_sent?: string;
  command_done?: string;
  start_climate?: string;
  stop_climate?: string;
  stop_purifying?: string;
  on?: string;
  off?: string;
  /** "Starts 11:00" while waiting for the charge schedule. */
  starts_at?: string;
  /** Badge text for more than one warning: "2 warnings". */
  warnings?: string;
  /** Openings, tyres, service, connection and the window/boot buttons. */
  door_fl?: string;
  door_fr?: string;
  door_rl?: string;
  door_rr?: string;
  window_fl?: string;
  window_fr?: string;
  window_rl?: string;
  window_rr?: string;
  sunroof?: string;
  tailgate?: string;
  hood?: string;
  fuel_flap?: string;
  charge_port?: string;
  open?: string;
  tyre_fl?: string;
  tyre_fr?: string;
  tyre_rl?: string;
  tyre_rr?: string;
  tyre_low?: string;
  tyre_very_low?: string;
  tyre_high?: string;
  days?: string;
  maintenance_overdue?: string;
  maintenance_due?: string;
  dismiss?: string;
  charging_error?: string;
  offline?: string;
  last_seen?: string;
  ago?: string;
  open_windows?: string;
  close_windows?: string;
  open_boot?: string;
  close_boot?: string;
  open_sunroof?: string;
  close_sunroof?: string;
  air_quality?: string;
  /** Climate timers section. */
  climate_timers?: string;
  next_climate_timer?: string;
  timer_pending?: string;
  every_day?: string;
  add_timer?: string;
  new_timer?: string;
  edit_timer?: string;
  ready_at?: string;
  repeat_weekly?: string;
  timer_on?: string;
  save?: string;
  delete?: string;
  delete_confirm?: string;
  pick_a_day?: string;
  no_free_slot?: string;
  /** "Every Thu, Fri" under a repeating timer. */
  every?: string;
  /** The line under the Polestar layout's climate Start/Stop: `{temp}` is the climate temperature. */
  climate_info?: string;
  aq_bad?: string;
  aq_unknown?: string;
  /** The Climate tile's next timer while nothing runs: "Today 14:00", "Tomorrow 07:00". */
  today?: string;
  tomorrow?: string;
  /** "23°C outside" at the top of the Volvo layout's Climate panel. */
  outside?: string;
  /** The timer editor's 12 hour clock. */
  am?: string;
  pm?: string;
  outside_air_quality?: string;
  outside_pollen?: string;
  aq_in?: string;
  aq_updated?: string;
  aq_info_title?: string;
  aq_info_purify?: string;
  aq_info_purify_detail?: string;
  aq_info_pm25?: string;
  aq_info_indicators?: string;
  aq_info_good?: string;
  aq_info_moderate?: string;
  aq_info_bad?: string;
  aq_info_unknown?: string;
  aq_info_outside?: string;
  pollen_none?: string;
  pollen_very_low?: string;
  pollen_low?: string;
  pollen_moderate?: string;
  pollen_high?: string;
  pollen_very_high?: string;
}

/** One of your own buttons or readings (`custom_buttons`, `custom_readings`). */
export interface VolvoCustomItem {
  entity: string;
  /** Defaults to the entity's own name and icon. */
  name?: string;
  icon?: string;
}

export interface VolvoCardConfig {
  type: string;
  name?: string;
  /** The car's device (a device id, or any entity id of the car). Fills in every entity the
   *  Volvo C3 or Polestar C3 integration has for it, plus `images.car_images`; anything set
   *  under `entities` / `images` still wins. */
  device?: string;
  entities?: VolvoCardEntities;
  images?: VolvoCardImages;
  labels?: VolvoCardLabels;
  /** Selects a built-in cable/pulse overlay preset tuned for this model, e.g. "v60". See overlays.ts. */
  model?: string;
  /** Overrides individual overlay values — takes precedence over the `model` preset. */
  overlay?: VolvoCardOverlay;
  /** "classic" (default): range-first header. "app": battery-first header like the Volvo Cars app —
   *  a hybrid always shows battery %, electric range and fuel range, also while charging. */
  header?: "classic" | "app";
  /** In `header: app` mode for a BEV/ICE, swaps which stat is the big number: "battery"
   *  (default) matches the Volvo app; "range" puts total range first and shows a bare
   *  percentage below it (no lightning icon, no "electric" wording). No effect on hybrids
   *  or in `header: classic`. */
  appHeaderStat?: "battery" | "range";
  /** Any CSS `background` value (color, gradient, ...) applied to the card itself — e.g. to
   *  recreate the Volvo app's dark-blue tint for this specific card instance. Unset inherits
   *  the dashboard theme's card background, same as before.
   *
   *  Pass an object to use a different value per HA theme mode, e.g.
   *  `{ dark: "#141d27", light: "#d9e2e8" }` (Fjord Blue), or `{ dark: "#3a342a", light:
   *  "#e3dbcb" }` (Dune) for a color that's naturally light rather than dark. A mode left
   *  out of the object falls back to the theme's own card background. Overlay text color
   *  automatically follows whichever background is actually in effect — dark text over a
   *  light `#rrggbb`/`#rgb` value, white text otherwise — so a light brand color works in
   *  dark HA-theme mode too, the same as a dark one works in light mode. A gradient or other
   *  non-hex CSS value falls back to following the theme mode instead, since its brightness
   *  can't be measured.
   *
   *  `car` (for both modes, or as either mode's value) works the colours out from the paint colour the Car
   *  images sensor reports: a pale tint of it in light mode, a deep shade in dark mode. */
  background?: string | "car" | { dark?: string | "car"; light?: string | "car" };
  /** Overrides the card's accent color (default: the Volvo app's orange, or Polestar's on a Polestar; `car` for
   *  the paint colour) — used for the Lock button while unlocked, the engine "on"
   *  state, the Charge/Climate tile "on" highlight, and the charge-settings slider thumbs.
   *  Set this instead of `background` to brand a card with a manufacturer's accent color
   *  (e.g. Polestar's orange) the way their own app does — as a highlight on a normal dark
   *  card, not a full-bleed background wash. */
  accentColor?: string | "car";
  /** CSS `font-family` value for the whole card. Defaults to "Volvo Novum", "Hedvig Letters Sans", sans-serif:
   *  Volvo Novum when it's available (a theme or a dashboard resource with `@font-face` rules; it's licensed, so
   *  not bundled), else the built-in Hedvig Letters Sans. Set it only for another font; include a fallback. */
  fontFamily?: string;
  /** Polestar layout: square card corners, as in the app. On unless set to false. */
  square_corners?: boolean;
  /** `polestar`: the Polestar app's home screen (big charge and range, the car from above, four tiles that each
   *  open a page). `compact`: one short card with the level, range, car and one status line, and no controls.
   *  Unset: the usual layout. */
  layout?: "default" | "polestar" | "compact";
  /** Compact layout: what a tap does. Opens the battery's history when unset. */
  tap_action?: CompactTapAction;
  /** Adds the Volvo Cars app controls under the car: lock, climate, remote start and a "more"
   *  menu (flash / honk), plus Charge and Climate tiles. Unlock and remote start ask for a
   *  second tap to confirm. */
  controls?: boolean;
  /** Show the lock/climate pop-up when the car picture is tapped. Defaults to true. */
  show_actions?: boolean;
  /** Show the car's climate timers (one row per timer, with an on/off switch) when it has any. Defaults to true. */
  show_climate_timers?: boolean;
  /** Parts to leave out: the names in HIDEABLE and ACTIONS (options.ts), e.g. ["button_engine", "honk", "address"]. */
  hide?: string[];
  /** While charging, show the time left, the time it'll be done, both (default) or neither. */
  charge_time?: "both" | "left" | "done" | "none";
  /** Show the charging power, and AC or DC. Defaults to true. */
  show_power?: boolean;
  /** Minutes a door, window or flap can stay open before it's a warning. Defaults to 10. */
  open_warn_minutes?: number;
  /** Warn when the battery is at or below this % and the car isn't plugged in. Unset or 0: never. */
  low_battery_warning?: number;
  /** Your own buttons and readings, from any entities, under the card's own. */
  custom_buttons?: (string | VolvoCustomItem)[];
  custom_readings?: (string | VolvoCustomItem)[];
  /** Locale for plural forms and the clock in the Charge tile. Defaults to the HA user language. */
  locale?: string;
}

export type ChargeState = "idle" | "scheduled" | "paused" | "charging" | "done";
export type VehicleKind = "hybrid" | "bev" | "ice" | "unknown";
export type ChargeNote = "charge_fault" | "charge_wont_finish";
export type LockState = "locked" | "unlocked" | "locking" | "unlocking" | "jammed" | "unknown";
export type StatusKey =
  | "unlocked"
  | "locked"
  | "locking"
  | "unlocking"
  | "jammed"
  | "lock_unknown"
  | "scheduled"
  | "paused"
  | "charging"
  | "";
