// Takes the gallery's pictures and writes them into assets/, at twice the size they're shown.
//   node --experimental-websocket gallery/shoot.mjs             every picture the README uses
//   node --experimental-websocket gallery/shoot.mjs xc40 light  one scene in one theme, into gallery/out/
//   node --experimental-websocket gallery/shoot.mjs p2-page     the whole gallery page for a car (xc40-page, p2-page)
// It drives a normal Chrome window (parked off screen) over the DevTools protocol: Volvo's picture service doesn't
// serve headless Chrome, so a headless screenshot would come out without the car.
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PORT = 8767;
const DEBUG = 9333;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SHOTS = [
  ["xc40", "dark", "assets/screenshot-xc40"],
  ["polestar", "dark", "assets/screenshot-polestar-2"],
  ["overview", "dark", "assets/volvo-card-overview"],
  ["compact", "dark", "assets/screenshot-compact"],
  ...["light", "dark"].flatMap((t) =>
    ["parked", "plugged-in", "charging"].map((s) => [s, t, `assets/${t}-mode-${s}`]),
  ),
];
// `xc40` / `p2` as the scene: the whole gallery page for that car, 4 cards wide.
const [scene, theme] = process.argv.slice(2);
const shots = scene ? [[scene, theme ?? "dark", `gallery/out/${scene}-${theme ?? "dark"}`]] : SHOTS;
const pageUrl = (name, t) =>
  ["xc40-page", "p2-page"].includes(name)
    ? `http://127.0.0.1:${PORT}/gallery/?car=${name.slice(0, -5)}&theme=${t}`
    : `http://127.0.0.1:${PORT}/gallery/?scene=${name}&theme=${t}`;

const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1", "--directory", ROOT], {
  stdio: "ignore",
});
const profile = mkdtempSync(join(tmpdir(), "volvo-card-gallery-"));
const chrome = spawn(CHROME, [
  `--remote-debugging-port=${DEBUG}`,
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--window-position=-4000,0",
  "--window-size=1400,1400",
  "about:blank",
], { stdio: "ignore" });

try {
  let pages;
  for (let i = 0; i < 50 && !pages; i++) {
    await sleep(200);
    pages = await fetch(`http://127.0.0.1:${DEBUG}/json/list`).then((r) => r.json()).catch(() => undefined);
  }
  const page = pages.find((p) => p.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const waiting = new Map();
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && waiting.has(msg.id)) {
      waiting.get(msg.id)(msg);
      waiting.delete(msg.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      waiting.set(n, (msg) => (msg.error ? reject(new Error(`${method}: ${msg.error.message}`)) : resolve(msg.result)));
      ws.send(JSON.stringify({ id: n, method, params }));
    });
  const evaluate = async (expression) =>
    (await send("Runtime.evaluate", { expression, returnByValue: true })).result.value;

  for (const [name, t, out] of shots) {
    const width0 = name.endsWith("-page") ? 1636 : 1300;
    await send("Emulation.setDeviceMetricsOverride", { width: width0, height: 1400, deviceScaleFactor: 2, mobile: false });
    await send("Page.navigate", { url: pageUrl(name, t) });
    let size;
    for (let i = 0; i < 100 && !size; i++) {
      await sleep(200);
      size = /^ready (\d+)x(\d+)$/.exec((await evaluate("document.title")) ?? "");
    }
    if (!size) throw new Error(`scene ${name} didn't render`);
    const [width, height] = [Number(size[1]), Number(size[2])];
    // A whole gallery page is too tall to take at twice the size.
    const scale = name.endsWith("-page") ? 1 : 2;
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: false });
    await sleep(1500);
    const { data } = await send("Page.captureScreenshot", { format: "png" });
    mkdirSync(join(ROOT, dirname(out)), { recursive: true });
    const png = join(ROOT, `${out}.png`);
    writeFileSync(png, Buffer.from(data, "base64"));
    if (out.startsWith("assets/")) {
      execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "85", png, "--out", join(ROOT, `${out}.jpg`)], {
        stdio: "ignore",
      });
      rmSync(png);
    }
    console.log(`${out} (${width}x${height})`);
  }
  ws.close();
} finally {
  chrome.kill();
  server.kill();
  await sleep(500);
  rmSync(profile, { recursive: true, force: true });
}
