import { LitElement, html, nothing, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { HomeAssistant, VolvoCardConfig, VolvoCardEntities, VolvoCardOverlay, VolvoCustomItem } from "./types";
import { entitiesFromDevice } from "./device";
import { resolveOverlay } from "./overlays";
import { COMPACT_LOW_BATTERY, CompactTapAction } from "./compact";
import { ACTIONS, ENTITY_GROUPS, HIDEABLE, OPEN_WARN_MINUTES, customItems, isHidden } from "./options";

/** Integrations whose cars the card sets itself up from (`device:`). */
const INTEGRATIONS = ["volvo_au", "polestar", "volvo"];

/** The editor's flat form: what ha-form edits, turned back into the card's own config by toConfig. */
interface FormData {
  device?: string;
  name?: string;
  layout?: "default" | "polestar" | "compact";
  tap_action?: CompactTapAction;
  header?: "app" | "classic";
  appHeaderStat?: "battery" | "range";
  controls?: boolean;
  show_actions?: boolean;
  show_climate_timers?: boolean;
  locale?: string;
  background_mode?: BackgroundMode;
  background_light?: string | RGB;
  background_dark?: string | RGB;
  accent_mode?: AccentMode;
  accentColor?: string | RGB;
  font_mode?: FontMode;
  fontFamily?: string;
  square_corners?: boolean;
  view_parked?: string;
  view_plugged_in?: string;
  view_driving?: string;
  view_climate?: string;
  climate_effect?: "auto" | "heating" | "cooling";
  show_openings?: boolean;
  fallback?: string;
  charge_time?: "both" | "left" | "done" | "none";
  show_power?: boolean;
  open_warn_minutes?: number;
  low_battery_warning?: number;
  custom_buttons?: string[];
  custom_readings?: string[];
  warnings?: string[];
  climate_timers?: string[];
  fuel_tank_capacity_l?: number;
  cable_custom?: boolean;
  /** `shown_<group>`, `entity_<setting>`, `cable_<setting>` and `custom_buttons_name_<n>` and the like. */
  [key: string]: unknown;
}

type RGB = [number, number, number];
type BackgroundMode = "theme" | "car" | "custom" | "css";
type AccentMode = "auto" | "car" | "custom" | "css";

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function toRgb(hex: string | undefined): RGB | undefined {
  const m = HEX.exec(hex ?? "");
  if (!m) return undefined;
  const full = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)) as RGB;
}

/** A colour from the form: the picker gives [r, g, b], the text field any CSS. */
function toCss(value: unknown): string | undefined {
  if (Array.isArray(value)) return `#${value.map((n) => Number(n).toString(16).padStart(2, "0")).join("")}`;
  return typeof value === "string" && value ? value : undefined;
}

/** The cable's sliders: [setting, label, min, max, step, unit]. Lengths are a share of the card's width. */
const CABLE: [keyof VolvoCardOverlay, string, number, number, number, string][] = [
  ["cable_bottom", "Cable height", 0, 50, 0.1, "%"],
  ["cable_width", "Cable length", 30, 90, 0.1, "%"],
  ["port_x", "Plug left or right", -80, 80, 1, ""],
  ["port_y", "Plug up or down", -80, 80, 1, ""],
  ["port_angle", "Plug angle", -90, 90, 1, "°"],
  ["port_tilt", "Flap angle", -90, 90, 1, "°"],
  ["flap_x", "Flap left or right", -80, 80, 1, ""],
  ["flap_y", "Flap up or down", -80, 80, 1, ""],
  ["back_scale", "Car size from behind", 0.5, 1.5, 0.01, "×"],
];

/** What `low_battery_warning` is when it isn't set. */
const lowDefault = (layout: VolvoCardConfig["layout"]) => (layout === "compact" ? COMPACT_LOW_BATTERY : 0);

/** An overlay value as its slider's number. Older settings in px are for a 340 px card. */
function sliderValue(value: string | number | undefined): number | undefined {
  if (typeof value === "number") return value;
  const m = /^(-?[\d.]+)\s*(px|%)$/.exec(value ?? "");
  if (!m) return undefined;
  return Math.round((m[2] === "px" ? (Number(m[1]) / 340) * 100 : Number(m[1])) * 10) / 10;
}

