import { VolvoCardConfig, VolvoCardEntities, VolvoCustomItem } from "./types";

/** Parts of the card that `hide:` can leave out. The visual editor lists them the other way round, as what's shown. */
export const HIDEABLE = {
  buttons: {
    button_lock: "Lock",
    button_climate: "Climate",
    button_engine: "Remote start",
    button_more: "More (…)",
  },
  tiles: {
    tile_charge: "Charge",
    tile_climate: "Climate",
    tile_exterior: "Exterior",
    tile_location: "Location",
  },
  picture: {
    warnings: "Warnings",
    air_quality: "Cabin air quality",
    charge_target: "Charge target",
    openings: "What's open",
    offline: "Car offline",
  },
  below: {
    maintenance: "Maintenance banner",
    address: "Address",
    away_location: "Street address and \"Away\"",
    trips: "This month's trips",
  },
} as const;

/** Commands `hide:` can leave out, by their name under `entities`. Hidden, they're gone from the "…" menu, the panels
 *  and the Polestar layout's pages. */
export const ACTIONS: Partial<Record<keyof VolvoCardEntities, string>> = {
  flash: "Flash",
  honk: "Honk",
  honk_flash: "Honk and flash",
  lock_reduced: "Lock with reduced alarm",
  unlock_boot: "Unlock boot",
  open_boot: "Open boot",
  close_boot: "Close boot",
  open_windows: "Open windows",
  close_windows: "Close windows",
  open_sunroof: "Open sunroof",
  close_sunroof: "Close sunroof",
  air_purification: "Purify air",
};

export function isHidden(config: VolvoCardConfig, part: string): boolean {
  return Array.isArray(config.hide) && config.hide.includes(part);
}

/** `custom_buttons` / `custom_readings`: each an entity id, or an entity with its own name and icon. */
export function customItems(list: (string | VolvoCustomItem)[] | undefined): VolvoCustomItem[] {
  return (Array.isArray(list) ? list : [])
    .map((x) => (typeof x === "string" ? { entity: x } : x))
    .filter((x): x is VolvoCustomItem => typeof x?.entity === "string" && x.entity.includes("."));
}

/** What tapping one of your own buttons calls: [domain, action], or undefined to open the entity instead (a select's
 *  options, a cover's position). */
export function customAction(entityId: string): [string, string] | undefined {
  const domain = entityId.split(".")[0];
  if (domain === "button" || domain === "input_button") return [domain, "press"];
  if (domain === "script" || domain === "scene") return [domain, "turn_on"];
  if (domain === "automation") return [domain, "trigger"];
  if (["switch", "input_boolean", "light", "fan"].includes(domain)) return [domain, "toggle"];
  return undefined;
}

/** Minutes something can stay open before it's a warning. */
export const OPEN_WARN_MINUTES = 10;

