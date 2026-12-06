# Screenshots

[← Back to the README](../README.md)

## Screenshots

![Every card state: parked, plugged in, charging, a door and the boot open, climate on, and the Polestar layout](../assets/volvo-card-overview.jpg)

| | Light | Dark |
|---|---|---|
| Parked | ![Parked, light mode](../assets/light-mode-parked.jpg) | ![Parked, dark mode](../assets/dark-mode-parked.jpg) |
| Plugged in | ![Plugged in, light mode](../assets/light-mode-plugged-in.jpg) | ![Plugged in, dark mode](../assets/dark-mode-plugged-in.jpg) |
| Charging | ![Charging, light mode](../assets/light-mode-charging.jpg) | ![Charging, dark mode](../assets/dark-mode-charging.jpg) |

The pictures come from the card's gallery, [`gallery/`](../gallery/index.html): every state the card can show, for an
XC40 and a Polestar 2, with made-up data, and the cards work (lock, climate, charging, the timers).
**[Open the live gallery](https://beaugiles.github.io/ha-volvo-card/gallery/)** to try it in your browser. It shows
the card as built on `main`. To open your own build instead, run `python3 -m http.server` in the repo and go to
`http://localhost:8000/gallery/`. To take the README's pictures
again after changing the card, build it (`npm run build`) and run `node --experimental-websocket gallery/shoot.mjs`,
which writes them into `assets/`. It opens Google Chrome off screen for a moment.
