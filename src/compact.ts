import { css } from "lit";

/** A picture's place in the compact layout's drawing, which is 175 × 114 units with the car on its right. */
export interface CompactBox {
  x: number;
  y: number;
  width: number;
  height: number;
  /** Turned a quarter anticlockwise about its middle, for Volvo's overhead pictures (nose up on their own canvas). */
  turned?: boolean;
}

export const COMPACT_SIDE: CompactBox = { x: 10.5, y: 4, width: 168, height: 94.5 };
export const COMPACT_REAR: CompactBox = { x: 5.25, y: -16, width: 231, height: 130 };
/** Polestar's rear picture is shot closer than Volvo's, so it's drawn smaller to come out the same size. */
export const COMPACT_REAR_POLESTAR: CompactBox = { x: 28, y: -1, width: 187, height: 105.2 };
export const COMPACT_TOP: CompactBox = { x: 66.5, y: -21, width: 70, height: 150.7, turned: true };
/** Polestar's overhead picture already lies sideways, nose left. Centred on y 54, midway between the lane lines. */
export const COMPACT_TOP_POLESTAR: CompactBox = { x: 17.5, y: 7.75, width: 164.5, height: 92.5 };

/** The battery level at and under which the bar turns orange while unplugged, unless `low_battery_warning` says. */
export const COMPACT_LOW_BATTERY = 20;

/** `tap_action:` as Home Assistant's own cards take it; the compact layout knows these actions. */
export interface CompactTapAction {
  action?: "more-info" | "navigate" | "url" | "none";
  /** For `more-info`; the battery (or fuel) when unset. */
  entity?: string;
  navigation_path?: string;
  url_path?: string;
}

export type CompactTone = "" | "quiet" | "warn" | "bad" | "charge" | "climate";

export const compactStyles = css`
  ha-card.compact {
    --c-text: #e4e4e4;
    --c-warn: #ff8a3d;
    --c-bad: #ff6b62;
    --c-charge: #58c777;
    --c-climate: #7cc4f0;
    box-sizing: border-box;
    height: 100%;
    min-height: 116px;
    container-type: inline-size;
    border-radius: var(--ha-card-border-radius, 12px);
    color: var(--c-text);
    font-family: var(--volvo-font-family, var(--ha-font-family-body, inherit));
    -webkit-tap-highlight-color: transparent;
  }
  ha-card.compact.light {
    --c-text: #1c1c1c;
    --c-warn: #b84700;
    --c-bad: #b3201a;
    --c-charge: #1f7a3c;
    --c-climate: #1f618c;
  }
  ha-card.compact.tappable {
    cursor: pointer;
  }
  ha-card.compact:focus-visible {
    outline: 2px solid var(--c-climate);
    outline-offset: 2px;
  }
  /* Over the picture, so it can't be hidden by it, and inside the edge, so a neighbour can't cover it. */
  ha-card.compact.bad::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 4;
    border: 2px solid var(--c-bad);
    border-radius: inherit;
    pointer-events: none;
  }
  .c-info {
    position: absolute;
    z-index: 2;
    inset: 12px 16px 13px;
    display: flex;
    flex-direction: column;
    pointer-events: none;
  }
  .c-name,
  .c-status {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .c-name {
    max-width: 60%;
    font-size: 13px;
    line-height: 18px;
    opacity: 0.75;
  }
  .c-level {
    font-size: 32px;
    font-weight: 300;
    line-height: 37px;
    letter-spacing: -0.5px;
    white-space: nowrap;
  }
  .c-range {
    margin-left: 6px;
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 0;
    opacity: 0.8;
  }
  .c-status {
    margin-top: auto;
    font-size: 14px;
    line-height: 20px;
  }
  .c-status.quiet {
    opacity: 0.65;
  }
  .c-status.warn,
  .c-status.bad,
  .c-status.charge,
  .c-status.climate {
    font-weight: 500;
  }
  .c-status.warn {
    color: var(--c-warn);
  }
  .c-status.bad {
    color: var(--c-bad);
  }
  .c-status.charge {
    color: var(--c-charge);
  }
  .c-status.climate {
    color: var(--c-climate);
  }
  /* The car keeps clear of the range on a narrow card by getting smaller. */
  .c-pic {
    position: absolute;
    z-index: 1;
    right: 0;
    top: calc(50% - 1px);
    transform: translateY(-50%);
    width: clamp(72px, calc(100cqw - 135px), 175px);
    aspect-ratio: 175 / 114;
    overflow: visible;
    pointer-events: none;
  }
  /* Lighter than the full card's plug, which would vanish this small. */
  .c-plug .cable-plug {
    fill: #8b9097;
  }
  .c-plug .cable-socket {
    fill: #55595f;
  }
  .c-plug .cable-shine {
    stroke: #c3c7cc;
  }
  .c-plug .cable-rib {
    fill: none;
    stroke: #3c4046;
  }
  ha-card.compact.light .c-plug .cable-plug {
    fill: #3a3d42;
  }
  .c-pic .ps-open-line {
    stroke-width: 11;
  }
  .c-lane {
    stroke: var(--c-text);
    stroke-opacity: 0.35;
    stroke-width: 2;
    stroke-dasharray: 16 12;
  }
  .offline .c-pic {
    opacity: 0.35;
    filter: grayscale(1);
  }
  .offline .c-level {
    opacity: 0.5;
  }
  .c-bar {
    position: absolute;
    z-index: 3;
    inset: auto 0 0;
    height: 3px;
    background: color-mix(in srgb, var(--c-text) 14%, transparent);
  }
  .c-fill {
    height: 100%;
    background: color-mix(in srgb, var(--c-text) 60%, transparent);
  }
  .c-fill.charge {
    background: var(--c-charge);
  }
  .c-fill.warn {
    background: var(--c-warn);
  }
  .c-target {
    position: absolute;
    bottom: 0;
    width: 2px;
    height: 8px;
    margin-left: -1px;
    background: var(--c-text);
  }
`;