/** The groups of tick boxes for what's shown, with their options. */
const SHOWN: [string, string, Record<string, string>][] = [
  ["buttons", "Button bar", HIDEABLE.buttons],
  ["actions", "Commands", ACTIONS as Record<string, string>],
  ["tiles", "Tiles", HIDEABLE.tiles],
  ["picture", "On the picture", HIDEABLE.picture],
  ["below", "Below the tiles", HIDEABLE.below],
];

const LABELS: Record<string, string> = {
  device: "Car",
  name: "Name",
  layout: "Layout",
  tap_action: "Tap",
  header: "Header",
  appHeaderStat: "Big number",
  controls: "Button bar and tiles",
  show_actions: "Tap the picture for actions",
  show_climate_timers: "Climate timers",
  locale: "Language for plurals (e.g. en-GB)",
  background_mode: "Card background",
  charge_time: "Charging time",
  show_power: "Charging power",
  open_warn_minutes: "Warn when something is left open for",
  low_battery_warning: "Warn when unplugged at or below (0 for never)",
  custom_buttons: "Your buttons",
  custom_readings: "Your readings",
  warnings: "Warnings",
  climate_timers: "Climate timer switches",
  fuel_tank_capacity_l: "Fuel tank size",
  cable_custom: "Adjust the charging cable",
  model: "Model",
  ...Object.fromEntries(SHOWN.map(([group, title]) => [`shown_${group}`, title])),
  ...Object.fromEntries(ENTITY_GROUPS.flatMap((g) => g.roles.map(([role, name]) => [`entity_${role}`, name]))),
  ...Object.fromEntries(CABLE.map(([key, name]) => [`cable_${key}`, name])),
  background_light: "Light mode colour",
  background_dark: "Dark mode colour",
  accent_mode: "Accent colour",
  accentColor: "Accent",
  font_mode: "Font",
  fontFamily: "Font (CSS font-family)",
  square_corners: "Square card corners",
  view_parked: "Parked",
  view_plugged_in: "Plugged in",
  view_driving: "Driving",
  view_climate: "Climate running",
  climate_effect: "Climate animation",
  show_openings: "Show open doors and windows on the overhead view",
  fallback: "Fallback picture URL",
};

type FontMode = "default" | "polestar" | "custom";
/** The "Polestar Unica" choice. The font is licensed, so only its name is here: a dashboard resource provides it. */
const POLESTAR_FONT = "'Polestar Unica', 'Hedvig Letters Sans', sans-serif";

const HELPERS: Record<string, string> = {
  climate_effect: "Automatic follows what the car is doing.",
  shown_actions: "Unticked commands are gone from the … menu and from the Polestar layout's pages.",
  open_warn_minutes: "Doors, the boot and the bonnet warn at once while the car is locked.",
  custom_buttons: "Buttons, scripts, scenes and switches ask for a second tap. Anything else, such as a select, opens.",
  custom_readings: "Tap one on the card for its history.",
  warnings: "Leave empty for the car's own.",
  climate_timers: "Leave empty for the car's own.",
  cable_custom: "For a car whose cable doesn't meet the charge port. Shows on the card while the car is plugged in.",
  model: "Leave empty for the car's own. It picks the cable's place and the accent colour.",
  layout: "Polestar app: big charge and range, the car from above, and four tiles that each open a page. Compact: one short card with the level, range and what the car is doing, and no controls.",
  tap_action: "What a tap on the card does. Opens the battery's history when not set.",
  background_mode: "Paint colour works it out from the car's paint (Volvo C3 only). CSS takes anything else, such as a gradient.",
  font_mode: "Polestar Unica isn't included: add your own copy as a dashboard resource, or the card shows Hedvig.",
  accent_mode: "Automatic is the Volvo app's orange, or Polestar orange on a Polestar. Paint colour needs Volvo C3.",
  view_climate: "\"app\" plays the Volvo app's heating and cooling animation (Volvo C3 only).",
  show_climate_timers: "The car's climate timers, with an editor, in the Climate tile's panel (Polestar layout: the Climate page). Needs the Climate timers option of Volvo C3 or Polestar C3.",
  show_openings: "Volvo C3 builds it from the car's own layers; on a Polestar 2 the card draws what's open in orange. Off keeps the usual picture.",
  fallback: "Shown when the car's own pictures can't be loaded.",
};