const s = "sensor";
const b = "binary_sensor";
/** The entity pickers in the visual editor: a section each, with the setting's label and the entity types it takes. */
export const ENTITY_GROUPS: { title: string; icon: string; roles: [keyof VolvoCardEntities, string, string[]][] }[] = [
  {
    title: "Battery and charging",
    icon: "mdi:battery-charging",
    roles: [
      ["battery", "Battery level", [s]],
      ["distance_to_empty_battery", "Electric range", [s]],
      ["charging_connection_status", "Charging cable", [s, b]],
      ["charging_status", "Charging status", [s]],
      ["charging_time_left", "Charging time left", [s]],
      ["charging_power", "Charging power", [s]],
      ["charging_type", "Charging type (AC or DC)", [s]],
      ["charging_switch", "Start and stop charging", ["switch"]],
      ["target_soc", "Charge limit", ["number", "input_number"]],
      ["target_soc_mode", "Charge limit mode", ["select"]],
      ["charge_current_limit", "Charge current", ["number", "input_number"]],
      ["charge_schedule", "Charge schedule on or off", ["switch"]],
      ["charge_schedule_start", "Charge schedule start", ["time"]],
      ["charge_schedule_end", "Charge schedule end", ["time"]],
      ["charging_error", "Last charging error", [s]],
      ["cold_battery", "Cold battery", [s]],
    ],
  },
  {
    title: "Fuel and engine",
    icon: "mdi:gas-station",
    roles: [
      ["fuel_level", "Fuel level (%)", [s]],
      ["fuel_amount", "Fuel amount", [s]],
      ["distance_to_empty_tank", "Fuel range", [s]],
      ["start_engine", "Remote start", ["button"]],
      ["stop_engine", "Remote stop", ["button"]],
      ["engine_status", "Engine running", [s, b]],
    ],
  },
  {
    title: "Lock and commands",
    icon: "mdi:lock",
    roles: [
      ["lock", "Lock", ["lock"]],
      ["lock_reduced", "Lock with reduced alarm", ["button"]],
      ["unlock_boot", "Unlock boot", ["lock", "button"]],
      ["open_boot", "Open boot", ["button"]],
      ["close_boot", "Close boot", ["button"]],
      ["open_windows", "Open windows", ["button"]],
      ["close_windows", "Close windows", ["button"]],
      ["open_sunroof", "Open sunroof", ["button"]],
      ["close_sunroof", "Close sunroof", ["button"]],
      ["flash", "Flash", ["button"]],
      ["honk", "Honk", ["button"]],
      ["honk_flash", "Honk and flash", ["button"]],
      ["last_command", "Last command", [s]],
    ],
  },
  {
    title: "Climate and air",
    icon: "mdi:fan",
    roles: [
      ["climatisation", "Climate switch", ["switch"]],
      ["start_climatisation", "Start climate", ["button"]],
      ["stop_climatisation", "Stop climate", ["button"]],
      ["climate_active", "Climate running", [b]],
      ["climate_action", "Heating or cooling", [s]],
      ["climate_time_left", "Climate time left", [s]],
      ["climate_target_temperature", "Climate temperature", ["number"]],
      ["heat_front_left", "Front left seat heating", ["select"]],
      ["heat_front_right", "Front right seat heating", ["select"]],
      ["heat_rear_left", "Rear left seat heating", ["select"]],
      ["heat_rear_right", "Rear right seat heating", ["select"]],
      ["heat_steering_wheel", "Steering wheel heating", ["select"]],
      ["cabin_air_filter", "Cabin air filter", [s]],
      ["next_climate_timer", "Next climate timer", [s]],
      ["air_purification", "Purify air", ["switch"]],
      ["air_quality", "Cabin air quality", [s]],
      ["exterior_temperature", "Outside temperature", [s]],
      ["weather_condition", "Weather at the car", [s]],
      ["weather", "Weather, if the car has none", ["weather"]],
    ],
  },
  {
    title: "Doors and windows",
    icon: "mdi:car-door",
    roles: [
      ["door_fl", "Front left door", [b]],
      ["door_fr", "Front right door", [b]],
      ["door_rl", "Rear left door", [b]],
      ["door_rr", "Rear right door", [b]],
      ["window_fl", "Front left window", [b]],
      ["window_fr", "Front right window", [b]],
      ["window_rl", "Rear left window", [b]],
      ["window_rr", "Rear right window", [b]],
      ["sunroof", "Sunroof", [b]],
      ["tailgate", "Boot", [b]],
      ["hood", "Bonnet", [b]],
      ["fuel_flap", "Fuel flap", [b]],
      ["charge_port", "Charge port", [b]],
    ],
  },
  {
    title: "Tyres and service",
    icon: "mdi:car-wrench",
    roles: [
      ["tyre_warning", "Tyre warning", [b]],
      ["tyre_pressure_fl", "Front left tyre pressure", [s]],
      ["tyre_pressure_fr", "Front right tyre pressure", [s]],
      ["tyre_pressure_rl", "Rear left tyre pressure", [s]],
      ["tyre_pressure_rr", "Rear right tyre pressure", [s]],
      ["days_to_service", "Days to service", [s]],
      ["distance_to_service", "Distance to service", [s]],
      ["light_status", "Lights", [b]],
      ["brake_fluid", "Brake fluid", [b]],
      ["washer_fluid", "Washer fluid", [b]],
      ["coolant", "Coolant", [b]],
    ],
  },
  {
    title: "Location, trips and car details",
    icon: "mdi:map-marker",
    roles: [
      ["location", "Location", ["device_tracker"]],
      ["location_address", "Address", [s]],
      ["in_use", "In use", [b]],
      ["usage_mode", "Usage mode", [s]],
      ["online", "Online", [b]],
      ["connection", "Connection", [s]],
      ["odometer", "Odometer", [s]],
      ["trip_auto", "Last trip", [s]],
      ["trip_manual", "Trip since reset", [s]],
      ["trips_this_month", "Trips this month", [s]],
      ["distance_this_month", "Distance this month", [s]],
      ["avg_speed_auto", "Average speed, last trip", [s]],
      ["avg_speed", "Average speed since reset", [s]],
      ["avg_consumption", "Average consumption", [s]],
      ["software_version", "Software version", [s]],
      ["vehicle_info", "Vehicle info", [s]],
    ],
  },
];
