import { LitElement, html, svg, css, nothing, PropertyValues, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
import { HomeAssistant, VolvoCardConfig, VolvoCardEntities, VolvoCustomItem, VehicleKind, ChargeState, LockState } from "./types";
import {
  getState,
  getAttr,
  engineIsOn,
  numState,
  resolveImage,
  round,
  deriveVehicleKind,
  deriveChargeState,
  isConnected,
  isCharging,
  isKnown,
  isUsable,
  lockNote,
  lockState,
  chargeNote,
  statusKey,
  distanceUnit,
} from "./state";
import {
  HEDVIG_FONT_WOFF2,
  POWER_ICON_INNER,
  MORE_ICON_INNER,
  PIN_ICON_INNER,
} from "./assets";
import { VolvoIcon, BOLT_ICON, LOCK_ICON, LOCK_OPEN_ICON, FAN_ICON } from "./icons";
import { DEFAULT_LABELS, label, minutesWord } from "./labels";
import {
  resolveOverlay,
  modelAccent,
  fittedPicture,
  overheadPlacement,
  isPolestar2,
  isPolestar2Rear,
  polestar2CompactRear,
  mirrorSplit,
  PAINT_PATCH,
  POLESTAR_2_PORT,
  REAR_PICTURE_WIDTH,
  VOLVO_ORANGE,
} from "./overlays";
import { firstCarLock } from "./editor";
import { entitiesFromDevice, deviceIdOf, warningActive, warningName, DeviceSetup } from "./device";
import { climateTimers, timerSwitches, appDaysText, dayName, dayLetter, freeSlot, minutesOfDay, WEEKDAYS } from "./timers";
import { ACTIONS, OPEN_WARN_MINUTES, customAction, customItems, isHidden } from "./options";
import { polestarStyles, polestarExtraStyles } from "./polestar-styles";
import {
  compactStyles,
  CompactBox,
  CompactTone,
  COMPACT_LOW_BATTERY,
  COMPACT_REAR,
  COMPACT_REAR_POLESTAR,
  COMPACT_SIDE,
  COMPACT_TOP,
  COMPACT_TOP_POLESTAR,
} from "./compact";

/** How long a climate start may take before it counts as not started, how long after the command comes back the
 *  car gets to report climate running, and how long "Didn't start" stays up. */
const START_TIMEOUT_MS = 3 * 60_000;
const START_GRACE_MS = 90_000;
const FAILED_SHOW_MS = 15 * 60_000;

/** Where the Volvo overhead pictures sit: upright on the right, clear of the header. The climate
 *  frames share the overhead picture's canvas, so the same fit lines them up with the car. */
const TOP_VIEW_FIT = "88% center / auto 108%";
/** How long each frame of the app's climate animation shows. */
const CLIMATE_FRAME_SECONDS = 1;

/** How long a slider holds the value just sent when the car's entity says nothing new, and how long a stepper waits
 *  for the next tap before sending, so five taps are one command. */
const DRAFT_HOLD_MS = 60_000;
const STEP_SEND_MS = 700;

/** Shown in place of a reading the car isn't giving. */
const NO_VALUE = "–";

/** The charge limit Polestar recommends staying at or under, for the battery's sake. */
const RECOMMENDED_LIMIT = 90;

/** The built-in font. A font-face rule inside a card's own styles is ignored by browsers, so it's added to the page
 *  (once, however many cards there are); the browser loads it when something first uses it. */
const FONT_NAME = "Hedvig Letters Sans";
function registerFont(): void {
  if (typeof FontFace === "undefined" || !document.fonts) return;
  if ([...document.fonts].some((x) => x.family.replace(/"/g, "") === FONT_NAME)) return;
  document.fonts.add(new FontFace(FONT_NAME, `url(${HEDVIG_FONT_WOFF2}) format("woff2")`, { display: "swap" }));
}
registerFont();

interface HeaderMain {
  /** Null while the car reports nothing: shown as a dash, not as 0. */
  value: number | null;
  unit: string;
}

type SubIcon = "lightning" | "mdi:gas-station" | "none";

/** One "…" menu chip: the entity, its text, how it runs, and whether it asks for a second tap first. */
interface Extra {
  id: string;
  text: string;
  kind: "press" | "switch" | "unlock";
  confirm?: boolean;
}

/** One thing the warning chip lists: its text, and the entity tapping it opens. */
interface WarningItem {
  text: string;
  /** What it's about, shown beside it in the list of warnings. */
  icon: string;
  /** The service warning: the days or distance to it have run out. */
  overdue?: boolean;
  entity?: string;
  /** Worth knowing, but nothing wrong with the car: left out of the Car page's health count. */
  note?: boolean;
  /** The service warning: "Maintenance overdue" or "Maintenance due", with `detail` (days and distance to go). */
  service?: boolean;
  detail?: string;
}

/** A number being set: the value to show, and, once it has been sent, which send it was and what the entity looked
 *  like when that send came back (see settleDrafts). */
interface Draft {
  value: number;
  /** Waiting for more taps before it's sent. */
  queued?: boolean;
  seq?: number;
  after?: unknown;
}

/** The lock as the buttons and tiles show it. */
interface LockView {
  state: LockState;
  /** Locked, or about to be: a tap offers Unlock. */
  closed: boolean;
  /** Needs a look: unlocked or jammed. */
  alert: boolean;
  /** On its way to the car. */
  moving: boolean;
  /** The lock takes commands. */
  usable: boolean;
  text: string;
}

/** Where the browser remembers dismissed maintenance banners, for every car: the warning's entity id and whether it
 *  was due or overdue. */
const DISMISSED_KEY = "volvo-car-card:dismissed-maintenance";
/** Tells the other cards on the page that the list above changed. */
const DISMISSED_EVENT = "volvo-car-card-dismissed";

function readDismissed(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(DISMISSED_KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** How often the card redraws by itself, for the countdowns and "seen 5 min ago". */
const TICK_MS = 30_000;


/** The openings the card names one by one, with their label. */
const OPENING_ROLES: [keyof VolvoCardEntities, "door_fl" | "door_fr" | "door_rl" | "door_rr" | "window_fl" | "window_fr" | "window_rl" | "window_rr" | "sunroof" | "tailgate" | "hood" | "fuel_flap" | "charge_port"][] = [
  ["door_fl", "door_fl"],
  ["door_fr", "door_fr"],
  ["door_rl", "door_rl"],
  ["door_rr", "door_rr"],
  ["tailgate", "tailgate"],
  ["hood", "hood"],
  ["window_fl", "window_fl"],
  ["window_fr", "window_fr"],
  ["window_rl", "window_rl"],
  ["window_rr", "window_rr"],
  ["sunroof", "sunroof"],
  ["fuel_flap", "fuel_flap"],
  ["charge_port", "charge_port"],
];

/** The icon for each kind of warning, by the warning sensor's translation key. The same ones Volvo C3 and Polestar C3
 *  give those sensors. */
const WARNING_ICONS: Record<string, string> = {
  any_door_open: "mdi:car-door-lock-open",
  tyre_warning: "mdi:car-tire-alert",
  low_voltage_battery_warning: "mdi:battery-alert",
  low_voltage_battery: "mdi:battery-alert",
  brake_fluid_warning: "mdi:car-brake-fluid-level",
  brake_fluid_problem: "mdi:car-brake-fluid-level",
  engine_coolant_warning: "mdi:coolant-temperature",
  engine_coolant_problem: "mdi:coolant-temperature",
  oil_level_warning: "mdi:oil",
  oil_level_problem: "mdi:oil",
  washer_fluid_warning: "mdi:wiper-wash",
  washer_fluid_problem: "mdi:wiper-wash",
  light_warning: "mdi:car-light-alert",
  light_failure: "mdi:car-light-alert",
  service_warning: "mdi:car-wrench",
  service_required: "mdi:car-wrench",
  alarm_triggered: "mdi:alarm-light",
  battery_thermal_event: "mdi:fire-alert",
  cabin_air_filter_replace: "mdi:air-filter",
  software_update: "mdi:update",
};

/** The icon for something left open. */
function openingIcon(role: keyof VolvoCardEntities): string {
  if (role === "fuel_flap") return "mdi:gas-station";
  if (role === "charge_port") return "mdi:ev-plug-type2";
  if (role === "sunroof" || WINDOW_ROLES.includes(role)) return "mdi:window-open";
  return role === "tailgate" ? "mdi:car-back" : role === "hood" ? "mdi:car" : "mdi:car-door-lock-open";
}

/** Openings that warn at once on a locked car (see openingWarns). */
const DOOR_LIKE = new Set<keyof VolvoCardEntities>(["door_fl", "door_fr", "door_rl", "door_rr", "tailgate", "hood"]);
const WINDOW_ROLES: (keyof VolvoCardEntities)[] = ["window_fl", "window_fr", "window_rl", "window_rr"];
const roleName = (role: keyof VolvoCardEntities) => OPENING_ROLES.find(([r]) => r === role)![1];

/** The climate timer editor's draft: the slot's switch, and what the form says. */
interface TimerEdit {
  entity: string;
  isNew: boolean;
  time: string;
  days: string[];
  repeat: boolean;
  activated: boolean;
  busy: boolean;
  confirmDelete: boolean;
  error: string;
}

/** The charge schedule editor's draft. */
interface ScheduleEdit {
  start: string;
  end: string;
  busy: boolean;
  error: string;
}

/** The heating levels the climate uses, in the order they're listed. */
const HEAT_ROLES = ["heat_front_left", "heat_front_right", "heat_rear_left", "heat_rear_right", "heat_steering_wheel"] as const;

/** How long a change the car turned down stays noted by its setting. */
const REFUSED_SHOW_MS = 24 * 3600 * 1000;

interface HeaderSub {
  icon: SubIcon;
  value: string;
  label: string;
}

/** A failed service call's whole message, for the editors. */
function errorText(err: unknown): string {
  const message = typeof err === "object" && err && "message" in err ? (err as { message: unknown }).message : err;
  return String(message ?? "") || "Error";
}

/** Why a service call failed, short: "Horn command failed (car offline)" gives "car offline". */
function failReason(err: unknown): string {
  const message = typeof err === "object" && err && "message" in err ? String((err as { message: unknown }).message ?? "") : "";
  const inner = /\(([^()]+)\)\s*$/.exec(message);
  return (inner ? inner[1] : message).trim().slice(0, 80);
}

@customElement("volvo-car-card")
export class VolvoCarCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private config!: VolvoCardConfig;
  @state() private actionsOpen = false;
  @state() private climateOn = false;
  @state() private moreOpen = false;
  @state() private chargeSettingsOpen = false;
  @state() private climatePanelOpen = false;
  /** The climate timer being edited (see renderTimerEditor), or null. */
  @state() private timerEdit: TimerEdit | null = null;
  /** The charge schedule being edited (see renderScheduleEditor), or null. */
  @state() private scheduleEdit: ScheduleEdit | null = null;
  /** Slider and stepper values on their way to the car, by entity id, so the thumb doesn't jump back while it answers
   *  (see settleDrafts for when they end). */
  @state() private sliderDraft: Record<string, Draft> = {};
  private draftSeq = 0;
  private stepTimers = new Map<string, { timer: number; send: () => void }>();
  /** Entity ids with a service call currently in flight — drives the brief spinner on a
   *  quick-control button, confirming a tap actually sent something. */
  @state() private pendingIds: Set<string> = new Set();
  @state() private limitAdvice = false;
  private lastLimit?: number;
  /** Control waiting for a confirming second tap ("unlock" / "start"), cleared after a few seconds. */
  @state() private armed: string | null = null;
  private armTimer?: number;

  @state() private warningsOpen = false;
  /** Maintenance banners closed with ×, as "entity id@due" or "@overdue" (see dismissKey). */
  @state() private dismissed: string[] = readDismissed();
  private onDismissed = () => (this.dismissed = readDismissed());
  /** Every entity the last render could have read (see shouldUpdate). */
  private watched: string[] = [];
  private tick?: ReturnType<typeof setInterval>;
  /** What the "…" menu action waiting for its second tap is called ("Open windows"). */
  private armedLabel = "";
  /** What the second tap just confirmed, picked up by the next withPending so it can say "Sending…" and "Sent". */
  private confirmedLabel = "";
  /** After a confirmed command: "Sending: Unlock", then "Sent: Unlock" or "Didn't send: Unlock". */
  @state() private feedback: { text: string; tone: "sending" | "ok" | "fail"; since?: number; what?: string } | null = null;
  private feedbackTimer?: number;
  /** Read out by screen readers (a hidden aria-live region): the tap-again prompt, and each command as it's sent. */
  @state() private announcement = "";
  /** `layout: polestar`: which tile's page is open (null: the home screen), and the picture that has loaded. */
  @state() private psPage: "exterior" | "climate" | "charge" | "location" | "car" | null = null;
  /** Polestar layout: the open ^ menu over a bar, the window pill, the climate page's tab, the boot dialog. */
  @state() private psMenu: string | null = null;
  @state() private psWindows = false;
  @state() private psTab: "climate" | "air" = "climate";
  @state() private psAirInfo = false;
  @state() private psDialog: "boot" | null = null;
  @state() private psLoaded = "";
  /** When a climate start this card watched gave up without the car ever saying it was running (see trackClimateStart). */
  @state() private climateFailedAt: number | null = null;
  /** The start being watched: when it began, and when it last looked like it was still going. */
  private startAttemptAt: number | null = null;
  private lastTryingAt = 0;
  private climateTimer?: ReturnType<typeof setTimeout>;
  private deviceCache?: { entities: unknown; device?: string; setup: DeviceSetup };

  public setConfig(config: VolvoCardConfig): void {
    if (!config || (!config.entities && !config.device)) {
      throw new Error("volvo-car-card: set `device` (the car) or `entities` in the card config");
    }
    this.config = config;
  }

  /** What `device:` finds, worked out again only when the entity registry or the setting changes. */
  private get deviceSetup(): DeviceSetup {
    const registry = this.hass?.entities;
    const cache = this.deviceCache;
    if (cache && cache.entities === registry && cache.device === this.config.device) return cache.setup;
    const setup = this.config.device ? entitiesFromDevice(this.hass, this.config.device) : { entities: {} };
    this.deviceCache = { entities: registry, device: this.config.device, setup };
    return setup;
  }

  /** The entities in use: the device's, with anything set under `entities` on top. The tank size comes
   *  from the Vehicle info sensor when it isn't set. */
  private get ents(): VolvoCardEntities {
    const e: VolvoCardEntities = { ...this.deviceSetup.entities, ...(this.config.entities ?? {}) };
    if (e.fuel_tank_capacity_l === undefined) {
      const a = this.vehicleInfo(e);
      const tank = [a.tank_size_l, a.fuel_tank_volume, a.propulsion_fuel_tank_volume].map(Number).find((n) => n > 0);
      if (tank) e.fuel_tank_capacity_l = tank;
    }
    // A hidden command is one the car doesn't have. Purify air stays: the card still says when it's running.
    for (const role of Object.keys(ACTIONS) as (keyof VolvoCardEntities)[]) {
      if (role !== "air_purification" && this.hides(role)) delete e[role];
    }
    return e;
  }

  private hides(part: string): boolean {
    return isHidden(this.config, part);
  }

  /** The Vehicle info sensor's attributes (empty while it's disabled, as it is by default). */
  private vehicleInfo(e: VolvoCardEntities): Record<string, any> {
    return (e.vehicle_info && this.hass.states[e.vehicle_info]?.attributes) || {};
  }

  /** `model:`, else the car's model from the device registry ("XC40 (2023)" -> "XC40"). */
  private get model(): string | undefined {
    if (this.config.model) return this.config.model;
    const id = this.deviceSetup.deviceId;
    const model = id ? this.hass.devices?.[id]?.model : undefined;
    return model ? model.replace(/\s*\(\d{4}\)\s*$/, "") : undefined;
  }

  /** The car type from its entities; the Vehicle info sensor's powertrain settles electric vs hybrid
   *  vs petrol/diesel when the entities for it are there. */
  private vehicleKind(e: VolvoCardEntities): VehicleKind {
    const kind = deriveVehicleKind(e);
    const power = String(this.vehicleInfo(e).powertrain ?? "").toLowerCase();
    if (!power || kind === "unknown") return kind;
    const hasBattery = !!(e.battery && e.distance_to_empty_battery);
    const hasFuel = !!e.distance_to_empty_tank;
    if (power.includes("hybrid")) return hasBattery && hasFuel ? "hybrid" : kind;
    if (power.includes("electric")) return hasBattery ? "bev" : kind;
    if (power.includes("petrol") || power.includes("diesel")) return hasFuel ? "ice" : kind;
    return kind;
  }

  /** The Car images sensor in use: `images.car_images`, else the device's. */
  private get carImagesEntity(): string | undefined {
    return this.config.images?.car_images ?? this.deviceSetup.carImages;
  }

  /** Rough height for the masonry view, in rows of 50 px. */
  public getCardSize(): number {
    if (this.config?.layout === "compact") return 3;
    if (this.config?.layout === "polestar") return 12;
    return this.config?.controls ? 12 : 7;
  }

  /** Sections view: full width and as tall as it needs to be; no narrower than the text fits, and no shorter than the
   *  picture (and the buttons and tiles) at that width. The compact layout is two rows. */
  public getGridOptions(): { columns: number; rows: number | "auto"; min_columns: number; min_rows: number } {
    if (this.config?.layout === "compact") return { columns: 12, rows: 2, min_columns: 6, min_rows: 2 };
    const tall = this.config?.layout === "polestar" || !!this.config?.controls;
    return { columns: 12, rows: "auto", min_columns: 6, min_rows: tall ? 9 : 5 };
  }

  /** The visual editor (src/editor.ts). HA loads ha-form lazily, so load a built-in card's editor first. */
  public static async getConfigElement(): Promise<HTMLElement> {
    const helpers = await (window as unknown as { loadCardHelpers?: () => Promise<{ createCardElement: (c: object) => unknown }> })
      .loadCardHelpers?.();
    const entities = helpers?.createCardElement({ type: "entities", entities: [] }) as
      | { constructor: { getConfigElement?: () => Promise<unknown> } }
      | undefined;
    await entities?.constructor.getConfigElement?.();
    return document.createElement("volvo-car-card-editor");
  }

  /** A new card: the first Volvo or Polestar car found, set up from its device, in the app layout. */
  public static getStubConfig(hass?: HomeAssistant): VolvoCardConfig {
    const lock = firstCarLock(hass);
    if (lock) return { type: "custom:volvo-car-card", device: lock, header: "app", controls: true };
    return {
      type: "custom:volvo-car-card",
      entities: {
        battery: "sensor.volvo_xxx_battery",
        distance_to_empty_battery: "sensor.volvo_xxx_distance_to_empty_battery",
        distance_to_empty_tank: "sensor.volvo_xxx_distance_to_empty_tank",
        fuel_amount: "sensor.volvo_xxx_fuel_amount",
        fuel_tank_capacity_l: 50,
        charging_connection_status: "sensor.volvo_xxx_charging_connection_status",
        charging_status: "sensor.volvo_xxx_charging_status",
        lock: "lock.volvo_xxx_lock",
        location: "device_tracker.volvo_xxx_location",
        start_climatisation: "button.volvo_xxx_start_climatisation",
        stop_climatisation: "button.volvo_xxx_stop_climatisation",
      },
      images: {
        exterior_back: "sensor.volvo_xxx_images",
        exterior_side_left: "sensor.volvo_xxx_images",
      },
    };
  }

  /** In `header: app` mode, whether the big stat is battery % (default, matches the
   *  Volvo app) or total range — with `appHeaderStat: "range"`, the small stat below
   *  becomes a bare percentage (no icon, no "electric"/"fuel" wording). BEV/ICE only;
   *  hybrids keep the default battery-first behavior since they also need the fuel
   *  sub-line to disambiguate which range is which. */
  private get rangeFirst(): boolean {
    return this.appHeader && this.config.appHeaderStat === "range";
  }

  private headerMain(kind: VehicleKind, chargeState: ChargeState): HeaderMain {
    const e = this.ents;
    const dteBattery = numState(this.hass, e.distance_to_empty_battery);
    const dteTank = numState(this.hass, e.distance_to_empty_tank);
    const battery = numState(this.hass, e.battery);
    const whole = (n: number | undefined) => (n === undefined ? null : round(n));
    // The total is only a total when every range the car has is known.
    const missing = (e.distance_to_empty_battery && dteBattery === undefined) || (e.distance_to_empty_tank && dteTank === undefined);
    const total = missing ? null : round((dteBattery ?? 0) + (dteTank ?? 0));

    const tankUnit = distanceUnit(this.hass, e.distance_to_empty_tank);
    const batteryUnit = distanceUnit(this.hass, e.distance_to_empty_battery);
    if (kind === "ice") {
      return { value: whole(dteTank), unit: tankUnit };
    }
    if (this.rangeFirst && kind !== "hybrid") {
      return { value: total, unit: batteryUnit };
    }
    if (chargeState === "scheduled" || chargeState === "paused" || this.appHeader) {
      return { value: whole(battery), unit: "%" };
    }
    // idle or charging: total range (battery-only vehicles simply have no tank range)
    return { value: total, unit: batteryUnit };
  }

  private headerSub1(kind: VehicleKind, chargeState: ChargeState): HeaderSub | null {
    const e = this.ents;
    const dteBattery = numState(this.hass, e.distance_to_empty_battery);
    const battery = numState(this.hass, e.battery);
    const fuelAmount = numState(this.hass, e.fuel_amount);
    const tankCapacity = e.fuel_tank_capacity_l;
    const fuelLevel = numState(this.hass, e.fuel_level);
    const batteryUnit = distanceUnit(this.hass, e.distance_to_empty_battery);

    const fuelSub = (): HeaderSub | null => {
      let pct: number;
      if (fuelLevel !== undefined) pct = round(fuelLevel);
      else if (fuelAmount !== undefined && tankCapacity) pct = round((fuelAmount / tankCapacity) * 100);
      else return null;
      return { icon: "mdi:gas-station", value: `${pct}%`, label: label(this.config.labels, "fuel_level") };
    };

    if (kind === "ice") return fuelSub();

    if (kind === "hybrid") {
      if (chargeState === "charging" && !this.appHeader) return fuelSub();
      return { icon: "lightning", value: `${this.intOrDash(dteBattery)} ${batteryUnit}`, label: label(this.config.labels, "electric") };
    }

    // bev
    if (this.rangeFirst) {
      return { icon: "none", value: `${this.intOrDash(battery)}%`, label: "" };
    }
    if (chargeState === "scheduled" || chargeState === "paused" || this.appHeader) {
      return { icon: "lightning", value: `${this.intOrDash(dteBattery)} ${batteryUnit}`, label: label(this.config.labels, "electric") };
    }
    return null;
  }

  private headerSub2(kind: VehicleKind, chargeState: ChargeState): string | null {
    if (kind !== "hybrid" || (chargeState === "charging" && !this.appHeader)) return null;
    const dteTank = numState(this.hass, this.ents.distance_to_empty_tank);
    const unit = distanceUnit(this.hass, this.ents.distance_to_empty_tank);
    return `${this.intOrDash(dteTank)} ${unit} ${label(this.config.labels, "fuel")}`;
  }

  private get locale(): string {
    return this.config.locale || this.hass.locale?.language || "en";
  }

  /** A whole number with the locale's thousands separator: 21,430. */
  private int(n: number | undefined): string {
    return round(n).toLocaleString(this.locale);
  }

  private intOrDash(n: number | undefined): string {
    return n === undefined ? NO_VALUE : this.int(n);
  }

  /** Up to one decimal, for the half degrees the climate temperature comes in: 21.5. */
  private oneDecimal(n: number): string {
    return n.toLocaleString(this.locale, { maximumFractionDigits: 1 });
  }

  /** Minutes left as a number, or null when unknown / not numeric. */
  private minutesLeft(): number | null {
    const id = this.ents.charging_time_left;
    if (!id) return null;
    const n = Number(getState(this.hass, id));
    if (!Number.isFinite(n) || n <= 0) return null;
    const unit = this.hass.states[id]?.attributes?.unit_of_measurement;
    return Math.round(unit === "h" ? n * 60 : unit === "s" ? n / 60 : n);
  }

  /**
   * When charging will be done (ms), or null when unknown or already past. Counted from when the sensor last
   * changed: the cars only update it in steps of 15 to 60 minutes, so its value is soon out of date.
   */
  private chargeEnd(): number | null {
    const id = this.ents.charging_time_left;
    const minutes = this.minutesLeft();
    if (!id || minutes === null) return null;
    const now = Date.now();
    const since = Date.parse(this.hass.states[id]?.last_changed ?? "");
    // A browser clock running behind Home Assistant's mustn't add time.
    const end = (Number.isFinite(since) ? Math.min(since, now) : now) + minutes * 60_000;
    return end > now ? end : null;
  }

  /** Clock time when charging will be done. */
  private chargeDoneAt(): string | null {
    const end = this.chargeEnd();
    return end === null ? null : this.timeText(new Date(end));
  }

  /** The charging time for a tile or status line, as `charge_time` asks: "Done at 14:01", "2 h 32 min left", or null. */
  private chargeTimeText(): string | null {
    const want = this.config.charge_time ?? "both";
    if (want === "none") return null;
    if (want === "left") return this.chargingTimeLeft();
    const at = this.chargeDoneAt();
    return at ? `${label(this.config.labels, "charge_done_at")} ${at}` : null;
  }

  private get appHeader(): boolean {
    return this.config.header === "app";
  }

  /** "1 h 17 min left", counting down to the same time as "Done at"; a non-numeric state is shown as-is. */
  private chargingTimeLeft(): string | null {
    const id = this.ents.charging_time_left;
    if (!Number.isFinite(Number(getState(this.hass, id)))) return this.timeLeftText(id);
    const end = this.chargeEnd();
    return end === null ? null : this.minutesLeftText(Math.ceil((end - Date.now()) / 60_000));
  }

  /** "12 min left" / "1 h 5 min left". */
  private minutesLeftText(minutes: number): string {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const text = h > 0 ? `${h} h ${m} min` : `${m} ${minutesWord(this.config.labels, m, this.locale)}`;
    return `${text} ${label(this.config.labels, "time_left")}`.trim();
  }

  /** "12 min left" / "1 h 5 min left" from any sensor in minutes (or h / s), or null when there's nothing left. */
  private timeLeftText(id: string | undefined): string | null {
    if (!id) return null;
    const raw = getState(this.hass, id);
    if (raw === undefined || raw === "" || raw === "unknown" || raw === "unavailable") return null;
    const n = Number(raw);
    if (!Number.isFinite(n)) return `${raw} ${label(this.config.labels, "time_left")}`.trim();
    const unit = this.hass.states[id]?.attributes?.unit_of_measurement;
    const minutes = Math.round(unit === "h" ? n * 60 : unit === "s" ? n / 60 : n);
    return minutes > 0 ? this.minutesLeftText(minutes) : null;
  }

  /** "AC" / "DC" from the charging type sensor, or null when it says none or isn't set. */
  private chargingType(): string | null {
    const raw = (getState(this.hass, this.ents.charging_type) || "").toLowerCase();
    if (raw === "ac" || raw === "dc") return raw.toUpperCase();
    if (raw === "wireless") return "Wireless";
    return null;
  }

  /** "Starts 11:00" while waiting for the charge schedule (only while the schedule switch, when set, is on). */
  private scheduleStartText(): string | null {
    const e = this.ents;
    if (!e.charge_schedule_start) return null;
    if (e.charge_schedule && getState(this.hass, e.charge_schedule) !== "on") return null;
    const m = /^(\d{1,2}):(\d{2})/.exec(getState(this.hass, e.charge_schedule_start) || "");
    if (!m) return null;
    const d = new Date();
    d.setHours(Number(m[1]), Number(m[2]), 0, 0);
    return `${label(this.config.labels, "starts_at")} ${this.timeText(d)}`;
  }

  /** The charge target next to the battery level while plugged in and below it: 90 when charging 69% -> 90%. */
  private chargeTarget(connected: boolean, kind: VehicleKind): number | null {
    if (!connected || kind === "ice") return null;
    const target = numState(this.hass, this.ents.target_soc);
    const battery = numState(this.hass, this.ents.battery);
    if (target === undefined || battery === undefined || Math.round(battery) >= Math.round(target)) return null;
    return Math.round(target);
  }

  /** "11.3 kW" from a power sensor in W or kW; a non-numeric state is shown as-is. */
  private chargingPower(): string | null {
    const id = this.ents.charging_power;
    if (!id || this.config.show_power === false) return null;
    const raw = getState(this.hass, id);
    if (raw === undefined || raw === "" || raw === "unknown" || raw === "unavailable") return null;
    const n = Number(raw);
    if (!Number.isFinite(n)) return raw;
    const unit = (this.hass.states[id]?.attributes?.unit_of_measurement || "W").toLowerCase();
    const kw = unit === "kw" ? n : n / 1000;
    return `${kw.toFixed(1)} kW`;
  }

  /** The accent, like the cars' own apps: `accentColor` when set; else Polestar orange on a Polestar and the Volvo
   *  app's orange on anything else. `accentColor: car` asks for the paint colour from the Car images sensor (Volvo
   *  C3; Polestar C3 reports none), falling back to the orange. */
  private accentColor(): string {
    const own = modelAccent(this.model) ?? VOLVO_ORANGE;
    const accent = this.config.accentColor;
    if (accent === "car") return this.paintColour() ?? own;
    return accent || own;
  }

  /** `images.views.climate: app`: the Volvo app's animation frames for what the cabin is doing now —
   *  heating or cooling while climate runs, air cleaning while only air purification runs. Undefined
   *  when it isn't set, nothing runs, or the Car images sensor has no such frames (Polestar). */
  private appClimateFrames(): string[] | undefined {
    const images = this.config.images ?? {};
    if (images.views?.climate !== "app") return undefined;
    const e = this.ents;
    let effect: string;
    if (this.climateIsOn(e)) {
      effect = images.climate_effect ?? "auto";
      const action = this.climateAction(e);
      if (effect === "auto" && (action === "heating" || action === "cooling")) effect = action;
      if (effect === "auto") {
        const t = numState(this.hass, e.exterior_temperature);
        const unit = getAttr(this.hass, e.exterior_temperature, "unit_of_measurement");
        const celsius = t === undefined ? undefined : unit === "°F" ? ((t - 32) * 5) / 9 : t;
        effect = celsius !== undefined && celsius >= 18 ? "cooling" : "heating";
      }
    } else if (e.air_purification && getState(this.hass, e.air_purification) === "on") {
      effect = "aircleaning";
    } else {
      return undefined;
    }
    const frames = getAttr(this.hass, this.carImagesEntity, `top_view_component_${effect}`);
    if (!Array.isArray(frames)) return undefined;
    const urls = frames.filter((f): f is string => typeof f === "string" && f.length > 0);
    return urls.length ? urls : undefined;
  }

  /** One overhead layer from the Car images sensor (a list's first frame). */
  private topLayer(name: string): string | undefined {
    const v = getAttr(this.hass, this.carImagesEntity, `top_view_component_${name}`);
    const url = Array.isArray(v) ? v[0] : v;
    return typeof url === "string" && url ? url : undefined;
  }

  /** Plugged in, seen from above: Volvo's own overhead cable and, while charging, its green glow (top layer first),
   *  over the wing with its charge flap open. Empty without the layers (Polestar), or while unplugged. */
  private cableLayers(connected: boolean): { cable: string[]; port?: string } {
    if (!connected) return { cable: [] };
    const cable = [
      isCharging(this.hass, this.ents) ? this.topLayer("chargingcable_charging") : undefined,
      this.topLayer("chargingcable_plugged"),
    ].filter((u): u is string => !!u);
    // On a plug-in hybrid the flap at the back is the fuel's, so only an electric car's is drawn open.
    const port = cable.length && this.vehicleKind(this.ents) === "bev" ? this.topLayer("fuelportopen") : undefined;
    return { cable, port };
  }

  /** One overhead picture as a CSS background, with the charging cable over it while plugged in. */
  private overheadBackground(picture: string, connected: boolean): string {
    const { cable, port } = this.cableLayers(connected);
    const layers = [...cable, port, picture].filter((u): u is string => !!u);
    return `${layers.map((u) => `url('${u}') ${TOP_VIEW_FIT} no-repeat`).join(", ")} transparent`;
  }

  /** Marks for what Volvo C3's layers don't show clearly, in the accent colour, as one more layer on the same
   *  1248 × 2687 canvas as the overhead pictures so the same fit lines it up: a line along the front edge of the
   *  open bonnet (there's no bonnet layer) and one along the end of the open boot lid. The positions fit the XC40 / EX40 pictures;
   *  other models get none. */
  private openingMarks(bonnet: boolean, boot: boolean): string | undefined {
    if (!/\b(xc|ex)40\b/i.test(this.model ?? "") || !(bonnet || boot)) return undefined;
    // The picture is a separate document, so a CSS variable can't reach it.
    const own = this.accentColor();
    const accent = own && !own.includes("var(") ? own : VOLVO_ORANGE;
    const marks =
      (bonnet
        ? `<path d="M 300 590 Q 318 488 450 474 Q 624 458 800 474 Q 932 488 950 590" fill="none" stroke="${accent}" stroke-width="30" stroke-linecap="round"/>`
        : "") +
      (boot
        ? `<path d="M 365 2420 Q 620 2470 875 2420" fill="none" stroke="${accent}" stroke-width="30" stroke-linecap="round"/>`
        : "");
    const svgText = `<svg xmlns="http://www.w3.org/2000/svg" width="1248" height="2687" viewBox="0 0 1248 2687">${marks}</svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svgText)}`;
  }

  /** While a door, window, the boot, the sunroof or (on an XC40) the bonnet is open: the overhead car built from
   *  Volvo C3's layers (the bare car, the roof, each door open or shut, the boot, and the open windows marked),
   *  with the bonnet and boot marks on top, top layer first.
   *  Undefined when nothing drawable is open, `show_openings: false`, or there are no layers (Polestar). */
  private openingLayers(connected: boolean): string[] | undefined {
    if (this.config.images?.show_openings === false) return undefined;
    const e = this.ents;
    const isOpen = (id?: string) => !!id && getState(this.hass, id) === "on";
    const sides = [
      ["lf", e.door_fl, e.window_fl],
      ["rf", e.door_fr, e.window_fr],
      ["lb", e.door_rl, e.window_rl],
      ["rb", e.door_rr, e.window_rr],
    ] as const;
    const marks = this.openingMarks(isOpen(e.hood), isOpen(e.tailgate));
    const anyOpen =
      sides.some(([, door, win]) => isOpen(door) || isOpen(win)) || isOpen(e.tailgate) || isOpen(e.sunroof) || !!marks;
    if (!anyOpen) return undefined;
    const base = this.topLayer("basecar");
    if (!base) return undefined;
    const { cable, port } = this.cableLayers(connected);
    const layers: (string | undefined)[] = [marks, ...cable];
    for (const [side, door, win] of sides) {
      if (isOpen(win)) layers.push(this.topLayer(`window_window${side}d${isOpen(door) ? "o" : "c"}`));
    }
    if (isOpen(e.sunroof)) layers.push(this.topLayer("window_windowroof"));
    layers.push(this.topLayer(isOpen(e.tailgate) ? "bdo" : "bdc"));
    for (const [side, door] of sides) layers.push(this.topLayer(`${side}d${isOpen(door) ? "o" : "c"}`));
    layers.push(port, this.topLayer("roof"), base);
    return layers.filter((u): u is string => !!u);
  }

  private carImageStyle(connected: boolean): {
    style: Record<string, string>;
    hasImage: boolean;
    /** The picture from behind, while the cable is drawn over it. */
    rear?: string;
    frames?: string[];
    overhead?: boolean;
    /** The card draws the overhead car itself (a Polestar 2, which has no Volvo C3 layers). */
    drawn?: boolean;
    /** ...on a moving road, while the car is in use, as the Polestar app shows it. */
    road?: boolean;
  } {
    const images = this.config.images ?? {};
    const views = images.views ?? {};
    // In use, the car drives up a road, nose first, like in the Polestar app; unless `views.driving` names some
    // other picture. A Polestar 2 is drawn from Polestar's sideways overhead picture; a Volvo uses Volvo C3's own
    // upright one.
    if (this.isDriving() && (!views.driving || /^(exterior_top|top_view)/.test(views.driving))) {
      if (this.drawsCar()) {
        return {
          style: { background: "none", marginLeft: "0", marginTop: "0", marginBottom: "0" },
          hasImage: true,
          overhead: true,
          drawn: true,
          road: true,
        };
      }
      const top = resolveImage(this.hass, this.carImagesEntity, "top_view_complete_default");
      if (top) {
        return {
          style: { background: `url('${top}') ${TOP_VIEW_FIT} no-repeat transparent`, marginLeft: "0", marginTop: "0", marginBottom: "0" },
          hasImage: true,
          overhead: true,
          road: true,
        };
      }
    }
    const driving = !!views.driving && this.isDriving();
    // The app-style climate view: the overhead car with the app's animation frames laid over it.
    const frames = driving ? undefined : this.appClimateFrames();
    // Something open: the overhead car with it drawn open (and the climate animation on top, if running).
    const openings = driving ? undefined : this.openingLayers(connected);
    if (openings) {
      const bg = openings.map((u) => `url('${u}') ${TOP_VIEW_FIT} no-repeat`).join(", ");
      return {
        style: { background: `${bg} transparent`, marginLeft: "0", marginTop: "0", marginBottom: "0" },
        hasImage: true,
        frames,
        overhead: true,
      };
    }
    // A Polestar 2 has no layers, so the card draws what's open over Polestar's own overhead picture instead.
    if (!driving && this.drawsOpenings()) {
      return {
        style: { background: "none", marginLeft: "0", marginTop: "0", marginBottom: "0" },
        hasImage: true,
        overhead: true,
        drawn: true,
      };
    }
    if (frames) {
      const top = resolveImage(this.hass, this.carImagesEntity, "top_view_complete_default");
      if (top) {
        return {
          style: { background: this.overheadBackground(top, connected), marginLeft: "0", marginTop: "0", marginBottom: "0" },
          hasImage: true,
          frames,
          overhead: true,
        };
      }
    }
    const view = connected ? "exterior_back" : "exterior_side_left";
    // Which picture the state asks for: driving, then plugged in, then climate running, then parked.
    // `driving` and `climate` only apply when set, so without them the card behaves as before.
    let chosen = connected ? views.plugged_in : views.parked;
    let special = true;
    if (views.driving && this.isDriving()) chosen = views.driving;
    else if (!connected && views.climate && views.climate !== "app" && this.climateIsOn(this.ents)) chosen = views.climate;
    else special = false;
    // A picture set for this view wins (an entity whose attribute of that name holds the link, or a link).
    // Otherwise the Car images sensor, reading the attribute `views` names for this state.
    // The driving and climate pictures are asked for by name, so they win over it.
    const override = special ? undefined : images[view];
    const src =
      (override && resolveImage(this.hass, override, view)) ||
      resolveImage(this.hass, this.carImagesEntity, chosen || view) ||
      images.fallback ||
      "";

    const bg = src ? `url('${src}')` : "none";
    // Overhead pictures (the Volvo app's top view) are tall and narrow: stand the car on the right,
    // clear of the header and status text, instead of the wide crop the side and rear views use.
    if (chosen?.startsWith("top_view")) {
      return {
        style: {
          background: src ? this.overheadBackground(src, connected) : "none",
          marginLeft: "0",
          marginTop: "0",
          marginBottom: "0",
        },
        hasImage: !!src,
        overhead: true,
      };
    }
    // Front and three-quarter pictures: the whole car, centred between the header and the status line.
    const fitted = fittedPicture(chosen);
    if (fitted) {
      return {
        style: { background: `${bg} ${fitted.position} / ${fitted.size} no-repeat transparent`, marginLeft: "0", marginTop: "0", marginBottom: "0" },
        hasImage: !!src,
      };
    }
    // Polestar's overhead picture (`exterior_top…`) lies sideways on a wide canvas: span the card's width,
    // between the header and the status line.
    if (chosen?.startsWith("exterior_top")) {
      return {
        style: { background: `${bg} center 60% / 129% auto no-repeat transparent`, marginLeft: "0", marginTop: "0", marginBottom: "0" },
        hasImage: !!src,
      };
    }
    const size = connected ? `${REAR_PICTURE_WIDTH * 100}% 100%` : "182% 100%";
    // Margins as a share of the card's width (percentage margins always are), so the picture grows with the card
    // just as the cable overlay does and the plug stays on the charge port at any card size. These are the pixel
    // margins the pictures were lined up with, on a 340px card.
    const marginLeft = connected ? "-17.65%" : "-14.12%";
    const marginTop = connected ? "-10%" : "-2.94%";
    const marginBottom = "-8.82%";

    // A rear picture shot closer than Volvo's (Polestar's) is shrunk about where the car stands on the ground, so the
    // car is as big as it would be in a Volvo picture.
    const { back_scale: scale, back_raise: raise, back_shift: right } = connected
      ? resolveOverlay(this.model, this.config.overlay, src)
      : { back_scale: 1, back_raise: 0, back_shift: 0 };
    // A shift is a share of the picture's own box, which the margins above make 117.65% of the card wide and
    // 118.82% tall.
    const shift = raise || right ? `translate(${(right / 1.1765).toFixed(2)}%, ${(-raise / 1.1882).toFixed(2)}%)` : "";
    const transform = [shift, scale !== 1 ? `scale(${scale})` : ""].filter(Boolean).join(" ");
    return {
      style: {
        background: `${bg} left center / ${size} no-repeat transparent`,
        marginLeft,
        marginTop,
        marginBottom,
        transform: transform || "none",
      },
      hasImage: !!src,
      rear: connected ? src : undefined,
    };
  }

  /** Resolves `config.background` for the current HA theme mode — a plain string applies to
   *  both modes, an object picks `dark`/`light` (or falls back to the theme's own card
   *  background when that mode's entry is unset). */
  private effectiveBackground(isDark: boolean): string | undefined {
    const bg = this.config.background;
    if (!bg) return undefined;
    const value = typeof bg === "string" ? bg : isDark ? bg.dark : bg.light;
    return value === "car" ? this.paintBackground(isDark) : value;
  }

  /** The car's paint colour (Car images sensor), when it reports one. */
  private paintColour(): string | undefined {
    const paint = getAttr(this.hass, this.carImagesEntity, "paint_colour");
    return typeof paint === "string" && /^#[0-9a-f]{6}$/i.test(paint) ? paint : undefined;
  }

  /** `background: car`: a pale tint of the paint in light mode, a deep shade of it in dark mode
   *  (Fjord Blue #677F9C gives #DEE3E9 and #242C37). No paint colour: the theme's own background. */
  private paintBackground(isDark: boolean): string | undefined {
    const paint = this.paintColour();
    if (!paint) return undefined;
    const towards = isDark ? 0 : 255;
    const share = isDark ? 0.65 : 0.78;
    const channels = [1, 3, 5].map((i) => {
      const v = parseInt(paint.slice(i, i + 2), 16);
      return Math.round(v * (1 - share) + towards * share)
        .toString(16)
        .padStart(2, "0");
    });
    return `#${channels.join("")}`.toUpperCase();
  }

  /** Whether a `#rgb`/`#rrggbb` color reads as "light" (needs dark overlay text), or null if
   *  it isn't a plain hex color (a gradient, `rgb(...)`, a named color, ...) — those fall back
   *  to the theme mode instead, since there's no simple way to get their luminance. */
  private static isLightHexColor(color: string): boolean | null {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) return html``;

    const e = this.ents;
    const { name } = this.config;
    const kind = this.vehicleKind(e);

    if (kind === "unknown") {
      return html`
        <ha-card>
          <div class="warning">
            volvo-car-card: no battery or fuel entities configured — nothing to show.
          </div>
        </ha-card>
      `;
    }

    const chargeState = deriveChargeState(this.hass, e, kind);
    const allWarnings = this.warningItems(e);
    const offline = this.offlineText(e);
    const connected = kind !== "ice" && isConnected(this.hass, e);
    if (this.config.layout === "polestar") return this.renderPolestar(e, kind, chargeState, connected, allWarnings);
    if (this.config.layout === "compact") return this.renderCompact(e, kind, chargeState, connected);
    const warnings = this.hides("warnings") ? [] : allWarnings.filter((w) => !w.service);
    const maintenance = this.hides("maintenance") ? [] : allWarnings.filter((w) => w.service);
    const charging = kind !== "ice" && isCharging(this.hass, e);
    const main = this.headerMain(kind, chargeState);
    const sub1 = this.headerSub1(kind, chargeState);
    const sub2 = this.headerSub2(kind, chargeState);
    const sKey = statusKey(this.hass, e, chargeState, kind);
    const status = this.isDriving() ? label(this.config.labels, "in_use") : sKey ? label(this.config.labels, sKey) : "";
    // Whatever a warning chip already names isn't repeated above the status.
    const openings = this.hides("openings") ? "" : this.openingsText(e, 2, new Set(warnings.map((w) => w.entity)));
    // On the small line above the status: what's wrong with charging, and the lock while the status says Charging.
    const lockAbove = sKey === "charging" ? lockNote(this.hass, e) : null;
    const problem = chargeNote(this.hass, e, kind);
    const above = [problem && label(this.config.labels, problem), lockAbove && label(this.config.labels, lockAbove), openings]
      .filter(Boolean)
      .join(" · ");
    const timeLeft =
      chargeState === "charging" ? this.pictureChargeTime() : chargeState === "scheduled" ? this.scheduleStartText() : null;
    const powerText =
      chargeState === "charging" && this.config.show_power !== false ? [this.chargingType(), this.chargingPower()].filter(Boolean).join(" ") || null : null;
    const target = main.unit === "%" && !this.hides("charge_target") ? this.chargeTarget(connected, kind) : null;
    const { style: imgStyle, frames: climateFrames, overhead, drawn, road, rear } = this.carImageStyle(connected);
    // The charging glow goes with the charging picture (the car from behind, plugged in). The overhead view, shown
    // instead while a door or window is open, has none.
    const isDark = this.hass.themes?.darkMode ?? true;
    const cardBackground = this.effectiveBackground(isDark);
    // The car photo itself is mostly transparent outside the vehicle's silhouette (see
    // carImageStyle), so text legibility actually depends on the effective background, not
    // the photo. A configured `background` can go either way — a dark tint in light mode
    // (Fjord Blue) or a light one in dark mode (Dune) — so read ITS brightness when it's a
    // plain hex color; only fall back to the theme mode when there's no background override,
    // or it's some other CSS value (gradient, rgb(), a named color, ...) this can't measure.
    const bgIsLight = cardBackground ? VolvoCarCard.isLightHexColor(cardBackground) : null;
    const overlayClass = (bgIsLight ?? !isDark) ? "theme-text" : "";

    // Which entity each stat's "more info" (history) should open — kept next to the
    // value that displays it, since both depend on the same kind/chargeState branching.
    const mainEntity =
      kind === "ice"
        ? e.distance_to_empty_tank
        : this.rangeFirst && kind !== "hybrid"
          ? e.distance_to_empty_battery
          : chargeState === "scheduled" || chargeState === "paused" || this.appHeader
            ? e.battery
            : e.distance_to_empty_battery;
    const sub1Entity = !sub1
      ? undefined
      : sub1.icon === "lightning"
        ? e.distance_to_empty_battery
        : sub1.icon === "none"
          ? e.battery
          : (e.fuel_level ?? e.fuel_amount);
    const statusEntity =
      chargeState === "idle" || chargeState === "done" ? e.lock : e.charging_status || e.charging_connection_status;
    // Only the card's own background, not the tiles/charge-settings panel — those stay the
    // theme's normal gray on purpose, like the official app's Charge/Climate tiles do. The
    // ".controls" bar tints itself automatically: it's a translucent overlay, so it picks up
    // whatever color sits behind it here.
    const light = bgIsLight ?? !isDark;
    // With a card colour set, the button bar is a shade of it (darker in light mode, lighter in dark) rather than a
    // neutral grey, and in light mode the tiles carry a faint tint of it so the card reads as one piece.
    const cardStyle =
      (cardBackground ? `background:${cardBackground};` : "") +
      (cardBackground
        ? `--volvo-controls-auto:color-mix(in srgb, ${cardBackground} 90%, ${light ? "black" : "white"});`
        : "") +
      (cardBackground && light ? `--volvo-tile-auto:color-mix(in srgb, ${cardBackground} 30%, white);` : "") +
      `--volvo-accent-color:${this.accentColor()};` +
      (this.config.fontFamily ? `--volvo-font-family:${this.config.fontFamily};` : "");

    const carStyle = `background:${imgStyle.background};margin-left:${imgStyle.marginLeft};margin-top:${imgStyle.marginTop};margin-bottom:${imgStyle.marginBottom};transform:${imgStyle.transform ?? "none"};`;
    // A Polestar 2's open flap lies behind the car but in front of its door mirror, so the picture is drawn in two parts.
    const flap = connected && !overhead && isPolestar2(this.model);
    const split = flap ? mirrorSplit(rear) : undefined;

    return html`
      <ha-card class=${light ? "light" : ""} style=${cardStyle}>
        <div class="volvo-card ${this.config.show_actions === false ? "" : "clickable"}" @click=${this.openActions}>
          ${split ? html`<div class="car-image mirror" style=${`${carStyle}clip-path:${split.mirror};`}></div>` : nothing}
          ${flap ? this.renderPolestar2Flap(rear) : nothing}
          ${charging && !overhead ? this.renderChargeGlow() : nothing}
          <div
            class="car-image"
            style=${`${carStyle}${split ? `clip-path:${split.car};` : ""}`}
          ></div>
          ${climateFrames ? this.renderClimateFrames(climateFrames) : nothing}
          ${road ? html`<div class="road ${drawn ? "" : "volvo"}" aria-hidden="true">${[-1.5, -0.5, 0.5].map((at) => html`<div class="lane ${at < -1 ? "outer" : ""}" style=${`--at:${at}`}></div>`)}</div>` : nothing}
          ${drawn ? html`<div class="drawn-top ${road ? "on-road" : ""}">${this.renderPsCar(e, true, true)}</div>` : nothing}
          ${connected && !overhead ? this.renderCable() : nothing}
          <div class="header ${overlayClass}">
            ${name ? html`<div class="vehicle-name">${name}</div>` : nothing}
            <div class="row main-row" @click=${this.moreInfoStop(mainEntity)}>
              <span class="main-value"
                >${main.value === null
                  ? NO_VALUE
                  : html`${main.value.toLocaleString(this.locale)}<span class="main-unit"> ${main.unit}</span>`}</span
              >
              ${target !== null
                ? html`<span class="main-target" @click=${this.moreInfoStop(e.target_soc)}>→ ${target}%</span>`
                : nothing}
            </div>
            ${sub1
              ? html`
                  <div class="row sub-row" @click=${this.moreInfoStop(sub1Entity)}>
                    ${sub1.icon === "lightning"
                      ? this.renderLightningIcon()
                      : sub1.icon === "none"
                        ? nothing
                        : html`<ha-icon icon=${sub1.icon}></ha-icon>`}
                    <span class="sub-value ${sub1.icon === "none" ? "sub-value-plain" : ""}">${sub1.value}</span>
                    ${sub1.label ? html`<span class="sub-label">${sub1.label}</span>` : nothing}
                  </div>
                `
              : nothing}
            ${sub2
              ? html`<div class="row sub-row-2" @click=${this.moreInfoStop(e.distance_to_empty_tank)}>${sub2}</div>`
              : nothing}
            ${offline
              ? html`<div class="row offline-row" @click=${this.moreInfoStop(e.connection ?? e.online)}>
                  <ha-icon icon="mdi:cloud-off-outline"></ha-icon><span>${offline}</span>
                </div>`
              : nothing}
          </div>
          ${this.renderTopChips(e, warnings)}
          ${status || above
            ? html`<div class="status ${overlayClass} ${overhead ? "beside-car" : ""} ${timeLeft ? "beside-time" : ""} ${timeLeft && powerText ? "with-power" : ""} ${above && connected && !overhead ? "under-cable" : ""}">
                ${above ? html`<div class="status-open">${above}</div>` : nothing}
                <div class="status-line">
                  ${status ? html`<span @click=${this.moreInfoStop(statusEntity)}>${status}</span>` : nothing}
                  ${powerText ? html`<span class="power" @click=${this.moreInfoStop(e.charging_power)}>${powerText}</span>` : nothing}
                </div>
              </div>`
            : nothing}
          ${timeLeft
            ? html`<div class="status-right ${overlayClass}" @click=${this.moreInfoStop(e.charging_time_left)}>${timeLeft}</div>`
            : nothing}
          ${this.actionsOpen ? this.renderActionsDialog(e, isDark) : nothing}
          ${this.renderConfirmHint()}
        </div>
        <div class="sr-only" aria-live="polite">${this.announcement}</div>
        ${this.warningsOpen && warnings.length > 1 ? this.renderWarningList(warnings) : nothing}
        ${this.config.controls ? this.renderControls(e, kind, chargeState, connected, this.renderMaintenanceBanner(maintenance)) : this.renderMaintenanceBanner(maintenance)}
        ${this.renderCustom()}
        ${e.location_address && !this.hides("address") ? this.renderAddress(e) : nothing} ${this.renderMonth(e)}
        ${this.renderTimerEditor()} ${this.renderScheduleEditor()}
      </ha-card>
    `;
  }

  /** Bottom right of the picture while charging: the time left. With `charge_time: done`, when it'll be done, unless
   *  the Charge tile already says so. */
  private pictureChargeTime(): string | null {
    const want = this.config.charge_time ?? "both";
    if (want === "none") return null;
    if (want === "done") return this.config.controls && !this.hides("tile_charge") ? null : this.chargeTimeText();
    return this.chargingTimeLeft();
  }

  /** "Car offline · seen 2 h ago" while the car is offline (its Online/Available sensor is off, or the
   *  Connection sensor says since when), so old readings aren't taken for live ones. Null while online, and
   *  while the car is being driven: it often drops offline then, and the card already shows it in use. */
  private offlineText(e: VolvoCardEntities): string | null {
    if (this.isDriving() || this.hides("offline")) return null;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const since = getAttr(this.hass, e.connection, "offline_since") ?? getAttr(this.hass, e.online, "last_seen");
    const offline = getState(this.hass, e.online) === "off" || !!getAttr(this.hass, e.connection, "offline_since");
    if (!offline) return null;
    const t = Date.parse(typeof since === "string" ? since : "");
    if (!Number.isFinite(t)) return L("offline");
    const mins = Math.max(0, Math.round((Date.now() - t) / 60000));
    const ago =
      mins < 60
        ? `${mins} ${minutesWord(this.config.labels, mins, this.hass.locale?.language ?? "en")} ${L("ago")}`
        : mins < 48 * 60
          ? `${Math.round(mins / 60)} h ${L("ago")}`
          : new Date(t).toLocaleDateString(this.hass.locale?.language, { day: "numeric", month: "short" });
    return `${L("offline")} · ${L("last_seen")} ${ago}`;
  }

  /** Top right of the picture: the warning chip, and the cabin air quality while air purification runs. */
  private renderTopChips(e: VolvoCardEntities, warnings: WarningItem[]): TemplateResult | typeof nothing {
    const purifying = !!e.air_purification && getState(this.hass, e.air_purification) === "on";
    const aqi = purifying && !this.hides("air_quality") ? numState(this.hass, e.air_quality) : undefined;
    if (!warnings.length && aqi === undefined) return nothing;
    const unit = getAttr(this.hass, e.air_quality, "unit_of_measurement") ?? "";
    return html`<div class="top-chips">
      ${warnings.length ? this.renderWarningChip(warnings) : nothing}
      ${aqi !== undefined
        ? html`<button class="info-chip" @click=${this.moreInfoStop(e.air_quality)}>
            <ha-icon icon="mdi:air-filter"></ha-icon><span>${label(this.config.labels, "air_quality")} ${Math.round(aqi)} ${unit}</span>
          </button>`
        : nothing}
    </div>`;
  }

  /** An opening is a warning only when it looks like a mistake: open while the car is locked, or open for
   *  `open_warn_minutes` (from when Home Assistant saw it change); never while the car is being driven. Otherwise it is
   *  just how the car is, shown on the status line (Volvo layout) or the Exterior tile and page (Polestar layout). */
  private openingWarns(e: VolvoCardEntities, id: string, role?: keyof VolvoCardEntities): boolean {
    // Windows down or a door open while driving is the driver's business.
    if (this.isDriving()) return false;
    // A door, the boot or the bonnet open on a locked car is almost always wrong. Windows and the sunroof are
    // opened on a locked car on purpose (airing it out), so they get the time too.
    if (!role || DOOR_LIKE.has(role)) {
      if (getState(this.hass, e.lock) === "locked") return true;
    }
    // The charge port is open while the cable is in.
    if (role === "charge_port" && isConnected(this.hass, e)) return false;
    const changed = Date.parse(this.hass.states[id]?.last_changed ?? "");
    const minutes = Number(this.config.open_warn_minutes ?? OPEN_WARN_MINUTES);
    return Number.isFinite(changed) && Date.now() - changed >= (minutes >= 0 ? minutes : OPEN_WARN_MINUTES) * 60_000;
  }

  /** What's open, naming up to ``names`` of them: "Front right door open", "Front left door, front right door
   *  open", and the rest as a count: "Front left door, front right door open +1". "" when all are shut. */
  private openingsText(e: VolvoCardEntities, names = 1, skip?: Set<string | undefined>): string {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    // Openings `skip` names (those a warning chip already shows) are left out.
    const roles = this.psOpenRoles(e).filter((r) => !skip?.has(e[r] as string | undefined));
    if (!roles.length) return "";
    // All four windows down reads as one: "All windows open".
    const allWindows = WINDOW_ROLES.every((r) => roles.includes(r));
    // Doors, the boot and the bonnet come first either way: with room for one name, that's the one to say.
    const named = (which: (r: keyof VolvoCardEntities) => boolean) => roles.filter(which).map((r) => L(roleName(r)));
    const open: string[] = allWindows
      ? [
          ...named((r) => DOOR_LIKE.has(r)),
          L("all_windows"),
          ...named((r) => !DOOR_LIKE.has(r) && !WINDOW_ROLES.includes(r)),
        ]
      : named(() => true);
    const shown = open.slice(0, names);
    const text = shown
      .map((name, i) => (i ? name.charAt(0).toLocaleLowerCase(this.locale) + name.slice(1) : name))
      .join(", ");
    const more = open.length - shown.length;
    return `${text} ${L("open")}${more ? ` +${more}` : ""}`;
  }

  /** Everything to warn about: the raised warning sensors (the tyre one naming the wheel, the service one
   *  with days and distance to go), each door, window, boot, bonnet, flap and sunroof left open (in place of
   *  the combined "Any door open"; see openingWarns), and a charging change that failed in the last 24 hours. */
  private warningItems(e: VolvoCardEntities): WarningItem[] {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const isOpen = (id?: string) => !!id && getState(this.hass, id) === "on";
    const openings = OPENING_ROLES.filter(([role]) => e[role]);
    const items: WarningItem[] = [];
    for (const id of e.warnings ?? []) {
      if (!warningActive(this.hass, id)) continue;
      const key = this.hass.entities?.[id]?.translation_key;
      // Shown one by one below when the car has its own sensor for each opening.
      const opening = key === "any_door_open" || id === e.hood || id === e.tailgate;
      if (opening && (openings.length || !this.openingWarns(e, id))) continue;
      let text = warningName(this.hass, id);
      const icon =
        id === e.tailgate ? openingIcon("tailgate")
        : id === e.hood ? openingIcon("hood")
        : id === e.tyre_warning ? WARNING_ICONS.tyre_warning
        : WARNING_ICONS[key ?? ""] ?? "mdi:alert-circle-outline";
      if (key === "service_warning" || key === "service_required") {
        const { overdue, detail } = this.serviceDue(e);
        text = L(overdue ? "maintenance_overdue" : "maintenance_due");
        items.push({ text: detail ? `${text} · ${detail}` : text, icon, entity: id, service: true, detail, overdue });
        continue;
      }
      if (id === e.tyre_warning || key === "tyre_warning") text += this.tyreDetail(e, id);
      if (key === "light_warning" || key === "light_failure") text += this.lightDetail(id);
      items.push({ text, icon, entity: id });
    }
    for (const [role, name] of openings) {
      const id = e[role] as string;
      if (isOpen(id) && this.openingWarns(e, id, role)) items.push({ text: `${L(name)} ${L("open")}`, icon: openingIcon(role), entity: id });
    }
    if (this.climateFailedAt !== null) {
      items.push({ text: L("climate_failed_warning"), icon: "mdi:fan-alert", entity: e.climatisation ?? e.climate_active });
    }
    const cold = getState(this.hass, e.cold_battery);
    if (cold === "cold" || cold === "cold_and_low_soc" || cold === "cold_predicted" || cold === "cold_and_low_soc_predicted") {
      items.push({ text: L(cold), icon: "mdi:snowflake-thermometer", entity: e.cold_battery, note: true });
    }
    const low = Number(this.config.low_battery_warning);
    const level = numState(this.hass, e.battery);
    const cable = getState(this.hass, e.charging_connection_status);
    // Only when the car says there's no cable, not when it says nothing.
    const unplugged = !!cable && cable !== "unknown" && cable !== "unavailable" && !isConnected(this.hass, e);
    if (low > 0 && level !== undefined && level <= low && unplugged && !this.isDriving()) {
      items.push({ text: `${L("low_battery")} · ${round(level)}%`, icon: "mdi:battery-low", entity: e.battery });
    }
    const failedAt = Date.parse(getState(this.hass, e.charging_error) ?? "");
    if (Number.isFinite(failedAt) && Date.now() - failedAt < 24 * 3600 * 1000) {
      items.push({ text: L("charging_error"), icon: "mdi:ev-station", entity: e.charging_error });
    }
    return items;
  }

  /** " · Front left low (210 kPa)" for each wheel the tyre warning flags. */
  private tyreDetail(e: VolvoCardEntities, warningId: string): string {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const a = this.hass.states[warningId]?.attributes ?? {};
    const wheels = [
      ["front_left", "fl"],
      ["front_right", "fr"],
      ["rear_left", "rl"],
      ["rear_right", "rr"],
    ] as const;
    const parts = wheels.flatMap(([wheel, short]) => {
      const grade = a[`${wheel}_warning`] as string;
      if (grade !== "low" && grade !== "very_low" && grade !== "high") return [];
      const sensor = e[`tyre_pressure_${short}` as keyof VolvoCardEntities] as string | undefined;
      const kpa = Number(a[`${wheel}_pressure_kpa`]);
      const value = numState(this.hass, sensor);
      const pressure =
        value !== undefined
          ? `${Math.round(value)} ${getAttr(this.hass, sensor, "unit_of_measurement") ?? ""}`.trim()
          : Number.isFinite(kpa) && kpa > 0
            ? `${Math.round(kpa)} kPa`
            : "";
      return [`${L(`tyre_${short}`)} ${L(`tyre_${grade}`)}${pressure ? ` (${pressure})` : ""}`];
    });
    return parts.length ? ` · ${parts.join(", ")}` : "";
  }

  /** " · Brake light left" for each light the warning sensor says has failed (its attributes are one
   *  status per light: ok, failure or unknown); past two, " · Brake light left +2". */
  private lightDetail(warningId: string): string {
    const a = this.hass.states[warningId]?.attributes ?? {};
    const failed = Object.entries(a)
      .filter(([, v]) => v === "failure")
      .map(([k]) => {
        const words = k.replace(/_/g, " ").trim().toLowerCase();
        return words.charAt(0).toUpperCase() + words.slice(1);
      });
    if (!failed.length) return "";
    const shown = failed.slice(0, 2).join(", ");
    return ` · ${shown}${failed.length > 2 ? ` +${failed.length - 2}` : ""}`;
  }

  /** Whether the service is overdue (days or distance to it has run out; then the other no longer matters), and
   *  otherwise "12 days · 800 km" to go, from whichever of the two the car reports. */
  private serviceDue(e: VolvoCardEntities): { overdue: boolean; detail: string } {
    const days = numState(this.hass, e.days_to_service);
    const dist = numState(this.hass, e.distance_to_service);
    if ((days !== undefined && Math.round(days) <= 0) || (dist !== undefined && Math.round(dist) <= 0)) {
      return { overdue: true, detail: "" };
    }
    const parts: string[] = [];
    if (days !== undefined) parts.push(`${this.int(days)} ${label(this.config.labels, "days")}`);
    if (dist !== undefined) parts.push(`${this.int(dist)} ${distanceUnit(this.hass, e.distance_to_service)}`);
    return { overdue: false, detail: parts.join(" · ") };
  }

  /** Due and overdue are dismissed apart, so a service that becomes overdue shows again. Not by when the warning changed:
   *  that starts over each time Home Assistant restarts. */
  private dismissKey(w: WarningItem): string {
    return `${w.entity}@${w.overdue ? "overdue" : "due"}`;
  }

  /** Volvo layout: the maintenance warning as a banner under the button bar, like the Volvo app. × hides it until
   *  the warning clears, or goes from due to overdue. */
  private renderMaintenanceBanner(items: WarningItem[]): TemplateResult | typeof nothing {
    const shown = items.filter((w) => !this.dismissed.includes(this.dismissKey(w)));
    if (!shown.length) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const dismiss = (w: WarningItem) => (ev: Event) => {
      ev.stopPropagation();
      this.saveDismissed([...readDismissed().filter((k) => !k.startsWith(`${w.entity}@`)), this.dismissKey(w)]);
    };
    return html`${shown.map(
      (w) => html`<div class="maint-banner">
        <button class="maint-text" @click=${() => this.moreInfo(w.entity)}>
          <div class="maint-title">${L(w.overdue ? "maintenance_overdue" : "maintenance_due")}</div>
          ${w.detail ? html`<div class="maint-sub">${w.detail}</div>` : nothing}
        </button>
        <button class="maint-close" aria-label=${L("dismiss")} title=${L("dismiss")} @click=${dismiss(w)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" /></svg>
        </button>
      </div>`,
    )}`;
  }

  private saveDismissed(keys: string[]): void {
    this.dismissed = keys;
    try {
      localStorage.setItem(DISMISSED_KEY, JSON.stringify(keys));
      window.dispatchEvent(new Event(DISMISSED_EVENT));
    } catch {
      /* Not remembered across reloads, but still hidden for now. */
    }
  }

  /** Once a dismissed warning clears (the car was serviced), forget it, so the next one shows. */
  private forgetCleared(): void {
    const cleared = (k: string) => this.hass.states[k.slice(0, k.lastIndexOf("@"))]?.state === "off";
    if (this.dismissed.some(cleared)) this.saveDismissed(readDismissed().filter((k) => !cleared(k)));
  }

  /** Top-right of the photo: the one warning, or "2 warnings". Tapping opens the one, or lists them. */
  private renderWarningChip(warnings: WarningItem[]): TemplateResult {
    const text = warnings.length === 1 ? warnings[0].text : `${warnings.length} ${label(this.config.labels, "warnings")}`;
    const onClick = (ev: Event) => {
      ev.stopPropagation();
      if (warnings.length === 1) this.moreInfo(warnings[0].entity);
      else this.warningsOpen = !this.warningsOpen;
    };
    return html`<button class="warning-chip" title=${text} @click=${onClick}>
      <ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>${text}</span>
    </button>`;
  }

  private renderWarningList(warnings: WarningItem[]): TemplateResult {
    return html`<div class="warning-list">
      ${warnings.map((w) => html`<button class="chip warning" @click=${() => this.moreInfo(w.entity)}><ha-icon icon=${w.icon}></ha-icon><span>${w.text}</span></button>`)}
    </div>`;
  }

  private openActions(ev: Event): void {
    ev.stopPropagation();
    if (this.config.show_actions === false) return;
    this.actionsOpen = true;
  }

  /** Click handler for a stat that should open its entity's history/more-info dialog
   *  instead of the card's own lock/climate actions popup. Falls through to the
   *  card's own click (the actions popup) when no entity is configured for that stat. */
  private moreInfoStop(entityId?: string): (ev: Event) => void {
    return (ev: Event) => {
      if (!entityId) return;
      ev.stopPropagation();
      this.moreInfo(entityId);
    };
  }

  /** Enter or Space on a tile (or anything else that acts as a button) taps it. */
  private keyTap = (ev: KeyboardEvent): void => {
    if ((ev.key !== "Enter" && ev.key !== " ") || ev.target !== ev.currentTarget) return;
    ev.preventDefault();
    (ev.currentTarget as HTMLElement).click();
  };

  private closeActions(): void {
    this.actionsOpen = false;
  }

  /** Marks `key` (an entity_id, almost always) busy while `fn` runs, so a button can show
   *  a brief spinner confirming the tap actually sent something — HA's callService resolves
   *  once the call reaches the backend, not once the car has acted on it, so this confirms
   *  "sent", not "done". Padded to a minimum visible duration so a near-instant call (or one
   *  fired locally with no promise) doesn't just flicker.
   *
   *  Never rejects: a failure is shown ("Didn't send: ...") and returned, for callers with more to do about it.
   *  `what` names a command that had no confirming tap; `quiet` is for one that shows its own error. */
  private async withPending(
    key: string,
    fn: () => unknown,
    { what: named = "", quiet = false } = {},
  ): Promise<{ ok: boolean; error?: unknown }> {
    if (this.hass.states[key]) this.announcement = `${warningName(this.hass, key)}…`;
    const what = this.confirmedLabel;
    this.confirmedLabel = "";
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const startedAt = Date.now();
    const show = (text: string, tone: "sending" | "ok" | "fail", ms = 0) =>
      this.showFeedback({ text, tone, since: startedAt, what }, ms);
    if (what) show(`${L("sending")}: ${what}`, "sending");
    const start = new Set(this.pendingIds);
    start.add(key);
    this.pendingIds = start;
    try {
      await fn();
      if (what) show(`${L("sent")}: ${what}`, "ok", 4000);
      return { ok: true };
    } catch (error) {
      const why = failReason(error);
      const failed = what || named || warningName(this.hass, key);
      if (!quiet) show(`${L("not_sent")}: ${failed}${why ? ` · ${why}` : ""}`, "fail", 8000);
      return { ok: false, error };
    } finally {
      const remaining = 450 - (Date.now() - startedAt);
      if (remaining > 0) await new Promise((r) => setTimeout(r, remaining));
      const done = new Set(this.pendingIds);
      done.delete(key);
      this.pendingIds = done;
    }
  }

  private showFeedback(feedback: NonNullable<VolvoCarCard["feedback"]>, ms = 0): void {
    window.clearTimeout(this.feedbackTimer);
    this.feedback = feedback;
    this.announcement = feedback.text;
    if (ms) this.feedbackTimer = window.setTimeout(() => (this.feedback = null), ms);
  }

  /** withPending for a command nobody waits on: it already says when it failed. */
  private send(key: string, fn: () => unknown): void {
    void this.withPending(key, fn);
  }

  private callLock(lock: boolean): void {
    const entityId = this.ents.lock;
    if (!entityId) return;
    if (!this.confirm(lock ? "lock" : "unlock", label(this.config.labels, lock ? "lock" : "unlock"))) return;
    this.send(entityId, () => this.hass.callService("lock", lock ? "lock" : "unlock", { entity_id: entityId }));
    this.closeActions();
  }

  private pressButton(entityId?: string): void {
    if (!entityId) return;
    this.send(entityId, () => this.hass.callService("button", "press", { entity_id: entityId }));
  }

  /** Dispatches a "…" menu chip by its kind: a momentary press, a switch toggle
   *  (reads real state), or an unlock — which some integrations expose as a `lock.*`
   *  entity (call lock.unlock) and others as a momentary `button.*` (press it). */
  private runExtra(x: Extra): void {
    if (!this.arm(`extra:${x.id}`, x.text)) return;
    if (x.kind === "press") {
      this.pressButton(x.id);
      return;
    }
    if (x.kind === "switch") {
      const on = getState(this.hass, x.id) === "on";
      this.send(x.id, () => this.hass.callService("switch", on ? "turn_off" : "turn_on", { entity_id: x.id }));
      return;
    }
    if (x.id.startsWith("lock.")) {
      this.send(x.id, () => this.hass.callService("lock", "unlock", { entity_id: x.id }));
    } else {
      this.pressButton(x.id);
    }
  }

  /** Starts or stops climate. A start the integration rejects outright counts as one that didn't start. */
  private setClimate(start: boolean): void {
    const { start_climatisation, stop_climatisation, climatisation } = this.ents;
    this.stoppingClimate = !start;
    const id = climatisation ?? (start ? start_climatisation : stop_climatisation);
    if (!id) return;
    const call = climatisation
      ? () => this.hass.callService("switch", start ? "turn_on" : "turn_off", { entity_id: climatisation })
      : () => this.hass.callService("button", "press", { entity_id: id });
    void this.withPending(id, call).then(({ ok }) => {
      if (start && !ok) this.failClimate(Date.now());
    });
    if (!climatisation) this.climateOn = start;
  }

  /** Starting climate (remotely running the AC/heater) asks for a confirming second tap,
   *  the same way unlock and remote start do; turning it off (or cancelling a start) needs no confirmation. */
  private onClimateControl(isOn: boolean): void {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    if (isOn) {
      if (!this.arm("climate", L("stop_climate"))) return;
      this.resetClimateStart();
      this.setClimate(false);
      return;
    }
    if (!this.arm("climate", L("start_climate"))) return;
    this.resetClimateStart();
    this.setClimate(true);
  }

  /** Whether the car is being used: its In use sensor, or a usage mode of "driving". */
  private isDriving(): boolean {
    const e = this.ents;
    const inUse = getState(this.hass, e.in_use);
    if (inUse === "on" || inUse === "off") return inUse === "on";
    return getState(this.hass, e.usage_mode) === "driving";
  }

  /** Real switch state when `climatisation` is configured; otherwise the card's own
   *  locally-tracked guess (button-pair integrations have no on/off state to read). */
  private climateRequested(e: VolvoCardEntities): boolean {
    return e.climatisation ? getState(this.hass, e.climatisation) === "on" : this.climateOn;
  }

  /** Whether climate is actually running. The Climate switch turns on as soon as a start is asked for
   *  (Polestar C3 holds it on for up to two minutes until the car answers), so with a Climate active sensor
   *  only the car saying it's running counts; until then it's starting (see climateStarting). */
  private climateIsOn(e: VolvoCardEntities): boolean {
    const active = getState(this.hass, e.climate_active);
    if (active === "on") return true;
    if (active === "off") return false;
    return this.climateRequested(e);
  }

  /** A start was asked for (the switch is on) but the car doesn't say it's running yet. */
  private climateStarting(e: VolvoCardEntities): boolean {
    return this.climateRequested(e) && getState(this.hass, e.climate_active) === "off";
  }

  /** A climate command on its way to the car. */
  private climateSending(e: VolvoCardEntities): boolean {
    return [e.climatisation, e.start_climatisation, e.stop_climatisation].some((id) => !!id && this.pendingIds.has(id));
  }

  /** What the running climate is doing, as the car reports it: the Climate action sensor, else the Climate switch's
   *  `action` attribute. Undefined when it isn't running or the integration doesn't say (before Volvo C3 0.6.0 /
   *  Polestar C3 0.7.0). */
  private climateAction(e: VolvoCardEntities): "heating" | "cooling" | "ventilating" | undefined {
    const known = (v: unknown) => (v === "heating" || v === "cooling" || v === "ventilating" ? v : undefined);
    if (e.climate_action) {
      const state = getState(this.hass, e.climate_action);
      if (state === "off") return undefined;
      if (known(state)) return known(state);
    }
    return e.climatisation ? known(getAttr(this.hass, e.climatisation, "action")) : undefined;
  }

  /** The temperature the running climate aims for: the Climate switch's `target_temperature` (what the car reports
   *  while it runs), else the Climate target temperature setting, else 22°C (a Polestar 2 and an XC40 always use 22). */
  private climateTarget(e: VolvoCardEntities): { value: number; unit: string } {
    const reported = e.climatisation ? getAttr(this.hass, e.climatisation, "target_temperature") : undefined;
    if (typeof reported === "number") return { value: reported, unit: "°C" };
    const set = numState(this.hass, e.climate_target_temperature);
    if (set !== undefined)
      return { value: set, unit: getAttr(this.hass, e.climate_target_temperature, "unit_of_measurement") ?? "°C" };
    return { value: 22, unit: "°C" };
  }

  /** Climate as the tiles show it. "starting" also covers the short gap after the command comes back but
   *  before the car reports climate running; "failed" is a start that gave up (see trackClimateStart). */
  private climatePhase(e: VolvoCardEntities): "on" | "starting" | "failed" | "off" {
    if (this.climateIsOn(e)) return "on";
    if (this.climateFailedAt !== null) return "failed";
    if (this.startAttemptAt !== null) return "starting";
    return this.climateStarting(e) || this.climateSending(e) ? "starting" : "off";
  }

  /** Watches a climate start. Once climate runs, all is well. A start that stops looking like one (the
   *  command came back, or the switch fell back off) gets START_GRACE_MS for the car to report it running;
   *  a start still going after START_TIMEOUT_MS has given up too. Either way the tile says "Didn't start"
   *  and the warning chip says so, for FAILED_SHOW_MS or until the next tap. Kept in the card only: a page
   *  reload forgets it. */
  private trackClimateStart(): void {
    if (!this.hass || !this.config) return;
    const e = this.ents;
    const now = Date.now();
    if (this.climateIsOn(e)) {
      this.startAttemptAt = null;
      this.climateFailedAt = null;
    } else if (this.climateFailedAt !== null) {
      if (now - this.climateFailedAt > FAILED_SHOW_MS) this.climateFailedAt = null;
    } else if (this.climateStarting(e) || (this.climateSending(e) && !this.stoppingClimate)) {
      this.startAttemptAt ??= now;
      this.lastTryingAt = now;
      if (now - this.startAttemptAt > START_TIMEOUT_MS) this.failClimate(now);
    } else if (this.startAttemptAt !== null && now - this.lastTryingAt > START_GRACE_MS) {
      this.failClimate(now);
    }
    this.scheduleClimateCheck(now);
  }

  private failClimate(now: number): void {
    this.startAttemptAt = null;
    this.climateFailedAt = now;
    this.announcement = label(this.config.labels, "climate_failed_warning");
  }

  /** Re-checks when the next deadline passes, since nothing else may change in the meantime. */
  private scheduleClimateCheck(now: number): void {
    clearTimeout(this.climateTimer);
    const due =
      this.climateFailedAt !== null
        ? this.climateFailedAt + FAILED_SHOW_MS
        : this.startAttemptAt !== null
          ? Math.min(this.startAttemptAt + START_TIMEOUT_MS, this.lastTryingAt + START_GRACE_MS)
          : undefined;
    if (due === undefined) return;
    this.climateTimer = setTimeout(() => {
      this.trackClimateStart();
      this.requestUpdate();
    }, Math.max(1000, due - now + 250));
  }

  /** Forgets a start being watched, e.g. when it's tapped to stop. */
  private resetClimateStart(): void {
    this.startAttemptAt = null;
    this.climateFailedAt = null;
    clearTimeout(this.climateTimer);
  }

  /** True while a stop is on its way, so its pending spinner isn't taken for a start. */
  private stoppingClimate = false;

  /** Home Assistant hands every card a new `hass` on every state change in the house. Redraw only when something this
   *  card shows changed; TICK_MS keeps the countdowns moving in between. */
  protected shouldUpdate(changed: PropertyValues): boolean {
    if (changed.size !== 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as HomeAssistant | undefined;
    const now = this.hass;
    if (!old || !now) return true;
    if (
      old.entities !== now.entities ||
      old.devices !== now.devices ||
      old.locale !== now.locale ||
      old.config !== now.config ||
      old.themes !== now.themes
    )
      return true;
    return this.watched.some((id) => old.states[id] !== now.states[id]);
  }

  protected willUpdate(): void {
    this.trackLimitAdvice();
    if (!this.hass || !this.config) return;
    this.settleDrafts();
    this.trackClimateStart();
    this.forgetCleared();
  }

  protected updated(): void {
    if (this.hass && this.config) this.watched = this.watchList();
  }

  /** Every entity a render reads. Anything new that render looks at must be here, or the card won't follow it. */
  private watchList(): string[] {
    const e = this.ents;
    return [
      ...Object.values(e).flat(),
      ...Object.values(this.config.images ?? {}),
      this.carImagesEntity,
      ...this.timerIds(e),
      this.nextTimerSensor(e),
      this.weatherConditionSensor(e) ?? this.weatherEntity(e),
      ...[...customItems(this.config.custom_buttons), ...customItems(this.config.custom_readings)].map((x) => x.entity),
      "zone.home",
    ].filter((id): id is string => typeof id === "string" && /^[a-z_]+\.[a-z0-9_]+$/.test(id));
  }

  public connectedCallback(): void {
    super.connectedCallback();
    this.onDismissed();
    window.addEventListener(DISMISSED_EVENT, this.onDismissed);
    clearInterval(this.tick);
    this.tick = setInterval(() => this.requestUpdate(), TICK_MS);
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.climateTimer);
    clearInterval(this.tick);
    window.removeEventListener(DISMISSED_EVENT, this.onDismissed);
    // A step tapped just before leaving the page still goes to the car.
    for (const { timer, send } of [...this.stepTimers.values()]) {
      window.clearTimeout(timer);
      send();
    }
  }

  /** Every command asks for a second tap. true = this is the second tap, go ahead. */
  private confirm(key: string, what: string): boolean {
    return this.arm(key, what);
  }

  private arm(key: string, what = ""): boolean {
    // true = already armed, go ahead; false = armed now, wait for the second tap
    if (this.armed === key) {
      this.confirmedLabel = this.armedLabel;
      this.disarm();
      return true;
    }
    window.clearTimeout(this.feedbackTimer);
    this.feedback = null;
    this.armed = key;
    this.armedLabel = what;
    this.announcement = this.confirmText();
    window.clearTimeout(this.armTimer);
    this.armTimer = window.setTimeout(() => this.disarm(), 4000);
    return false;
  }

  private disarm(): void {
    window.clearTimeout(this.armTimer);
    this.armed = null;
  }

  private moreInfo(entityId?: string): void {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  /** What a `number.*` entity is set to: the change still on its way to the car, else the saved climate temperature
   *  (Volvo C3's shows the running climate's temperature as its state), else its state. */
  private numberValue(entityId: string): number | undefined {
    const st = this.hass.states[entityId];
    if (!st || st.state === "unavailable") return undefined;
    const set = [st.attributes?.pending_target, st.attributes?.saved_setting].find((v) => typeof v === "number");
    const value = set ?? parseFloat(st.state);
    return Number.isNaN(value) ? undefined : value;
  }

  /** Current value + slider bounds for a `number.*` entity, or null if unconfigured/unknown.
   *  Bounds come from the entity's own `min`/`max`/`step` attributes, same as HA's built-in
   *  more-info slider — never hardcoded, since they vary per integration/vehicle. */
  private numberAttrs(entityId?: string): { value: number; min: number; max: number; step: number } | null {
    if (!entityId) return null;
    const current = this.numberValue(entityId);
    if (current === undefined) return null;
    const attrs = this.hass.states[entityId].attributes || {};
    return {
      value: this.sliderDraft[entityId]?.value ?? current,
      min: attrs.min ?? 0,
      max: attrs.max ?? 100,
      step: attrs.step ?? 1,
    };
  }

  private setDraft(entityId: string, draft: Draft | undefined): void {
    const next = { ...this.sliderDraft };
    if (draft) next[entityId] = draft;
    else delete next[entityId];
    this.sliderDraft = next;
  }

  /** Lets go of the values being set once the entities have caught up: when one shows the value, or, after the send
   *  came back, says anything new. From then on the slider follows the car again. */
  private settleDrafts(): void {
    if (!this.hass) return;
    for (const [id, d] of Object.entries(this.sliderDraft)) {
      if (d.queued || (d.seq !== undefined && !("after" in d))) continue;
      const moved = "after" in d && this.hass.states[id] !== d.after;
      if (moved || this.numberValue(id) === d.value) this.setDraft(id, undefined);
    }
  }

  /** Sends a number to the car, showing the new value meanwhile. A send that fails puts the old value back. */
  private async setNumber(entityId: string, value: number, what: string): Promise<void> {
    const seq = ++this.draftSeq;
    this.setDraft(entityId, { value, seq });
    const { ok } = await this.withPending(
      entityId,
      () => this.hass.callService(entityId.split(".")[0], "set_value", { entity_id: entityId, value }),
      { what },
    );
    const latest = () => this.sliderDraft[entityId]?.seq === seq;
    if (!latest()) return;
    if (!ok) return this.setDraft(entityId, undefined);
    this.setDraft(entityId, { value, seq, after: this.hass.states[entityId] });
    window.setTimeout(() => latest() && this.setDraft(entityId, undefined), DRAFT_HOLD_MS);
  }

  /** One − or + tap: shown at once, sent when the tapping stops. */
  private stepNumber(entityId: string, value: number, what: string): void {
    window.clearTimeout(this.stepTimers.get(entityId)?.timer);
    this.setDraft(entityId, { value, queued: true });
    const send = () => {
      this.stepTimers.delete(entityId);
      void this.setNumber(entityId, value, what);
    };
    this.stepTimers.set(entityId, { timer: window.setTimeout(send, STEP_SEND_MS), send });
  }

  /** The value a − or + tap goes to, within the entity's limits. */
  private stepped(n: { value: number; min: number; max: number; step: number }, by: 1 | -1): number {
    const next = Math.round((n.value + by * n.step) * 1000) / 1000;
    return Math.max(n.min, Math.min(n.max, next));
  }

  private onSliderInput(entityId: string, ev: Event): void {
    this.setDraft(entityId, { value: Number((ev.target as HTMLInputElement).value) });
  }

  private renderSliderRow(entityId: string | undefined, rowLabel: string, unit: string): TemplateResult | typeof nothing {
    const n = this.numberAttrs(entityId);
    if (!entityId || !n) return nothing;
    return html`
      <div class="ctl-slider-row">
        <div class="ctl-slider-label">${rowLabel}</div>
        <input
          class="ctl-slider"
          type="range"
          aria-label=${rowLabel}
          min=${n.min}
          max=${n.max}
          step=${n.step}
          .value=${String(n.value)}
          @input=${(ev: Event) => this.onSliderInput(entityId, ev)}
          @change=${(ev: Event) => void this.setNumber(entityId, Number((ev.target as HTMLInputElement).value), rowLabel)}
        />
        <div class="ctl-slider-value">${round(n.value)}${unit}</div>
      </div>
    `;
  }

  /** The lock for the buttons and tiles. While it's on its way, it counts as where it's going. */
  private lockView(e: VolvoCardEntities): LockView {
    const state = lockState(this.hass, e.lock);
    return {
      state,
      closed: state === "locked" || state === "locking",
      alert: state === "unlocked" || state === "jammed",
      moving: state === "locking" || state === "unlocking",
      usable: isUsable(this.hass, e.lock),
      text: label(this.config.labels, state === "unknown" ? "lock_unknown" : state),
    };
  }

  private renderLockIcon(lock: LockView): TemplateResult {
    if (lock.state === "unknown") return html`<ha-icon class="lock-unknown" icon="mdi:lock-question"></ha-icon>`;
    return this.renderIcon(lock.closed ? LOCK_ICON : LOCK_OPEN_ICON);
  }

  /** "Plugged in" or "Unplugged"; a dash when the charger connection isn't saying. */
  private plugText(e: VolvoCardEntities, connected: boolean): string {
    if (e.charging_connection_status && !isKnown(this.hass, e.charging_connection_status)) return NO_VALUE;
    return label(this.config.labels, connected ? "charge_plugged_in" : "charge_not_plugged_in");
  }

  private onLockControl(isLocked: boolean): void {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    if (!this.arm(isLocked ? "unlock" : "lock", isLocked ? L("unlock") : L("lock"))) return;
    const entityId = this.ents.lock;
    if (entityId) this.send(entityId, () => this.hass.callService("lock", isLocked ? "unlock" : "lock", { entity_id: entityId }));
  }

  private onEngineControl(running: boolean): void {
    const { start_engine, stop_engine } = this.ents;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    if (running) {
      if (!this.arm("stop", L("stop_car"))) return;
      this.pressButton(stop_engine);
      return;
    }
    if (!this.arm("start", L("start_car"))) return;
    this.pressButton(start_engine);
  }

  /** Turns charging on or off: the car's Charging switch. */
  private setCharging(id: string, start: boolean, what?: string): void {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    if (!this.confirm(`charging:${start ? "on" : "off"}`, what ?? (start ? L("start_charging") : L("stop_charging")))) return;
    this.send(id, () => this.hass.callService("switch", start ? "turn_on" : "turn_off", { entity_id: id }));
  }

  private setSchedule(id: string, on: boolean): void {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    if (!this.confirm("schedule", `${L("charge_schedule")} ${on ? L("on") : L("off")}`)) return;
    this.send(id, () => this.hass.callService("switch", on ? "turn_on" : "turn_off", { entity_id: id }));
  }

  /** Home Assistant's own switch, so it looks native on every platform. A tap only asks to confirm at first, so
   *  the switch is put back until the command is sent and the entity's state moves it. */
  private renderSwitch(id: string, on: boolean, armKey: string, name: string, toggle: () => void): TemplateResult {
    return html`<span class="switch-wrap ${this.armed === armKey ? "armed" : ""} ${this.pendingIds.has(id) ? "pending" : ""}">
      <ha-switch
        .checked=${on}
        aria-label=${name}
        @change=${(ev: Event) => {
          (ev.target as HTMLInputElement).checked = on;
          toggle();
        }}
      ></ha-switch>
    </span>`;
  }

  /** The car turned down a change to one of `settings` (names from the integrations' Charging error sensor) in the
   *  last day, and nothing newer has reached `entityId` since. */
  private refused(e: VolvoCardEntities, setting: string, entityId: string | undefined): boolean {
    const at = Date.parse(getState(this.hass, e.charging_error) ?? "");
    if (!Number.isFinite(at) || Date.now() - at > REFUSED_SHOW_MS) return false;
    if (getAttr(this.hass, e.charging_error, "setting") !== setting) return false;
    const updated = Date.parse(getAttr(this.hass, entityId, "updated_at") ?? "");
    return !(updated > at);
  }

  /** A small line under a setting: where its change has got to, or what it means. */
  private renderNote(text: string, tone: "" | "wait" | "bad" = ""): TemplateResult {
    return html`<div class="ctl-note ${tone}">
      ${tone === "wait" ? html`<ha-icon class="timer-sync" icon="mdi:cloud-sync-outline"></ha-icon>` : nothing}<span>${text}</span>
    </div>`;
  }

  /** Under the charge limit: a change the car hasn't confirmed or has refused, and what the mode means for it. */
  private renderLimitNotes(e: VolvoCardEntities): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const waiting = typeof getAttr(this.hass, e.target_soc, "pending_target") === "number";
    const mode = getState(this.hass, e.target_soc_mode);
    const preset = mode === "daily" || mode === "long_trip";
    return html`${waiting
      ? this.renderNote(L("waiting_for_car"), "wait")
      : this.refused(e, "target_soc", e.target_soc)
        ? this.renderNote(L("car_refused"), "bad")
        : nothing}
    ${preset && e.target_soc ? this.renderNote(L(this.numberAttrs(e.target_soc) ? "limit_to_custom" : "limit_locked")) : nothing}`;
  }

  /** The charge schedule's change on its way to the car, or refused; nothing once the car has it. */
  private renderScheduleNote(e: VolvoCardEntities): TemplateResult | typeof nothing {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const sync = getAttr(this.hass, e.charge_schedule, "sync_status");
    if (sync === "error" || this.refused(e, "global_charge_timer", e.charge_schedule)) return this.renderNote(L("car_refused"), "bad");
    if (sync === "retrying_car_offline") return this.renderNote(L("waiting_car_offline"), "wait");
    if (sync === "syncing" || sync === "retrying" || sync === "pending") return this.renderNote(L("waiting_for_car"), "wait");
    return nothing;
  }

  /** Daily, long trip or custom: the charge limit's mode, on cars that have it. */
  private renderLimitMode(e: VolvoCardEntities): TemplateResult | typeof nothing {
    const id = e.target_soc_mode;
    if (!isUsable(this.hass, id)) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const current = getState(this.hass, id);
    const names: Record<string, string> = { daily: L("mode_daily"), long_trip: L("mode_long_trip"), custom: L("mode_custom") };
    const options: string[] = getAttr(this.hass, id, "options") ?? Object.keys(names);
    return html`<div class="segments ${this.pendingIds.has(id) ? "pending" : ""}" role="group" aria-label=${L("target_soc")}>
      ${options.map(
        (o) => html`<button
          class=${o === current ? "on" : ""}
          aria-pressed=${o === current ? "true" : "false"}
          @click=${() => o !== current && this.selectOption(id, o, `${L("target_soc")} ${names[o] ?? o}`)}
        >
          ${names[o] ?? o}
        </button>`,
      )}
    </div>`;
  }

  private selectOption(id: string, option: string, what: string): void {
    void this.withPending(id, () => this.hass.callService("select", "select_option", { entity_id: id, option }), { what });
  }

  /** The seats and steering wheel this car can heat. */
  private heatRoles(e: VolvoCardEntities): (typeof HEAT_ROLES)[number][] {
    return HEAT_ROLES.filter((r) => isUsable(this.hass, e[r]));
  }

  private hasClimateSettings(e: VolvoCardEntities): boolean {
    return this.heatRoles(e).length > 0 || this.numberAttrs(e.climate_target_temperature) !== null;
  }

  /** What the climate runs with: the temperature, and a button per heated seat and the steering wheel that steps
   *  through its levels (Off, 1, 2, 3; a wheel with one level goes on and off). */
  private renderClimateSettings(e: VolvoCardEntities): TemplateResult | typeof nothing {
    if (!this.hasClimateSettings(e)) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const tempId = e.climate_target_temperature;
    const temp = this.numberAttrs(tempId);
    const unit = getAttr(this.hass, tempId, "unit_of_measurement") ?? "°C";
    const heat = this.heatRoles(e).map((role) => {
      const id = e[role] as string;
      const state = getState(this.hass, id);
      // "unspecified" (Polestar C3, until a level is picked) isn't a level to step to.
      const levels = ((getAttr(this.hass, id, "options") ?? ["off", "level1", "level2", "level3"]) as string[]).filter(
        (o) => o !== "unspecified",
      );
      const at = levels.indexOf(state ?? "");
      const single = levels.length === 2;
      const text = at < 0 ? NO_VALUE : at === 0 ? L("heat_off") : single ? L("heat_on") : `${L("heat_level")} ${at}`;
      const next = levels[(Math.max(at, 0) + 1) % levels.length];
      return html`<button
        class="heat ${at > 0 ? "on" : ""} ${this.pendingIds.has(id) ? "pending" : ""}"
        aria-label=${`${L(role)}: ${text}`}
        @click=${() => this.selectOption(id, next, L(role))}
      >
        <ha-icon icon=${role === "heat_steering_wheel" ? "mdi:steering" : "mdi:car-seat-heater"}></ha-icon>
        <span class="heat-text"><span>${L(role)}</span><span class="heat-level">${text}</span></span>
        <span class="heat-dots" aria-hidden="true">${levels.slice(1).map((_, i) => html`<i class=${i < at ? "lit" : ""}></i>`)}</span>
      </button>`;
    });
    // Volvo C3 sends these with the next start; Polestar C3 also changes the climate that's running.
    const any = e[this.heatRoles(e)[0]] ?? tempId;
    const nextOnly = this.climateIsOn(e) && this.hass.entities?.[any ?? ""]?.platform === "volvo_au";
    const step = (by: 1 | -1) => temp && tempId && this.stepNumber(tempId, this.stepped(temp, by), L("temperature"));
    return html`<div class="climate-settings">
      <div class="timers-title">${L("climate_settings")}</div>
      ${temp
        ? html`<div class="ctl-row">
            <span class="ctl-row-label">${L("temperature")}</span>
            <span class="stepper">
              <button aria-label=${`${L("temperature")} −`} ?disabled=${temp.value <= temp.min} @click=${() => step(-1)}>−</button>
              <span class="stepper-value">${this.oneDecimal(temp.value)}${unit}</span>
              <button aria-label=${`${L("temperature")} +`} ?disabled=${temp.value >= temp.max} @click=${() => step(1)}>+</button>
            </span>
          </div>`
        : nothing}
      ${heat.length ? html`<div class="heats">${heat}</div>` : nothing}
      ${nextOnly ? this.renderNote(L("next_start_only")) : nothing}
    </div>`;
  }

  /** The cabin air filter's condition in words (Volvo C3), or "" when the car doesn't say. */
  private filterText(e: VolvoCardEntities): string {
    if (!isKnown(this.hass, e.cabin_air_filter)) return "";
    const state = getState(this.hass, e.cabin_air_filter)!;
    const key = `filter_${state}` as Parameters<typeof label>[1];
    return key in DEFAULT_LABELS ? label(this.config.labels, key) : state;
  }

  /** The integration that owns an entity, when it's one with the C3 actions. */
  private c3Domain(entityId: string | undefined): "polestar" | "volvo_au" | undefined {
    const platform = this.hass.entities?.[entityId ?? ""]?.platform;
    return platform === "polestar" || platform === "volvo_au" ? platform : undefined;
  }

  /** The charge schedule's times: a button that opens the editor, or plain text when they can't be changed. */
  private renderScheduleTimes(e: VolvoCardEntities, cls: string): TemplateResult | typeof nothing {
    const times = this.psScheduleText(e);
    const editable = !!this.c3Domain(e.charge_schedule) || (isUsable(this.hass, e.charge_schedule_start) && isUsable(this.hass, e.charge_schedule_end));
    if (!editable) return times ? html`<div class=${cls}>${times}</div>` : nothing;
    const hm = (id: string | undefined, fallback: string) => /^\d{2}:\d{2}/.exec(getState(this.hass, id) ?? "")?.[0] ?? fallback;
    const open = () => {
      this.scheduleEdit = {
        start: hm(e.charge_schedule_start, "23:00"),
        end: hm(e.charge_schedule_end, "06:00"),
        busy: false,
        error: "",
      };
    };
    return html`<button class="${cls} times-edit" aria-label=${`${label(this.config.labels, "edit_schedule")} ${times}`} @click=${open}>
      ${times || NO_VALUE}<ha-icon icon="mdi:pencil-outline"></ha-icon>
    </button>`;
  }

  private patchScheduleEdit(patch: Partial<ScheduleEdit>): void {
    if (this.scheduleEdit) this.scheduleEdit = { ...this.scheduleEdit, ...patch };
  }

  /** Saves both times in one command, with the integration's own action; another integration's two time entities are
   *  set one after the other. Whether the schedule is on stays as it is. */
  private async saveSchedule(e: VolvoCardEntities): Promise<void> {
    const edit = this.scheduleEdit;
    if (!edit || edit.busy) return;
    if (edit.start === edit.end) return this.patchScheduleEdit({ error: label(this.config.labels, "same_times") });
    this.patchScheduleEdit({ busy: true, error: "" });
    const domain = this.c3Domain(e.charge_schedule);
    const { ok, error } = await this.withPending(
      e.charge_schedule ?? e.charge_schedule_start!,
      async () => {
        if (domain) {
          return this.hass.callService(domain, "set_charge_timer", {
            entity_id: e.charge_schedule,
            start_time: `${edit.start}:00`,
            stop_time: `${edit.end}:00`,
          });
        }
        await this.hass.callService("time", "set_value", { entity_id: e.charge_schedule_start, time: `${edit.start}:00` });
        return this.hass.callService("time", "set_value", { entity_id: e.charge_schedule_end, time: `${edit.end}:00` });
      },
      { quiet: true },
    );
    if (ok) this.scheduleEdit = null;
    else this.patchScheduleEdit({ busy: false, error: errorText(error) });
  }

  /** The charge schedule editor, over the card like the climate timer's: start, end and Save. */
  private renderScheduleEditor(): TemplateResult | typeof nothing {
    const edit = this.scheduleEdit;
    if (!edit) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const close = () => (this.scheduleEdit = null);
    return html`<div class="timer-dialog-back" @click=${close}>
      <div
        class="timer-dialog"
        role="dialog"
        aria-modal="true"
        aria-label=${L("edit_schedule")}
        @click=${(ev: Event) => ev.stopPropagation()}
      >
        <div class="timer-dialog-title">${L("charge_schedule")}</div>
        <div class="timer-field">
          <span>${L("start")}</span>
          ${this.renderTimePicker(edit.start, (start) => this.patchScheduleEdit({ start, error: "" }))}
        </div>
        <div class="timer-field">
          <span>${L("end")}</span>
          ${this.renderTimePicker(edit.end, (end) => this.patchScheduleEdit({ end, error: "" }))}
        </div>
        ${edit.error ? html`<div class="timer-error" role="alert">${edit.error}</div>` : nothing}
        <button class="timer-btn primary" ?disabled=${edit.busy} @click=${() => void this.saveSchedule(this.ents)}>${L("save")}</button>
        <button class="timer-btn" @click=${close}>${L("cancel")}</button>
      </div>
    </div>`;
  }

  /** Charge schedule: its times and an on/off switch, under the sliders. */
  private renderScheduleRow(e: VolvoCardEntities, id: string): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const on = getState(this.hass, id) === "on";
    return html`<div class="ctl-row">
        <div class="ctl-row-label">
          <div>${L("charge_schedule")}</div>
          ${this.renderScheduleTimes(e, "ctl-row-sub")}
        </div>
        ${this.renderSwitch(id, on, "schedule", L("charge_schedule"), () => this.setSchedule(id, !on))}
      </div>
      ${this.renderScheduleNote(e)}`;
  }

  /** The Climate tile's panel: start or stop the climate, and start or stop air purification. Each asks for a
   *  second tap, like everything else. */
  private renderClimatePanel(
    e: VolvoCardEntities,
    climateAsked: boolean,
    climatePending: boolean,
    purifying: boolean,
    hasAir: boolean,
  ): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const air = e.air_purification ?? "";
    const outside = this.renderOutside(e);
    const filter = this.filterText(e);
    return html`<div class="charge-settings climate-panel">
      ${outside !== nothing ? html`<div class="climate-outside">${outside} ${L("outside")}</div>` : nothing}
      <div class="ctl-more charge-buttons">
        <button
          class="chip ${this.armed === "climate" ? "armed" : ""} ${climatePending ? "pending" : ""}"
          @click=${() => this.onClimateControl(climateAsked)}
        >
          ${climateAsked ? L("stop_climate") : L("start_climate")}
        </button>
        ${hasAir
          ? html`<button
              class="chip ${this.armed === "purify" ? "armed" : ""} ${this.pendingIds.has(air) ? "pending" : ""}"
              @click=${() =>
                this.confirm("purify", purifying ? L("stop_purifying") : L("purify_air")) &&
                this.send(air, () =>
                  this.hass.callService("switch", purifying ? "turn_off" : "turn_on", { entity_id: air }),
                )}
            >
              ${purifying ? L("stop_purifying") : L("purify_air")}
            </button>`
          : nothing}
      </div>
      ${filter
        ? html`<button class="ctl-row filter-row" @click=${() => this.moreInfo(e.cabin_air_filter)}>
            <span class="ctl-row-label">${L("cabin_air_filter")}</span><span class="ctl-row-sub">${filter}</span>
          </button>`
        : nothing}
      ${this.renderClimateSettings(e)}
      ${this.renderClimateTimers(e, "panel")}
    </div>`;
  }

  /** While the cable is in: Stop charging while it charges, else Start charging. With the schedule on, Override charge
   *  schedule (charge now) is the way to start, and also keeps a running charge going past the schedule's end. */
  private renderChargingButtons(id: string, scheduleOn: boolean, charging: boolean): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const btn = (start: boolean, text: string) => html`<button
      class="chip ${this.armed === `charging:${start ? "on" : "off"}` ? "armed" : ""} ${this.pendingIds.has(id) ? "pending" : ""}"
      @click=${() => this.setCharging(id, start, text)}
    >
      ${text}
    </button>`;
    return html`<div class="ctl-more charge-buttons">
      ${scheduleOn ? btn(true, L("override_schedule")) : charging ? nothing : btn(true, L("start_charging"))}
      ${charging ? btn(false, L("stop_charging")) : nothing}
    </div>`;
  }

  private renderControls(
    e: VolvoCardEntities,
    kind: VehicleKind,
    chargeState: ChargeState,
    connected: boolean,
    banner: TemplateResult | typeof nothing = nothing,
  ): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const lock = this.lockView(e);
    const hasFan = !!(e.start_climatisation || e.stop_climatisation || e.climatisation);
    const climatePhase = this.climatePhase(e);
    const climateOn = climatePhase === "on";
    const climateStarting = climatePhase === "starting";
    // Tapping while it's starting cancels the start, the same as stopping it.
    const climateAsked = climateOn || climateStarting;
    const purifying = this.isPurifying(e);
    const hasEngine = !!(e.start_engine || e.stop_engine);
    const engineOn = engineIsOn(getState(this.hass, e.engine_status));
    const isPending = (...ids: (string | undefined)[]) => ids.some((id) => id && this.pendingIds.has(id));
    const lockPending = isPending(e.lock);
    const lockAction = lock.closed ? L("unlock") : L("lock");
    const climateSending = this.climateSending(e);
    const climatePending = climateStarting || climateSending;
    const enginePending = isPending(e.start_engine, e.stop_engine);
    const usable = (id?: string) => !!id && !!this.hass.states[id] && this.hass.states[id].state !== "unavailable";
    const chargeSwitch = usable(e.charging_switch) && connected ? e.charging_switch : undefined;
    const schedule = usable(e.charge_schedule) ? e.charge_schedule : undefined;
    const hasChargeSettings = !!(e.target_soc || e.target_soc_mode || e.charge_current_limit || chargeSwitch || schedule);
    // With an air purifier the Climate tile opens a panel with both; Purify air then lives there, not in "…".
    // So does a car with climate timers, or with a climate temperature or heating to set: they're in that panel.
    const hasAir = usable(e.air_purification) && !this.hides("air_purification");
    const hasTimers = this.timerIds(e).length > 0;
    const hasClimatePanel = hasFan && (hasAir || hasTimers || this.hasClimateSettings(e) || !!this.filterText(e));
    const extras = this.extraActions(e).filter((x) => !(hasClimatePanel && hasAir && x.id === e.air_purification));
    const climateLeft = climateOn ? this.timeLeftText(e.climate_time_left) : null;
    const climateDoing = climateOn ? this.climateAction(e) : undefined;
    const climateWord = climateDoing ? L(climateDoing) : L("climate_running");
    const climateRunning = climateLeft ? `${climateWord} · ${climateLeft}` : climateWord;

    let chargeSub = "";
    if (kind !== "ice") {
      if (chargeState === "charging") {
        chargeSub = this.chargeTimeText() ?? L("charging");
      } else if (chargeState === "done") {
        chargeSub = L("done");
      } else if (chargeState === "scheduled" && this.scheduleStartText()) {
        chargeSub = this.scheduleStartText()!;
      } else if (chargeState === "paused") {
        chargeSub = L("paused");
      } else {
        chargeSub = chargeState === "scheduled" ? L("scheduled") : this.plugText(e, connected);
      }
      const problem = chargeNote(this.hass, e, kind);
      if (problem) chargeSub = L(problem);
    }

    const showLock = !!e.lock && !this.hides("button_lock");
    const showFan = hasFan && !this.hides("button_climate");
    const showEngine = hasEngine && !this.hides("button_engine");
    const showMore = extras.length > 0 && !this.hides("button_more");
    const chargeTile = kind !== "ice" && !this.hides("tile_charge");
    const climateTile = hasFan && !this.hides("tile_climate");

    return html`
      ${showLock || showFan || showEngine || showMore ? html`<div class="controls">
        ${showLock
          ? html`<button
              class="ctl ${this.armed === "unlock" || this.armed === "lock" ? "armed" : ""} ${lockPending || lock.moving ? "pending" : ""} ${lock.moving && !lockPending ? "starting" : ""} ${lock.alert ? "on" : ""}"
              title=${lock.usable ? lockAction : lock.text}
              aria-label=${lock.usable ? lockAction : lock.text}
              ?disabled=${!lock.usable}
              @click=${() => this.onLockControl(lock.closed)}
            >
              ${this.renderLockIcon(lock)}
            </button>`
          : nothing}
        ${showFan
          ? html`<button
              class="ctl ${this.armed === "climate" ? "armed" : ""} ${climatePending ? "pending" : ""} ${climateStarting ? "starting" : ""}"
              title=${L("climate")}
              aria-label=${L("climate")}
              @click=${() => this.onClimateControl(climateAsked)}
            >
              ${this.renderIcon(FAN_ICON, climateOn ? "spin" : "", climateOn)}
            </button>`
          : nothing}
        ${showEngine
          ? html`<button
              class="ctl ${engineOn ? "on" : ""} ${this.armed === "start" || this.armed === "stop" ? "armed" : ""} ${enginePending ? "pending" : ""}"
              title=${engineOn ? L("stop_car") : L("start_car")}
              aria-label=${engineOn ? L("stop_car") : L("start_car")}
              @click=${() => this.onEngineControl(engineOn)}
            >
              ${this.renderStrokeIcon(POWER_ICON_INNER)}
            </button>`
          : nothing}
        ${showMore
          ? html`<button
              class="ctl ${this.moreOpen ? "open" : ""}"
              title=${L("more")}
              aria-label=${L("more")}
              @click=${() => (this.moreOpen = !this.moreOpen)}
            >
              ${this.renderStrokeIcon(MORE_ICON_INNER)}
            </button>`
          : nothing}
      </div>` : nothing}
      ${this.moreOpen && showMore
        ? html`<div class="ctl-more">
            ${extras.map(
              (x) =>
                html`<button
                  class="chip ${this.pendingIds.has(x.id) ? "pending" : ""} ${this.armed === `extra:${x.id}` ? "armed" : ""}"
                  @click=${() => this.runExtra(x)}
                >
                  ${x.text}
                </button>`
            )}
          </div>`
        : nothing}
      ${banner}
      ${chargeTile || climateTile ? html`<div class="tiles ${chargeTile && climateTile ? "" : "one"}">
        ${chargeTile
          ? html`<button
              class="tile"
              aria-expanded=${hasChargeSettings ? String(this.chargeSettingsOpen) : nothing}
              @click=${() => {
                if (!hasChargeSettings) return this.moreInfo(e.charging_status || e.battery);
                this.chargeSettingsOpen = !this.chargeSettingsOpen;
                if (this.chargeSettingsOpen) this.climatePanelOpen = false;
              }}
            >
              ${this.renderIcon(BOLT_ICON)}
              <div class="tile-title">${L("charge")}</div>
              <div class="tile-sub">${chargeSub}</div>
            </button>`
          : nothing}
        ${climateTile
          ? html`<button
              class="tile ${climateOn || purifying ? "on" : ""}"
              aria-expanded=${hasClimatePanel ? String(this.climatePanelOpen) : nothing}
              @click=${() => {
                if (!hasClimatePanel) return this.onClimateControl(climateAsked);
                this.climatePanelOpen = !this.climatePanelOpen;
                if (this.climatePanelOpen) this.chargeSettingsOpen = false;
              }}
            >
              ${this.renderIcon(FAN_ICON, climateOn || purifying ? "spin" : "", climateOn || purifying)}
              <div class="tile-title">${L("climate")}</div>
              <div class="tile-sub">
                ${climateOn
                  ? climateSending
                    ? L("climate_stopping")
                    : climateRunning
                  : climatePending
                    ? L("climate_starting")
                    : climatePhase === "failed"
                      ? L("climate_failed")
                      : purifying
                        ? L("purifying")
                        : this.nextTimerDay(e) ?? L("climate_not_running")}
              </div>
            </button>`
          : nothing}
      </div>` : nothing}
      ${this.chargeSettingsOpen && hasChargeSettings && chargeTile
        ? html`<div class="charge-settings">
            ${this.renderLimitMode(e)}
            ${this.renderSliderRow(e.target_soc, L("target_soc"), "%")}
            ${this.renderLimitNotes(e)}
            ${this.renderSliderRow(e.charge_current_limit, L("charge_current_limit"), "A")}
            ${this.refused(e, "amp_limit", e.charge_current_limit) ? this.renderNote(L("car_refused"), "bad") : nothing}
            ${schedule ? this.renderScheduleRow(e, schedule) : nothing}
            ${chargeSwitch ? this.renderChargingButtons(chargeSwitch, !!schedule && getState(this.hass, schedule) === "on", chargeState === "charging") : nothing}
          </div>`
        : nothing}
      ${this.climatePanelOpen && hasClimatePanel && climateTile ? this.renderClimatePanel(e, climateAsked, climatePending, purifying, hasAir) : nothing}
    `;
  }

  /** The "…" menu's actions. Each asks for a second tap; chips whose entity is
   *  unavailable are left out. */
  private extraActions(e: VolvoCardEntities): Extra[] {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    return (
      [
        { id: e.flash, text: L("flash"), kind: "press" },
        { id: e.honk, text: L("honk"), kind: "press" },
        { id: e.honk_flash, text: L("honk_flash"), kind: "press" },
        { id: e.lock_reduced, text: L("lock_reduced"), kind: "press" },
        { id: e.unlock_boot, text: L("unlock_boot"), kind: "unlock" },
        { id: e.open_boot, text: L("open_boot"), kind: "press", confirm: true },
        { id: e.close_boot, text: L("close_boot"), kind: "press", confirm: true },
        { id: e.open_windows, text: L("open_windows"), kind: "press", confirm: true },
        { id: e.close_windows, text: L("close_windows"), kind: "press", confirm: true },
        { id: e.open_sunroof, text: L("open_sunroof"), kind: "press", confirm: true },
        { id: e.close_sunroof, text: L("close_sunroof"), kind: "press", confirm: true },
        { id: this.hides("air_purification") ? undefined : e.air_purification, text: L("purify_air"), kind: "switch" },
      ] as (Omit<Extra, "id"> & { id?: string })[]
    ).filter((x): x is Extra => {
      const st = x.id ? this.hass.states[x.id]?.state : undefined;
      return st !== undefined && st !== "unavailable";
    });
  }

  // ---------------------------------------------------------------------------------------------------------------
  // layout: polestar — the Polestar app's home screen, and a page per tile.

  /** The car from above for the Polestar layout: `images.views.parked` when set, else the Car images sensor's
   *  `exterior_top_transparent`. */
  private psPicture(): string | undefined {
    const key = this.config.images?.views?.parked ?? "exterior_top_transparent";
    if (/^(https?:)?\/|^data:/.test(key)) return key;
    const url = getAttr(this.hass, this.carImagesEntity, key);
    return typeof url === "string" ? url : undefined;
  }

  /** "2" from "Polestar 2": shown, large and faint, until the picture has loaded (as the app does). */
  private psNumeral(): string {
    return /(\d+)\D*$/.exec(this.model ?? "")?.[1] ?? "";
  }

  /** Every open door, window, boot, bonnet and flap, by role. */
  private psOpenRoles(e: VolvoCardEntities): (keyof VolvoCardEntities)[] {
    return OPENING_ROLES.filter(([role]) => getState(this.hass, e[role] as string | undefined) === "on").map(([role]) => role);
  }

  /** Volvo layout: something is open on a Polestar 2 with Polestar's overhead picture, so the card shows that picture
   *  with the openings drawn on it (see renderPsCar), as it shows Volvo C3's layers for a Volvo. */
  private drawsOpenings(): boolean {
    if (this.config.images?.show_openings === false || !this.drawsCar()) return false;
    return this.psOpenRoles(this.ents).length > 0;
  }

  /** The card can draw this car from above, nose up: a Polestar 2 with Polestar's overhead picture. */
  private drawsCar(): boolean {
    return /polestar\s*2\b/i.test(this.model ?? "") && !!this.topPicture();
  }

  /** Polestar's overhead picture of the car (nose left), from the Car images sensor. */
  private topPicture(): string | undefined {
    const url = getAttr(this.hass, this.carImagesEntity, "exterior_top_transparent");
    return typeof url === "string" ? url : undefined;
  }

  /** Polestar's overhead picture on the 800 × 450 canvas the openings and the cable are drawn on, nose left. */
  private overheadImage(url: string, onLoad?: () => void): TemplateResult {
    const { x, y, width, height, transform } = overheadPlacement(url);
    return svg`<image href=${url} x=${x} y=${y} width=${width} height=${height} transform=${transform} @load=${onLoad ?? nothing}></image>`;
  }

  /** The Polestar 2's overhead picture turned nose-up, with whatever is open drawn over it in the accent colour:
   *  doors swung out from their hinges, open windows as a line along the glass, and the whole boot or bonnet filled
   *  in. The positions fit Polestar's own `exterior_top_transparent` picture of the
   *  Polestar 2 (nose left, 4898 × 2756, drawn here at 800 × 450); other cars get the picture without the drawing. */
  private renderPsCar(e: VolvoCardEntities, page = false, top = false): TemplateResult {
    const url = top ? this.topPicture() : this.psPicture();
    const numeral = this.psNumeral();
    const loaded = !!url && this.psLoaded === url;
    const placeholder = !loaded && numeral ? html`<div class="ps-numeral">${numeral}</div>` : nothing;
    if (!url) return html`${placeholder}`;
    const onLoad = () => (this.psLoaded = url);
    const topView = top || /exterior_top/.test(this.config.images?.views?.parked ?? "exterior_top_transparent");
    if (!topView) return html`${placeholder}<img class=${loaded ? "" : "hidden"} src=${url} alt="" @load=${onLoad} />`;
    const polestar2 = /polestar\s*2\b/i.test(this.model ?? "");
    const drawOpen = polestar2 && this.config.images?.show_openings !== false;
    // Plugged in, a cable runs from the charge port on the left rear wing, as in the Polestar app, fading out
    // towards the ground rather than stopping at the picture's edge.
    // A DC fast charger's CCS2 plug and cable are bigger than a Type 2 one.
    const dc = this.chargingType() === "DC";
    const cable =
      polestar2 && this.vehicleKind(e) !== "ice" && isConnected(this.hass, e)
        ? svg`<defs>
              <linearGradient id="ps-cable-fade" gradientUnits="userSpaceOnUse" x1="590" y1="0" x2="700" y2="0">
                <stop offset="0" stop-color="#fff"></stop>
                <stop offset="1" stop-color="#fff" stop-opacity="0"></stop>
              </linearGradient>
              <mask id="ps-cable-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="450">
                <rect x="0" y="0" width="800" height="450" fill="url(#ps-cable-fade)"></rect>
              </mask>
            </defs>
            <path class="ps-cable" mask="url(#ps-cable-mask)" d="M 556 336 C 562 372 600 384 720 386"
              style=${dc ? "stroke-width:9" : ""}></path>
            ${dc
              ? svg`<rect class="ps-plug" x="541" y="325" width="30" height="19" rx="5"></rect>`
              : svg`<rect class="ps-plug" x="545" y="328" width="22" height="13" rx="4"></rect>`}`
        : nothing;
    const marks = drawOpen ? this.psOpenMarks(e) : nothing;
    // Turned a quarter clockwise: (x, y) -> (450 - y, x), so the nose points up and the car's left is on the left.
    return html`${placeholder}<svg
        class=${loaded ? "" : "hidden"}
        viewBox="25 95 400 600"
        role="img"
        aria-label=${this.model ?? ""}
        style=${page ? "" : "height:270px"}
      >
        <g transform="translate(450 0) rotate(90)">
          ${this.overheadImage(url, onLoad)}
          ${cable}${marks}
        </g>
      </svg>`;
  }

  /** What's open on a Polestar 2, drawn for Polestar's overhead picture at 800 × 450 (see renderPsCar). */
  private psOpenMarks(e: VolvoCardEntities): TemplateResult {
    const open = new Set(this.psOpenRoles(e));
    // Picture coordinates (nose left). Top edge of the picture is the car's right side.
    const door = (x: number, len: number, right: boolean) =>
      svg`<rect class="ps-open" x=${x} y=${right ? 113 : 328} width=${len} height="9" rx="4"
        transform=${`rotate(${right ? -32 : 32} ${x} ${right ? 117 : 332})`}></rect>`;
    const win = (x1: number, x2: number, right: boolean) =>
      svg`<line class="ps-open-line" x1=${x1} x2=${x2} y1=${right ? 136 : 314} y2=${right ? 136 : 314}></line>`;
    return svg`
          ${open.has("door_fl") ? door(318, 100, false) : nothing}
          ${open.has("door_fr") ? door(318, 100, true) : nothing}
          ${open.has("door_rl") ? door(425, 95, false) : nothing}
          ${open.has("door_rr") ? door(425, 95, true) : nothing}
          ${open.has("window_fl") ? win(330, 410, false) : nothing}
          ${open.has("window_fr") ? win(330, 410, true) : nothing}
          ${open.has("window_rl") ? win(435, 505, false) : nothing}
          ${open.has("window_rr") ? win(435, 505, true) : nothing}
          ${open.has("tailgate")
            ? svg`<path class="ps-open-area" d="M 540 151 L 612 149 Q 657 152 659 225 Q 657 298 612 301 L 540 299 Q 533 225 540 151 Z"></path>`
            : nothing}
          ${open.has("hood")
            ? svg`<path class="ps-open-area" d="M 268 141 Q 248 225 268 309 L 168 312 Q 122 302 126 225 Q 122 148 168 138 Z"></path>`
            : nothing}`;
  }

  /** The line under the car's name: what it's doing, the way the app says it. */
  private psStatus(e: VolvoCardEntities, chargeState: ChargeState, connected: boolean): string {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    if (this.isDriving()) return L("in_use");
    if (this.climatePhase(e) === "on") {
      const action = this.climateAction(e);
      if (action === "ventilating") return L("ventilating");
      const { value: target, unit } = this.climateTarget(e);
      // The car says whether it heats or cools; on an older integration, guess from the outside temperature.
      const outside = numState(this.hass, e.exterior_temperature);
      const heating = action ? action === "heating" : outside !== undefined && outside < target;
      return `${heating ? L("heating_to") : L("cooling_to")} ${this.oneDecimal(target)}${unit}`;
    }
    if (this.isPurifying(e)) return L("purifying");
    if (chargeState === "charging") {
      const time = this.chargeTimeText();
      return time ? `${L("charging")} · ${time.charAt(0).toLocaleLowerCase(this.locale)}${time.slice(1)}` : L("charging");
    }
    const problem = chargeNote(this.hass, e, this.vehicleKind(e));
    if (problem) return L(problem);
    if (chargeState === "done") return L("charging_done");
    if (chargeState === "scheduled") return this.scheduleStartText() ?? L("scheduled");
    if (chargeState === "paused") return L("paused");
    return connected ? L("charge_plugged_in") : L("ready_to_use");
  }

  /** "11:00–14:00" from the charge schedule's start and end times, on the user's clock. */
  private psScheduleText(e: VolvoCardEntities): string {
    const hm = (id?: string) => {
      const v = getState(this.hass, id);
      return v && /^\d{1,2}:\d{2}/.test(v) ? this.readyText(v) : "";
    };
    const a = hm(e.charge_schedule_start);
    const b = hm(e.charge_schedule_end);
    return a && b ? `${a}–${b}` : a;
  }

  /** The address (Location sensor), else the zone the car's tracker is in. */
  private psPlace(e: VolvoCardEntities): string {
    // `hide: [away_location]` only ever names a zone the car is in: no street address, and no "Away".
    const zonesOnly = this.hides("away_location");
    const addr = zonesOnly ? undefined : getState(this.hass, e.location_address);
    if (addr && addr !== "unknown" && addr !== "unavailable") return addr;
    const zone = getState(this.hass, e.location);
    if (!zone || zone === "unknown" || zone === "unavailable") return "";
    if (zone === "home") return this.hass.states["zone.home"]?.attributes?.friendly_name ?? "Home";
    if (zone === "not_home") return zonesOnly ? "" : "Away";
    return zone;
  }

  /** Away, and the card has been asked to say nothing about where. */
  private awayHidden(e: VolvoCardEntities): boolean {
    return this.hides("away_location") && getState(this.hass, e.location) === "not_home";
  }

  private psOutside(e: VolvoCardEntities): string {
    const t = numState(this.hass, e.exterior_temperature);
    if (t === undefined) return "";
    return `${round(t)}${getAttr(this.hass, e.exterior_temperature, "unit_of_measurement") ?? "°C"}`;
  }

  /** The car's own Weather condition sensor (Volvo C3 / Polestar C3): `entities.weather_condition`, else the one on
   *  the car's device, by its key or its `_weather_condition` entity id. */
  private weatherConditionSensor(e: VolvoCardEntities): string | undefined {
    if (e.weather_condition !== undefined) return e.weather_condition || undefined;
    const dev = this.timerDeviceId;
    if (!dev) return undefined;
    return Object.values(this.hass.entities ?? {}).find(
      (x) =>
        x.device_id === dev &&
        x.entity_id.startsWith("sensor.") &&
        (x.translation_key === "weather_condition" || x.entity_id.endsWith("_weather_condition")),
    )?.entity_id;
  }

  /** A Home Assistant weather entity, for a car without its own condition sensor: `entities.weather`, else the first
   *  one Home Assistant has (a daily one first). */
  private weatherEntity(e: VolvoCardEntities): string | undefined {
    if (e.weather !== undefined) return e.weather || undefined;
    const all = Object.keys(this.hass.states).filter((id) => id.startsWith("weather.")).sort();
    return all.find((id) => !/hourly|twice_daily/.test(id)) ?? all[0];
  }

  /** An mdi icon for the weather outside the car, shown by the outside temperature. From the car's own Weather
   *  condition sensor (its icon, else one for its state); while that sensor is unknown or unavailable, none. Without
   *  that sensor, from a Home Assistant weather entity. */
  private weatherIcon(e: VolvoCardEntities): string | undefined {
    const sensor = this.weatherConditionSensor(e);
    if (sensor) {
      const st = this.hass.states[sensor];
      if (!st || st.state === "unknown" || st.state === "unavailable" || !st.state) return undefined;
      const carIcons: Record<string, string> = {
        cloudy: "mdi:weather-cloudy",
        partly_cloudy: "mdi:weather-partly-cloudy",
        sunny: "mdi:weather-sunny",
        rainy: "mdi:weather-rainy",
        snowy: "mdi:weather-snowy",
      };
      const icon = st.attributes?.icon;
      return typeof icon === "string" && icon.startsWith("mdi:") ? icon : carIcons[st.state];
    }
    const condition = getState(this.hass, this.weatherEntity(e));
    if (!condition) return undefined;
    const icons: Record<string, string> = {
      "clear-night": "mdi:weather-night",
      cloudy: "mdi:weather-cloudy",
      exceptional: "mdi:alert-circle-outline",
      fog: "mdi:weather-fog",
      hail: "mdi:weather-hail",
      lightning: "mdi:weather-lightning",
      "lightning-rainy": "mdi:weather-lightning-rainy",
      partlycloudy: "mdi:weather-partly-cloudy",
      pouring: "mdi:weather-pouring",
      rainy: "mdi:weather-rainy",
      snowy: "mdi:weather-snowy",
      "snowy-rainy": "mdi:weather-snowy-rainy",
      sunny: "mdi:weather-sunny",
      windy: "mdi:weather-windy",
      "windy-variant": "mdi:weather-windy-variant",
    };
    return icons[condition];
  }

  /** The outside temperature with the weather's icon in front ("☀ 30°C"); nothing without a temperature. */
  private renderOutside(e: VolvoCardEntities): TemplateResult | typeof nothing {
    const outside = this.psOutside(e);
    if (!outside) return nothing;
    const icon = this.weatherIcon(e);
    return html`<span class="outside">${icon ? html`<ha-icon class="wx" icon=${icon}></ha-icon>` : nothing}${outside}</span>`;
  }

  /** Air purification is running (it shares the Climate tile with the climate, like the Polestar app). */
  private isPurifying(e: VolvoCardEntities): boolean {
    return !!e.air_purification && getState(this.hass, e.air_purification) === "on";
  }

  private psOpen(page: "exterior" | "climate" | "charge" | "location" | "car"): void {
    if (page === "climate") {
      const e = this.ents;
      // Only purifying: open on Air quality, where its Stop is.
      this.psTab = this.isPurifying(e) && this.climatePhase(e) === "off" ? "air" : "climate";
    }
    this.disarm();
    this.psMenu = null;
    this.psWindows = false;
    this.psDialog = null;
    this.psPage = page;
  }

  /** The compact layout's one line: the first of these that's so. Something urgent, then what stops the readings being
   *  trusted, then what wants a look, then what the car is doing, and "Locked" when there's nothing else to say. */
  private compactStatus(e: VolvoCardEntities, kind: VehicleKind, chargeState: ChargeState, connected: boolean): { text: string; tone: CompactTone } {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const urgent = this.hides("warnings")
      ? undefined
      : (e.warnings ?? []).find(
          (id) =>
            warningActive(this.hass, id) &&
            ["alarm_triggered", "battery_thermal_event"].includes(this.hass.entities?.[id]?.translation_key ?? ""),
        );
    if (urgent) return { text: warningName(this.hass, urgent), tone: "bad" };
    const offline = this.offlineText(e);
    if (offline) return { text: offline, tone: "" };
    // The charge port is open while the cable is in.
    const open = this.hides("openings") ? "" : this.openingsText(e, 1, new Set(connected ? [e.charge_port] : []));
    if (open) return { text: open, tone: "warn" };
    // The lock is the driver's business while the car is in use.
    if (this.isDriving()) return { text: L("driving"), tone: "" };
    const lock = lockState(this.hass, e.lock);
    if (lock === "unlocked" || lock === "jammed") return { text: L(lock), tone: "warn" };
    if (lock === "locking" || lock === "unlocking") return { text: L(lock), tone: "" };
    const problem = chargeNote(this.hass, e, kind);
    if (problem) return { text: L(problem), tone: "warn" };
    if (chargeState === "charging") return { text: this.compactChargeText(connected, kind), tone: "charge" };
    const climate = this.climatePhase(e);
    if (climate === "failed") return { text: L("climate_failed_warning"), tone: "warn" };
    if (climate === "starting") return { text: L("climate_is_starting"), tone: "climate" };
    if (climate === "on") {
      const left = this.timeLeftText(e.climate_time_left);
      return { text: left ? `${L("climate_on")} · ${left}` : L("climate_on"), tone: "climate" };
    }
    if (this.isPurifying(e)) return { text: L("purifying"), tone: "climate" };
    if (chargeState === "scheduled") return { text: this.scheduleStartText() ?? L("scheduled"), tone: "" };
    if (chargeState === "paused") return { text: L("paused"), tone: "" };
    if (chargeState === "done") return { text: L("charging_done"), tone: "" };
    if (connected) return { text: L("charge_plugged_in"), tone: "" };
    if (lock === "locked") return { text: L("locked"), tone: "quiet" };
    return { text: e.lock ? L("lock_unknown") : "", tone: "quiet" };
  }

  /** "90% at 04:10" while charging to a limit, "Done at 04:10" without one, or the time left, as `charge_time` asks. */
  private compactChargeText(connected: boolean, kind: VehicleKind): string {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const target = this.chargeTarget(connected, kind);
    const at = this.chargeDoneAt();
    const want = this.config.charge_time ?? "both";
    if (want !== "none" && want !== "left" && target !== null && at) return `${target}% ${L("at")} ${at}`;
    return this.chargeTimeText() ?? L("charging");
  }

  /** The compact layout's car, in a 175 × 114 drawing: from above in use or with something open, from behind while
   *  plugged in, else from the side. */
  private renderCompactCar(e: VolvoCardEntities, connected: boolean): TemplateResult | typeof nothing {
    const picture = (url: string, box: CompactBox) => svg`<image href=${url} x=${box.x} y=${box.y} width=${box.width} height=${box.height}
      transform=${box.turned ? `rotate(-90 ${box.x + box.width / 2} ${box.y + box.height / 2})` : "rotate(0)"}></image>`;
    const draw = (inner: unknown) => html`<svg class="c-pic" viewBox="0 0 175 114" aria-hidden="true">${inner}</svg>`;
    const lanes = this.isDriving() ? svg`<path class="c-lane" d="M 14 14 H 175 M 14 94 H 175"></path>` : nothing;

    // Shown from above only for what's worth saying: the charge port is open while the cable is in.
    const open = this.psOpenRoles(e).some((role) => role !== "charge_port" || !connected);
    const layers = open ? this.openingLayers(false) : undefined;
    const drawn = open && this.drawsOpenings();
    if (layers) {
      const marks = this.compactDoorMarks(e);
      return draw(svg`${lanes}${[...(marks ? [marks] : []), ...layers].reverse().map((u) => picture(u, COMPACT_TOP))}`);
    }
    if (drawn || (this.isDriving() && this.drawsCar())) {
      const { x, y, width } = COMPACT_TOP_POLESTAR;
      return draw(svg`${lanes}<g transform=${`translate(${x} ${y}) scale(${width / 800})`}>
          ${this.overheadImage(this.topPicture()!)}${drawn ? this.psOpenMarks(e) : nothing}
        </g>`);
    }
    if (this.isDriving()) {
      const top = resolveImage(this.hass, this.carImagesEntity, "top_view_complete_default");
      if (top) return draw(svg`${lanes}${picture(top, COMPACT_TOP)}`);
    }

    const view = connected ? "exterior_back" : "exterior_side_left";
    const images = this.config.images ?? {};
    const src =
      resolveImage(this.hass, images[view], view) || resolveImage(this.hass, this.carImagesEntity, view) || images.fallback;
    if (!src) return nothing;
    if (!connected) return draw(picture(src, COMPACT_SIDE));
    const polestar = /polestar/i.test(this.model ?? "");
    const rear = polestar ? polestar2CompactRear(src) ?? COMPACT_REAR_POLESTAR : COMPACT_REAR;
    // The plug and the start of the cable, fading out: enough to say it's plugged in.
    return draw(svg`<defs>
        <linearGradient id="c-lead" gradientUnits="userSpaceOnUse" x1="0" y1="54" x2="0" y2="74">
          <stop offset="0" stop-color="#8a7a6c"></stop>
          <stop offset="1" stop-color="#8a7a6c" stop-opacity="0"></stop>
        </linearGradient>
      </defs>
      ${picture(src, rear)}
      <g fill="none" stroke-linecap="round">
        <path stroke="url(#c-lead)" stroke-width="1.8" d="M 78 47 C 70 47 70 56 70 74"></path>
        <path stroke="#6b6f76" stroke-width="4" d=${`M 77 47 L ${polestar ? 84 : 86} 46`}></path>
      </g>`);
  }

  /** Volvo's open doors are hard to make out this small, so an XC40 / EX40 gets a line along each, in the accent
   *  colour, on the same 1248 × 2687 canvas as the pictures. Other models' doors are in other places. */
  private compactDoorMarks(e: VolvoCardEntities): string | undefined {
    if (!/\b(xc|ex)40\b/i.test(this.model ?? "")) return undefined;
    const isOpen = (id?: string) => !!id && getState(this.hass, id) === "on";
    const line = (y: number, right: boolean) => {
      const x = (n: number) => (right ? 1248 - n : n);
      return `M ${x(239)} ${y} L ${x(78)} ${y + 339}`;
    };
    const d = [
      isOpen(e.door_fl) && line(1102, false),
      isOpen(e.door_fr) && line(1102, true),
      isOpen(e.door_rl) && line(1590, false),
      isOpen(e.door_rr) && line(1590, true),
    ].filter(Boolean);
    if (!d.length) return undefined;
    const own = this.accentColor();
    const accent = own.includes("var(") ? VOLVO_ORANGE : own;
    return `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1248" height="2687" viewBox="0 0 1248 2687"><path d="${d.join(" ")}" fill="none" stroke="${accent}" stroke-width="45" stroke-linecap="round"/></svg>`,
    )}`;
  }

  /** `layout: compact`: one short card for a dashboard that isn't about the car. The level, the range, the car, and
   *  the one thing worth saying about it. It has no controls, so a stray tap can't do anything to the car. */
  private renderCompact(e: VolvoCardEntities, kind: VehicleKind, chargeState: ChargeState, connected: boolean): TemplateResult {
    const isDark = this.hass.themes?.darkMode ?? true;
    const background = this.effectiveBackground(isDark);
    const light = (background ? VolvoCarCard.isLightHexColor(background) : null) ?? !isDark;
    const style =
      (background ? `background:${background};` : "") +
      `--volvo-accent-color:${this.accentColor()};` +
      (this.config.fontFamily ? `--volvo-font-family:${this.config.fontFamily};` : "");

    // A petrol or diesel car's level is its fuel, when it says; every other car's is the battery.
    const ice = kind === "ice";
    const amount = numState(this.hass, e.fuel_amount);
    const level = ice
      ? (numState(this.hass, e.fuel_level) ??
        (amount !== undefined && e.fuel_tank_capacity_l ? (amount / e.fuel_tank_capacity_l) * 100 : undefined))
      : numState(this.hass, e.battery);
    const rangeId = ice ? e.distance_to_empty_tank : e.distance_to_empty_battery;
    const levelText = level === undefined ? NO_VALUE : `${round(level)}%`;
    const rangeText = `${this.intOrDash(numState(this.hass, rangeId))} ${distanceUnit(this.hass, rangeId)}`;

    const { text, tone } = this.compactStatus(e, kind, chargeState, connected);
    const offline = tone !== "bad" && !!this.offlineText(e);
    const target = this.hides("charge_target") ? null : this.chargeTarget(connected, kind);
    const low = Number(this.config.low_battery_warning ?? COMPACT_LOW_BATTERY);
    const fill = chargeState === "charging" ? "charge" : level !== undefined && !connected && low > 0 && level <= low ? "warn" : "";

    const action = this.config.tap_action?.action ?? "more-info";
    const tappable = action !== "none";
    const spoken = [this.config.name ?? this.model, levelText, rangeText, text].filter(Boolean).join(", ");
    return html`
      <ha-card
        class="compact ${light ? "light" : ""} ${tone === "bad" ? "bad" : ""} ${offline ? "offline" : ""} ${tappable ? "tappable" : ""}"
        style=${style}
        role=${!tappable ? "group" : action === "more-info" ? "button" : "link"}
        tabindex=${tappable ? "0" : nothing}
        aria-label=${spoken}
        @click=${tappable ? () => this.compactTap(ice ? (e.fuel_level ?? e.fuel_amount ?? rangeId) : e.battery) : nothing}
        @keydown=${tappable ? this.keyTap : nothing}
      >
        ${this.renderCompactCar(e, connected)}
        <div class="c-info">
          ${this.config.name ? html`<div class="c-name">${this.config.name}</div>` : nothing}
          <div class="c-level">${levelText}<span class="c-range">${rangeText}</span></div>
          <div class="c-status ${tone}">${text}</div>
        </div>
        ${level === undefined
          ? nothing
          : html`<div class="c-bar">
              <div class="c-fill ${fill}" style=${`width:${Math.max(0, Math.min(100, level))}%`}></div>
              ${target !== null ? html`<div class="c-target" style=${`left:${target}%`}></div>` : nothing}
            </div>`}
      </ha-card>
    `;
  }

  /** Runs `tap_action`, by default the history of the level. */
  private compactTap(levelEntity: string | undefined): void {
    const tap = this.config.tap_action;
    if (tap?.action === "navigate") {
      if (!tap.navigation_path) return;
      history.pushState(null, "", tap.navigation_path);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    } else if (tap?.action === "url") {
      if (tap.url_path) window.open(tap.url_path, "_blank", "noopener");
    } else {
      this.moreInfo(tap?.entity ?? levelEntity);
    }
  }

  private renderPolestar(
    e: VolvoCardEntities,
    kind: VehicleKind,
    chargeState: ChargeState,
    connected: boolean,
    warnings: WarningItem[],
  ): TemplateResult {
    const isDark = this.hass.themes?.darkMode ?? true;
    const cardBackground = this.effectiveBackground(isDark);
    const light = (cardBackground ? VolvoCarCard.isLightHexColor(cardBackground) : null) ?? !isDark;
    const accent = this.accentColor();
    const style =
      (cardBackground ? `--volvo-ps-background:${cardBackground};` : "") +
      (cardBackground ? `--volvo-ps-tile:color-mix(in srgb, ${cardBackground} 88%, ${light ? "black" : "white"});` : "") +
      (accent ? `--volvo-accent-color:${accent};` : "") +
      (this.config.fontFamily ? `--volvo-font-family:${this.config.fontFamily};` : "");
    const page = this.psPage;
    return html`
      <ha-card class="ps ${light ? "light" : ""} ${this.config.square_corners === false ? "" : "square"}" style=${style}>
        ${page === "exterior"
          ? this.renderPsExterior(e)
          : page === "charge"
            ? this.renderPsCharge(e, kind, chargeState, connected)
            : page === "climate"
              ? this.renderPsClimate(e)
              : page === "location"
                ? this.renderPsLocation(e)
                : page === "car"
                  ? this.renderPsCarPage(e, warnings)
                  : this.renderPsHome(e, kind, chargeState, connected, warnings)}
        <div class="sr-only" aria-live="polite">${this.announcement}</div>
        ${this.renderTimerEditor()} ${this.renderScheduleEditor()} ${this.renderLimitAdvice()}
      </ha-card>
    `;
  }

  /** "Off", as the app says it, unless `labels.climate_not_running` says otherwise. */
  private psClimateOff(): string {
    return this.config.labels?.climate_not_running ?? label(this.config.labels, "climate_off");
  }

  /** The app's note after the charge limit goes above 90%, until it's closed. */
  private renderLimitAdvice(): TemplateResult | typeof nothing {
    if (!this.limitAdvice) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const brand = /polestar/i.test(this.model ?? "");
    return html`<div class="ps-toast" role="status">
      <span>${L(brand ? "limit_advice_polestar" : "limit_advice")}</span>
      <button aria-label=${L("close")} @click=${() => (this.limitAdvice = false)}>×</button>
    </div>`;
  }

  /** Opens the note when the limit is seen to cross the recommended level, not for one already above it. */
  private trackLimitAdvice(): void {
    if (this.config?.layout !== "polestar" || !this.hass) return;
    const target = numState(this.hass, this.ents.target_soc);
    if (target === undefined) return;
    if (this.lastLimit !== undefined && this.lastLimit <= RECOMMENDED_LIMIT && target > RECOMMENDED_LIMIT)
      this.limitAdvice = true;
    this.lastLimit = target;
  }

  private renderPsHome(
    e: VolvoCardEntities,
    kind: VehicleKind,
    chargeState: ChargeState,
    connected: boolean,
    allWarnings: WarningItem[],
  ): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const warnings = allWarnings.filter((w) => !this.hides(w.service ? "maintenance" : "warnings"));
    const soc = numState(this.hass, e.battery);
    const range = numState(this.hass, e.distance_to_empty_battery);
    const target = numState(this.hass, e.target_soc);
    const charging = chargeState === "charging";
    const lock = this.lockView(e);
    const open = this.psOpenRoles(e);
    // Like the Polestar app: the tile names an open door, boot or bonnet, but open windows only show on the
    // picture; the Exterior page says "Windows open".
    const doorOpen = open.some((r) => DOOR_LIKE.has(r));
    const openName = doorOpen && !this.hides("openings") ? this.openingsText(e) : "";
    // A stop on its way reads "Stopping", not as the start a sending command otherwise looks like.
    const stopping = this.stoppingClimate && this.climateSending(e);
    const phase = stopping ? "on" : this.climatePhase(e);
    const initializing = phase === "starting" && this.climateStarting(e);
    const climateValue = stopping
      ? L("climate_stopping").replace("…", "")
      : phase === "on"
        ? this.timeLeftText(e.climate_time_left) ?? L("climate_running")
        : initializing
          ? L("initializing")
          : phase === "starting"
            ? L("climate_starting").replace("…", "")
            : phase === "failed"
              ? L("climate_failed")
              : this.isPurifying(e)
                ? L("purifying")
                : this.nextTimerDay(e) ?? this.psClimateOff();
    let chargeValue: string;
    if (charging) {
      chargeValue = this.chargeTimeText() ?? L("charging");
    } else if (chargeState === "scheduled" && this.scheduleStartText()) {
      chargeValue = this.scheduleStartText()!;
    } else if (chargeState === "paused") {
      chargeValue = L("paused");
    } else if (target !== undefined) {
      chargeValue = `${round(target)}% ${L("limit")}`;
    } else {
      chargeValue = this.plugText(e, connected);
    }
    // A limit on its way to the car shows the new one with a spinner; above 90% the tile lights up, like the app.
    const pendingTarget = getAttr(this.hass, e.target_soc, "pending_target");
    const limitPending =
      typeof pendingTarget === "number" || [e.target_soc, e.target_soc_mode].some((id) => !!id && this.pendingIds.has(id));
    if (limitPending && !charging) chargeValue = `${round(Number(pendingTarget ?? target))}% ${L("limit")}`;
    const highLimit = !limitPending && target !== undefined && target > RECOMMENDED_LIMIT;
    const lockMoving = lock.moving || (!!e.lock && this.pendingIds.has(e.lock));
    const problem = chargeNote(this.hass, e, kind);
    if (problem) chargeValue = L(problem);
    const hasFan = !!(e.start_climatisation || e.stop_climatisation || e.climatisation);
    const tile = (
      id: "exterior" | "climate" | "charge" | "location",
      title: string,
      value: string,
      active: boolean,
      icon: TemplateResult,
      corner: TemplateResult | typeof nothing = nothing,
      pending = false,
    ) => html`<button class="ps-tile ${active ? "active" : ""}" @click=${() => this.psOpen(id)} aria-label=${`${title}: ${value}`}>
      <div class="ps-tile-title">${title}</div>
      <div class="ps-tile-value ${pending ? "pending" : ""}">${value}</div>
      <span class="ps-dots" aria-hidden="true">···</span>
      <div class="ps-tile-icon">${icon}${corner}</div>
    </button>`;
    // Charging, the app swaps the name and status for when it'll be done and at what power.
    const want = this.config.charge_time ?? "both";
    const doneAt = charging && (want === "both" || want === "done") ? this.chargeDoneAt() : null;
    const left = charging && want === "left" ? this.chargingTimeLeft() : null;
    const power = charging ? this.chargingPower() : null;
    const chargeFacts = [
      ...(doneAt ? [[L("done"), doneAt, e.charging_time_left]] : []),
      ...(left ? [[L("charging"), left, e.charging_time_left]] : []),
      ...(power ? [[L("power"), power, e.charging_power]] : []),
    ] as [string, string, string | undefined][];
    // The tile has room for the street only; its page shows the rest.
    const place = this.psPlace(e).split(",")[0];
    const outside = this.psOutside(e);
    return html`
      <div class="ps-top">
        <div class="ps-stats" @click=${() => this.moreInfo(e.battery)}>
          ${soc !== undefined ? html`<div class="ps-big ${charging ? "charging" : ""}">${round(soc)}%</div>` : nothing}
          ${range !== undefined
            ? html`<div class="ps-big ${charging ? "charging" : ""}">${this.int(range)} ${distanceUnit(this.hass, e.distance_to_empty_battery)}</div>`
            : nothing}
          ${soc !== undefined
            ? html`<div class="ps-bar">
                <div class="ps-fill ${charging ? "charging" : ""}" style=${`width:${Math.max(0, Math.min(100, soc))}%`}></div>
                ${target !== undefined && target < 100 && !this.hides("charge_target") ? html`<div class="ps-limit" style=${`left:${target}%`}></div>` : nothing}
              </div>`
            : nothing}
          ${warnings.length ? html`<div class="ps-chips">${this.renderTopChips(e, warnings)}</div>` : nothing}
          <div
            class="ps-namebox"
            role="button"
            tabindex="0"
            @keydown=${this.keyTap}
            @click=${(ev: Event) => {
              ev.stopPropagation();
              this.psOpen("car");
            }}
          >
            ${chargeFacts.length
              ? chargeFacts.map(
                  ([k, v, id]) =>
                    html`<div class="ps-fact" @click=${this.moreInfoStop(id)}>
                      <div class="ps-name">${k}</div>
                      <div class="ps-status">${v}</div>
                    </div>`,
                )
              : html`${this.config.name ? html`<div class="ps-name">${this.config.name}</div>` : nothing}
                  <div class="ps-status">${this.offlineText(e) ?? this.psStatus(e, chargeState, connected)}</div>`}
          </div>
        </div>
        <div class="ps-car" @click=${() => this.psOpen("exterior")}>
          ${this.isDriving()
            ? html`<div class="road ps-road" aria-hidden="true">
                ${[-0.5, 0.5].map((at) => html`<div class="lane" style=${`--at:${at}`}></div>`)}
              </div>`
            : nothing}
          ${this.renderPsCar(e)}
        </div>
        ${this.renderConfirmHint()}
      </div>
      ${this.warningsOpen && warnings.length > 1 ? this.renderWarningList(warnings) : nothing}
      <div class="ps-tiles">
        ${e.lock && !this.hides("tile_exterior")
          ? tile(
              "exterior",
              L("exterior"),
              lockMoving ? lock.text.replace("…", "") : openName || lock.text,
              // Locking keeps the tile lit until the car is locked.
              lock.alert || doorOpen || lock.state === "locking",
              lockMoving ? html`<div class="ps-spinner"></div>` : this.renderLockIcon(lock),
              nothing,
              lockMoving,
            )
          : nothing}
        ${hasFan && !this.hides("tile_climate")
          ? tile(
              "climate",
              L("climate"),
              climateValue,
              phase === "on" || initializing || (phase === "off" && this.isPurifying(e)),
              stopping || (phase === "starting" && !initializing) ? html`<div class="ps-spinner"></div>` : this.renderIcon(FAN_ICON),
              nothing,
              stopping || phase === "starting",
            )
          : nothing}
        ${kind !== "ice" && !this.hides("tile_charge")
          ? tile(
              "charge",
              L("charge"),
              chargeValue,
              charging || highLimit,
              limitPending ? html`<div class="ps-spinner"></div>` : html`<div class="ps-ring">${this.renderIcon(BOLT_ICON)}</div>`,
              nothing,
              limitPending,
            )
          : nothing}
        ${(place || e.flash || e.location || e.location_address) && !this.hides("tile_location")
          ? tile(
              "location",
              L("location"),
              place || (this.awayHidden(e) ? "" : L("location_off")),
              false,
              html`<ha-icon icon="mdi:car-light-high"></ha-icon>`,
              outside ? html`<span class="ps-corner">${this.renderOutside(e)}</span>` : nothing,
            )
          : nothing}
      </div>
      ${this.renderCustom()}
    `;
  }

  private renderPsHead(title: string, info?: () => void): TemplateResult {
    return html`<div class="ps-page-head">
      <button class="ps-back" aria-label=${label(this.config.labels, "back")} @click=${() => {
        this.disarm();
        this.psMenu = null;
        this.psWindows = false;
        this.psDialog = null;
        this.psAirInfo = false;
        this.psPage = null;
      }}>←</button>
      <div class="ps-page-title">${title}</div>
      ${info ? html`<button class="ps-info" aria-label=${label(this.config.labels, "aq_info_title")} @click=${info}>i</button>` : html`<span></span>`}
    </div>`;
  }

  private renderPsChips(extras: Extra[]): TemplateResult | typeof nothing {
    if (!extras.length) return nothing;
    return html`<div class="ps-chips-row">
      ${extras.map(
        (x) => html`<button
          class="ps-chip ${this.pendingIds.has(x.id) ? "pending" : ""} ${this.armed === `extra:${x.id}` ? "armed" : ""}"
          @click=${() => this.runExtra(x)}
        >
          ${x.text}
        </button>`,
      )}
    </div>`;
  }

  /** − value + for a number entity, a step at a time, the way the app sets the charge and current limits. */
  private renderPsStepper(entityId: string | undefined, unit: string, what: string): TemplateResult | typeof nothing {
    const n = this.numberAttrs(entityId);
    if (!entityId || !n) return nothing;
    const step = (by: 1 | -1) => this.stepNumber(entityId, this.stepped(n, by), what);
    return html`<div class="ps-row">
      <button class="ps-step" aria-label=${`${what} −`} ?disabled=${n.value <= n.min} @click=${() => step(-1)}>−</button>
      <div>${this.oneDecimal(n.value)}${unit}</div>
      <button class="ps-step" aria-label=${`${what} +`} ?disabled=${n.value >= n.max} @click=${() => step(1)}>+</button>
    </div>`;
  }

  private renderPsCharge(e: VolvoCardEntities, kind: VehicleKind, chargeState: ChargeState, connected: boolean): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const soc = numState(this.hass, e.battery);
    const range = numState(this.hass, e.distance_to_empty_battery);
    const target = numState(this.hass, e.target_soc);
    const charging = chargeState === "charging";
    const plug = this.plugText(e, connected);
    const status = this.psStatus(e, chargeState, connected);
    const scheduleOn = getState(this.hass, e.charge_schedule) === "on";
    const power = charging ? this.chargingPower() : null;
    // The line above says when it'll be done; with both asked for, the time left goes here.
    const left = charging && (this.config.charge_time ?? "both") === "both" ? this.chargingTimeLeft() : null;
    const chargeLine = [power ? [this.chargingType(), power].filter(Boolean).join(" ") : "", left].filter(Boolean).join(" · ");
    return html`<div class="ps-page">
      ${this.renderPsHead(L("charge"))}
      <div class="ps-charge-block" @click=${() => this.moreInfo(e.battery)}>
        <div class="ps-fill ${charging ? "charging" : ""}" style=${`width:${Math.max(0, Math.min(100, soc ?? 0))}%`}></div>
        ${target !== undefined && target < 100 ? html`<div class="ps-limit" style=${`left:${target}%`}></div>` : nothing}
        <div class="ps-charge-text">
          ${soc !== undefined ? html`<div>${round(soc)}%</div>` : nothing}
          ${range !== undefined ? html`<div>${this.int(range)} ${distanceUnit(this.hass, e.distance_to_empty_battery)}</div>` : nothing}
        </div>
      </div>
      <div class="ps-page-body">
        <div class="ps-headline">${plug}</div>
        ${status !== plug ? html`<div class="ps-subline">${status}</div>` : nothing}
        ${chargeLine ? html`<div class="ps-small">${chargeLine}</div>` : nothing}
      </div>
      ${kind !== "ice" && (e.target_soc || e.charge_current_limit)
        ? html`<div class="ps-section">${L("set_limits")}</div>
            <div class="ps-notes">${this.renderLimitMode(e)}</div>
            ${this.renderPsStepper(e.target_soc, "%", L("target_soc"))}
            <div class="ps-notes">${this.renderLimitNotes(e)}</div>
            ${this.renderPsStepper(e.charge_current_limit, " A", L("charge_current_limit"))}
            ${this.refused(e, "amp_limit", e.charge_current_limit)
              ? html`<div class="ps-notes">${this.renderNote(L("car_refused"), "bad")}</div>`
              : nothing}`
        : nothing}
      ${e.charge_schedule
        ? html`<div class="ps-row plain">
            <div>
              <div>${L("schedule")}</div>
              ${this.renderScheduleTimes(e, "ps-small")}
            </div>
            ${this.renderSwitch(e.charge_schedule, scheduleOn, "schedule", L("schedule"), () =>
              this.setSchedule(e.charge_schedule!, !scheduleOn),
            )}
          </div>
          <div class="ps-notes">${this.renderScheduleNote(e)}</div>`
        : nothing}
      ${e.charging_switch && connected && this.hass.states[e.charging_switch] && this.hass.states[e.charging_switch].state !== "unavailable"
        ? html`<div class="ps-bottom">
            ${this.renderPsBar(
              "",
              charging ? L("stop_charging") : scheduleOn ? L("override_schedule") : L("start_charging"),
              () =>
                charging || !scheduleOn
                  ? this.setCharging(e.charging_switch!, !charging)
                  : this.setCharging(e.charging_switch!, true, L("override_schedule")),
              this.pendingIds.has(e.charging_switch),
              charging && scheduleOn
                ? [
                    {
                      text: L("override_schedule"),
                      run: () => this.setCharging(e.charging_switch!, true, L("override_schedule")),
                      pending: this.pendingIds.has(e.charging_switch),
                      armKey: "charging:on",
                    },
                  ]
                : [],
              "bar",
              charging ? "charging:off" : "charging:on",
            )}
          </div>`
        : nothing}
      ${this.renderConfirmHint()}
    </div>`;
  }

  /** A big bar (Unlock, Flash) with a ^ that shows more choices above it, as the app does. `tone` picks
   *  the choices' colour: the accent (lock choices) or the bar's own (light and horn choices). */
  private renderPsBar(
    key: string,
    text: string,
    onMain: () => void,
    pending: boolean,
    options: { text: string; run: () => void; pending?: boolean; armKey?: string }[],
    tone: "accent" | "bar",
    mainKey = "",
    mainClass = "",
  ): TemplateResult {
    const open = this.psMenu === key && options.length > 0;
    return html`
      ${open
        ? html`<div class="ps-options ${tone}">
            ${options.map(
              (o) => html`<button class="ps-option ${o.pending ? "pending" : ""} ${o.armKey && this.armed === o.armKey ? "armed" : ""}" @click=${() => {
                o.run();
                // The first tap only asks to confirm, so the choices stay open for the second.
                if (!o.armKey || this.armed !== o.armKey) this.psMenu = null;
              }}>${o.text}</button>`,
            )}
          </div>`
        : nothing}
      <div class="ps-action-wrap">
        <button class="ps-action ${mainClass} ${pending ? "pending" : ""} ${mainKey && this.armed === mainKey ? "armed" : ""}" @click=${onMain}>${text}</button>
        ${options.length
          ? html`<button
              class="ps-chevron ${open ? "open" : ""}"
              aria-label=${label(this.config.labels, "more_options")}
              aria-expanded=${open ? "true" : "false"}
              @click=${() => (this.psMenu = open ? null : key)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>
            </button>`
          : nothing}
      </div>
    `;
  }

  /** "Unlock boot": the boot only, the doors stay locked. Asked first, as the app does. */
  private renderPsBootDialog(e: VolvoCardEntities): TemplateResult | typeof nothing {
    if (this.psDialog !== "boot" || !e.unlock_boot) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const id = e.unlock_boot;
    const go = () => {
      this.psDialog = null;
      // The dialog was the confirmation; say what happens next like a second tap would.
      this.confirmedLabel = L("unlock_boot");
      this.send(id, () =>
        id.startsWith("lock.")
          ? this.hass.callService("lock", "unlock", { entity_id: id })
          : this.hass.callService("button", "press", { entity_id: id }),
      );
    };
    return html`<div class="ps-dialog-back" @click=${() => (this.psDialog = null)}>
      <div class="ps-dialog" role="dialog" aria-modal="true" @click=${(ev: Event) => ev.stopPropagation()}>
        <div class="ps-dialog-title">${L("unlock_boot")}</div>
        <div class="ps-dialog-text">${L("unlock_boot_text")}</div>
        <button class="ps-dialog-btn primary" @click=${go}>${L("unlock_boot")}</button>
        <button class="ps-dialog-btn" @click=${() => (this.psDialog = null)}>${L("cancel")}</button>
      </div>
    </div>`;
  }

  private renderPsExterior(e: VolvoCardEntities): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const lock = this.lockView(e);
    const all = this.extraActions(e);
    const find = (id?: string) => all.find((x) => x.id === id);
    const winOpen = find(e.open_windows);
    const winClose = find(e.close_windows);
    const lockChoices = [
      // Without knowing which way it is, the bar offers Lock and Unlock is here.
      ...(e.lock && lock.state === "unknown"
        ? [{ text: L("unlock"), run: () => this.callLock(false), pending: this.pendingIds.has(e.lock), armKey: "unlock" }]
        : []),
      ...(e.lock ? [{ text: L("lock"), run: () => this.callLock(true), pending: this.pendingIds.has(e.lock), armKey: "lock" }] : []),
      ...(e.lock_reduced && this.hass.states[e.lock_reduced]?.state !== "unavailable"
        ? [
            {
              text: L("lock_reduced"),
              run: () => this.confirm("lock_reduced", L("lock_reduced")) && this.pressButton(e.lock_reduced),
              pending: this.pendingIds.has(e.lock_reduced),
              armKey: "lock_reduced",
            },
          ]
        : []),
    ];
    const rest = all.filter(
      (x) =>
        ![e.flash, e.honk, e.honk_flash, e.air_purification, e.open_windows, e.close_windows, e.unlock_boot, e.lock_reduced].includes(
          x.id,
        ),
    );
    return html`<div class="ps-page">
      ${this.renderPsHead(L("exterior"))}
      <div class="ps-hero">
        ${this.renderPsCar(e, true)}
        ${e.unlock_boot && this.hass.states[e.unlock_boot]?.state !== "unavailable"
          ? html`<button class="ps-boot" aria-label=${L("unlock_boot")} @click=${() => (this.psDialog = "boot")}>
              ${this.renderIcon(getState(this.hass, e.unlock_boot) === "unlocked" ? LOCK_OPEN_ICON : LOCK_ICON)}
            </button>`
          : nothing}
        ${this.renderConfirmHint()}
      </div>
      <div class="ps-page-body ps-split">
        <div>
          <div class="ps-headline">${lock.text}</div>
          <div class="ps-subline">${this.openingsText(e, 3) || L("doors_closed")}</div>
        </div>
        ${winOpen || winClose
          ? html`<div class="ps-pill ${this.psWindows ? "open" : ""}">
              ${this.psWindows
                ? html`<!-- Like a car's window switch: up closes, down opens. -->
                    ${winClose
                      ? html`<button
                          class="ps-pill-btn ${this.armed === `extra:${winClose.id}` ? "armed" : ""}"
                          aria-label=${L("close_windows")}
                          @click=${() => this.runExtra(winClose)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7" /></svg>
                        </button>`
                      : nothing}
                    ${winOpen
                      ? html`<button
                          class="ps-pill-btn ${this.armed === `extra:${winOpen.id}` ? "armed" : ""}"
                          aria-label=${L("open_windows")}
                          @click=${() => this.runExtra(winOpen)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                        </button>`
                      : nothing}`
                : nothing}
              <button
                class="ps-pill-btn"
                aria-label=${L("windows")}
                aria-expanded=${this.psWindows ? "true" : "false"}
                @click=${() => {
                  this.disarm();
                  this.psWindows = !this.psWindows;
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17h16M6 17l3-8h9v8M9 9l-1 4h10" /></svg>
              </button>
            </div>`
          : nothing}
      </div>
      ${this.renderPsChips(rest)}
      <div class="ps-bottom">
        ${e.lock && lock.usable
          ? this.renderPsBar(
              "lock",
              lock.closed ? L("unlock") : L("lock"),
              () => this.onLockControl(lock.closed),
              this.pendingIds.has(e.lock) || lock.moving,
              lockChoices,
              "accent",
              lock.closed ? "unlock" : "lock",
            )
          : nothing}
      </div>
      ${this.renderPsBootDialog(e)}
    </div>`;
  }

  /** Outside air quality and pollen from the car's Weather condition sensor (Volvo C3 0.5.16b10, Polestar C3
   *  0.6.11b9 and later), as the app's Air quality tab lists them. Only what the provider sent for that place. */
  private outsideAir(e: VolvoCardEntities): {
    pollutants: { name: string; rating: string; value: string }[];
    pollen: { name: string; level: string }[];
    updated?: Date;
  } {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const sensor = this.weatherConditionSensor(e);
    const a = (sensor ? this.hass.states[sensor]?.attributes : undefined) ?? {};
    const names: Record<string, string> = { pm25: "PM2.5", no2: "NO₂", o3: "O₃", pm10: "PM10", co: "CO", so2: "SO₂" };
    const ratings: Record<string, Parameters<typeof label>[1]> = { good: "aq_good", moderate: "aq_moderate", bad: "aq_bad" };
    // The app's order first, then any other pollutant the reply held (it has a "<key>_level" attribute).
    const keys = [...Object.keys(names), ...Object.keys(a).filter((k) => k.endsWith("_level")).map((k) => k.slice(0, -6))]
      .filter((k, i, all) => all.indexOf(k) === i && typeof a[k] === "number");
    const pollutants = keys.map((k) => {
      const level = a[`${k}_level`];
      const unit = a[`${k}_unit`] ?? a.pollutant_unit ?? "µg/m³";
      return {
        name: names[k] ?? k.toUpperCase(),
        rating: typeof level === "string" && ratings[level] ? L(ratings[level]) : L("aq_unknown"),
        value: `${round(a[k] as number)} ${unit}`,
      };
    });
    const pollen = Object.keys(a)
      .filter((k) => k.startsWith("pollen_") && typeof a[k] === "string")
      .map((k) => {
        const type = k.slice(7);
        const lv = `pollen_${a[k]}` as Parameters<typeof label>[1];
        return { name: type.charAt(0).toUpperCase() + type.slice(1), level: lv in DEFAULT_LABELS ? L(lv) : String(a[k]) };
      });
    const at = typeof a.air_quality_time === "string" ? new Date(a.air_quality_time) : undefined;
    return { pollutants, pollen, updated: at && !Number.isNaN(at.getTime()) ? at : undefined };
  }

  /** The suburb from the location address ("27 Example St, Voyager Point NSW 2172" gives "Voyager Point"). */
  private psSuburb(e: VolvoCardEntities): string {
    const place = this.psPlace(e);
    const cut = place.indexOf(",");
    const rest = (cut > 0 ? place.slice(cut + 1) : place).split(",")[0].trim();
    return rest.replace(/\s+[A-Z]{2,3}\s+\d{4}$/, "").trim();
  }

  private renderPsOutsideAir(e: VolvoCardEntities): TemplateResult | typeof nothing {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const air = this.outsideAir(e);
    if (!air.pollutants.length && !air.pollen.length) return nothing;
    const suburb = this.psSuburb(e);
    return html`${air.pollutants.length
        ? html`<div class="ps-section-title small">${L("outside_air_quality")}</div>
            ${air.pollutants.map(
              (p) => html`<div class="ps-kv ps-aq"><div class="ps-dim">${p.name}</div><div class="ps-left">${p.rating}<div class="ps-aq-val">${p.value}</div></div></div>`,
            )}`
        : nothing}
      ${air.pollen.length
        ? html`<div class="ps-section-title small">${L("outside_pollen")}</div>
            ${air.pollen.map((p) => html`<div class="ps-kv ps-aq"><div class="ps-dim">${p.name}</div><div class="ps-left">${p.level}</div></div>`)}`
        : nothing}
      ${suburb || air.updated
        ? html`<div class="ps-aq-foot">
            ${suburb ? html`<div>${L("aq_in")} ${suburb}</div>` : nothing}
            ${air.updated ? html`<div>${L("aq_updated")} ${this.timeText(air.updated)}</div>` : nothing}
          </div>`
        : nothing}`;
  }

  /** The app's Air quality info page: what air purification does, the PM2.5 indicators and outside air quality. */
  private renderPsAirInfo(): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const row = (name: string, range: string, text: string, cls = "") =>
      html`<div class="ps-kv ps-aq"><div class=${cls}>${name}</div><div class="ps-left">${range ? html`<div>${range}</div>` : nothing}<div class="ps-dim">${text}</div></div></div>`;
    return html`<div class="ps-page-body ps-aq-info">
        <div class="ps-headline">${L("aq_info_purify")}</div>
        <div class="ps-aq-text">${L("aq_info_purify_detail")}</div>
      </div>
      ${row(L("pm25"), "", L("aq_info_pm25"))}
      <div class="ps-section-title small ps-dim">${L("aq_info_indicators")}</div>
      ${row(L("aq_good"), "0–15 µg/m³", L("aq_info_good"))}
      ${row(L("aq_moderate"), "16–49 µg/m³", L("aq_info_moderate"))}
      ${row(L("aq_bad"), "50+ µg/m³", L("aq_info_bad"), "ps-bad")}
      ${row(L("aq_unknown"), "", L("aq_info_unknown"))}
      <div class="ps-section-title">${L("outside_air_quality")}</div>
      <div class="ps-page-body"><div class="ps-aq-text">${L("aq_info_outside")}</div></div>`;
  }

  /** The cabin's PM2.5 in words, by the Polestar app's bands (µg/m³): Good up to 15, Moderate up to 49, Bad from 50. */
  private psAirRating(pm: number | undefined): string {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    if (pm === undefined) return L("aq_unknown");
    if (pm < 15.5) return L("aq_good");
    if (pm < 49.5) return L("aq_moderate");
    return L("aq_bad");
  }

  /** The line under the climate Start/Stop, from the Polestar app's climate info: how long it runs and how warm.
   *  The temperature is the car's climate temperature setting, else 22°C (a Polestar 2 can't change it). Only for a
   *  Polestar C3 car. */
  private psClimateInfo(e: VolvoCardEntities): string {
    const id = e.climatisation ?? e.start_climatisation ?? e.climate_active;
    if (!id || this.hass.entities?.[id]?.platform !== "polestar") return "";
    const { value, unit } = this.climateTarget(e);
    const temp = `${this.oneDecimal(value)}${unit}`;
    return label(this.config.labels, "climate_info").replace("{temp}", temp);
  }

  private renderPsClimate(e: VolvoCardEntities): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const phase = this.climatePhase(e);
    const asked = phase === "on" || phase === "starting";
    const interior = getAttr(this.hass, this.carImagesEntity, "interior_1") ?? getAttr(this.hass, this.carImagesEntity, "interior_2");
    const outsideAir = this.outsideAir(e);
    const hasAir = !!(e.air_quality || e.air_purification || outsideAir.pollutants.length || outsideAir.pollen.length);
    const tab = hasAir ? this.psTab : "climate";
    const headline =
      phase === "on"
        ? this.timeLeftText(e.climate_time_left) ?? L("climate_running")
        : phase === "starting"
          ? this.climateStarting(e)
            ? L("initializing")
            : L("climate_starting")
          : phase === "failed"
            ? L("climate_failed")
            : this.isPurifying(e)
              ? L("purifying")
              : this.psClimateOff();
    const outside = this.psOutside(e);
    const place = this.psPlace(e);
    const pm = numState(this.hass, e.air_quality);
    const pmState = e.air_quality ? this.hass.states[e.air_quality] : undefined;
    const pmAt = pmState ? new Date((pmState as { last_updated?: string }).last_updated ?? pmState.last_changed ?? "") : undefined;
    const purifying = getState(this.hass, e.air_purification) === "on";
    const tabs = hasAir
      ? html`<div class="ps-tabs" role="tablist">
          <button role="tab" aria-selected=${tab === "climate" ? "true" : "false"} class=${tab === "climate" ? "on" : ""} @click=${() => (this.psTab = "climate")}>
            ${L("climate")}
          </button>
          <button role="tab" aria-selected=${tab === "air" ? "true" : "false"} class=${tab === "air" ? "on" : ""} @click=${() => (this.psTab = "air")}>
            ${L("air_quality_tab")}
          </button>
        </div>`
      : nothing;
    const climateBody = html`<div class="ps-page-body">
        <div class="ps-headline">${headline}</div>
        ${phase === "on" ? html`<div class="ps-subline">${this.psStatus(e, "idle", false)}</div>` : nothing}
        ${outside || place
          ? html`<div class="ps-small">${this.renderOutside(e)}${outside && place ? " · " : ""}${place}</div>`
          : nothing}
      </div>
      <div class="ps-bottom">
        ${this.renderPsBar(
          asked ? "" : "climate",
          asked ? L("stop") : L("start"),
          () => this.onClimateControl(asked),
          this.climateSending(e),
          [],
          "bar",
          "climate",
          asked ? "big stop" : "big",
        )}
        ${this.psClimateInfo(e) ? html`<div class="ps-climate-info">${this.psClimateInfo(e)}</div>` : nothing}
      </div>
      <div class="ps-timers">${this.renderClimateSettings(e)} ${this.renderClimateTimers(e, "ps")}</div>`;
    const airBody = html`<div class="ps-page-body">
        ${purifying ? html`<div class="ps-headline">${L("purifying")}</div>` : nothing}
        <div class="ps-kv big">
          <div>${L("pm25")}</div>
          <div>
            ${pm !== undefined
              ? html`<div>${this.psAirRating(pm)}</div>
                  <div class="ps-subline">${round(pm)} ${getAttr(this.hass, e.air_quality, "unit_of_measurement") ?? "µg/m³"}</div>
                  ${pmAt && !Number.isNaN(pmAt.getTime()) ? html`<div class="ps-small">${L("at")} ${this.timeText(pmAt)}</div>` : nothing}`
              : html`<div>${this.psAirRating(undefined)}</div>`}
          </div>
        </div>
      </div>
      ${e.air_purification && !this.hides("air_purification")
        ? html`<div class="ps-bottom">
            ${this.renderPsBar(
              "",
              purifying ? L("stop") : L("start"),
              () =>
                this.confirm("purify", purifying ? L("stop_purifying") : L("purify_air")) &&
                this.send(e.air_purification!, () =>
                  this.hass.callService("switch", purifying ? "turn_off" : "turn_on", { entity_id: e.air_purification }),
                ),
              this.pendingIds.has(e.air_purification),
              [],
              "bar",
              "purify",
            )}
          </div>`
        : nothing}
      ${this.renderPsOutsideAir(e)}`;
    return html`<div class="ps-page">
      ${this.renderPsHead(
        tab === "air" && this.psAirInfo ? L("aq_info_title") : L("climate"),
        tab === "air" ? () => (this.psAirInfo = !this.psAirInfo) : undefined,
      )}
      ${tab === "air" && this.psAirInfo
        ? this.renderPsAirInfo()
        : html`${typeof interior === "string" ? html`<div class="ps-hero"><img src=${interior} alt="" /></div>` : nothing}
            ${tabs}
            ${tab === "air" ? airBody : climateBody}`}
      ${this.renderConfirmHint()}
    </div>`;
  }

  private renderPsLocation(e: VolvoCardEntities): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const place = this.psPlace(e);
    // "27 Example St, Suburb NSW 2000": street on top, the rest below.
    const cut = place.indexOf(",");
    const line1 = cut > 0 ? place.slice(0, cut) : place;
    const line2 = cut > 0 ? place.slice(cut + 1).trim() : "";
    const since = getAttr(this.hass, e.location_address, "parked_since");
    const sinceDate = since ? new Date(since) : undefined;
    const outside = this.psOutside(e);
    const parked = sinceDate && !Number.isNaN(sinceDate.getTime()) ? `${L("parked_since")} ${this.timeText(sinceDate)}` : "";
    const sub = parked || outside ? html`${parked}${parked && outside ? ", " : ""}${this.renderOutside(e)}` : "";
    const usable = (id?: string) => !!id && this.hass.states[id] !== undefined && this.hass.states[id].state !== "unavailable";
    const choices = [
      ...(usable(e.honk_flash)
        ? [
            {
              text: L("lights_and_horn"),
              run: () => this.confirm("honk_flash", L("lights_and_horn")) && this.pressButton(e.honk_flash),
              pending: this.pendingIds.has(e.honk_flash!),
              armKey: "honk_flash",
            },
          ]
        : []),
      ...(usable(e.honk)
        ? [
            {
              text: L("horn"),
              run: () => this.confirm("honk", L("horn")) && this.pressButton(e.honk),
              pending: this.pendingIds.has(e.honk!),
              armKey: "honk",
            },
          ]
        : []),
    ];
    return html`<div class="ps-page">
      ${this.renderPsHead(L("location"))}
      <div class="ps-page-body">
        ${this.awayHidden(e) ? nothing : html`<div class="ps-headline">${line1 || L("location_off")}</div>`}
        ${line2 ? html`<div class="ps-headline">${line2}</div>` : nothing}
        ${sub ? html`<div class="ps-small">${sub}</div>` : nothing}
        ${place || this.awayHidden(e) ? nothing : html`<div class="ps-small">${L("location_off_help")}</div>`}
      </div>
      ${(place || this.awayHidden(e)) && (e.location || e.location_address)
        ? html`<div class="ps-chips-row">
            <button class="ps-chip" @click=${() => this.moreInfo(e.location || e.location_address)}>${L("open_map")}</button>
          </div>`
        : nothing}
      <div class="ps-bottom">
        ${usable(e.flash)
          ? this.renderPsBar(
              "lights",
              L("flash"),
              () => this.confirm("flash", L("flash")) && this.pressButton(e.flash),
              this.pendingIds.has(e.flash!),
              choices,
              "bar",
              "flash",
            )
          : nothing}
      </div>
      ${this.renderConfirmHint()}
    </div>`;
  }

  /** The light status sensor's lights (one attribute each: ok, failure or unknown) grouped as the app lists
   *  them: "Brake lights 3/3". */
  private psLightGroups(e: VolvoCardEntities): { name: string; ok: number; total: number }[] {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const a = (e.light_status && this.hass.states[e.light_status]?.attributes) || {};
    const groups: [RegExp, Parameters<typeof label>[1]][] = [
      [/brake/, "lights_brake"],
      [/fog/, "lights_fog"],
      [/position/, "lights_position"],
      [/high_beam/, "lights_high_beam"],
      [/low_beam/, "lights_low_beam"],
      [/daytime/, "lights_drl"],
      [/turn_indicator/, "lights_turn"],
      [/registration|plate/, "lights_plate"],
      [/side_mark/, "lights_side_marker"],
    ];
    const out: { name: string; ok: number; total: number }[] = [];
    for (const [re, key] of groups) {
      const values = Object.entries(a)
        .filter(([k, v]) => re.test(k) && (v === "ok" || v === "failure"))
        .map(([, v]) => v);
      if (values.length) out.push({ name: L(key), ok: values.filter((v) => v === "ok").length, total: values.length });
    }
    return out;
  }

  /** The Car page (tap the name): what the app's Cars tab shows. Distance, year model and software; trips;
   *  health (warnings, service, lights, fluids); and the specifications vehicle info has. */
  private renderPsCarPage(e: VolvoCardEntities, warnings: WarningItem[]): TemplateResult {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const month = isKnown(this.hass, e.trips_this_month) || isKnown(this.hass, e.distance_this_month);
    const tripsWord = L("trips").charAt(0).toLocaleUpperCase(this.locale) + L("trips").slice(1);
    const issues = warnings.filter((w) => !w.note).length;
    const info = this.vehicleInfo(e);
    const num = (id?: string, digits = 0) => {
      const v = numState(this.hass, id);
      if (v === undefined) return "";
      const unit = getAttr(this.hass, id, "unit_of_measurement") ?? "";
      return `${v.toLocaleString(this.locale, { maximumFractionDigits: digits })}${unit ? ` ${unit}` : ""}`;
    };
    const side =
      getAttr(this.hass, this.carImagesEntity, "exterior_side_transparent") ??
      getAttr(this.hass, this.carImagesEntity, "exterior_side_left");
    const year = info.c3_model_year ?? info.model_year ?? /\((\d{4})\)/.exec(this.hass.devices?.[this.deviceSetup.deviceId ?? ""]?.model ?? "")?.[1];
    const software = getState(this.hass, e.software_version) ?? info.c3_consumer_software_version ?? info.consumer_software_version;
    const kv = (k: string, v: string) => (v ? html`<div class="ps-kv"><div>${k}</div><div>${v}</div></div>` : nothing);
    const days = numState(this.hass, e.days_to_service);
    const dist = numState(this.hass, e.distance_to_service);
    const service = [
      days !== undefined ? `${this.int(days)} ${L("days")}` : "",
      dist !== undefined ? `${this.int(dist)} ${distanceUnit(this.hass, e.distance_to_service)}` : "",
    ]
      .filter(Boolean)
      .join(" / ");
    const lights = this.psLightGroups(e);
    const fluids = (
      [
        [e.brake_fluid, "brake_fluid"],
        [e.washer_fluid, "washer_fluid"],
        [e.coolant, "coolant"],
      ] as [string | undefined, Parameters<typeof label>[1]][]
    ).filter(([id]) => id && this.hass.states[id] && this.hass.states[id].state !== "unavailable");
    const tick = (ok: boolean, count = "") =>
      html`<span class="ps-check ${ok ? "" : "bad"}">${count}${count ? " " : ""}${ok ? "✓" : "!"}</span>`;
    const drivetrain = String(info.c3_propulsion_drivetrain_type ?? info.drivetrain ?? "").toUpperCase();
    const battery = Number(info.c3_propulsion_battery_capacity_kwh ?? info.battery_capacity_kwh);
    return html`<div class="ps-page">
      ${this.renderPsHead(this.config.name ?? this.model ?? "")}
      <div class="ps-hero side">
        ${typeof side === "string" ? html`<img src=${side} alt="" />` : nothing}
      </div>
      <div class="ps-page-body ps-split">
        <div>
          <div class="ps-headline">${this.config.name ?? this.model ?? ""}</div>
          ${e.odometer ? html`<div class="ps-subline">${num(e.odometer)}</div>` : nothing}
        </div>
        <div class="ps-meta">
          ${year ? html`<div class="ps-small">${L("model_year")}</div><div>${year}</div>` : nothing}
          ${software ? html`<div class="ps-small">${L("software")}</div><div>${software}</div>` : nothing}
        </div>
      </div>
      ${e.trip_auto || e.trip_manual || e.avg_consumption || month
        ? html`<div class="ps-section-title">${L("statistics")}</div>
            ${e.trip_auto ? html`<div class="ps-section">${L("last_trip")}</div>` : nothing}
            ${kv(L("distance"), num(e.trip_auto, 1))} ${kv(L("average_speed"), num(e.avg_speed_auto))}
            ${e.trip_manual || e.avg_consumption ? html`<div class="ps-section">${L("since_reset")}</div>` : nothing}
            ${kv(L("distance"), num(e.trip_manual, 1))} ${kv(L("average_speed"), num(e.avg_speed))}
            ${kv(L("average_consumption"), num(e.avg_consumption, 1))}
            ${month ? html`<div class="ps-section">${L("this_month")}</div>` : nothing}
            ${kv(L("distance"), num(e.distance_this_month))} ${kv(tripsWord, num(e.trips_this_month))}`
        : nothing}
      <div class="ps-section-title">${L("car_status")}</div>
      <div class="ps-kv">
        <div>${L("car_health")}</div>
        <div class=${issues ? "ps-warn" : ""}>
          ${issues ? `${issues} ${L("issues")}` : L("no_issues")}
        </div>
      </div>
      ${kv(L("service"), service)} ${kv(L("cabin_air_filter"), this.filterText(e))}
      ${lights.length
        ? html`<div class="ps-section">${L("lights")}</div>
            ${lights.map(
              (g) => html`<div class="ps-kv"><div>${g.name}</div><div>${tick(g.ok === g.total, g.total > 1 ? `${g.ok}/${g.total}` : "")}</div></div>`,
            )}`
        : nothing}
      ${fluids.length
        ? html`<div class="ps-section">${L("fluids")}</div>
            ${fluids.map(([id, key]) => html`<div class="ps-kv"><div>${L(key)}</div><div>${tick(getState(this.hass, id) !== "on")}</div></div>`)}`
        : nothing}
      ${drivetrain || Number.isFinite(battery) || year
        ? html`<div class="ps-section-title">${L("specifications")}</div>
            ${kv(L("drivetrain"), drivetrain)}
            ${kv(L("battery_capacity"), Number.isFinite(battery) ? `${battery.toFixed(1)} kWh` : "")}
            ${kv(L("model_year"), year ? String(year) : "")}`
        : nothing}
    </div>`;
  }

  private timeText(d: Date): string {
    const tf = this.hass.locale?.time_format;
    const opts: Intl.DateTimeFormatOptions = { hour: "2-digit", minute: "2-digit" };
    if (tf === "24") opts.hourCycle = "h23";
    if (tf === "12") opts.hour12 = true;
    try {
      return d.toLocaleTimeString(this.locale, opts);
    } catch (_e) {
      return d.toLocaleTimeString(undefined, opts);
    }
  }

  /** "Last parked today at 17:08" / "yesterday at …" / "Last parked 25.09 17:08". */
  private parkedText(iso?: string): string {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((day(new Date()) - day(d)) / 86_400_000);
    if (diff === 0) return `${L("parked_today")} ${this.timeText(d)}`;
    if (diff === 1) return `${L("parked_yesterday")} ${this.timeText(d)}`;
    let date: string;
    try {
      date = d.toLocaleDateString(this.locale, { day: "numeric", month: "short" });
    } catch (_e) {
      date = d.toLocaleDateString();
    }
    return `${L("parked_on")} ${date} ${this.timeText(d)}`;
  }

  /** The device the climate timers belong to: `device:`'s, else that of an entity set under `entities`. */
  private get timerDeviceId(): string | undefined {
    if (this.deviceSetup.deviceId) return this.deviceSetup.deviceId;
    const ids = Object.values(this.config.entities ?? {}).filter(
      (v): v is string => typeof v === "string" && v.includes("."),
    );
    for (const id of ids) {
      const dev = deviceIdOf(this.hass, id);
      if (dev) return dev;
    }
    return undefined;
  }

  /** The next climate timer sensor in use: `entities.next_climate_timer`, else the timer device's. */
  private nextTimerSensor(e: VolvoCardEntities): string | undefined {
    if (e.next_climate_timer) return e.next_climate_timer;
    const dev = this.timerDeviceId;
    if (!dev) return undefined;
    return Object.values(this.hass.entities ?? {}).find(
      (x) => x.device_id === dev && x.entity_id.startsWith("sensor.") &&
        (x.translation_key === "next_climate_timer" || x.entity_id.endsWith("_next_climate_timer")),
    )?.entity_id;
  }

  /** "Tue 07:00" for the next climate timer sensor's time, or "07:00" when it's today. */
  private nextTimerText(id: string | undefined): string | null {
    const t = Date.parse(getState(this.hass, id) ?? "");
    if (!Number.isFinite(t)) return null;
    const d = new Date(t);
    const time = this.timeText(d);
    if (d.toDateString() === new Date().toDateString()) return time;
    return `${dayName((d.getDay() + 6) % 7, this.locale)} ${time}`;
  }

  /** When the next climate timer has the car ready, for the Climate tile while nothing runs: "Today 14:00",
   *  "Tomorrow 07:00", "Wednesday 07:00". Null without a next timer, or with `show_climate_timers: false`. */
  private nextTimerDay(e: VolvoCardEntities): string | null {
    if (this.config.show_climate_timers === false) return null;
    const t = Date.parse(getState(this.hass, this.nextTimerSensor(e)) ?? "");
    if (!Number.isFinite(t)) return null;
    const d = new Date(t);
    const today = new Date();
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const day =
      d.toDateString() === today.toDateString()
        ? L("today")
        : d.toDateString() === tomorrow.toDateString()
          ? L("tomorrow")
          : dayName((d.getDay() + 6) % 7, this.locale, "long");
    return `${day} ${this.timeText(d)}`;
  }

  /** The car's climate timer switches, empty slots included; none with `show_climate_timers: false`. */
  private timerIds(e: VolvoCardEntities): string[] {
    if (this.config.show_climate_timers === false) return [];
    return timerSwitches(this.hass, this.timerDeviceId, e.climate_timers);
  }

  /** "07:00" in the user's 12 or 24 hour format, from the switch's "HH:MM". */
  private readyText(hhmm?: string): string {
    const m = /^(\d{1,2}):(\d{2})/.exec(hhmm ?? "");
    if (!m) return hhmm ?? "";
    const d = new Date();
    d.setHours(Number(m[1]), Number(m[2]), 0, 0);
    return this.timeText(d);
  }

  /** The car's climate timers: the next one first (when the car has the sensor), then one row per slot that holds a
   *  timer, with its time, days, repeat or once, a marker while the change is still on its way to the car, and an
   *  on/off switch. Tapping a row opens the editor; Add timer fills the first empty slot. Nothing when the car has
   *  no timer switches, or with `show_climate_timers: false`. In the Volvo layout this sits in the Climate tile's
   *  panel; in the Polestar layout, on the Climate page. */
  private renderClimateTimers(e: VolvoCardEntities, where: "panel" | "ps"): TemplateResult | typeof nothing {
    const ids = this.timerIds(e);
    if (!ids.length) return nothing;
    const timers = climateTimers(this.hass, ids);
    const free = freeSlot(this.hass, ids);
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const nextId = this.nextTimerSensor(e);
    const next = this.nextTimerText(nextId);
    const sorted = [...timers].sort((a, b) => minutesOfDay(a.readyAt) - minutesOfDay(b.readyAt) || a.slot - b.slot);
    return html`<div class="climate-timers in-${where}">
      <div class="timers-head">
        <span class="timers-title">${L("climate_timers")}</span>
        <button
          class="timers-add"
          ?disabled=${!free}
          title=${free ? "" : L("no_free_slot")}
          @click=${() => free && this.openTimerEditor(free, true)}
        >
          ${L("add_timer")}
        </button>
      </div>
      ${next
        ? html`<div class="timers-next" @click=${() => this.moreInfo(nextId)}>${L("next_climate_timer")} ${next}</div>`
        : nothing}
      ${sorted.map((t) => {
        const name = warningName(this.hass, t.entity);
        const days = appDaysText(t.weekdays, t.repeat, this.locale, L("every"), L("every_day"));
        return html`<div class="ctl-row timer-row ${t.on ? "" : "off"}">
          <button class="timer-open" aria-label=${name} @click=${() => this.openTimerEditor(t.entity)}>
            <div class="timer-time">
              ${this.readyText(t.readyAt)}
              ${t.pending
                ? html`<ha-icon class="timer-sync" icon="mdi:cloud-sync-outline" title=${L("timer_pending")}></ha-icon>
                    <span class="sr-only">${L("timer_pending")}</span>`
                : nothing}
            </div>
            ${days ? html`<div class="timer-days-text">${days}</div>` : nothing}
          </button>
          ${t.unavailable
            ? nothing
            : this.renderSwitch(t.entity, t.on, `timer:${t.entity}`, name, () =>
                this.send(t.entity, () =>
                  this.hass.callService("switch", t.on ? "turn_off" : "turn_on", { entity_id: t.entity }),
                ),
              )}
        </div>`;
      })}
    </div>`;
  }

  /** Opens the editor for a slot: its timer, or for an empty slot 07:00 on weekdays, repeating and on. */
  private openTimerEditor(entity: string, isNew = false): void {
    const [t] = isNew ? [] : climateTimers(this.hass, [entity]);
    this.timerEdit = {
      entity,
      isNew: !t,
      time: t?.readyAt?.slice(0, 5) || "07:00",
      days: t?.weekdays.length ? [...t.weekdays] : WEEKDAYS.slice(0, 5),
      repeat: t ? t.repeat : true,
      activated: t ? t.on : true,
      busy: false,
      confirmDelete: false,
      error: "",
    };
  }

  /** The integration that owns a timer switch: its climate timer actions live there. */
  private timerDomain(entity: string): string {
    const platform = this.hass.entities?.[entity]?.platform;
    if (platform === "polestar" || platform === "volvo_au") return platform;
    return this.config.layout === "polestar" ? "polestar" : "volvo_au";
  }

  private patchTimerEdit(patch: Partial<TimerEdit>): void {
    if (this.timerEdit) this.timerEdit = { ...this.timerEdit, ...patch };
  }

  /** Runs a timer action from the editor: closes it when the action goes through, else shows why it didn't. */
  private async runTimerAction(service: string, data: Record<string, unknown>): Promise<void> {
    const edit = this.timerEdit;
    if (!edit) return;
    this.patchTimerEdit({ busy: true, error: "" });
    const { ok, error } = await this.withPending(
      edit.entity,
      () => this.hass.callService(this.timerDomain(edit.entity), service, { entity_id: edit.entity, ...data }),
      { quiet: true },
    );
    if (ok) this.timerEdit = null;
    else this.patchTimerEdit({ busy: false, confirmDelete: false, error: errorText(error) });
  }

  private saveTimer(): void {
    const edit = this.timerEdit;
    if (!edit || edit.busy) return;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    if (!/^\d{1,2}:\d{2}$/.test(edit.time)) return this.patchTimerEdit({ error: L("ready_at") });
    if (!edit.days.length) return this.patchTimerEdit({ error: L("pick_a_day") });
    const [h, m] = edit.time.split(":");
    // A new timer goes in the car's first empty slot; an existing one is changed in place.
    void this.runTimerAction(edit.isNew ? "set_climate_timer" : "change_climate_timer", {
      ready_at: `${h.padStart(2, "0")}:${m}:00`,
      weekdays: WEEKDAYS.filter((d) => edit.days.includes(d)),
      repeat: edit.repeat,
      activated: edit.activated,
    });
  }

  private deleteTimer(): void {
    const edit = this.timerEdit;
    if (!edit || edit.busy || edit.isNew) return;
    if (!edit.confirmDelete) return this.patchTimerEdit({ confirmDelete: true });
    void this.runTimerAction("delete_climate_timer", {});
  }

  /** Whether times show on a 24 hour clock: Home Assistant's time format (Settings → Profile), as timeText uses it. */
  private uses24h(): boolean {
    const tf = this.hass.locale?.time_format;
    if (tf === "24") return true;
    if (tf === "12") return false;
    try {
      const cycle = new Intl.DateTimeFormat(tf === "system" ? undefined : this.locale, { hour: "numeric" }).resolvedOptions()
        .hourCycle;
      return cycle === "h23" || cycle === "h24";
    } catch (_e) {
      return true;
    }
  }

  /** Hour and minute dropdowns for "HH:MM" (24 hour), shown on the user's clock: 00 to 23, or 1 to 12 with AM and PM.
   *  The browser's own time input can't be told which clock to use. */
  private renderTimePicker(value: string, onChange: (time: string) => void): TemplateResult {
    const [h, m] = value.split(":").map(Number);
    const hour = Number.isFinite(h) ? h : 7;
    const minute = Number.isFinite(m) ? m : 0;
    const two = (n: number) => String(n).padStart(2, "0");
    const set = (hh: number, mm: number) => onChange(`${two(hh)}:${two(mm)}`);
    const pick = (ev: Event) => Number((ev.target as HTMLSelectElement).value);
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const minutes = Array.from({ length: 60 }, (_, i) => i);
    const minuteSelect = html`<select aria-label="Minute" .value=${String(minute)} @change=${(ev: Event) => set(hour, pick(ev))}>
      ${minutes.map((i) => html`<option value=${i} ?selected=${i === minute}>${two(i)}</option>`)}
    </select>`;
    if (this.uses24h()) {
      return html`<span class="time-pick">
        <select aria-label="Hour" .value=${String(hour)} @change=${(ev: Event) => set(pick(ev), minute)}>
          ${Array.from({ length: 24 }, (_, i) => html`<option value=${i} ?selected=${i === hour}>${two(i)}</option>`)}
        </select>:${minuteSelect}
      </span>`;
    }
    const pm = hour >= 12;
    const h12 = hour % 12 || 12;
    return html`<span class="time-pick">
      <select aria-label="Hour" .value=${String(h12)} @change=${(ev: Event) => set((pick(ev) % 12) + (pm ? 12 : 0), minute)}>
        ${[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => html`<option value=${i} ?selected=${i === h12}>${i}</option>`)}
      </select>:${minuteSelect}
      <select aria-label="AM or PM" .value=${pm ? "pm" : "am"} @change=${(ev: Event) =>
        set((hour % 12) + ((ev.target as HTMLSelectElement).value === "pm" ? 12 : 0), minute)}>
        <option value="am" ?selected=${!pm}>${L("am")}</option>
        <option value="pm" ?selected=${pm}>${L("pm")}</option>
      </select>
    </span>`;
  }

  /** The climate timer editor, over the card, like the Volvo and Polestar apps' timer page: the ready time, the days,
   *  repeat weekly, on or off, and Save; Delete for a timer that exists (asks for a second tap). */
  private renderTimerEditor(): TemplateResult | typeof nothing {
    const edit = this.timerEdit;
    if (!edit) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const pending = this.hass.states[edit.entity]?.attributes?.sync_status === "pending";
    const close = () => (this.timerEdit = null);
    const toggleDay = (day: string) =>
      this.patchTimerEdit({
        days: edit.days.includes(day) ? edit.days.filter((d) => d !== day) : [...edit.days, day],
        error: "",
      });
    return html`<div class="timer-dialog-back" @click=${close}>
      <div
        class="timer-dialog"
        role="dialog"
        aria-modal="true"
        aria-label=${edit.isNew ? L("new_timer") : L("edit_timer")}
        @click=${(ev: Event) => ev.stopPropagation()}
      >
        <div class="timer-dialog-title">${edit.isNew ? L("new_timer") : warningName(this.hass, edit.entity)}</div>
        ${pending
          ? html`<div class="timer-pending"><ha-icon class="timer-sync" icon="mdi:cloud-sync-outline"></ha-icon> ${L("timer_pending")}</div>`
          : nothing}
        <div class="timer-field">
          <span>${L("ready_at")}</span>
          ${this.renderTimePicker(edit.time, (time) => this.patchTimerEdit({ time, error: "" }))}
        </div>
        <div class="timer-days" role="group">
          ${WEEKDAYS.map(
            (day, i) => html`<button
              class="timer-day ${edit.days.includes(day) ? "on" : ""}"
              aria-pressed=${edit.days.includes(day) ? "true" : "false"}
              aria-label=${dayName(i, this.locale, "long")}
              @click=${() => toggleDay(day)}
            >
              ${dayLetter(i, this.locale)}
            </button>`,
          )}
        </div>
        <div class="ctl-row">
          <span class="ctl-row-label">${L("repeat_weekly")}</span>
          <span class="switch-wrap">
            <ha-switch
              .checked=${edit.repeat}
              aria-label=${L("repeat_weekly")}
              @change=${(ev: Event) => this.patchTimerEdit({ repeat: (ev.target as HTMLInputElement).checked })}
            ></ha-switch>
          </span>
        </div>
        <div class="ctl-row">
          <span class="ctl-row-label">${L("timer_on")}</span>
          <span class="switch-wrap">
            <ha-switch
              .checked=${edit.activated}
              aria-label=${L("timer_on")}
              @change=${(ev: Event) => this.patchTimerEdit({ activated: (ev.target as HTMLInputElement).checked })}
            ></ha-switch>
          </span>
        </div>
        ${edit.error ? html`<div class="timer-error" role="alert">${edit.error}</div>` : nothing}
        <button class="timer-btn primary ${edit.busy ? "pending" : ""}" ?disabled=${edit.busy} @click=${() => this.saveTimer()}>
          ${L("save")}
        </button>
        ${edit.isNew
          ? nothing
          : html`<button class="timer-btn danger ${edit.confirmDelete ? "armed" : ""}" ?disabled=${edit.busy} @click=${() => this.deleteTimer()}>
              ${edit.confirmDelete ? L("delete_confirm") : L("delete")}
            </button>`}
        <button class="timer-btn" @click=${close}>${L("cancel")}</button>
      </div>
    </div>`;
  }

  private customName(x: VolvoCustomItem): string {
    return x.name || this.hass.states[x.entity]?.attributes?.friendly_name || x.entity;
  }

  private customState(id: string): string {
    const st = this.hass.states[id];
    if (!st) return NO_VALUE;
    if (this.hass.formatEntityState) return this.hass.formatEntityState(st);
    return `${st.state} ${st.attributes?.unit_of_measurement ?? ""}`.trim();
  }

  private customIcon(x: VolvoCustomItem): TemplateResult {
    if (x.icon) return html`<ha-icon icon=${x.icon}></ha-icon>`;
    return html`<ha-state-icon .hass=${this.hass} .stateObj=${this.hass.states[x.entity]}></ha-state-icon>`;
  }

  /** Runs one of your own buttons, with the same second tap as the card's own; or opens the entity when there's nothing
   *  to press (a select, a cover). */
  private runCustom(x: VolvoCustomItem): void {
    const action = customAction(x.entity);
    if (!action) return this.moreInfo(x.entity);
    if (!this.arm(`custom:${x.entity}`, this.customName(x))) return;
    this.send(x.entity, () => this.hass.callService(action[0], action[1], { entity_id: x.entity }));
  }

  /** `custom_readings` as rows and `custom_buttons` as chips, under the card's own tiles in either layout. */
  private renderCustom(): TemplateResult | typeof nothing {
    const readings = customItems(this.config.custom_readings);
    const buttons = customItems(this.config.custom_buttons);
    if (!readings.length && !buttons.length) return nothing;
    // A press has no state worth showing; a switch or a select does.
    const shows = (id: string) => !/^(button|input_button|script|scene|automation)\./.test(id);
    return html`<div class="custom">
      ${readings.map(
        (x) => html`<div class="custom-row" role="button" tabindex="0" @keydown=${this.keyTap} @click=${() => this.moreInfo(x.entity)}>
          ${this.customIcon(x)}<span class="custom-name">${this.customName(x)}</span><span>${this.customState(x.entity)}</span>
        </div>`,
      )}
      ${buttons.length
        ? html`<div class="custom-buttons">
            ${buttons.map((x) => {
              const st = this.hass.states[x.entity]?.state;
              return html`<button
                class="chip ${this.pendingIds.has(x.entity) ? "pending" : ""} ${this.armed === `custom:${x.entity}` ? "armed" : ""}"
                ?disabled=${st === undefined || st === "unavailable"}
                @click=${() => this.runCustom(x)}
              >
                ${this.customIcon(x)}<span>${this.customName(x)}${shows(x.entity) ? html` · ${this.customState(x.entity)}` : nothing}</span>
              </button>`;
            })}
          </div>`
        : nothing}
    </div>`;
  }

  private renderAddress(e: VolvoCardEntities): TemplateResult {
    const st = this.hass.states[e.location_address!];
    const addr = this.hides("away_location") ? this.psPlace(e) : st?.state;
    if (!addr || addr === "unknown" || addr === "unavailable") return html``;
    const sub = this.parkedText(st.attributes?.parked_since);
    return html`<div class="address" @click=${() => this.moreInfo(e.location || e.location_address)}>
      ${this.renderStrokeIcon(PIN_ICON_INNER)}
      <div>
        <div class="address-title">${addr}</div>
        ${sub ? html`<div class="address-sub">${sub}</div>` : nothing}
      </div>
    </div>`;
  }

  /** This month's driving, like the address row: "34 trips · 812 km" (Volvo C3). */
  private renderMonth(e: VolvoCardEntities): TemplateResult | typeof nothing {
    if (this.hides("trips")) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    const trips = isKnown(this.hass, e.trips_this_month) ? numState(this.hass, e.trips_this_month) : undefined;
    const distance = isKnown(this.hass, e.distance_this_month) ? numState(this.hass, e.distance_this_month) : undefined;
    const parts = [
      trips !== undefined ? `${this.int(trips)} ${L(round(trips) === 1 ? "trip" : "trips")}` : "",
      distance !== undefined ? `${this.int(distance)} ${distanceUnit(this.hass, e.distance_this_month)}` : "",
    ].filter(Boolean);
    if (!parts.length) return nothing;
    return html`<div class="address" @click=${() => this.moreInfo(distance !== undefined ? e.distance_this_month : e.trips_this_month)}>
      <ha-icon icon="mdi:map-marker-distance"></ha-icon>
      <div>
        <div class="address-title">${parts.join(" · ")}</div>
        <div class="address-sub">${L("this_month")}</div>
      </div>
    </div>`;
  }

  /** "Tap again to confirm: Unlock" — over the middle of the car picture, wherever the first tap was
   *  (the buttons under the car or the Climate tile), so it never moves the buttons. */
  private renderConfirmHint(): TemplateResult | typeof nothing {
    const text = this.confirmText();
    if (text) return html`<div class="confirm-hint">${text}</div>`;
    const f = this.feedback;
    if (!f) return nothing;
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    // "Sent" becomes "Done" once the integration's Last command sensor says the car carried out this command.
    const done = f.tone === "ok" && f.what && f.since !== undefined && this.commandDone(f.since);
    return html`<div class="confirm-hint ${f.tone}">${done ? `${L("command_done")}: ${f.what}` : f.text}</div>`;
  }

  /** The Last command sensor (Polestar C3) reports success for a command sent since ``since`` (ms). */
  private commandDone(since: number): boolean {
    const st = this.hass.states[this.ents.last_command ?? ""];
    if (!st || st.state !== "success") return false;
    const at = Date.parse(String(st.attributes?.at ?? ""));
    return !Number.isNaN(at) && at >= since - 2000;
  }

  /** "Tap again to confirm: Unlock" for whatever is waiting for its second tap, else "". */
  private confirmText(): string {
    const L = (k: Parameters<typeof label>[1]) => label(this.config.labels, k);
    return this.armed && this.armedLabel ? `${L("confirm")}: ${this.armedLabel}` : "";
  }

  private renderActionsDialog(e: VolvoCardEntities, isDark: boolean): TemplateResult {
    const lock = this.lockView(e);
    const lockAction = label(this.config.labels, lock.closed ? "unlock" : "lock");
    const hasFan = !!(e.start_climatisation || e.stop_climatisation || e.climatisation);
    const climateOn = this.climateIsOn(e);
    const themeClass = isDark ? "dark" : "light";

    return html`
      <div
        class="actions-backdrop"
        @click=${(ev: Event) => {
          // The pop-up sits inside the card, so stop the click reaching the card and reopening it.
          ev.stopPropagation();
          this.closeActions();
        }}
      >
        ${this.renderConfirmHint()}
        <div class="actions-panel" @click=${(ev: Event) => ev.stopPropagation()}>
          ${e.lock
            ? html`
                <button
                  class="icon-button ${themeClass} ${this.armed === "lock" || this.armed === "unlock" ? "armed" : ""}"
                  aria-label=${lock.usable ? lockAction : lock.text}
                  ?disabled=${!lock.usable}
                  @click=${() => this.callLock(!lock.closed)}
                >
                  ${this.renderLockIcon(lock)}
                  <span>${lock.usable ? lockAction : lock.text}</span>
                </button>
              `
            : nothing}
          ${hasFan
            ? html`
                <button
                  class="icon-button ${themeClass} ${climateOn ? "active" : ""} ${this.armed === "climate" ? "armed" : ""}"
                  aria-label=${label(this.config.labels, "climate")}
                  @click=${() => {
                    const phase = this.climatePhase(e);
                    this.onClimateControl(phase === "on" || phase === "starting");
                  }}
                >
                  ${this.renderIcon(FAN_ICON, "", climateOn)}
                  <span>${label(this.config.labels, "climate")}</span>
                </button>
              `
            : nothing}
        </div>
      </div>
    `;
  }

  private renderLightningIcon(): TemplateResult {
    return this.renderIcon(BOLT_ICON, "", true, "icon-svg");
  }

  /** An icon from the Volvo Cars design system (see icons.ts): the outline, or the filled one when `filled`. */
  private renderIcon(icon: VolvoIcon, extraClass = "", filled = false, baseClass = "icon-svg-stroke"): TemplateResult {
    return html`<svg class="${baseClass} ${extraClass}" viewBox="0 0 24 24" fill="currentColor">
      ${(filled ? icon.filled : icon.outline).map(
        (d) => svg`<path fill-rule="evenodd" clip-rule="evenodd" d=${d}></path>`
      )}
    </svg>`;
  }

  private renderStrokeIcon(inner: string, extraClass = ""): TemplateResult {
    return html`<svg
      class="icon-svg-stroke ${extraClass}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      ${unsafeSVG(inner)}
    </svg>`;
  }

  /** The app's climate animation: its frames stacked over the overhead car, each faded in in turn. */
  private renderClimateFrames(frames: string[]): TemplateResult {
    const step = CLIMATE_FRAME_SECONDS;
    const cycle = frames.length * step;
    return html`${frames.map(
      (f, i) =>
        html`<div
          class="car-image climate-frame ${i === 0 ? "first" : ""}"
          style=${`background:url('${f}') ${TOP_VIEW_FIT} no-repeat transparent;animation-duration:${cycle}s;animation-delay:${(i - frames.length) * step}s;`}
        ></div>`,
    )}`;
  }

  /** While charging: green rings spreading from the charge port, under the car picture so they glow out around the
   *  car rather than over it. Same frame and port position as the cable drawing, so they stay on the port for every
   *  model and card size. */
  private renderChargeGlow(): TemplateResult {
    const overlay = resolveOverlay(this.model, this.config.overlay);
    const x = 349 + overlay.port_x;
    const y = 10.5 + overlay.port_y;
    return html`<svg
      class="cable charge-glow"
      viewBox="0 0 340 232"
      aria-hidden="true"
      style="bottom: ${overlay.cable_bottom}; width: ${overlay.cable_width};"
    >
      <defs>
        <radialGradient id="charge-glow-fill">
          <stop offset="0%" stop-color="rgb(40, 220, 90)" stop-opacity="1"></stop>
          <stop offset="55%" stop-color="rgb(40, 220, 90)" stop-opacity="0.75"></stop>
          <stop offset="100%" stop-color="rgb(40, 220, 90)" stop-opacity="0"></stop>
        </radialGradient>
      </defs>
      ${[0, 2, 4].map((delay) => svg`<circle class="pulse-ring" cx=${x} cy=${y} r="70" fill="url(#charge-glow-fill)" style=${`animation-delay:${delay}s`}></circle>`)}
    </svg>`;
  }

  private renderCable(): TemplateResult {
    const overlay = resolveOverlay(this.model, this.config.overlay);
    // A home charger or AC post has a Type 2 plug; a DC fast charger the bigger CCS2 one.
    const dc = this.chargingType() === "DC";
    // Drawn rather than a picture so it stays sharp at any size: the cable lies on the ground at the left, rises in
    // an S and ends in the plug at the top right, its nose reaching a little past the frame into the car's charge
    // port. Same 340 × 232 frame as the
    // picture it replaced, so the per-model placement (cable_bottom, cable_width) still fits.
    // The port end (flap, socket and plug) sits on the rear wing, left of the tail light, and is turned a little
    // to follow the body as it curves away; the cable's last curve bends to meet it.
    const port = { dx: overlay.port_x, dy: overlay.port_y, angle: overlay.port_angle, cx: 349, cy: 10.5 };
    const portTransform = `translate(${port.dx} ${port.dy}) rotate(${port.angle} ${port.cx} ${port.cy})`;
    const toPort = (x: number, y: number): string => {
      const a = (port.angle * Math.PI) / 180;
      const [rx, ry] = [x - port.cx, y - port.cy];
      const px = port.cx + rx * Math.cos(a) - ry * Math.sin(a) + port.dx;
      const py = port.cy + rx * Math.sin(a) + ry * Math.cos(a) + port.dy;
      return `${px.toFixed(1)} ${py.toFixed(1)}`;
    };
    const polestar2 = isPolestar2(this.model);
    // A Polestar 2's plugs lean down, so the cable leaves them further out and falls more steeply.
    const d = polestar2
      ? `M 0 221 C 120 222 208 222 238 165 C 260 123 ${toPort(274, 40)} ${toPort(304.5, 18.3)}`
      : `M 0 221 C 105 222 165 212 186 160 C 197 132 198 102 208 80 C 222 45 ${toPort(252, 22)} ${toPort(290, 12)}`;
    return html`<svg
      class="cable"
      viewBox="0 0 340 232"
      aria-hidden="true"
      style="bottom: ${overlay.cable_bottom}; width: ${overlay.cable_width};"
    >
      <defs>
        <filter id="cable-shadow" x="-10%" y="-200%" width="120%" height="500%">
          <feGaussianBlur stdDeviation="2.5"></feGaussianBlur>
        </filter>
      </defs>
      <ellipse cx="60" cy="227" rx="75" ry="3.5" fill="rgba(0,0,0,0.55)" filter="url(#cable-shadow)"></ellipse>
      ${polestar2 ? nothing : svg`<g transform=${`${portTransform} rotate(${overlay.port_tilt} ${port.cx} ${port.cy})`}>${this.renderFlap(dc)}</g>`}
      <!-- A DC fast charger's cable is thicker than a home charger's. -->
      <path class="cable-body" d=${d} fill="none" stroke-width=${polestar2 ? (dc ? 9 : 6.5) : dc ? 10 : 7.5} stroke-linecap="round"></path>
      <path class="cable-shine" d=${d} fill="none" stroke-width="1.6" stroke-linecap="round" transform="translate(-1.2 -1.6)"></path>
      <g transform=${portTransform}>${polestar2 ? this.renderPolestar2Plug(dc) : dc ? this.renderDcPlug() : this.renderAcPlug()}</g>
    </svg>`;
  }

  /** The charge flap swung open above the plug, its dark inside showing, and the socket the plug goes into, so the
   *  plug reads as plugged into the car. A CCS2 plug fills the whole socket, so the socket drawn behind it is taller. */
  private renderFlap(dc: boolean): TemplateResult {
    // As on both cars: a big rounded lid hinged at the front of the port, standing out from the body. From behind you
    // see its dark inside, with its outer face, in the car's paint, showing along the far edge.
    const paint = this.paintColour() ?? "#d6d1c8";
    return svg`<path class="cable-flap-face" style=${`fill:${paint}`}
        d="M 345 -31 L 318 -39 Q 309 -41 309 -32 L 309 -4 Q 309 4 317 5 L 345 9 Z"></path>
      <path class="cable-flap"
        d="M 348 -29 L 322 -37 Q 313 -39 313 -30 L 313 -2 Q 313 6 321 7 L 348 11 Z"></path>
      <path class="cable-flap-pad" d="M 341 -23 L 324 -28 Q 319 -29 319 -24 L 319 -5 Q 319 0 324 1 L 341 4 Z"></path>
      ${dc
        ? svg`<ellipse class="cable-socket" cx="349" cy="10.5" rx="4.5" ry="15"></ellipse>`
        : svg`<ellipse class="cable-socket" cx="348" cy="10.5" rx="4" ry="8"></ellipse>`}`;
  }


  /** A Polestar 2's flap: painted on the inside too, leaning out from the port, with the black cap of the socket held in
   *  its middle. It lies behind the charging glow and the car, in the same frame as the cable. The car's picture has
   *  the door mirror in it, which is further away still, so that's drawn on its own behind the flap (see `mirrorSplit`).
   *  Polestar reports no paint colour, so the paint is cut from `rear`, the car's own picture from behind. */
  private renderPolestar2Flap(rear?: string): TemplateResult {
    const lid = "M 300 150 Q 325 75 400 72 Q 450 72 490 110 L 790 410 Q 850 470 850 550 Q 848 620 810 680 L 690 820 Q 650 865 600 865 Q 560 865 530 835 L 285 590 Q 240 545 244 460 Q 250 290 300 150 Z";
    const paint = this.paintColour();
    const picture = !paint && isPolestar2Rear(rear) ? rear : undefined;
    const overlay = resolveOverlay(this.model, this.config.overlay);
    const turn = `rotate(${overlay.port_angle + overlay.port_tilt} 349 10.5)`;
    const place = `translate(${overlay.port_x + 5} ${overlay.port_y}) ${turn} ${POLESTAR_2_PORT}`;
    return html`<svg
      class="cable open-flap"
      viewBox="0 0 340 232"
      aria-hidden="true"
      style="bottom: ${overlay.cable_bottom}; width: ${overlay.cable_width};"
    >
      <g transform=${place}>
        ${picture
          ? svg`<clipPath id="flap-face"><path d=${lid}></path></clipPath>
            <g clip-path="url(#flap-face)"><image href=${picture} x=${PAINT_PATCH.x} y=${PAINT_PATCH.y} width=${PAINT_PATCH.width} height=${PAINT_PATCH.height} preserveAspectRatio="none"></image></g>`
          : svg`<path class="cable-flap-face" style=${`fill:${paint ?? "#d6d1c8"}`} d=${lid}></path>`}
        <!-- Lit from above, like the car: the paint alone is one even tone. -->
        <linearGradient id="flap-shade" gradientUnits="userSpaceOnUse" x1="0" y1="72" x2="0" y2="865">
          <stop offset="0" stop-color="#fff" stop-opacity="0.15"></stop>
          <stop offset="0.45" stop-color="#fff" stop-opacity="0"></stop>
          <stop offset="0.45" stop-color="#000" stop-opacity="0"></stop>
          <stop offset="1" stop-color="#000" stop-opacity="0.18"></stop>
        </linearGradient>
        <path fill="url(#flap-shade)" d=${lid}></path>
        <path class="cable-flap-edge" d=${lid}></path>
        <path class="cable-flap" d="M 315 235 Q 345 210 395 220 L 430 250 Q 470 290 510 290 Q 560 270 610 290 L 700 370 Q 750 420 745 500 Q 742 580 700 625 L 620 660 Q 500 690 430 690 L 350 600 Q 315 550 330 480 L 345 455 Q 310 410 315 360 L 325 330 Q 300 300 315 235 Z"></path>
        <path class="cable-flap-pad" d="M 480 400 Q 550 350 620 390 Q 700 440 685 500 L 590 620 Q 530 670 460 630 Q 390 570 395 500 Q 400 460 480 400 Z"></path>
      </g>
    </svg>`;
  }

  /** The plug in a Polestar 2: its handle leans down and away from the car, so the cable hangs from its end. A little
   *  larger than life, which hides the door handle behind it. A CCS2 plug has a handle to grip through, and a deeper
   *  nose for the two big DC pins below the round part. */
  private renderPolestar2Plug(dc: boolean): TemplateResult {
    if (dc) {
      return svg`<g transform=${POLESTAR_2_PORT}>
        <path class="cable-socket" d="M 898 590 Q 912 572 926 582 Q 936 592 928 612 L 806 952 Q 796 970 781 963 Q 768 954 776 936 Z"></path>
        <path class="cable-plug" d="M 222 748 L 350 690 L 420 850 L 250 846 Z"></path>
        <path class="cable-plug" fill-rule="evenodd"
          d="M 335 688 Q 345 668 384 654 L 640 566 Q 670 556 700 552 L 868 540 Q 900 538 906 562 L 914 604 Q 917 622 910 640 L 868 752 Q 861 768 868 778 L 858 806 Q 852 822 838 826 L 802 928 Q 794 950 772 948 L 700 938 Q 672 934 650 914 Q 622 888 580 884 L 440 866 Q 392 858 368 812 Z
             M 462 722 Q 440 730 446 754 Q 454 782 484 786 L 606 804 Q 634 808 642 782 L 664 698 Q 672 662 636 668 Q 612 672 590 680 Z"></path>
        <path class="cable-rib" stroke-width="10" d="M 254 740 L 288 842 M 284 726 L 324 843 M 315 712 L 360 844"></path>
        <path class="cable-rib" stroke-width="10" d="M 752 566 L 716 922"></path>
        <path class="cable-shine" d="M 392 680 L 646 592 Q 674 583 702 580 L 858 570 Q 876 569 882 582" fill="none" stroke-width="16" stroke-linecap="round"></path>
      </g>`;
    }
    return svg`<g transform=${POLESTAR_2_PORT}>
      <path class="cable-socket" d="M 898 610 Q 912 592 924 601 Q 934 611 925 630 L 862 776 Q 850 794 836 786 Q 824 778 833 760 Z"></path>
      <path class="cable-plug" d="M 228 754 L 356 696 L 416 798 L 254 830 Z"></path>
      <path class="cable-plug"
        d="M 345 684 Q 350 670 386 662 L 868 568 Q 896 564 904 584 L 911 622 Q 914 638 907 652 L 862 752 Q 855 768 842 758 Q 795 722 734 732 Q 650 742 590 786 Q 530 830 476 830 Q 434 830 412 804 Z"></path>
      <path class="cable-rib" stroke-width="10" d="M 260 746 L 288 818 M 290 732 L 320 811 M 321 718 L 352 805"></path>
      <path class="cable-shine" d="M 398 686 L 856 597 Q 876 595 884 610" fill="none" stroke-width="16" stroke-linecap="round"></path>
    </g>`;
  }

  /** A Type 2 (Mennekes) plug, side on: a ribbed strain relief, the handle rising to a hump, and the nose. */
  private renderAcPlug(): TemplateResult {
    return svg`<path class="cable-plug" d="M 279 9.2 C 286 8.6 293 7.6 300 7 L 300 17 C 293 16.4 286 15.4 279 14.8 Z"></path>
      <path class="cable-rib" d="M 284 8.9 V 15.1 M 287.5 8.5 V 15.5 M 291 8.1 V 15.9 M 294.5 7.7 V 16.3 M 298 7.3 V 16.7"></path>
      <path class="cable-plug"
        d="M 300 6.5 C 308 6 314 2 321 0 C 327 -1.5 332 -0.5 335 1.5 L 337 4 L 337 16.5 C 336 18.5 333 19.5 328 19.5 C 320 19.5 316 18 310 18 C 306 18 303 17.8 300 17.5 Z"></path>
      <path class="cable-plug" d="M 337 5.5 L 346 5.5 Q 349 5.5 349 8.5 L 349 12 Q 349 15 346 15 L 337 15 Z"></path>
      <path class="cable-shine" d="M 303 8 C 311 7 316 3.5 322 1.8 C 327 0.6 331 1 333 2" fill="none" stroke-width="1.1" stroke-linecap="round"></path>`;
  }

  /** A CCS2 plug, side on: bigger, with a loop handle you can see through, a tall head, and a nose in two tiers
   *  (the Type 2 pins above, the two DC pins below). */
  private renderDcPlug(): TemplateResult {
    return svg`<path class="cable-plug" d="M 276 6.5 C 284 6 291 5 298 4.5 L 298 19.5 C 291 19 284 18 276 17.5 Z"></path>
      <path class="cable-rib" d="M 281 6.3 V 17.7 M 285 5.9 V 18.1 M 289 5.5 V 18.5 M 293 5.1 V 18.9"></path>
      <path class="cable-plug" fill-rule="evenodd"
        d="M 297 4 C 298 -8 306 -14 318 -14 L 334 -14 Q 338 -14 338 -10 L 338 30 Q 338 34 334 34 L 324 34 C 318 34 316 28 312 24 C 308 21 302 20 297 20 Z
           M 306 2 C 307 -4 311 -7 317 -7 L 320 -7 Q 322 -7 322 -5 L 322 7 Q 322 9 320 9 L 309 9 Q 305 9 306 2 Z"></path>
      <path class="cable-plug" d="M 338 -2 L 347 -2 Q 350 -2 350 1 L 350 9 Q 350 12 347 12 L 338 12 Z"></path>
      <path class="cable-plug" d="M 338 13 L 347 13 Q 350 13 350 16 L 350 21 Q 350 24 347 24 L 338 24 Z"></path>
      <path class="cable-shine" d="M 300 0 C 303 -7 310 -11.5 320 -11.5 L 333 -11.5" fill="none" stroke-width="1.1" stroke-linecap="round"></path>
      <path class="cable-rib" d="M 326 -12 V 32 M 332 12.5 H 337"></path>`;
  }

  static styles = [polestarStyles, polestarExtraStyles, compactStyles, css`
    :host {
      --volvo-accent-color: #fb6608;
    }

    ha-card {
      overflow: hidden;
      border-radius: 16px;
      position: relative;
    }
    .volvo-card {
      position: relative;
      width: 100%;
      aspect-ratio: 1 / 1;
      /* The status text at the bottom sizes itself by the card's width (cqw). */
      container-type: inline-size;
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .warning {
      padding: 16px;
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      color: var(--primary-text-color);
    }

    /* The charging glow: rings spreading from the charge port, under the car picture (see renderChargeGlow). */
    .cable.open-flap,
    .cable.charge-glow {
      z-index: 0;
    }
    .car-image.mirror {
      z-index: 0;
    }
    .cable .pulse-ring {
      transform-box: fill-box;
      transform-origin: center;
      transform: scale(0.1);
      animation: volvoChargingPulse 6s ease-out infinite;
    }
    @keyframes volvoChargingPulse {
      0% {
        transform: scale(0.1);
        opacity: 1;
      }
      50% {
        opacity: 0.6;
      }
      100% {
        transform: scale(1.5);
        opacity: 0;
      }
    }

    .car-image {
      position: absolute;
      inset: 0;
      z-index: 1;
      /* Where the car meets the ground in the rear picture: back_scale shrinks it about this point. */
      transform-origin: 100% 86%;
    }
    /* A Polestar 2 from above with what's open drawn on it: upright on the right, where Volvo's overhead car goes. */
    .drawn-top {
      position: absolute;
      z-index: 1;
      top: 10%;
      height: 72%;
      right: 5%;
      aspect-ratio: 2 / 3;
      pointer-events: none;
    }
    .drawn-top svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .drawn-top .hidden,
    .drawn-top .ps-numeral {
      visibility: hidden;
    }
    /* In use: the car drives up a road of several lanes, the markings sliding down past it, as in the Polestar app.
       The road spans the picture and fades out to the left, under the header. --car-x is the car's centre and
       --lane-w a lane's width, both as a share of the card. */
    .road {
      --car-x: 78%;
      --lane-w: 30%;
      position: absolute;
      z-index: 1;
      inset: 0;
      background: rgba(0, 0, 0, 0.22);
      -webkit-mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 80%, transparent),
        linear-gradient(to right, transparent, #000 40%);
      -webkit-mask-composite: source-in;
      mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 80%, transparent),
        linear-gradient(to right, transparent, #000 40%);
      mask-composite: intersect;
      pointer-events: none;
    }
    /* Volvo's own overhead picture sits further left and is wider (TOP_VIEW_FIT). */
    /* The Polestar layout: the road fills the picture's half of the card, a lane line either side of the car. */
    .road.ps-road {
      --car-x: 50%;
      --lane-w: 78%;
      -webkit-mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 85%, transparent);
      mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 85%, transparent);
      z-index: 0;
    }
    .road.volvo {
      --car-x: 69%;
      --lane-w: 38%;
    }
    .light .road {
      background: rgba(0, 0, 0, 0.08);
    }
    .lane {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 3px;
      margin-left: -1.5px;
      left: calc(var(--car-x) + var(--at) * var(--lane-w));
      background: repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.45) 0 34px, transparent 34px 80px);
      background-size: 3px 80px;
      animation: lane-slide 0.9s linear infinite;
    }
    /* The next lane over starts below the header, so its markings don't cross the battery and range. */
    .lane.outer {
      top: 36%;
      -webkit-mask-image: linear-gradient(to bottom, transparent, #000 25%);
      mask-image: linear-gradient(to bottom, transparent, #000 25%);
    }
    .light .lane {
      background-image: repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0 34px, transparent 34px 80px);
    }
    @keyframes lane-slide {
      from {
        background-position: 0 0;
      }
      to {
        background-position: 0 80px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .lane {
        animation: none;
      }
    }
    .drawn-top.on-road {
      top: 12%;
      height: 66%;
      right: 0;
    }

    /* One frame of the app's climate animation. Each fades in for its share of the cycle
       (duration and delay set inline); the keyframes suit the app's four frames. */
    .climate-frame {
      opacity: 0;
      pointer-events: none;
      animation: climate-frame ease-in-out infinite;
    }

    /* Each frame rises over a quarter of the cycle and fades over the next, so neighbouring
       frames cross-fade into one slow, steady wave instead of flickering. */
    @keyframes climate-frame {
      0% {
        opacity: 0;
      }
      25% {
        opacity: 1;
      }
      50% {
        opacity: 0;
      }
      100% {
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .climate-frame {
        animation: none;
      }
      .climate-frame.first {
        opacity: 1;
      }
    }

    .cable {
      position: absolute;
      left: 0;
      /* bottom/width are set inline per-model — see resolveOverlay() in overlays.ts */
      height: auto;
      aspect-ratio: 340 / 232;
      overflow: visible;
      pointer-events: none;
      z-index: 2;
    }
    /* A shade lighter on a dark card, where a near-black cable would vanish. */
    .cable .cable-body {
      stroke: #2b2b2b;
    }
    .cable .cable-plug {
      fill: #2b2b2b;
    }
    .cable .cable-shine {
      stroke: #6a6a6a;
    }
    .cable .cable-flap {
      fill: #1d1d1d;
    }
    .cable .cable-flap-pad {
      fill: #303030;
    }
    .cable .cable-flap-edge {
      fill: none;
      stroke: rgba(0, 0, 0, 0.35);
      stroke-width: 10;
    }
    .cable .cable-socket {
      fill: #0e0e0e;
    }
    .cable .cable-rib {
      fill: none;
      stroke: #555;
      stroke-width: 0.7;
    }
    .cable .cable-rib[stroke-width] {
      stroke-width: 9;
    }
    .light .cable .cable-rib {
      stroke: #3a3a3a;
    }
    .light .cable .cable-body {
      stroke: #141414;
    }
    .light .cable .cable-plug {
      fill: #141414;
    }
    .light .cable .cable-shine {
      stroke: #4d4d4d;
    }

    .header {
      position: absolute;
      left: 13px;
      top: 13px;
      z-index: 3;
      display: block;
      width: auto;
    }
    .vehicle-name {
      font-size: 12px;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.6);
      margin-bottom: 4px;
    }
    .row {
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      justify-content: flex-start;
      width: max-content;
      white-space: nowrap;
    }
    .main-row {
      align-items: flex-start;
      gap: 9px;
      cursor: pointer;
    }
    .main-value {
      font-size: 51px;
      font-weight: 300;
      letter-spacing: -0.07em;
      color: white;
      line-height: 1;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }
    .main-target {
      align-self: flex-end;
      margin-bottom: 6px;
      font-size: 18px;
      font-weight: 300;
      color: rgba(255, 255, 255, 0.6);
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
      cursor: pointer;
    }
    .header.theme-text .main-target {
      color: #5c5c5c;
      text-shadow: none;
    }
    .main-unit {
      font-weight: 300;
      margin-left: -4px;
    }
    .sub-row {
      align-items: center;
      gap: 4px;
      margin-top: 0px;
      cursor: pointer;
    }
    .sub-row ha-icon {
      --mdc-icon-size: 20px;
      color: white;
      flex-shrink: 0;
    }
    .icon-svg {
      width: 18px;
      height: 26px;
      color: white;
      flex-shrink: 0;
    }
    .sub-value {
      font-size: 18px;
      font-weight: 400;
      color: white;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }
    /* The bare-percentage sub-stat (appHeaderStat: "range") has no icon to anchor it,
       so it reads small at the default size — bump it up a bit. */
    .sub-value-plain {
      font-size: 24px;
    }
    .sub-label {
      font-size: 18px;
      font-weight: 300;
      color: rgba(255, 255, 255, 0.5);
    }
    .sub-row-2 {
      font-size: 16px;
      font-weight: 300;
      color: rgba(255, 255, 255, 0.5);
      margin-top: -7px;
      margin-left: 3px;
      cursor: pointer;
    }

    .controls {
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 14px 8px;
      background: var(--volvo-controls-background, var(--volvo-controls-auto, rgba(127, 127, 127, 0.18)));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .ctl {
      position: relative;
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s;
    }
    .ctl .icon-svg-stroke {
      width: 28px;
      height: 28px;
      transition: opacity 0.15s;
    }
    .ctl[disabled] {
      opacity: 0.4;
      cursor: default;
    }
    .ctl:hover {
      background: rgba(127, 127, 127, 0.2);
    }
    /* Filled accent disc for what needs attention, like the Volvo app's Lock button while unlocked (and a remote
       started engine). Climate running only spins its fan. */
    .ctl.on {
      background: var(--volvo-accent-color);
      color: white;
    }
    .ctl.on:hover {
      background: var(--volvo-accent-color);
    }
    .icon-svg-stroke.spin {
      transform-origin: center;
      animation: fanSpin 1.4s linear infinite;
    }
    @keyframes fanSpin {
      to {
        transform: rotate(360deg);
      }
    }
    .ctl.armed {
      background: rgba(255, 170, 0, 0.25);
      color: #ffb020;
    }
    /* Brief spinner confirming a tap actually sent a service call — see withPending(). */
    .ctl.pending {
      pointer-events: none;
    }
    .ctl[disabled] {
      opacity: 0.4;
      cursor: default;
    }
    .ctl .lock-unknown {
      --mdc-icon-size: 26px;
    }
    /* Starting: the spinner stays until the car says climate runs (or the doors are locked), but a tap still turns
       it around. */
    .ctl.pending.starting {
      pointer-events: auto;
    }
    .ctl.pending .icon-svg-stroke {
      opacity: 0.35;
    }
    .ctl.pending::after {
      content: "";
      position: absolute;
      inset: 8px;
      border-radius: 50%;
      border: 2px solid transparent;
      border-top-color: currentColor;
      border-right-color: currentColor;
      opacity: 0.85;
      animation: ctlSpin 0.6s linear infinite;
    }
    @keyframes ctlSpin {
      to {
        transform: rotate(360deg);
      }
    }
    /* "…" while its actions are showing: a plain highlight, since the accent means "needs attention". */
    .ctl.open,
    .ctl.open:hover {
      background: rgba(127, 127, 127, 0.25);
    }
    .confirm-hint {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 9;
      max-width: calc(100% - 32px);
      box-sizing: border-box;
      padding: 10px 18px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      color: #ffb020;
      font-size: 15px;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      pointer-events: none;
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    /* After the second tap: what's being sent, then whether HA took it. */
    .confirm-hint.sending {
      color: #fff;
    }
    .confirm-hint.ok {
      color: #5fd38d;
    }
    .confirm-hint.fail {
      color: #ff7a6b;
    }
    .icon-button.armed {
      outline: 2px solid #ffb020;
      outline-offset: 2px;
    }
    .ctl-more {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
      padding: 12px 8px 16px;
    }
    .chip {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 16px;
      padding: 6px 12px;
      background: transparent;
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      font-size: 13px;
      cursor: pointer;
    }
    .chip.armed {
      border-color: #ffb020;
      color: #ffb020;
    }
    .chip.pending {
      pointer-events: none;
      animation: chipPulse 0.8s ease-in-out infinite;
    }
    @keyframes chipPulse {
      0%,
      100% {
        opacity: 0.55;
      }
      50% {
        opacity: 0.9;
      }
    }
    .tiles {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1px;
      background: var(--divider-color, rgba(127, 127, 127, 0.25));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .tiles.one {
      grid-template-columns: 1fr;
    }
    .tile {
      background: var(--volvo-tile-auto, var(--ha-card-background, var(--card-background-color)));
      padding: 14px 14px 16px;
      cursor: pointer;
      color: var(--primary-text-color);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      min-width: 0;
      border: 0;
      font: inherit;
      text-align: left;
    }
    .tile:focus-visible,
    .ctl:focus-visible,
    .maint-text:focus-visible {
      outline: 2px solid var(--volvo-accent-color);
      outline-offset: -3px;
    }
    .tile:focus-visible,
    .maint-banner:focus-visible,
    .ps-namebox:focus-visible {
      outline: 2px solid var(--volvo-accent-color);
      outline-offset: -2px;
    }
    .tile .icon-svg-stroke {
      width: 26px;
      height: 26px;
    }
    .tile.on .icon-svg-stroke,
    .tile.on .tile-title {
      color: var(--volvo-accent-color);
    }
    .tile-title {
      font-size: 19px;
      margin-top: 18px;
    }
    .tile-sub {
      font-size: 14px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }

    .charge-settings {
      padding: 14px 16px 16px;
      background: var(--ha-card-background, var(--card-background-color));
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .ctl-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 0 6px;
      color: var(--primary-text-color);
    }
    .ctl-row-label {
      font-size: 14px;
    }
    .ctl-row-sub {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    .switch-wrap {
      flex: none;
      display: inline-flex;
      border-radius: 999px;
      --switch-checked-color: var(--volvo-accent-color);
      --switch-checked-button-color: var(--volvo-accent-color);
      --switch-checked-track-color: var(--volvo-accent-color);
    }
    .switch-wrap.armed {
      outline: 2px solid #ffb020;
      outline-offset: 4px;
    }
    .switch-wrap.pending {
      opacity: 0.5;
      pointer-events: none;
    }
    .charge-buttons {
      padding: 10px 0 0;
    }
    .climate-panel .charge-buttons {
      padding-top: 0;
    }
    .ctl-slider-row {
      display: grid;
      grid-template-columns: 84px 1fr 44px;
      align-items: center;
      gap: 10px;
      padding: 6px 0;
      color: var(--primary-text-color);
    }
    .ctl-slider-label {
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .ctl-slider-value {
      font-size: 13px;
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    .ctl-slider {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 4px;
      border-radius: 2px;
      background: var(--divider-color, rgba(127, 127, 127, 0.4));
      outline: none;
    }
    .ctl-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--volvo-accent-color);
      cursor: pointer;
    }
    .ctl-slider::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border: none;
      border-radius: 50%;
      background: var(--volvo-accent-color);
      cursor: pointer;
    }

    .ctl-note {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 2px 0 6px;
      font-size: 13px;
      color: var(--ps-sub, var(--secondary-text-color));
    }
    .ctl-note .timer-sync {
      --mdc-icon-size: 16px;
      flex: none;
    }
    .ctl-note.wait {
      color: var(--volvo-accent-color);
    }
    .ctl-note.bad {
      color: var(--error-color, #db4437);
    }
    .segments {
      display: flex;
      gap: 3px;
      padding: 3px;
      margin-bottom: 8px;
      border-radius: 999px;
      background: rgba(127, 127, 127, 0.18);
    }
    .segments button {
      flex: 1;
      min-width: 0;
      min-height: 34px;
      padding: 0 6px;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .charge-settings .segments {
      color: var(--primary-text-color);
    }
    .segments button.on {
      background: var(--volvo-accent-color);
      color: var(--ps-on-accent, #fff);
    }
    .segments.pending,
    .heat.pending {
      opacity: 0.6;
      pointer-events: none;
    }
    .times-edit {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-height: 28px;
      padding: 0;
      border: 0;
      background: none;
      font-family: inherit;
      cursor: pointer;
    }
    .times-edit ha-icon {
      --mdc-icon-size: 15px;
    }
    .filter-row {
      width: 100%;
      border: 0;
      background: none;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .climate-settings {
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      color: var(--primary-text-color);
    }
    .ps .climate-settings {
      border-top: 0;
      color: inherit;
    }
    .ps .climate-settings .ctl-row {
      color: inherit;
    }
    .stepper {
      display: inline-flex;
      align-items: center;
    }
    .stepper button {
      width: 40px;
      height: 40px;
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 24px;
      cursor: pointer;
    }
    .stepper button:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .stepper-value {
      min-width: 60px;
      font-size: 17px;
      text-align: center;
      font-variant-numeric: tabular-nums;
    }
    .heats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 8px;
      margin: 4px 0 8px;
    }
    .heat {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      min-height: 48px;
      padding: 6px 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 12px;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 13px;
      text-align: left;
      cursor: pointer;
    }
    .ps .heat {
      border-radius: 0;
      border-color: var(--ps-track);
    }
    .heat ha-icon {
      --mdc-icon-size: 20px;
      flex: none;
    }
    .heat.on ha-icon {
      color: var(--volvo-accent-color);
    }
    .heat-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .heat-level {
      font-size: 12px;
      color: var(--ps-sub, var(--secondary-text-color));
    }
    .heat-dots {
      display: flex;
      flex-direction: column-reverse;
      gap: 3px;
    }
    .heat-dots i {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: rgba(127, 127, 127, 0.4);
    }
    .heat-dots i.lit {
      background: var(--volvo-accent-color);
    }

    .climate-timers {
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .climate-timers.in-panel {
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    }
    .climate-timers.in-ps {
      margin-top: 16px;
      padding-top: 12px;
      color: inherit;
      text-align: left;
    }
    .timers-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
    }
    .timers-title {
      font-size: 15px;
      font-weight: 500;
    }
    .timers-next {
      font-size: 13px;
      color: var(--secondary-text-color);
      cursor: pointer;
      margin-top: 2px;
    }
    .timers-add {
      border: 0;
      background: none;
      padding: 4px 0 4px 12px;
      font: inherit;
      font-size: 15px;
      color: var(--volvo-accent-color);
      cursor: pointer;
    }
    .timers-add[disabled] {
      color: var(--secondary-text-color);
      opacity: 0.5;
      cursor: default;
    }
    .timer-time {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 28px;
      line-height: 1.15;
      font-variant-numeric: tabular-nums;
    }
    .timer-sync {
      --mdc-icon-size: 20px;
      color: var(--volvo-accent-color);
    }
    .timer-days-text {
      font-size: 14px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
    .timer-row.off .timer-time,
    .timer-row.off .timer-days-text {
      opacity: 0.45;
    }
    .timer-open {
      flex: 1;
      min-width: 0;
      border: 0;
      padding: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .timer-pending {
      color: var(--volvo-accent-color);
    }
    .climate-timers.in-ps .ctl-row {
      color: inherit;
    }
    .climate-timers.in-ps .timer-days-text,
    .climate-timers.in-ps .timers-next {
      color: var(--ps-sub, var(--secondary-text-color));
    }

    .timer-dialog-back {
      position: absolute;
      inset: 0;
      z-index: 6;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }
    .timer-dialog {
      width: min(100%, 340px);
      max-height: 100%;
      overflow: auto;
      box-sizing: border-box;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      border-radius: 18px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .timer-dialog-title {
      font-size: 17px;
      font-weight: 500;
    }
    .timer-field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 14px;
    }
    .time-pick {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 20px;
    }
    .time-pick select {
      font: inherit;
      font-size: 20px;
      padding: 4px 6px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      background: transparent;
      color: inherit;
      color-scheme: light dark;
    }
    .timer-days {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 6px;
    }
    .timer-day {
      aspect-ratio: 1;
      min-width: 0;
      border-radius: 50%;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      padding: 0;
    }
    .timer-day.on {
      background: var(--volvo-accent-color);
      border-color: var(--volvo-accent-color);
      color: #fff;
    }
    .timer-error {
      font-size: 13px;
      color: var(--error-color, #db4437);
    }
    .timer-btn {
      min-height: 40px;
      border-radius: 20px;
      border: 0;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .timer-btn.primary {
      background: var(--volvo-accent-color);
      color: #fff;
    }
    .timer-btn.danger {
      color: var(--error-color, #db4437);
    }
    .timer-btn.armed {
      outline: 2px solid #ffb020;
    }
    .timer-btn[disabled] {
      opacity: 0.6;
      cursor: default;
    }

    .outside {
      white-space: nowrap;
    }
    .outside .wx {
      /* A box of its own, so its bottom edge is its baseline: HA's ha-svg-icon is vertical-align: middle inside a
         plain inline ha-icon, which on top of the -0.2em left the icon below the numbers. */
      display: inline-flex;
      --mdc-icon-size: 1.15em;
      margin-right: 4px;
      vertical-align: -0.2em;
    }
    .climate-outside {
      font-size: 14px;
      color: var(--secondary-text-color);
      text-align: center;
      margin-bottom: 8px;
    }

    /* Your own readings and buttons. */
    .custom {
      padding: 8px 16px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      font-size: 14px;
    }
    .ps .custom {
      border-top: 0;
      color: var(--ps-text);
    }
    .custom-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 0;
      cursor: pointer;
    }
    .custom-row:focus-visible {
      outline: 2px solid var(--volvo-accent-color);
    }
    .custom-row ha-icon,
    .custom-row ha-state-icon {
      --mdc-icon-size: 20px;
      flex: none;
    }
    .custom-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .custom-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 8px 0;
    }
    .custom-buttons .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: inherit;
    }
    .custom-buttons .chip.armed {
      color: #ffb020;
    }
    .custom-buttons .chip[disabled] {
      opacity: 0.45;
      cursor: default;
    }
    .custom-buttons ha-icon,
    .custom-buttons ha-state-icon {
      --mdc-icon-size: 18px;
    }

    .address {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 16px 16px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      cursor: pointer;
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .address .icon-svg-stroke {
      width: 26px;
      height: 26px;
      flex: none;
    }
    .address > ha-icon {
      --mdc-icon-size: 26px;
      flex: none;
    }
    .address-title {
      font-size: 17px;
    }
    .address-sub {
      font-size: 14px;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }

    .top-chips {
      position: absolute;
      top: 13px;
      right: 13px;
      z-index: 3;
      max-width: 55%;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 6px;
    }
    .info-chip {
      display: flex;
      align-items: center;
      gap: 5px;
      max-width: 100%;
      padding: 5px 10px 5px 7px;
      border: none;
      border-radius: 14px;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      font-family: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .info-chip ha-icon {
      --mdc-icon-size: 16px;
      flex-shrink: 0;
      color: var(--volvo-accent-color, #fb6608);
    }
    .offline-row {
      display: flex;
      align-items: center;
      gap: 5px;
      margin-top: 6px;
      margin-left: 3px;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.6);
      cursor: pointer;
    }
    /* Light mode: light chips with darker amber, instead of dark pills that turn muddy grey on a pale card. */
    .light .warning-chip,
    .light .info-chip {
      background: rgba(255, 255, 255, 0.82);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    }
    .light .warning-chip {
      color: #9a5800;
    }
    .light .info-chip {
      color: #141414;
    }
    .theme-text .offline-row {
      color: var(--secondary-text-color);
    }
    .offline-row ha-icon {
      --mdc-icon-size: 16px;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
    .maint-banner {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-right: 12px;
      border-left: 4px solid var(--volvo-accent-color);
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      background: var(--volvo-tile-auto, var(--ha-card-background, var(--card-background-color)));
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
    }
    .maint-text {
      flex: 1;
      min-width: 0;
      padding: 12px 0 12px 16px;
      border: 0;
      background: none;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .maint-title {
      font-size: 15px;
      color: var(--primary-text-color);
    }
    .maint-sub {
      font-size: 13px;
      margin-top: 2px;
      color: var(--secondary-text-color);
    }
    .maint-close {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: rgba(127, 127, 127, 0.25);
      color: var(--primary-text-color);
      cursor: pointer;
    }
    .maint-close svg {
      width: 14px;
      height: 14px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2.2;
      stroke-linecap: round;
    }
    .warning-chip {
      display: flex;
      align-items: center;
      gap: 5px;
      max-width: 100%;
      padding: 5px 10px 5px 7px;
      border: none;
      border-radius: 14px;
      background: rgba(0, 0, 0, 0.55);
      color: #ffb020;
      font-family: inherit;
      font-size: 13px;
      cursor: pointer;
    }
    .warning-chip ha-icon {
      --mdc-icon-size: 16px;
      flex-shrink: 0;
    }
    .warning-chip span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .warning-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
      padding: 10px 8px;
    }
    .chip.warning ha-icon {
      --mdc-icon-size: 16px;
      flex-shrink: 0;
    }
    .chip.warning {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border-color: #ffb020;
      color: #ffb020;
    }

    .status-right {
      position: absolute;
      right: 16px;
      bottom: 19px;
      z-index: 3;
      font-size: 15px;
      font-weight: 300;
      color: #aaa;
      cursor: pointer;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }

    .status {
      position: absolute;
      left: 13px;
      bottom: 13px;
      z-index: 3;
      cursor: pointer;
      font-size: 24px;
      font-weight: 300;
      color: #aaa;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }

    /* What's open, on a small line above the lock or charge status (not a warning unless left open). */
    .status-open {
      font-size: 15px;
      margin-bottom: 2px;
    }
    /* Room for the time left at the bottom right. The text shrinks to stay on one line under the cable: "Charging ·
       AC 11.0 kW" is as long as it gets. */
    .status.beside-time {
      max-width: calc(100% - 130px);
      max-width: calc(100% - 30cqw - 16px);
    }
    .status.with-power {
      font-size: clamp(15px, 5.3cqw, 24px);
    }
    .status.with-power .status-open {
      font-size: clamp(13px, 4cqw, 15px);
    }
    /* Two lines in the strip under the cable, so the small one doesn't sit on it. */
    .status.under-cable {
      bottom: 7px;
      font-size: clamp(14px, 5cqw, 20px);
      line-height: 1.1;
    }
    .status.under-cable .status-open {
      font-size: clamp(11px, 3.4cqw, 14px);
      margin-bottom: 0;
    }
    /* On a narrow card, "electric" after the range would run into the charge port. */
    @container (max-width: 330px) {
      .sub-label {
        display: none;
      }
    }
    .status.beside-time + .status-right {
      font-size: clamp(12px, 4cqw, 15px);
    }
    /* The overhead car stands on the right, and an open door swings out to about the middle of the card: keep the
       text to its left, wrapping onto a second line rather than running under the car. */
    .status.beside-car {
      max-width: 44%;
    }
    /* The status and the power, with a dot between them. The dot sits in a gutter in front of the power; the line starts
       a gutter further left and clips it, so when the power wraps onto its own line the dot goes instead of leading it. */
    .status-line {
      display: flex;
      flex-wrap: wrap;
      margin-left: -0.75em;
      clip-path: inset(-20px -20px -20px 0.72em);
    }
    .status-line > span {
      position: relative;
      padding-left: 0.75em;
    }
    .status-line > .power::before {
      content: "·";
      position: absolute;
      left: 0.27em;
    }
    .status.beside-car .status-line > span,
    .status.beside-time .status-line > span {
      white-space: nowrap;
    }

    /* No photo, or light theme: fall back to plain black/dark-grey text
       instead of white (white-on-photo only reads well against the dark
       image background; white-on-nothing or white-on-light doesn't). */
    .header.theme-text .vehicle-name {
      color: #5c5c5c;
    }
    .header.theme-text .main-value {
      color: #141414;
      text-shadow: none;
    }
    .header.theme-text .sub-row ha-icon,
    .header.theme-text .icon-svg,
    .header.theme-text .sub-value {
      color: #141414;
      text-shadow: none;
    }
    .header.theme-text .sub-label,
    .header.theme-text .sub-row-2 {
      color: #5c5c5c;
    }
    .status.theme-text,
    .status-right.theme-text {
      color: #5c5c5c;
      text-shadow: none;
    }

    .volvo-card.clickable {
      cursor: pointer;
    }

    .actions-backdrop {
      position: absolute;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .actions-panel {
      display: flex;
      flex-direction: row;
      gap: 16px;
    }
    .icon-button {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 84px;
      height: 84px;
      border: none;
      border-radius: 20px;
      background: var(--card-background-color, var(--ha-card-background, white));
      color: var(--primary-text-color);
      font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }
    .icon-button[disabled] {
      opacity: 0.6;
      cursor: default;
    }
    .icon-button .icon-svg-stroke {
      width: 28px;
      height: 28px;
    }
    .icon-button.light {
      color: #141414;
    }
    .icon-button.light .icon-svg-stroke {
      color: #141414;
    }
    .icon-button.dark {
      color: white;
    }
    .icon-button.dark .icon-svg-stroke {
      color: white;
    }
    .icon-button.light.active {
      background: #141414;
      color: white;
    }
    .icon-button.light.active .icon-svg-stroke {
      color: white;
    }
    .icon-button.dark.active {
      background: white;
      color: #0d0f10;
    }
    .icon-button.dark.active .icon-svg-stroke {
      color: #0d0f10;
    }
  `];
}

declare global {
  interface HTMLElementTagNameMap {
    "volvo-car-card": VolvoCarCard;
  }
  interface Window {
    customCards?: { type: string; name: string; description: string; preview?: boolean }[];
  }
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "volvo-car-card",
  name: "Volvo Car Card",
  description: "A card for Volvo and Polestar cars (ICE, PHEV, BEV) in the style of their apps.",
  preview: true,
});
