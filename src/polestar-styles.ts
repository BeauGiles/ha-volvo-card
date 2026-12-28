import { css } from "lit";

/** `layout: polestar`: the Polestar app's home screen. Big charge and range top left over a bar, the car from
 *  above on the right, then four square tiles that open a page each. A tile goes solid accent when it needs a
 *  look: unlocked or open, climate starting up or running, charging. */
export const polestarStyles = css`
  /* One weight and two sizes, as Polestar's identity has it. */
  ha-card.ps * {
    font-weight: 400 !important;
  }
  ha-card.ps {
    --ps-display: 30px;
    --ps-text-size: 15px;
    font-size: var(--ps-text-size);
    letter-spacing: -0.02em;
    --ps-tile: var(--volvo-ps-tile, #2a2a2a);
    --ps-text: var(--primary-text-color, #fff);
    --ps-sub: var(--secondary-text-color, #9b9b9b);
    --ps-bar: #fff;
    --ps-bar-text: #000;
    --ps-track: rgba(255, 255, 255, 0.18);
    --ps-ghost: rgba(255, 255, 255, 0.16);
    --ps-on-accent: #fff;
    background: var(--volvo-ps-background, #000);
    color: var(--ps-text);
    overflow: hidden;
    font-family: var(--volvo-font-family, "Volvo Novum", "Hedvig Letters Sans", sans-serif);
  }
  ha-card.ps.square {
    --ha-card-border-radius: 0;
    border-radius: 0;
  }
  ha-card.ps.light {
    --ps-tile: var(--volvo-ps-tile, #e6e6e6);
    --ps-text: #000;
    --ps-sub: #6b6b6b;
    --ps-bar: #000;
    --ps-bar-text: #fff;
    --ps-track: rgba(0, 0, 0, 0.12);
    --ps-ghost: rgba(0, 0, 0, 0.07);
    --ps-on-accent: #000;
    background: var(--volvo-ps-background, #fff);
  }
  .ps-top {
    position: relative;
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    min-height: 230px;
    padding: 16px 16px 12px;
    box-sizing: border-box;
  }
  .ps-stats {
    display: flex;
    flex-direction: column;
    min-width: 0;
    z-index: 1;
    cursor: pointer;
  }
  .ps-big {
    font-size: var(--ps-display);
    line-height: 1.1;
    letter-spacing: -0.04em;
    white-space: nowrap;
  }
  .ps-big.charging {
    color: var(--volvo-accent-color);
  }
  .ps-fact + .ps-fact {
    margin-top: 8px;
  }
  .ps-bar {
    position: relative;
    height: 26px;
    margin-top: 10px;
    background: var(--ps-track);
    max-width: 150px;
  }
  .ps-fill {
    height: 100%;
    background: var(--volvo-accent-color);
  }
  .ps-fill.charging {
    animation: ps-charge 2s ease-in-out infinite;
  }
  @keyframes ps-charge {
    50% {
      opacity: 0.65;
    }
  }
  /* The charge limit: a thin tick standing a little proud of the bar, like the app's. */
  .ps-limit {
    position: absolute;
    top: -4px;
    bottom: -4px;
    width: 2px;
    margin-left: -1px;
    background: var(--ps-text);
  }
  .ps-chips {
    margin-top: 10px;
  }
  .ps-chips .top-chips {
    position: static;
    align-items: flex-start;
    max-width: none;
  }
  .ps-chips .warning-chip {
    white-space: normal;
    max-width: 100%;
  }
  .ps-namebox {
    margin-top: auto;
    padding-top: 12px;
    cursor: pointer;
  }
  .ps-name {
    font-size: var(--ps-text-size);
    color: var(--ps-sub);
  }
  .ps-status {
    font-size: var(--ps-text-size);
  }
  .ps-car {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 200px;
  }
  .ps-numeral {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 200px;
    line-height: 1;
    color: var(--ps-ghost);
    user-select: none;
  }
  .ps-car svg,
  .ps-car img {
    position: relative;
    width: 100%;
    max-height: 270px;
    object-fit: contain;
  }
  .ps-car .hidden {
    visibility: hidden;
  }
  .ps-open {
    fill: var(--volvo-accent-color);
    stroke: none;
  }
  .ps-cable {
    fill: none;
    stroke: #5c5c5c;
    stroke-width: 6;
    stroke-linecap: round;
  }
  .ps-plug {
    fill: #444;
  }
  .light .ps-cable {
    stroke: #3a3a3a;
  }
  .light .ps-plug {
    fill: #2a2a2a;
  }
  .ps-open-area {
    fill: var(--volvo-accent-color);
    opacity: 0.8;
  }
  .ps-open-line {
    stroke: var(--volvo-accent-color);
    stroke-width: 7;
    stroke-linecap: round;
    fill: none;
  }
  .ps-tiles {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
    padding: 0 4px 4px;
  }
  .ps-tile {
    position: relative;
    aspect-ratio: 1;
    background: var(--ps-tile);
    padding: 12px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    min-width: 0;
    -webkit-tap-highlight-color: transparent;
    border: 0;
    color: inherit;
    font: inherit;
    text-align: left;
  }
  .ps-tile:focus-visible,
  .ps-back:focus-visible,
  .ps-action:focus-visible {
    outline: 2px solid var(--volvo-accent-color);
    outline-offset: 2px;
  }
  .ps-tile-title {
    font-size: var(--ps-text-size);
    padding-right: 24px;
  }
  .ps-tile-value {
    font-size: var(--ps-text-size);
    color: var(--volvo-accent-color);
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  /* A command under way reads plain, like the app's "Unlocking" and "Starting". */
  .ps-tile-value.pending {
    color: var(--ps-text);
  }
  .ps-tile.active {
    background: var(--volvo-accent-color);
    color: #000;
  }
  .ps-tile.active .ps-tile-value {
    color: #000;
  }
  .ps-dots {
    position: absolute;
    top: 6px;
    right: 10px;
    font-size: 18px;
    letter-spacing: 1px;
    line-height: 1;
  }
  .ps-tile-icon {
    margin-top: auto;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 8px;
  }
  .ps-tile-icon .icon-svg-stroke,
  .ps-tile-icon .icon-svg-fill,
  .ps-tile-icon ha-icon {
    width: 32px;
    height: 32px;
    --mdc-icon-size: 32px;
    color: inherit;
  }
  .ps-ring {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 1.5px solid currentColor;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ps-ring .icon-svg-stroke {
    width: 18px;
    height: 18px;
  }
  .ps-spinner {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 2px solid var(--ps-track);
    border-top-color: currentColor;
    animation: ps-spin 1s linear infinite;
  }
  @keyframes ps-spin {
    to {
      transform: rotate(360deg);
    }
  }
  .ps-corner {
    font-size: var(--ps-text-size);
    white-space: nowrap;
  }
  /* A tile's page: takes the card over, with a back arrow. */
  .ps-page {
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 420px;
  }
  .ps-page-head {
    display: grid;
    grid-template-columns: 40px 1fr 40px;
    align-items: center;
    padding: 10px 10px 6px;
  }
  .ps-page-title {
    text-align: center;
    font-size: var(--ps-text-size);
  }
  .ps-back {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid var(--ps-track);
    background: transparent;
    color: inherit;
    font-size: 18px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  .ps-hero {
    position: relative;
    display: flex;
    justify-content: center;
    background: var(--ps-tile);
    min-height: 180px;
  }
  .ps-hero svg {
    height: 240px;
    width: auto;
  }
  .ps-hero img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }
  .ps-page-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .ps-headline {
    font-size: var(--ps-display);
  }
  .ps-subline {
    font-size: var(--ps-display);
    color: var(--ps-sub);
  }
  .ps-small {
    font-size: var(--ps-text-size);
    color: var(--ps-sub);
    margin-top: 4px;
  }
  .ps-bottom {
    margin-top: auto;
    padding-bottom: 8px;
  }
  .ps-action-wrap {
    position: relative;
    margin: 4px 16px 4px;
  }
  .ps-action {
    width: 100%;
    margin: 0;
    min-height: 56px;
    background: var(--ps-bar);
    color: var(--ps-bar-text);
    border: 0;
    text-align: left;
    padding: 0 16px;
    font: inherit;
    font-size: var(--ps-text-size);
    cursor: pointer;
  }
  .ps-action.big {
    min-height: 72px;
    font-size: var(--ps-display);
  }
  .ps-action.stop {
    background: var(--volvo-accent-color);
    color: var(--ps-on-accent);
  }
  .ps-climate-info {
    margin: 6px 16px 0;
    font-size: var(--ps-text-size);
    color: var(--ps-sub);
  }
  .ps-timers {
    padding: 0 16px 12px;
  }
  .ps-action.pending {
    opacity: 0.6;
  }
  .ps-chips-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 8px 16px 16px;
  }
  .ps-chip {
    border: 1px solid var(--ps-track);
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: var(--ps-text-size);
    padding: 8px 12px;
    cursor: pointer;
  }
  .ps-chip.armed {
    border-color: var(--volvo-accent-color);
    color: var(--volvo-accent-color);
  }
  .ps-chip.pending {
    opacity: 0.5;
  }
  .ps-charge-block {
    position: relative;
    height: 150px;
    margin: 0 0 4px;
    background: var(--ps-track);
  }
  .ps-charge-block .ps-fill {
    position: absolute;
    inset: 0 auto 0 0;
  }
  .ps-charge-block .ps-limit {
    width: 2px;
  }
  .ps-charge-text {
    position: absolute;
    top: 12px;
    left: 16px;
    color: var(--ps-on-accent);
    font-size: var(--ps-display);
    line-height: 1.1;
  }
  .ps-section {
    padding: 14px 16px 4px;
    font-size: var(--ps-text-size);
  }
  .ps-row {
    display: grid;
    grid-template-columns: 44px 1fr 44px;
    align-items: center;
    padding: 6px 16px;
    border-bottom: 1px solid var(--ps-track);
    font-size: var(--ps-text-size);
    text-align: center;
  }
  .ps-row.plain {
    grid-template-columns: 1fr auto;
    text-align: left;
  }
  .ps-notes {
    padding: 4px 16px 0;
  }
  .ps-notes:empty {
    display: none;
  }
  .ps-step {
    width: 40px;
    height: 40px;
    border: 0;
    background: transparent;
    color: inherit;
    font-size: 26px;
    cursor: pointer;
  }
  .ps-step:disabled {
    opacity: 0.3;
    cursor: default;
  }
`;