/** The visual editor: every setting but the wording (`labels`) and a few picture links, as a form. Those stay in YAML,
 *  and the editor keeps any of it that's already there. */
@customElement("volvo-car-card-editor")
export class VolvoCarCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private config?: VolvoCardConfig;
  /** Choices the config can't hold by themselves ("Custom" with no colour yet, the cable's sliders not moved yet).
   *  Without them the choice would snap back before its fields could show. */
  @state() private picked: { background?: BackgroundMode; accent?: AccentMode; cable?: boolean; font?: FontMode } = {};

  public setConfig(config: VolvoCardConfig): void {
    // Home Assistant hands back what this editor just sent. Anything else (undo, the YAML editor) starts over.
    if (JSON.stringify(config) !== JSON.stringify(this.config)) this.picked = {};
    this.config = config;
  }

  /** `device:` may be an entity of the car (lock.xc40_lock) or the device id; the device picker wants the id. */
  private deviceId(device?: string): string | undefined {
    if (!device) return undefined;
    if (device.includes(".")) return this.hass?.entities?.[device]?.device_id ?? undefined;
    return device;
  }

  /** The picture names the car's Car images sensor offers, for the view pickers. */
  private pictureNames(deviceId?: string): string[] {
    return Object.entries(this.pictures(deviceId))
      // The overhead view's separate layers (doors, windows) aren't pictures of their own.
      .filter(([k, v]) => typeof v === "string" && /^https?:\/\//.test(v) && !k.startsWith("top_view_component_"))
      .map(([k]) => k)
      .sort();
  }

  /** What the card finds by itself from the car's device. */
  private found(c: VolvoCardConfig): VolvoCardEntities {
    return this.hass && c.device ? entitiesFromDevice(this.hass, c.device).entities : {};
  }

  /** The commands to list: those the car has, or all of them until there's a car. */
  private shownOptions(group: string, all: Record<string, string>, c: VolvoCardConfig): [string, string][] {
    const options = Object.entries(all);
    if (group === "tiles" && c.layout !== "polestar") return options.filter(([k]) => k === "tile_charge" || k === "tile_climate");
    if (group === "below" && c.layout === "polestar") return options.filter(([k]) => k !== "address");
    if (group !== "actions") return options;
    const has = { ...this.found(c), ...(c.entities ?? {}) } as Record<string, unknown>;
    const own = options.filter(([k]) => has[k]);
    return own.length ? own : options;
  }

  /** The attributes of the car's Car images sensor: picture names and their links. */
  private pictures(deviceId?: string): Record<string, unknown> {
    if (!deviceId || !this.hass) return {};
    const sensor = Object.values(this.hass.entities ?? {}).find(
      (x) => x.device_id === deviceId && x.translation_key === "car_images" && x.entity_id.startsWith("sensor."),
    );
    return sensor ? this.hass.states[sensor.entity_id]?.attributes ?? {} : {};
  }

  /** The link of the car's own picture from behind, which decides the overlay's defaults (see resolveOverlay). */
  private backPicture(c: VolvoCardConfig): string | undefined {
    if (c.images?.exterior_back) return undefined;
    const url = this.pictures(this.deviceId(c.device))[c.images?.views?.plugged_in ?? "exterior_back"];
    return typeof url === "string" ? url : undefined;
  }

  private carModel(c: VolvoCardConfig): string | undefined {
    const id = this.deviceId(c.device);
    return c.model || (id ? this.hass?.devices?.[id]?.model ?? undefined : undefined)?.replace(/\s*\(\d{4}\)\s*$/, "");
  }

  private extraForm(c: VolvoCardConfig): FormData {
    const out: FormData = {
      charge_time: c.charge_time ?? "both",
      show_power: c.show_power ?? true,
      open_warn_minutes: c.open_warn_minutes ?? OPEN_WARN_MINUTES,
      low_battery_warning: c.low_battery_warning ?? lowDefault(c.layout),
      warnings: c.entities?.warnings ?? [],
      climate_timers: c.entities?.climate_timers ?? [],
      fuel_tank_capacity_l: c.entities?.fuel_tank_capacity_l,
      model: c.model,
      cable_custom: this.picked.cable ?? !!Object.keys(c.overlay ?? {}).length,
    };
    for (const [group, , all] of SHOWN) {
      out[`shown_${group}`] = this.shownOptions(group, all, c).map(([k]) => k).filter((k) => !isHidden(c, k));
    }
    for (const list of ["custom_buttons", "custom_readings"] as const) {
      const items = customItems(c[list]);
      out[list] = items.map((x) => x.entity);
      items.forEach((x, i) => {
        out[`${list}_name_${i}`] = x.name;
        out[`${list}_icon_${i}`] = x.icon;
      });
    }
    for (const g of ENTITY_GROUPS) for (const [role] of g.roles) out[`entity_${role}`] = c.entities?.[role] || undefined;
    const overlay = resolveOverlay(this.carModel(c), c.overlay, this.backPicture(c));
    for (const [key] of CABLE) out[`cable_${key}`] = sliderValue(overlay[key]);
    return out;
  }

  private toForm(c: VolvoCardConfig): FormData {
    const bg = c.background;
    const views = c.images?.views ?? {};
    const plain = (v: string | undefined) => v === undefined || HEX.test(v);
    const light = typeof bg === "object" ? bg.light : bg === "car" ? undefined : bg;
    const dark = typeof bg === "object" ? bg.dark : bg === "car" ? undefined : bg;
    const backgroundMode: BackgroundMode =
      this.picked.background ?? (!bg ? "theme" : bg === "car" ? "car" : plain(light) && plain(dark) ? "custom" : "css");
    const accent = c.accentColor === "car" ? undefined : c.accentColor;
    const accentMode: AccentMode =
      this.picked.accent ?? (!c.accentColor ? "auto" : c.accentColor === "car" ? "car" : plain(accent) ? "custom" : "css");
    return {
      ...this.extraForm(c),
      device: this.deviceId(c.device),
      name: c.name,
      layout: c.layout === "polestar" || c.layout === "compact" ? c.layout : "default",
      tap_action: c.tap_action,
      header: c.header ?? "classic",
      appHeaderStat: c.appHeaderStat ?? "battery",
      controls: c.controls ?? false,
      show_actions: c.show_actions ?? true,
      show_climate_timers: c.show_climate_timers ?? true,
      locale: c.locale,
      background_mode: backgroundMode,
      background_light: backgroundMode === "custom" ? toRgb(light) : light,
      background_dark: backgroundMode === "custom" ? toRgb(dark) : dark,
      accent_mode: accentMode,
      accentColor: accentMode === "custom" ? toRgb(accent) : accent,
      font_mode: this.picked.font ?? (!c.fontFamily ? "default" : c.fontFamily === POLESTAR_FONT ? "polestar" : "custom"),
      fontFamily: c.fontFamily,
      square_corners: c.square_corners ?? true,
      view_parked: views.parked,
      view_plugged_in: views.plugged_in,
      view_driving: views.driving,
      view_climate: views.climate,
      climate_effect: c.images?.climate_effect ?? "auto",
      show_openings: c.images?.show_openings ?? true,
      fallback: c.images?.fallback,
    };
  }

  /** The form back into card config, on top of the existing config so YAML-only settings survive. Settings left
   *  at their defaults are dropped rather than written out. */
  private toConfig(d: FormData): VolvoCardConfig {
    const old = this.config ?? { type: "custom:volvo-car-card" };
    const c: VolvoCardConfig = { ...old };
    const set = <K extends keyof VolvoCardConfig>(key: K, value: VolvoCardConfig[K] | undefined | "") => {
      if (value === undefined || value === "") delete c[key];
      else c[key] = value as VolvoCardConfig[K];
    };
    // Keep `device:` as written (an entity id is fine) unless a different car was picked.
    // One the registry doesn't have (its integration is off or still loading) shows as empty, so keep that too.
    const oldId = this.deviceId(old.device);
    set("device", (d.device ?? "") === (oldId ?? "") ? old.device : d.device);
    set("name", d.name);
    set("layout", d.layout === "polestar" || d.layout === "compact" ? d.layout : undefined);
    if (d.layout === "compact") set("tap_action", d.tap_action);
    set("header", d.header === "classic" ? undefined : d.header);
    set("appHeaderStat", d.header === "app" && d.appHeaderStat === "range" ? "range" : undefined);
    set("controls", d.controls ? true : undefined);
    set("show_actions", d.show_actions === false ? false : undefined);
    set("show_climate_timers", d.show_climate_timers === false ? false : undefined);
    set("locale", d.locale);
    const [light, dark] = [toCss(d.background_light), toCss(d.background_dark)];
    set(
      "background",
      d.background_mode === "car"
        ? "car"
        : (d.background_mode === "custom" || d.background_mode === "css") && (light || dark)
          ? { ...(dark ? { dark } : {}), ...(light ? { light } : {}) }
          : undefined,
    );
    set(
      "accentColor",
      d.accent_mode === "car" ? "car" : d.accent_mode === "custom" || d.accent_mode === "css" ? toCss(d.accentColor) : undefined,
    );
    set("fontFamily", d.font_mode === "default" ? undefined : d.font_mode === "polestar" ? POLESTAR_FONT : d.fontFamily);
    set("square_corners", d.square_corners === false ? false : undefined);

    const images = { ...(old.images ?? {}) };
    const views: Record<string, string> = { ...(images.views ?? {}) };
    for (const [key, value] of [
      ["parked", d.view_parked],
      ["plugged_in", d.view_plugged_in],
      ["driving", d.view_driving],
      ["climate", d.view_climate],
    ] as const) {
      if (value) views[key] = value;
      else delete views[key];
    }
    if (Object.keys(views).length) images.views = views;
    else delete images.views;
    if (d.climate_effect === "heating" || d.climate_effect === "cooling") images.climate_effect = d.climate_effect;
    else delete images.climate_effect;
    if (d.show_openings === false) images.show_openings = false;
    else delete images.show_openings;
    if (d.fallback) images.fallback = d.fallback;
    else delete images.fallback;
    if (Object.keys(images).length) c.images = images;
    else delete c.images;
    this.extraConfig(d, old, c, set);
    return c;
  }

  private extraConfig(
    d: FormData,
    old: VolvoCardConfig,
    c: VolvoCardConfig,
    set: <K extends keyof VolvoCardConfig>(key: K, value: VolvoCardConfig[K] | undefined | "") => void,
  ): void {
    set("charge_time", d.charge_time === "both" ? undefined : d.charge_time);
    set("show_power", d.show_power === false ? false : undefined);
    set("open_warn_minutes", d.open_warn_minutes === OPEN_WARN_MINUTES ? undefined : d.open_warn_minutes);
    // The default depends on the layout, so an untouched slider keeps the setting (or its absence) when that changes.
    if (d.low_battery_warning !== (old.low_battery_warning ?? lowDefault(old.layout))) {
      set("low_battery_warning", d.low_battery_warning === lowDefault(c.layout) ? undefined : d.low_battery_warning);
    }
    set("model", d.model as string | undefined);

    // Only what was on offer can have been unticked; anything else in `hide:` stays.
    const offered = SHOWN.flatMap(([group, , all]) => this.shownOptions(group, all, old).map(([k]) => [group, k]));
    const names = offered.map(([, k]) => k);
    const hide = [
      ...(old.hide ?? []).filter((k) => !names.includes(k)),
      ...offered.filter(([group, k]) => !((d[`shown_${group}`] as string[] | undefined) ?? []).includes(k)).map(([, k]) => k),
    ];
    set("hide", hide.length ? hide : undefined);

    for (const list of ["custom_buttons", "custom_readings"] as const) {
      const before = customItems(old[list]);
      const ids = (d[list] ?? []).filter(Boolean);
      // The name and icon fields are numbered by the list as it was, so they only apply while it hasn't changed.
      const same = ids.length === before.length && ids.every((id, i) => id === before[i].entity);
      const items = ids.map((entity, i): VolvoCustomItem => {
        const from = same
          ? { name: d[`${list}_name_${i}`] as string, icon: d[`${list}_icon_${i}`] as string }
          : before.find((x) => x.entity === entity);
        return { entity, ...(from?.name ? { name: from.name } : {}), ...(from?.icon ? { icon: from.icon } : {}) };
      });
      set(list, items.length ? items : undefined);
    }

    const entities = { ...(old.entities ?? {}) } as Record<string, unknown>;
    const put = (key: string, value: unknown) => {
      const empty = !value || (Array.isArray(value) && !value.length);
      const was = entities[key];
      // An empty setting in YAML ("" or []) turns that sensor off; a blank picker leaves it so.
      if (!empty) entities[key] = value;
      else if (!(was === "" || (Array.isArray(was) && !was.length))) delete entities[key];
    };
    for (const g of ENTITY_GROUPS) for (const [role] of g.roles) put(role, d[`entity_${role}`]);
    put("warnings", d.warnings);
    put("climate_timers", d.climate_timers);
    put("fuel_tank_capacity_l", d.fuel_tank_capacity_l);
    // Without a car the card needs `entities`, even while it's still empty.
    if (Object.keys(entities).length || !c.device) c.entities = entities as VolvoCardEntities;
    else delete c.entities;

    const overlay = { ...(old.overlay ?? {}) } as Record<string, unknown>;
    if (d.cable_custom) {
      const preset = resolveOverlay(this.carModel(c), undefined, this.backPicture(c));
      const before = resolveOverlay(this.carModel(old), old.overlay, this.backPicture(old));
      for (const [key, , , , , unit] of CABLE) {
        const value = d[`cable_${key}`] as number | undefined;
        if (value === undefined || value === sliderValue(before[key])) continue;
        if (value === sliderValue(preset[key])) delete overlay[key];
        else overlay[key] = unit === "%" ? `${value}%` : value;
      }
    }
    if (d.cable_custom && Object.keys(overlay).length) c.overlay = overlay as VolvoCardOverlay;
    else delete c.overlay;
  }

  private schema(d: FormData): unknown[] {
    const compact = d.layout === "compact";
    const c = this.config!;
    const pictures = this.pictureNames(d.device);
    const picker = (extra: { value: string; label: string }[] = []) => ({
      select: {
        mode: "dropdown",
        custom_value: true,
        options: [...extra, ...pictures.map((p) => ({ value: p, label: p }))],
      },
    });
    const select = (options: [string, string][]) => ({
      select: { mode: "dropdown", options: options.map(([value, label]) => ({ value, label })) },
    });
    const section = (title: string, icon: string, schema: unknown[]) => ({ type: "expandable", name: "", title, icon, schema });
    const grid = (schema: unknown[]) => ({ type: "grid", name: "", schema });
    const colour = (mode: unknown) => (mode === "custom" ? { color_rgb: {} } : { text: {} });
    const own = (list: "custom_buttons" | "custom_readings", filter: object) => [
      { name: list, selector: { entity: { multiple: true, reorder: true, ...filter } } },
      ...(d[list] ?? []).map((_, i) =>
        grid([
          { name: `${list}_name_${i}`, selector: { text: {} } },
          { name: `${list}_icon_${i}`, selector: { icon: {} } },
        ]),
      ),
    ];
    return [
      {
        name: "device",
        selector: { device: { filter: INTEGRATIONS.map((integration) => ({ integration })) } },
      },
      { name: "name", selector: { text: {} } },
      { name: "layout", selector: select([["default", "Volvo app"], ["polestar", "Polestar app"], ["compact", "Compact"]]) },
      ...(compact ? [{ name: "tap_action", selector: { ui_action: { actions: ["more-info", "navigate", "url", "none"] } } }] : []),
      // The other layouts have their own header and no button bar, so these only apply to the Volvo one.
      ...(d.layout === "polestar" || compact ? [] : [
      {
        type: "grid",
        name: "",
        schema: [
          { name: "header", selector: select([["app", "App"], ["classic", "Classic"]]) },
          ...(d.header === "app"
            ? [{ name: "appHeaderStat", selector: select([["battery", "Battery %"], ["range", "Range"]]) }]
            : []),
        ],
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "controls", selector: { boolean: {} } },
          { name: "show_actions", selector: { boolean: {} } },
        ],
      },
      ]),
      section(
        "What's shown",
        "mdi:eye",
        [
          // The Volvo layout's buttons and tiles come with the button bar; the Polestar one has no button bar.
          ...SHOWN.filter(
            ([group]) =>
              (!compact || group === "picture") &&
              (group !== "buttons" || (d.layout !== "polestar" && d.controls)) &&
              (group !== "tiles" || d.layout === "polestar" || d.controls) &&
              (group !== "actions" || d.layout === "polestar" || d.controls),
          ).map(([group, , all]) => ({
            name: `shown_${group}`,
            selector: {
              select: {
                multiple: true,
                mode: "list",
                options: this.shownOptions(group, all, c).map(([value, label]) => ({ value, label })),
              },
            },
          })),
          ...(compact ? [] : [{ name: "show_climate_timers", selector: { boolean: {} } }]),
        ],
      ),
      section("Charging and alerts", "mdi:ev-station", [
        {
          name: "charge_time",
          selector: select([
            ["both", "Time left and finish time"],
            ["left", "Time left"],
            ["done", "Finish time"],
            ["none", "Neither"],
          ]),
        },
        ...(compact ? [] : [{ name: "show_power", selector: { boolean: {} } }]),
        {
          name: "open_warn_minutes",
          selector: { number: { min: 0, max: 120, step: 1, mode: "slider", unit_of_measurement: "min" } },
        },
        {
          name: "low_battery_warning",
          selector: { number: { min: 0, max: 80, step: 5, mode: "slider", unit_of_measurement: "%" } },
        },
      ]),
      ...(compact ? [] : [section("Your own buttons and readings", "mdi:plus-box-multiple", [
        ...own("custom_buttons", {
          filter: {
            domain: [
              "button", "input_button", "script", "scene", "automation", "switch", "input_boolean", "light", "fan",
              "select", "input_select", "number", "input_number", "cover", "climate",
            ],
          },
        }),
        ...own("custom_readings", {}),
      ])]),
      {
        type: "expandable",
        name: "",
        title: "Look",
        icon: "mdi:palette",
        schema: [
          {
            name: "background_mode",
            selector: select([["theme", "Theme default"], ["car", "Paint colour"], ["custom", "Custom"], ["css", "CSS"]]),
          },
          ...(d.background_mode === "custom" || d.background_mode === "css"
            ? [
                {
                  type: "grid",
                  name: "",
                  schema: [
                    { name: "background_light", selector: colour(d.background_mode) },
                    { name: "background_dark", selector: colour(d.background_mode) },
                  ],
                },
              ]
            : []),
          { name: "accent_mode", selector: select([["auto", "Automatic"], ["car", "Paint colour"], ["custom", "Custom"], ["css", "CSS"]]) },
          ...(d.accent_mode === "custom" || d.accent_mode === "css" ? [{ name: "accentColor", selector: colour(d.accent_mode) }] : []),
          { name: "font_mode", selector: select([["default", "Default (Volvo Novum or Hedvig)"], ["polestar", "Polestar Unica"], ["custom", "Custom"]]) },
          ...(d.font_mode === "custom" ? [{ name: "fontFamily", selector: { text: {} } }] : []),
          ...(d.layout === "polestar" ? [{ name: "square_corners", selector: { boolean: {} } }] : []),
          { name: "locale", selector: { text: {} } },
        ],
      },
      {
        type: "expandable",
        name: "",
        title: "Pictures",
        icon: "mdi:car-side",
        schema: [
          // The compact layout picks its own picture for each state.
          ...(compact
            ? []
            : [
                { name: "view_parked", selector: picker() },
                { name: "view_plugged_in", selector: picker() },
                { name: "view_driving", selector: picker() },
                { name: "view_climate", selector: picker([{ value: "app", label: "app (Volvo app animation)" }]) },
              ]),
          // Only the app's animation has a heating and a cooling version.
          ...(d.view_climate === "app" && !compact
            ? [{ name: "climate_effect", selector: select([["auto", "Automatic"], ["heating", "Heating"], ["cooling", "Cooling"]]) }]
            : []),
          { name: "show_openings", selector: { boolean: {} } },
          { name: "fallback", selector: { text: {} } },
          { name: "model", selector: { text: {} } },
          ...(compact ? [] : [{ name: "cable_custom", selector: { boolean: {} } }]),
          ...(d.cable_custom && !compact
            ? CABLE.map(([key, , min, max, step, unit]) => ({
                name: `cable_${key}`,
                selector: { number: { min, max, step, mode: "slider", ...(unit ? { unit_of_measurement: unit } : {}) } },
              }))
            : []),
        ],
      },
      section("Entities", "mdi:format-list-bulleted", [
        ...ENTITY_GROUPS.map((g) =>
          section(g.title, g.icon, [
            ...g.roles.map(([role, , domain]) => ({ name: `entity_${role}`, selector: { entity: { filter: { domain } } } })),
            ...(g.title === "Fuel and engine"
              ? [{ name: "fuel_tank_capacity_l", selector: { number: { min: 0, max: 150, step: 1, mode: "box", unit_of_measurement: "L" } } }]
              : []),
            ...(g.title === "Climate and air"
              ? [{ name: "climate_timers", selector: { entity: { multiple: true, filter: { domain: "switch" } } } }]
              : []),
            ...(g.title === "Tyres and service"
              ? [{ name: "warnings", selector: { entity: { multiple: true, filter: { domain: ["binary_sensor", "update"] } } } }]
              : []),
          ]),
        ),
      ]),
    ];
  }

  private changed(ev: CustomEvent<{ value: FormData }>): void {
    ev.stopPropagation();
    const d = ev.detail.value;
    this.picked = { background: d.background_mode, accent: d.accent_mode, cable: !!d.cable_custom, font: d.font_mode };
    const config = this.toConfig(d);
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  /** Names the numbered name and icon fields after their entity. */
  private label(name: string): string {
    const m = /^(custom_buttons|custom_readings)_(name|icon)_(\d+)$/.exec(name);
    if (!m) return LABELS[name] ?? name;
    const id = customItems(this.config?.[m[1] as "custom_buttons"])[Number(m[3])]?.entity ?? "";
    const entity = this.hass?.states[id]?.attributes?.friendly_name ?? id;
    return `${m[2] === "name" ? "Name" : "Icon"}: ${entity}`;
  }

  /** Under a blank entity picker: what the card found by itself. */
  private helper(name: string): string | undefined {
    if (!name.startsWith("entity_") || !this.config) return HELPERS[name];
    const role = name.slice(7) as keyof VolvoCardEntities;
    const auto = this.found(this.config)[role];
    if (this.config.entities?.[role] === "") return "Turned off in YAML";
    return typeof auto === "string" ? `Found: ${auto}` : undefined;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this.config) return nothing;
    const data = this.toForm(this.config);
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${this.schema(data)}
      .computeLabel=${(s: { name: string }) => this.label(s.name)}
      .computeHelper=${(s: { name: string }) => this.helper(s.name)}
      @value-changed=${this.changed}
    ></ha-form>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "volvo-car-card-editor": VolvoCarCardEditor;
  }
}

/** A first car for a new card (and the card picker's preview): the door lock of a Volvo C3, Polestar C3 or Volvo
 *  integration car. A Volvo comes before a Polestar, as this is the Volvo card. */
export function firstCarLock(hass: HomeAssistant | undefined): string | undefined {
  const locks = Object.values(hass?.entities ?? {}).filter(
    (x) => x.entity_id.startsWith("lock.") && INTEGRATIONS.includes(x.platform ?? ""),
  );
  const rank = (x: (typeof locks)[number]) => (x.platform === "polestar" ? 2 : 0) + (x.translation_key === "lock" ? 0 : 1);
  return [...locks].sort((a, b) => rank(a) - rank(b))[0]?.entity_id;
}
