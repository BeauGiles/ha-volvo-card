import { HomeAssistant, VolvoCardEntities } from "./types";

/**
 * Card setting -> the entity keys (`<domain>:<translation_key>`) the Volvo C3 (`volvo_au`) and
 * Polestar C3 (`polestar`) integrations use for it. The first one the car has wins. Entity ids
 * differ per install (they follow the car's name, and change when it's renamed); the keys don't.
 */
const ROLE_KEYS: Partial<Record<keyof VolvoCardEntities, string[]>> = {
  battery: ["sensor:battery_soc", "sensor:battery_level"],
  distance_to_empty_battery: ["sensor:range_km", "sensor:range"],
  distance_to_empty_tank: ["sensor:fuel_range"],
  fuel_level: ["sensor:fuel_level"],
  fuel_amount: ["sensor:fuel_amount"],
  charging_connection_status: ["sensor:charger_connection"],
  charging_status: ["sensor:charging_status"],
  charging_time_left: ["sensor:time_to_full"],
  charging_power: ["sensor:charging_power"],
  charging_type: ["sensor:charging_type"],
  charge_schedule_start: ["time:charge_schedule_start", "time:charge_timer_start"],
  charge_schedule: ["switch:charging_schedule", "switch:charge_timer"],
  lock: ["lock:lock"],
  unlock_boot: ["lock:tailgate_lock", "lock:boot_lock"],
  location: ["device_tracker:location"],
  location_address: ["sensor:location_address"],
  climatisation: ["switch:climatization", "switch:climate"],
  climate_time_left: ["sensor:climate_time_remaining"],
  air_purification: ["switch:air_purification"],
  flash: ["button:flash"],
  honk: ["button:honk"],
  honk_flash: ["button:honk_flash"],
  start_engine: ["button:engine_remote_start"],
  stop_engine: ["button:engine_remote_stop"],
  engine_status: ["sensor:engine_remote_start_status"],
  target_soc: ["number:target_soc"],
  in_use: ["binary_sensor:in_use"],
  usage_mode: ["sensor:usage_mode", "sensor:availability_usage_mode"],
  exterior_temperature: ["sensor:exterior_temperature", "sensor:outside_temperature"],
  charge_current_limit: ["number:charge_current_limit", "number:amp_limit"],
};

/** Entities that count as a warning when "on", in the order the badge lists them. */
export const WARNING_KEYS = [
  "binary_sensor:alarm_triggered",
  "binary_sensor:battery_thermal_event",
  "binary_sensor:any_door_open",
  "binary_sensor:hood",
  "binary_sensor:tailgate",
  "binary_sensor:tyre_warning",
  "binary_sensor:low_voltage_battery_warning",
  "binary_sensor:low_voltage_battery",
  "binary_sensor:brake_fluid_warning",
  "binary_sensor:brake_fluid_problem",
  "binary_sensor:engine_coolant_warning",
  "binary_sensor:engine_coolant_problem",
  "binary_sensor:oil_level_warning",
  "binary_sensor:washer_fluid_warning",
  "binary_sensor:washer_fluid_problem",
  "binary_sensor:light_warning",
  "binary_sensor:light_failure",
  "binary_sensor:service_warning",
  "binary_sensor:service_required",
  "update:software_update",
];

/** The device id `device:` names: a device id as is, or the device of an entity id. */
export function deviceIdOf(hass: HomeAssistant, device: string | undefined): string | undefined {
  if (!device) return undefined;
  if (device.includes(".")) return hass.entities?.[device]?.device_id ?? undefined;
  return device;
}

/** `<domain>:<translation_key>` -> entity id, for every entity of one device. */
function keyedEntities(hass: HomeAssistant, deviceId: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const entry of Object.values(hass.entities ?? {})) {
    if (entry.device_id !== deviceId || !entry.translation_key) continue;
    const key = `${entry.entity_id.split(".")[0]}:${entry.translation_key}`;
    if (!out.has(key)) out.set(key, entry.entity_id);
  }
  return out;
}

export interface DeviceSetup {
  entities: VolvoCardEntities;
  carImages?: string;
}

/** Every card setting the device has an entity for (see ROLE_KEYS), the warnings and the Car images sensor. */
export function entitiesFromDevice(hass: HomeAssistant, device: string | undefined): DeviceSetup {
  const deviceId = deviceIdOf(hass, device);
  if (!deviceId) return { entities: {} };
  const keyed = keyedEntities(hass, deviceId);
  const entities: VolvoCardEntities = {};
  for (const [role, keys] of Object.entries(ROLE_KEYS) as [keyof VolvoCardEntities, string[]][]) {
    const id = keys.map((k) => keyed.get(k)).find(Boolean);
    if (id) (entities as Record<string, unknown>)[role] = id;
  }
  entities.warnings = WARNING_KEYS.map((k) => keyed.get(k)).filter((id): id is string => !!id);
  return { entities, carImages: keyed.get("sensor:car_images") };
}

/** A warning's own name: its friendly name without the car's name in front ("XC40 Tyre warning" -> "Tyre warning"). */
export function warningName(hass: HomeAssistant, entityId: string): string {
  const st = hass.states[entityId];
  const friendly: string = st?.attributes?.friendly_name || entityId;
  const deviceId = hass.entities?.[entityId]?.device_id;
  const dev = deviceId ? hass.devices?.[deviceId] : undefined;
  for (const prefix of [dev?.name_by_user, dev?.name]) {
    if (prefix && friendly.startsWith(`${prefix} `)) return friendly.slice(prefix.length + 1);
  }
  return friendly;
}

/** Whether a warning entity is currently raised ("on" for binary sensors and update entities). */
export function warningActive(hass: HomeAssistant, entityId: string): boolean {
  return hass.states[entityId]?.state === "on";
}
