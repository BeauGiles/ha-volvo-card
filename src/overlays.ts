import type { CompactBox } from "./compact";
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
  back_shift: 0,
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
  // beside the upper half of the tail light, with the open flap clear of it, as in photos of the car charging.
  // Polestar's rear picture is shot about 1.4 times closer than Volvo's (the car fills 47% of its width, an XC40 33%,
  // and the two are the same width), so it's shrunk to match, and the cable is placed for the smaller car.
  "polestar 2": {
    // Both are raised by 8.1% of the card, which leaves the status text its own strip under the cable, as on an XC40.
    back_scale: 0.72,
    back_raise: 8.1,
    cable_bottom: "14.2%",
    cable_width: "60.9%",
    port_x: -7.5,
    port_y: 0,
    port_angle: 0,
    port_tilt: 0,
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

/** How one model year's pictures of a car differ from the ones its preset was measured on. */
interface PictureFraming {
  /** The picture from behind: brings the car to the size and place the preset's cable was measured for. */
  back: VolvoCardOverlay;
  /** The same picture in the compact layout. */
  compactRear: CompactBox;
  /** The picture from above, on the 800 × 450 canvas the openings and the cable are drawn on (nose left). */
  overhead: OverheadPlacement;
}

interface OverheadPlacement {
  x: number;
  y: number;
  width: number;
  height: number;
  transform: string;
}

/**
 * The Polestar 2 by model year, where Polestar frames its pictures differently from the 2026 ones the preset was
 * measured on. Only years that have been measured are listed; add a line for another one.
 */
const POLESTAR_2_FRAMING: Record<string, PictureFraming> = {
  // From behind the car is about a fifth smaller. From above it lies nose right and a little larger, so it's turned
  // round and drawn a little smaller.
  2023: {
    back: { back_scale: 0.891, back_raise: -0.24, back_shift: 1.3 },
    compactRear: { x: 5.6, y: -12.2, width: 231.3, height: 130.1 },
    overhead: { x: 17, y: 14.2, width: 758.4, height: 426.6, transform: "rotate(180 396.2 227.5)" },
  },
};

/** The model year in the link of a Polestar 2's picture (see `polestar2Framing`). */
function polestar2Year(picture: string | undefined): string | undefined {
  return /\/\/car-images\.polestar\.com\/534\/(\d{4})\//.exec(picture ?? "")?.[1];
}

/**
 * The framing of a Polestar 2's picture, by the model year in the picture's own link
 * (`car-images.polestar.com/534/2023/…`, 534 being the Polestar 2). Undefined for a year that isn't listed and for a
 * picture from elsewhere, which are shown as they are.
 */
export function polestar2Framing(picture: string | undefined): PictureFraming | undefined {
  const year = polestar2Year(picture);
  return year ? POLESTAR_2_FRAMING[year] : undefined;
}

/** Whether the card's `model` is a Polestar 2, under any of its names. */
export function isPolestar2(model: string | undefined): boolean {
  return presetFor(model) === PRESETS.polestar2;
}

/** A Polestar 2's flap and Type 2 plug were traced from a photo of the car charging; this brings them to the charge port
 *  in the cable drawing. */
export const POLESTAR_2_PORT = "translate(349 10.5) scale(0.07) translate(-880 -680)";

/** The space around the left door mirror in a Polestar 2's picture from behind, up to the body, by model year: corners as
 *  "x y" in percent of the picture. The mirror is further away than the open flap, so the card draws it behind that. */
const POLESTAR_2_MIRROR: Record<string, string> = {
  2023: "32.00 35.45, 35.89 35.45, 35.72 36.91, 35.61 37.44, 35.43 37.98, 35.12 38.50, 34.29 39.35, 34.08 40.32, 33.91 40.97, 32.00 40.97",
  2026: "27.60 33.18, 32.42 33.18, 32.20 35.00, 32.06 35.65, 31.85 36.32, 31.46 36.97, 30.44 38.01, 30.17 39.21, 29.96 40.01, 27.60 40.01",
  2027: "27.60 33.18, 32.42 33.18, 32.20 35.00, 32.06 35.65, 31.85 36.32, 31.46 36.97, 30.44 38.01, 30.17 39.21, 29.96 40.01, 27.60 40.01",
};

/** How wide the picture from behind is drawn, as a share of its box, while the car is plugged in. */
const REAR_PICTURE_WIDTH = 1.85;

/** The CSS clip paths that split a Polestar 2's picture from behind into its door mirror and the rest of the car.
 *  Undefined for a year that hasn't been measured and for a picture from elsewhere, which stay whole. */
export function mirrorSplit(picture: string | undefined): { mirror: string; car: string } | undefined {
  const corners = POLESTAR_2_MIRROR[polestar2Year(picture) ?? ""]
    ?.split(", ")
    .map((corner) => corner.split(" ").map(Number))
    .map(([x, y]) => [x * REAR_PICTURE_WIDTH, y]);
  if (!corners) return undefined;
  const points = (list: number[][]) => list.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(", ");
  const middle = corners[0][0] + 1;
  // The mirror's part reaches a little under the body, so no gap shows between the two.
  const wider = corners.map(([x, y]) => [x > middle ? x + 0.6 : x, y]);
  return {
    mirror: `polygon(${points(wider)})`,
    car: `polygon(evenodd, 0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, ${points([...corners, corners[0]])})`,
  };
}

/** Where a Polestar 2's picture from behind goes so that plain paint, from the rear wing below the charge port, covers
 *  the open flap, in the units the flap was traced in. The same spot is paint in every year measured. */
export const PAINT_PATCH = { x: -21402, y: -20766, width: 67103, height: 37757 };

/** `picture` is the link of the picture from behind, whose framing can differ between model years. */
export function resolveOverlay(
  model: string | undefined,
  override: VolvoCardOverlay | undefined,
  picture?: string
): Required<VolvoCardOverlay> {
  const preset = presetFor(model) || {};
  const framing = isPolestar2(model) ? polestar2Framing(picture)?.back : undefined;
  return { ...DEFAULT_OVERLAY, ...preset, ...framing, ...override };
}

/** Where Polestar's overhead picture goes on the canvas the openings and the cable are drawn on. */
export function overheadPlacement(picture: string): OverheadPlacement {
  return polestar2Framing(picture)?.overhead ?? { x: 0, y: 0, width: 800, height: 450, transform: "rotate(0)" };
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
