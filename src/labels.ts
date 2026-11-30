import { VolvoCardLabels } from "./types";

type TextLabels = Omit<Required<VolvoCardLabels>, "minutes">;

export const DEFAULT_LABELS: TextLabels = {
  unlocked: "Unlocked",
  locked: "Locked",
  scheduled: "Scheduled",
  charging: "Charging",
  lock: "Lock",
  unlock: "Unlock",
  climate: "Climate",
  electric: "electric",
  fuel: "fuel",
  fuel_level: "Fuel",
  time_left: "left",
  start_car: "Start car",
  stop_car: "Stop car",
  more: "More",
  flash: "Flash lights",
  honk: "Honk",
  honk_flash: "Honk & flash",
  confirm: "Tap again to confirm",
  charge: "Charge",
  charge_done_at: "Done at",
  charge_plugged_in: "Plugged in",
  charge_not_plugged_in: "Unplugged",
  climate_running: "Running",
  climate_not_running: "Not running",
  climate_starting: "Starting…",
  climate_stopping: "Stopping…",
  climate_failed: "Didn't start",
  climate_failed_warning: "Climate didn't start",
  ready_to_use: "Ready to use",
  charging_done: "Charging done",
  cooling_to: "Cooling to",
  heating_to: "Heating to",
  initializing: "Initializing",
  exterior: "Exterior",
  location: "Location",
  limit: "limit",
  doors_closed: "Doors closed",
  parked_since: "Parked since",
  set_limits: "Set charge and amp. limit",
  schedule: "Schedule",
  start: "Start",
  stop: "Stop",
  back: "Back",
  open_map: "Open map",
  parked_today: "Last parked today at",
  parked_yesterday: "Last parked yesterday at",
  parked_on: "Last parked",
  target_soc: "Charge limit",
  charge_current_limit: "Charge current",
  done: "Done",
  unlock_boot: "Unlock boot",
  purify_air: "Purify air",
  starts_at: "Starts",
  warnings: "warnings",
  door_fl: "Front left door",
  door_fr: "Front right door",
  door_rl: "Rear left door",
  door_rr: "Rear right door",
  window_fl: "Front left window",
  window_fr: "Front right window",
  window_rl: "Rear left window",
  window_rr: "Rear right window",
  sunroof: "Sunroof",
  tailgate: "Boot",
  hood: "Bonnet",
  fuel_flap: "Fuel flap",
  charge_port: "Charge port",
  open: "open",
  tyre_fl: "Front left",
  tyre_fr: "Front right",
  tyre_rl: "Rear left",
  tyre_rr: "Rear right",
  tyre_low: "low",
  tyre_very_low: "very low",
  tyre_high: "high",
  days: "days",
  due_now: "due now",
  charging_error: "Charging change failed",
  offline: "Car offline",
  last_seen: "seen",
  ago: "ago",
  open_windows: "Open windows",
  close_windows: "Close windows",
  open_boot: "Open boot",
  close_boot: "Close boot",
  open_sunroof: "Open sunroof",
  close_sunroof: "Close sunroof",
  air_quality: "Air",
};

export function label(labels: VolvoCardLabels | undefined, key: keyof TextLabels): string {
  return (labels?.[key] as string | undefined) ?? DEFAULT_LABELS[key];
}

/** "min" by default; with plural forms, picks the one for `n` in `locale` (e.g. pl: 1 minuta, 2 minuty, 50 minut). */
export function minutesWord(labels: VolvoCardLabels | undefined, n: number, locale: string): string {
  const m = labels?.minutes;
  if (!m) return "min";
  if (typeof m === "string") return m;
  let cat = "other";
  try {
    cat = new Intl.PluralRules(locale).select(n);
  } catch (_e) {
    /* unknown locale: fall back to "other" */
  }
  return m[cat] ?? m.other ?? m.many ?? Object.values(m)[0] ?? "min";
}
