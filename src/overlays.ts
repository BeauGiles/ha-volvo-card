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
  port_x: 0,
  port_y: 0,
  port_angle: 0,
  port_tilt: 0,
  back_scale: 1,
  back_raise: 0,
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
    cable_bottom: "14.2%",
    cable_width: "58.6%",
    pulse_left: "61%",
    pulse_top: "49%",
    port_x: -19,
    port_y: -2,
    port_angle: 12,
    port_tilt: 14,
  },
  // Measured on a Polestar 2 (rear view from Polestar C3's Car images sensor): the plug meets the left rear wing
  // just below the door handle, beside the tail light.
  // Polestar's rear picture is shot about 1.4 times closer than Volvo's (the car fills 47% of its width, an XC40 33%,
  // and the two are the same width), so it's shrunk to match, and the cable is placed for the smaller car.
  "polestar 2": {
    // Both are raised by 8.1% of the card, which leaves the status text its own strip under the cable, as on an XC40.
    back_scale: 0.72,
    back_raise: 8.1,
    cable_bottom: "14.2%",
    cable_width: "60.9%",
    port_x: -10,
    port_y: 15,
    port_angle: 12,
    port_tilt: 22,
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

/** The orange the Volvo Cars app uses for what needs attention (the Lock button while unlocked, the maintenance
 *  banner): the card's accent for every other car. */
export const VOLVO_ORANGE = "#fb6608";

/**
 * The accent colour a `model` brings with it when `accentColor` isn't set: Polestar's orange for any
 * Polestar ("Polestar 2", "polestar_4", "P3", ...). Other models get the Volvo app's orange.
 */
export function modelAccent(model: string | undefined): string | undefined {
  if (!model) return undefined;
  const key = normaliseModel(model);
  return key.startsWith("polestar") || /^p\d$/.test(key) ? POLESTAR_ORANGE : VOLVO_ORANGE;
}

/**
 * Where the car sits in each front or three-quarter picture, as fractions of the picture: [left, top, right,
 * bottom]. Measured on Volvo C3's and Polestar C3's Car images pictures (both 16:9). These pictures are shown
 * whole, centred between the header and the status line, instead of the wide crop the side view uses.
 */
const FITTED_PICTURES: Record<string, [number, number, number, number]> = {
  exterior_studio_front: [0.334, 0.308, 0.67, 0.817],
  exterior_studio_three_quarters_front_left: [0.153, 0.303, 0.83, 0.811],
  exterior_studio_three_quarters_rear_left: [0.195, 0.286, 0.839, 0.814],
  exterior_front: [0.255, 0.185, 0.744, 0.825],
  exterior_front_transparent: [0.255, 0.185, 0.744, 0.825],
  exterior_front_three_quarters: [0.194, 0.216, 0.831, 0.81],
  exterior_front_three_quarters_transparent: [0.194, 0.216, 0.831, 0.81],
  exterior_rear_three_quarters: [0.225, 0.217, 0.824, 0.848],
  exterior_rear_three_quarters_transparent: [0.225, 0.217, 0.824, 0.848],
};

/**
 * The CSS `background-size` and `background-position` that show a fitted picture's whole car: about 42% of the
 * card tall (narrower if the car is wide), centred at 64% down. Undefined for pictures that keep the wide crop.
 */
export function fittedPicture(name: string | undefined): { size: string; position: string } | undefined {
  const box = name ? FITTED_PICTURES[name] : undefined;
  if (!box) return undefined;
  const [left, top, right, bottom] = box;
  const aspect = 9 / 16; // picture height / width
  // Picture width as a fraction of the card's width: the car ~42% of the card tall, at most 84% wide.
  const width = Math.min(0.42 / ((bottom - top) * aspect), 0.84 / (right - left));
  const height = width * aspect;
  // background-position percentages place point p of the picture on point p of the card: offset = p * (card - picture).
  const offsetX = 0.5 - ((left + right) / 2) * width;
  const offsetY = 0.64 - ((top + bottom) / 2) * height;
  const px = (offsetX / (1 - width)) * 100;
  const py = (offsetY / (1 - height)) * 100;
  return { size: `${(width * 100).toFixed(1)}% auto`, position: `${px.toFixed(1)}% ${py.toFixed(1)}%` };
}
