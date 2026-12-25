import { ChargeNote, ChargeState, HomeAssistant, LockState, StatusKey, VehicleKind, VolvoCardEntities } from "./types";

export function getState(hass: HomeAssistant, entityId?: string): string | undefined {
  if (!entityId) return undefined;
  return hass.states[entityId]?.state;
}

export function getAttr(hass: HomeAssistant, entityId: string | undefined, attr: string): any {
  if (!entityId) return undefined;
  return hass.states[entityId]?.attributes?.[attr];
}

/**
 * `value` can be either an entity ID (whose `attr` attribute holds the image URL) or a literal
 * URL/local path (e.g. `/local/assets/car.png`) — whichever it is, this returns the URL to use.
 */
export function resolveImage(hass: HomeAssistant, value: string | undefined, attr: string): string | undefined {
  if (!value) return undefined;
  if (hass.states[value] !== undefined) {
    return getAttr(hass, value, attr) || undefined;
  }
  if (/^[a-z_]+\.[a-z0-9_]+$/.test(value)) return undefined; // an entity that doesn't exist (yet)
  return value;
}

export function numState(hass: HomeAssistant, entityId?: string): number | undefined {
  const s = getState(hass, entityId);
  if (s === undefined) return undefined;
  const n = parseFloat(s);
  return Number.isNaN(n) ? undefined : n;
}

/** The entity exists and isn't unavailable, so it can be shown or used. */
export function isUsable(hass: HomeAssistant, entityId?: string): entityId is string {
  const s = getState(hass, entityId);
  return s !== undefined && s !== "unavailable";
}

/** The entity has a state that says something: not missing, unavailable or unknown. */
export function isKnown(hass: HomeAssistant, entityId?: string): boolean {
  const s = getState(hass, entityId);
  return !!s && s !== "unavailable" && s !== "unknown";
}

/**
 * What the lock says. Polestar C3 reports "locking" and "unlocking" for up to a minute, until the car answers.
 * "unknown" is anything that doesn't say, such as an unavailable lock: that must not read as unlocked.
 */
export function lockState(hass: HomeAssistant, entityId?: string): LockState {
  const s = getState(hass, entityId);
  if (s === "locked" || s === "unlocked" || s === "locking" || s === "unlocking" || s === "jammed") return s;
  if (s === "open" || s === "opening") return "unlocked";
  return "unknown";
}

export function round(n: number | undefined): number {
  return Math.round(n ?? 0);
}

/**
 * Vehicle kind is derived from which entities the user configured, not a
 * config flag — an unconfigured entity means "this vehicle doesn't have
 * that system" (e.g. no fuel entities on a full EV).
 */
export function deriveVehicleKind(entities: VolvoCardEntities): VehicleKind {
  const hasBattery = !!(entities.battery && entities.distance_to_empty_battery);
  const hasFuel = !!((entities.fuel_amount || entities.fuel_level) && entities.distance_to_empty_tank);
  if (hasBattery && hasFuel) return "hybrid";
  if (hasBattery) return "bev";
  if (hasFuel) return "ice";
  return "unknown";
}

export function isConnected(hass: HomeAssistant, entities: VolvoCardEntities): boolean {
  const connStatus = (getState(hass, entities.charging_connection_status) || "").toLowerCase();
  return connStatus.includes("connect") && !connStatus.includes("disconnect");
}

/** Charging statuses that mention charging but aren't energy going into the car (Volvo C3 and
 *  Polestar C3): discharging to a home or devices, paused or planned sessions, and the
 *  "will / won't finish in time" and "good to go" notices. */
const NOT_CHARGING = /not|discharg|paused|schedul|good_to_go|en_route|won.?t|will|cannot|error|fault/;

export function isCharging(hass: HomeAssistant, entities: VolvoCardEntities): boolean {
  const chargeStateStr = (getState(hass, entities.charging_status) || "").toLowerCase();
  return chargeStateStr.includes("charg") && !NOT_CHARGING.test(chargeStateStr);
}

/**
 * Charging state only applies to vehicles with a battery. ICE vehicles are
 * always treated as idle (no plug, no charging UI, no pulse/cable overlay) —
 * this falls out naturally since an ICE config has no charging entities set,
 * so isConnected()/isCharging() are already false, but it's made explicit
 * here rather than relying on that as an implicit side effect.
 *
 * "Scheduled" was originally the catch-all for "connected but not actively
 * charging" — accurate for an integration whose only other charging_status
 * value means "waiting for the timer". Some integrations (e.g. Volvo C3)
 * also report a distinct "Done" (session finished, possibly below 100% when
 * charging to a target below full) and/or "Idle" — neither of which implies
 * a pending schedule, so they're read from the entity's own text rather than
 * folded into "scheduled". Polestar C3 adds "charge_level_is_good_to_go" (read
 * as done) and discharging to a home or devices, or an error (read as idle:
 * plugged in, nothing pending). A paused session is its own state, and a status sensor with nothing
 * to say (unknown, unavailable) is idle: plugged in is all the card knows then.
 */
