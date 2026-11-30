import { VolvoCardOverlay } from "./types";

/**
 * The charge cable render and the charging-pulse anchor point aren't in the same spot relative to
 * the car photo for every model — each car's charge port sits in a different place on the crop.
 * These are the values baked into the CSS today (tuned for the maintainer's own car), used when no
 * `model` preset matches and no manual `overlay` override is set.
 */
export const DEFAULT_OVERLAY: Required<VolvoCardOverlay> = {
  cable_bottom: "64px",
  cable_width: "54%",
  pulse_left: "56%",
  pulse_top: "48%",
};

/**
 * Built-in per-model presets, keyed by model name (matched against the card's `model` option
 * ignoring case, spaces, underscores and dashes). Add to this table as more vehicles get measured — see the
 * README's "Cable & pulse overlay" section for how to derive new values.
 */
export const MODEL_OVERLAYS: Record<string, VolvoCardOverlay> = {
  v60: {
    cable_bottom: "22px",
    cable_width: "58%",
    pulse_left: "60%",
    pulse_top: "59%",
  },
  // From ruudmens' fork, measured on an XC90 in pixels at that card's size.
  xc90: {
    cable_bottom: "44px",
    cable_width: "58%",
    pulse_left: "58%",
    pulse_top: "55%",
  },
  // Measured on an XC40 Recharge (rear view from Volvo C3's Car images sensor): the plug meets the left rear
  // wing at the tail light. All percentages, so it lines up at any card size.
  xc40: {
    cable_bottom: "13.2%",
    cable_width: "60%",
    pulse_left: "61%",
    pulse_top: "49%",
  },
  // Measured on a Polestar 2 (rear view from Polestar C3's Car images sensor): the plug meets the left rear wing
  // just below the door handle, beside the tail light.
  "polestar 2": {
    cable_bottom: "26.7%",
    cable_width: "49%",
    pulse_left: "50.5%",
    pulse_top: "44.5%",
  },
};

/** Other names people use for the same car, keyed and valued by normalised name. */
const MODEL_ALIASES: Record<string, string> = {
  p2: "polestar2",
  xc40recharge: "xc40",
  ex40: "xc40",
};

/** Lowercase and drop spaces, underscores, dashes and other punctuation: "Polestar_2" → "polestar2". */
export function normaliseModel(model: string): string {
  return model.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const PRESETS: Record<string, VolvoCardOverlay> = Object.fromEntries(
  Object.entries(MODEL_OVERLAYS).map(([name, preset]) => [normaliseModel(name), preset])
);

export function presetFor(model: string | undefined): VolvoCardOverlay | undefined {
  if (!model) return undefined;
  const key = normaliseModel(model);
  return PRESETS[MODEL_ALIASES[key] ?? key];
}

export function resolveOverlay(
  model: string | undefined,
  override: VolvoCardOverlay | undefined
): Required<VolvoCardOverlay> {
  const preset = presetFor(model) || {};
  return { ...DEFAULT_OVERLAY, ...preset, ...override };
}

/** Polestar's brand orange, the accent its own app uses. */
export const POLESTAR_ORANGE = "#fe7c0c";

/**
 * The accent colour a `model` brings with it when `accentColor` isn't set: Polestar's orange for any
 * Polestar ("Polestar 2", "polestar_4", "P3", ...). Other models keep the card's own teal.
 */
export function modelAccent(model: string | undefined): string | undefined {
  if (!model) return undefined;
  const key = normaliseModel(model);
  return key.startsWith("polestar") || /^p\d$/.test(key) ? POLESTAR_ORANGE : undefined;
}
