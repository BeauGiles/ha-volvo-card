import { LitElement, html, nothing, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { HomeAssistant, VolvoCardConfig } from "./types";

/** Integrations whose cars the card sets itself up from (`device:`). */
const INTEGRATIONS = ["volvo_au", "polestar", "volvo"];

/** The editor's flat form: what ha-form edits, turned back into the card's own config by toConfig. */
interface FormData {
  device?: string;
  name?: string;
  layout?: "default" | "polestar";
  header?: "app" | "classic";
  appHeaderStat?: "battery" | "range";
  controls?: boolean;
  show_actions?: boolean;
  show_climate_timers?: boolean;
  show_trips?: boolean;
  locale?: string;
  background_mode?: "theme" | "car" | "custom";
  background_light?: string;
  background_dark?: string;
  accent_mode?: "auto" | "car" | "custom";
  accentColor?: string;
  fontFamily?: string;
  view_parked?: string;
  view_plugged_in?: string;
  view_driving?: string;
  view_climate?: string;
  show_openings?: boolean;
  fallback?: string;
}

const LABELS: Record<string, string> = {
  device: "Car",
  name: "Name",
  layout: "Layout",
  header: "Header",
  appHeaderStat: "Big number",
  controls: "Button bar and tiles",
  show_actions: "Tap the picture for actions",
  show_climate_timers: "Climate timers",
  show_trips: "This month's trips and distance",
  locale: "Language for plurals (e.g. en-GB)",
  background_mode: "Card background",
  background_light: "Light mode colour",
  background_dark: "Dark mode colour",
  accent_mode: "Accent colour",
  accentColor: "Accent (CSS colour)",
  fontFamily: "Font (CSS font-family)",
  view_parked: "Parked",
  view_plugged_in: "Plugged in",
  view_driving: "Driving",
  view_climate: "Climate running",
  show_openings: "Show open doors and windows on the overhead view",
  fallback: "Fallback picture URL",
};

const HELPERS: Record<string, string> = {
  layout: "Polestar app: big charge and range, the car from above, and four tiles that each open a page.",
  background_mode: "Paint colour works it out from the car's paint (Volvo C3 only).",
  accent_mode: "Automatic is the Volvo app's orange, or Polestar orange on a Polestar. Paint colour needs Volvo C3.",
  view_climate: "\"app\" plays the Volvo app's heating and cooling animation (Volvo C3 only).",
  show_climate_timers: "The car's climate timers, with an editor, in the Climate tile's panel (Polestar layout: the Climate page). Needs the Climate timers option of Volvo C3 or Polestar C3.",
  show_trips: "Under the address (Volvo C3 only).",
  show_openings: "Volvo C3 builds it from the car's own layers; on a Polestar 2 the card draws what's open in orange. Off keeps the usual picture.",
  fallback: "Shown when the car's own pictures can't be loaded.",
};

/** The visual editor: the common settings as a form. Everything else (entities, labels, overlay tuning) stays in
 *  YAML, and the editor keeps any of it that's already there. */
@customElement("volvo-car-card-editor")
export class VolvoCarCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private config?: VolvoCardConfig;
  /** "Custom" picked for the background or accent, before a colour is typed: the config has nowhere to say so. */
  private customBackground = false;
  private customAccent = false;

  public setConfig(config: VolvoCardConfig): void {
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
    if (!deviceId || !this.hass) return [];
    const sensor = Object.values(this.hass.entities ?? {}).find(
      (x) => x.device_id === deviceId && x.translation_key === "car_images" && x.entity_id.startsWith("sensor."),
    );
    const attrs = sensor ? this.hass.states[sensor.entity_id]?.attributes ?? {} : {};
    return Object.entries(attrs)
      // The overhead view's separate layers (doors, windows) aren't pictures of their own.
      .filter(([k, v]) => typeof v === "string" && /^https?:\/\//.test(v) && !k.startsWith("top_view_component_"))
      .map(([k]) => k)
      .sort();
  }

  private toForm(c: VolvoCardConfig): FormData {
    const bg = c.background;
    const views = c.images?.views ?? {};
    return {
      device: this.deviceId(c.device),
      name: c.name,
      layout: c.layout === "polestar" ? "polestar" : "default",
      header: c.header ?? "classic",
      appHeaderStat: c.appHeaderStat ?? "battery",
      controls: c.controls ?? false,
      show_actions: c.show_actions ?? true,
      show_climate_timers: c.show_climate_timers ?? true,
      show_trips: c.show_trips ?? true,
      locale: c.locale,
      background_mode: !bg ? (this.customBackground ? "custom" : "theme") : bg === "car" ? "car" : "custom",
      background_light: typeof bg === "object" ? bg.light : typeof bg === "string" && bg !== "car" ? bg : undefined,
      background_dark: typeof bg === "object" ? bg.dark : typeof bg === "string" && bg !== "car" ? bg : undefined,
      accent_mode: !c.accentColor ? (this.customAccent ? "custom" : "auto") : c.accentColor === "car" ? "car" : "custom",
      accentColor: c.accentColor && c.accentColor !== "car" ? c.accentColor : undefined,
      fontFamily: c.fontFamily,
      view_parked: views.parked,
      view_plugged_in: views.plugged_in,
      view_driving: views.driving,
      view_climate: views.climate,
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
    set("layout", d.layout === "polestar" ? "polestar" : undefined);
    set("header", d.header === "classic" ? undefined : d.header);
    set("appHeaderStat", d.header === "app" && d.appHeaderStat === "range" ? "range" : undefined);
    set("controls", d.controls ? true : undefined);
    set("show_actions", d.show_actions === false ? false : undefined);
    set("show_climate_timers", d.show_climate_timers === false ? false : undefined);
    set("show_trips", d.show_trips === false ? false : undefined);
    set("locale", d.locale);
    set(
      "background",
      d.background_mode === "car"
        ? "car"
        : d.background_mode === "custom" && (d.background_light || d.background_dark)
          ? {
              ...(d.background_dark ? { dark: d.background_dark } : {}),
              ...(d.background_light ? { light: d.background_light } : {}),
            }
          : undefined,
    );
    set("accentColor", d.accent_mode === "custom" ? d.accentColor : d.accent_mode === "car" ? "car" : undefined);
    set("fontFamily", d.fontFamily);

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
    if (d.show_openings === false) images.show_openings = false;
    else delete images.show_openings;
    if (d.fallback) images.fallback = d.fallback;
    else delete images.fallback;
    if (Object.keys(images).length) c.images = images;
    else delete c.images;
    return c;
  }

  private schema(d: FormData): unknown[] {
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
    return [
      {
        name: "device",
        required: true,
        selector: { device: { filter: INTEGRATIONS.map((integration) => ({ integration })) } },
      },
      { name: "name", selector: { text: {} } },
      { name: "layout", selector: select([["default", "Volvo app"], ["polestar", "Polestar app"]]) },
      // The Polestar layout has its own header and tiles, so these only apply to the Volvo one.
      ...(d.layout === "polestar" ? [] : [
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
      { name: "show_climate_timers", selector: { boolean: {} } },
      // The Polestar layout lists them on its Car page instead.
      ...(d.layout === "polestar" ? [] : [{ name: "show_trips", selector: { boolean: {} } }]),
      {
        type: "expandable",
        name: "",
        title: "Look",
        icon: "mdi:palette",
        schema: [
          {
            name: "background_mode",
            selector: select([["theme", "Theme default"], ["car", "Paint colour"], ["custom", "Custom"]]),
          },
          ...(d.background_mode === "custom"
            ? [
                {
                  type: "grid",
                  name: "",
                  schema: [
                    { name: "background_light", selector: { text: {} } },
                    { name: "background_dark", selector: { text: {} } },
                  ],
                },
              ]
            : []),
          { name: "accent_mode", selector: select([["auto", "Automatic"], ["car", "Paint colour"], ["custom", "Custom"]]) },
          ...(d.accent_mode === "custom" ? [{ name: "accentColor", selector: { text: {} } }] : []),
          { name: "fontFamily", selector: { text: {} } },
          { name: "locale", selector: { text: {} } },
        ],
      },
      {
        type: "expandable",
        name: "",
        title: "Pictures",
        icon: "mdi:car-side",
        schema: [
          { name: "view_parked", selector: picker() },
          { name: "view_plugged_in", selector: picker() },
          { name: "view_driving", selector: picker() },
          { name: "view_climate", selector: picker([{ value: "app", label: "app (Volvo app animation)" }]) },
          { name: "show_openings", selector: { boolean: {} } },
          { name: "fallback", selector: { text: {} } },
        ],
      },
    ];
  }

  private changed(ev: CustomEvent<{ value: FormData }>): void {
    ev.stopPropagation();
    this.customBackground = ev.detail.value.background_mode === "custom";
    this.customAccent = ev.detail.value.accent_mode === "custom";
    const config = this.toConfig(ev.detail.value);
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this.config) return nothing;
    const data = this.toForm(this.config);
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${this.schema(data)}
      .computeLabel=${(s: { name: string }) => LABELS[s.name] ?? s.name}
      .computeHelper=${(s: { name: string }) => HELPERS[s.name]}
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
