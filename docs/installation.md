# Installation

[← Back to the README](../README.md)

## Installation

There are two ways to install the card. Pick whichever you're more comfortable with — both end up
in the same place.

### Option 1: Add as a custom repository (recommended if you have HACS)

1. Open **HACS** in your Home Assistant sidebar, then go to the **Frontend** section.
2. Click the **⋮** menu (top right) → **Custom repositories**.
3. Paste in this repository's URL, set **Category** to `Dashboard`, then click **Add**.
4. Search for **Volvo Car Card** in HACS → Frontend, open it, and click **Download**.
5. Reload your browser tab (or restart Home Assistant) so the new card is picked up.

### Option 2: Add manually (no HACS needed)

1. Download `volvo-car-card.js` from this repository (**Code → Download ZIP**, then unzip, or grab
   the file directly from the [repo](..)).
2. Copy `volvo-car-card.js` into the `www` folder inside your Home Assistant `config` directory
   (create a `www` folder there if it doesn't exist yet — e.g. `config/www/volvo-car-card.js`).
3. In Home Assistant, go to **Settings → Dashboards**, click the **⋮** menu (top right) →
   **Resources**.
4. Click **Add Resource**, set the URL to `/local/volvo-car-card.js` and the type to
   **JavaScript Module**, then click **Create**.

### Add the card to a dashboard

The card has a visual editor. Add it from the card picker ("Volvo Car Card") and it starts set up for the first
Volvo C3, Polestar C3 or Volvo integration car it finds, in the app layout. The editor covers the car, name, header,
button bar, background (theme, paint colour or your own), accent, font, and which picture to show when parked,
plugged in, driving or running climate (picked from the car's own pictures). Everything else, such as `entities:`,
`labels:` and overlay tuning, stays in YAML, and the editor keeps what's already there.

Once installed (via either option above), edit any dashboard, click **Add Card**, choose
**Manual**, and paste in a config like the one below — or add it as `type: custom:volvo-car-card`
directly (see config below).

With [Volvo C3](https://github.com/BeauGiles/ha-volvo-c3) or [Polestar C3](https://github.com/BeauGiles/ha-polestar-c3),
`device:` is all the card needs: it finds the car's entities, and its pictures, overhead views and paint colour come
from the car's Car images sensor. Using Home Assistant's official Volvo integration instead? Its pictures need a
little setup: see [Using the official Volvo integration](official-volvo-integration.md).