export function deriveChargeState(
  hass: HomeAssistant,
  entities: VolvoCardEntities,
  kind: VehicleKind
): ChargeState {
  if (kind === "ice") return "idle";
  if (!isConnected(hass, entities)) return "idle";
  if (isCharging(hass, entities)) return "charging";
  const s = (getState(hass, entities.charging_status) || "").toLowerCase();
  if (entities.charging_status && (!s || s === "unknown" || s === "unavailable")) return "idle";
  if (/paused/.test(s)) return "paused";
  if (/schedul/.test(s)) return "scheduled"; // "scheduled charging will complete" is still pending
  if (/\bdone\b|complete|finished|good_to_go/.test(s)) return "done";
  if (/\bidle\b|discharg|error|fault/.test(s)) return "idle";
  return "scheduled";
}

/**
 * What's wrong with charging, which the charge state alone doesn't say: the charger or the car reports a fault, or
 * the car says it won't reach the target in the time it has.
 */
export function chargeNote(hass: HomeAssistant, entities: VolvoCardEntities, kind: VehicleKind): ChargeNote | null {
  if (kind === "ice") return null;
  if ((getState(hass, entities.charging_connection_status) || "").toLowerCase() === "fault") return "charge_fault";
  if (!isConnected(hass, entities)) return null;
  const s = (getState(hass, entities.charging_status) || "").toLowerCase();
  if (/error|fault/.test(s)) return "charge_fault";
  if (/will_not_finish|cannot_complete/.test(s)) return "charge_wont_finish";
  return null;
}

/**
 * Distance unit for a range sensor: the entity's own unit (Home Assistant converts it to the
 * user's unit system), else the Home Assistant unit system, else km.
 */
export function distanceUnit(hass: HomeAssistant, entityId?: string): string {
  const fromEntity = getAttr(hass, entityId, "unit_of_measurement");
  if (fromEntity) return fromEntity;
  return hass.config?.unit_system?.length === "mi" ? "mi" : "km";
}

/**
 * Whether the car counts as home for the "Unlocked" warning. Without a location entity, or when
 * it has no usable state (unavailable, unknown), the card can't tell, so it warns anyway.
 */
function isHome(hass: HomeAssistant, entities: VolvoCardEntities): boolean {
  const where = getState(hass, entities.location);
  if (!where || where === "unavailable" || where === "unknown") return true;
  return where === "home";
}

/** The lock when it needs a look: unlocked at home, or, wherever the car is, on its way or jammed. */
export function lockNote(hass: HomeAssistant, entities: VolvoCardEntities): "unlocked" | "locking" | "unlocking" | "jammed" | null {
  const lock = lockState(hass, entities.lock);
  if (lock === "locking" || lock === "unlocking" || lock === "jammed") return lock;
  return lock === "unlocked" && isHome(hass, entities) ? "unlocked" : null;
}

export function statusKey(
  hass: HomeAssistant,
  entities: VolvoCardEntities,
  chargeState: ChargeState,
  kind: VehicleKind
): StatusKey {
  const lock = lockState(hass, entities.lock);
  const isLocked = lock === "locked";
  const note = lockNote(hass, entities);
  const unknown = entities.lock && lock === "unknown" ? "lock_unknown" : "";
  if (kind === "ice") return note ?? (isLocked ? "locked" : unknown);

  // The power reading follows the status, so while charging it says so; the card puts the lock on the line above.
  if (chargeState === "charging") return "charging";
  if (note) return note;
  const isFullyCharged = (numState(hass, entities.battery) ?? 0) >= 100;
  // "Done" only shows on the Charge tile, not up here — repeating it over the car photo
  // is redundant, so a finished session just falls through to the plain locked/unlocked
  // text below, the same way idle does.
  if (chargeState === "scheduled") {
    return isFullyCharged && isLocked ? "locked" : "scheduled";
  }
  if (chargeState === "paused") return "paused";
  return isLocked ? "locked" : unknown;
}

/** Engine status entities say "on" (the official Volvo integration) or "running"/"starting"
 *  (Volvo C3's Engine remote start sensor). */
export function engineIsOn(state: string | undefined): boolean {
  return state === "on" || state === "running" || state === "starting";
}
