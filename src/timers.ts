import { HomeAssistant } from "./types";

/** One climate timer slot that holds a timer, as the card shows it. */
export interface ClimateTimer {
  entity: string;
  slot: number;
  /** "07:00", as the switch reports it. */
  readyAt?: string;
  /** Lowercase day names, Monday first ("monday", "tuesday", ...). */
  weekdays: string[];
  repeat: boolean;
  pending: boolean;
  on: boolean;
  unavailable: boolean;
}

/** `switch.<car>_climate_timer_<n>` (Volvo C3 and Polestar C3), or `..._climate_timer` when the car has one slot. */
const TIMER_ID = /^switch\..+_climate_timer(?:_(\d+))?$/;
const TIMER_KEYS = new Set(["climate_timer", "climate_timer_single"]);

/** Whether an entity of the car is one of its climate timer switches: by translation key, else by entity id. */
function isTimerSwitch(entityId: string, translationKey?: string | null): boolean {
  if (!entityId.startsWith("switch.")) return false;
  if (translationKey && TIMER_KEYS.has(translationKey)) return true;
  return TIMER_ID.test(entityId);
}

/** The car's climate timer switches (hidden ones included), in slot order. `explicit` (from `entities.climate_timers`)
 *  wins; otherwise every timer switch of the device. */
export function timerSwitches(hass: HomeAssistant, deviceId: string | undefined, explicit?: string[]): string[] {
  let ids: string[];
  if (explicit?.length) ids = [...explicit];
  else if (!deviceId) return [];
  else
    ids = Object.values(hass.entities ?? {})
      .filter((x) => x.device_id === deviceId && isTimerSwitch(x.entity_id, x.translation_key))
      .map((x) => x.entity_id);
  const slotOf = (id: string) => {
    const slot = Number(hass.states[id]?.attributes?.slot);
    if (Number.isFinite(slot) && slot > 0) return slot;
    const m = TIMER_ID.exec(id);
    return m?.[1] ? Number(m[1]) : 1;
  };
  return ids.sort((a, b) => slotOf(a) - slotOf(b) || a.localeCompare(b));
}

/** The slots that hold a timer. Empty slots (state unknown, or `empty: true`) are left out. */
export function climateTimers(hass: HomeAssistant, ids: string[]): ClimateTimer[] {
  const out: ClimateTimer[] = [];
  for (const id of ids) {
    const st = hass.states[id];
    if (!st) continue;
    const a = st.attributes ?? {};
    if (a.empty === true || st.state === "unknown") continue;
    const unavailable = st.state === "unavailable";
    // An unavailable slot is shown only if it still says what its timer is.
    if (unavailable && !a.ready_at) continue;
    out.push({
      entity: id,
      slot: Number(a.slot) || out.length + 1,
      readyAt: typeof a.ready_at === "string" ? a.ready_at : undefined,
      weekdays: Array.isArray(a.weekdays) ? a.weekdays.map((d: unknown) => String(d).toLowerCase()) : [],
      repeat: !!a.repeat,
      pending: a.sync_status === "pending",
      on: st.state === "on",
      unavailable,
    });
  }
  return out;
}

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

/** A day's short name in `locale` ("Mon"). 2024-01-01 was a Monday. */
export function dayName(day: number, locale: string, width: "short" | "long" = "short"): string {
  const d = new Date(2024, 0, 1 + day);
  try {
    return d.toLocaleDateString(locale, { weekday: width });
  } catch (_e) {
    return d.toLocaleDateString(undefined, { weekday: width });
  }
}

/** The days a timer runs, short: "Every day", "Mon–Fri", "Sat, Sun", "Mon, Wed, Fri". Runs of three or more days in a
 *  row are joined with a dash. "" when the timer names no days. */
export function daysText(weekdays: string[], locale: string, everyDay: string): string {
  const days = [...new Set(weekdays.map((d) => DAYS.findIndex((x) => x === d || x.startsWith(d.slice(0, 3)))))]
    .filter((i) => i >= 0)
    .sort((a, b) => a - b);
  if (!days.length) return "";
  if (days.length === 7) return everyDay;
  const runs: number[][] = [];
  for (const d of days) {
    const run = runs[runs.length - 1];
    if (run && run[run.length - 1] === d - 1) run.push(d);
    else runs.push([d]);
  }
  return runs
    .flatMap((run) =>
      run.length >= 3
        ? [`${dayName(run[0], locale)}–${dayName(run[run.length - 1], locale)}`]
        : run.map((d) => dayName(d, locale)),
    )
    .join(", ");
}

/** The first slot with no timer in it (for "Add timer"), or undefined when every slot is in use. */
export function freeSlot(hass: HomeAssistant, ids: string[]): string | undefined {
  return ids.find((id) => {
    const st = hass.states[id];
    return !!st && (st.attributes?.empty === true || st.state === "unknown");
  });
}

/** A day's one-letter name in `locale` ("M"), for the editor's day buttons. */
export function dayLetter(day: number, locale: string): string {
  const d = new Date(2024, 0, 1 + day);
  try {
    return d.toLocaleDateString(locale, { weekday: "narrow" });
  } catch (_e) {
    return d.toLocaleDateString(undefined, { weekday: "narrow" });
  }
}

export const WEEKDAYS = DAYS;

/** Minutes past midnight of a timer's "HH:MM", for sorting by time of day (no time sorts last). */
export function minutesOfDay(hhmm?: string): number {
  const m = /^(\d{1,2}):(\d{2})/.exec(hhmm ?? "");
  return m ? Number(m[1]) * 60 + Number(m[2]) : 24 * 60;
}

/** The days as the Polestar app writes them under a timer: "Thursday" for a one-off on one day, "Every Thu, Fri" for a
 *  repeating timer ("Every day" for all seven), "Thu, Fri" for a one-off on several days. "" with no days. */
export function appDaysText(weekdays: string[], repeat: boolean, locale: string, every: string, everyDay: string): string {
  const days = [...new Set(weekdays.map((d) => DAYS.findIndex((x) => x === d || x.startsWith(d.slice(0, 3)))))]
    .filter((i) => i >= 0)
    .sort((a, b) => a - b);
  if (!days.length) return "";
  if (repeat) return days.length === 7 ? everyDay : `${every} ${days.map((d) => dayName(d, locale)).join(", ")}`;
  if (days.length === 1) return dayName(days[0], locale, "long");
  return days.map((d) => dayName(d, locale)).join(", ");
}