export const polestarExtraStyles = css`
  .ps-toast {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 8px 10px 16px;
    border-radius: 18px;
    background: #1f1f1f;
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.18);
    z-index: 4;
  }
  .ps-toast button {
    margin-left: auto;
    width: 32px;
    height: 32px;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 20px;
    cursor: pointer;
  }
  .ps-chevron {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 56px;
    border: 0;
    background: transparent;
    color: var(--ps-bar-text);
    cursor: pointer;
  }
  .ps-chevron svg,
  .ps-pill-btn svg {
    width: 22px;
    height: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .ps-chevron.open svg {
    transform: rotate(180deg);
  }
  .ps-options {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 8px 16px 4px;
  }
  .ps-option {
    min-height: 36px;
    border: 0;
    text-align: left;
    padding: 0 12px;
    font: inherit;
    font-size: var(--ps-text-size);
    cursor: pointer;
  }
  .ps-options.accent .ps-option {
    background: var(--volvo-accent-color);
    color: var(--ps-on-accent);
  }
  .ps-options.bar .ps-option {
    background: var(--ps-bar);
    color: var(--ps-bar-text);
  }
  .ps-option.pending {
    opacity: 0.6;
  }
  .ps-split {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
  }
  .ps-pill {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--ps-track);
    border-radius: 22px;
    background: var(--volvo-ps-background, transparent);
  }
  .ps-pill-btn {
    width: 42px;
    height: 42px;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ps-pill.open .ps-pill-btn + .ps-pill-btn {
    border-top: 1px solid var(--ps-track);
  }
  .ps-action.armed,
  .ps-option.armed {
    box-shadow: inset 0 0 0 3px var(--volvo-accent-color);
  }
  .ps-pill-btn.armed {
    color: var(--volvo-accent-color);
  }
  .ps-boot {
    position: absolute;
    left: 50%;
    bottom: 14%;
    transform: translateX(-50%);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 0;
    background: #fff;
    color: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  }
  .ps-boot .icon-svg-stroke {
    width: 20px;
    height: 20px;
  }
  .ps-dialog-back {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 5;
  }
  .ps-dialog {
    width: min(86%, 300px);
    background: var(--volvo-ps-background, #fff);
    color: var(--ps-text);
    border-radius: 18px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
  }
  ha-card.ps:not(.light) .ps-dialog {
    background: #1f1f1f;
  }
  .ps-dialog-title {
  }
  .ps-dialog-text {
    font-size: var(--ps-text-size);
    color: var(--ps-sub);
    margin-bottom: 4px;
  }
  .ps-dialog-btn {
    min-height: 40px;
    border-radius: 20px;
    border: 0;
    background: var(--ps-track);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .ps-dialog-btn.primary {
    background: var(--volvo-accent-color);
    color: var(--ps-on-accent);
  }
  .ps-tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    margin: 12px 16px 0;
    background: var(--ps-track);
    padding: 3px;
  }
  .ps-tabs button {
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: var(--ps-text-size);
    padding: 8px;
    cursor: pointer;
  }
  .ps-tabs button.on {
    background: #fff;
    color: #000;
  }
  .ps-kv {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    padding: 10px 16px;
    border-bottom: 1px solid var(--ps-track);
    font-size: var(--ps-text-size);
  }
  .ps-page-body .ps-kv {
    padding: 0;
    border: 0;
  }
  .ps-kv.big {
    font-size: var(--ps-display);
  }
  .ps-kv > div:last-child {
    text-align: right;
  }
  .ps-kv.big > div:last-child {
    text-align: left;
  }
  .ps-section-title {
    padding: 22px 16px 4px;
    font-size: var(--ps-display);
  }
  .ps-section-title.small {
    padding-top: 28px;
    font-size: var(--ps-text-size);
  }
  .ps-dim {
    color: var(--ps-sub);
  }
  .ps-kv > div.ps-left {
    text-align: left;
  }
  .ps-bad {
    color: var(--error-color, #e5533d);
  }
  .ps-kv.ps-aq {
    font-size: var(--ps-text-size);
    padding: 12px 16px;
  }
  .ps-aq-val {
    color: var(--ps-sub);
    font-size: var(--ps-text-size);
  }
  .ps-aq-text {
    font-size: var(--ps-text-size);
    line-height: 1.35;
  }
  .ps-aq-foot {
    padding: 22px 16px 16px;
    font-size: var(--ps-text-size);
    color: var(--ps-sub);
  }
  .ps-aq-info .ps-headline {
    font-size: var(--ps-display);
    line-height: 1.15;
    margin-bottom: 12px;
  }
  .ps-info {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 1px solid var(--ps-track);
    background: transparent;
    color: inherit;
    font: italic 600 16px/1 serif;
    cursor: pointer;
    padding: 0;
    justify-self: end;
  }
  .ps-meta {
    text-align: right;
    font-size: var(--ps-text-size);
  }
  .ps-check {
    color: var(--ps-sub);
  }
  .ps-check.bad,
  .ps-warn {
    color: var(--volvo-accent-color);
  }
  .ps-hero.side img {
    object-fit: contain;
    height: 170px;
  }
`;
