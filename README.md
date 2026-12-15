# Midnight Overdrive

A three-lap arcade time trial around Neon Harbor. The complete game lives in `index.html`. Its only remote dependency is the pinned Three.js ES module (r160, via jsDelivr with an unpkg fallback). All car and circuit geometry, artwork, textures, and sounds are generated in the browser.

## Play

Open `index.html` in a WebGL-capable browser with internet access, or run `npm start` and open `http://localhost:8080`. No installation is required. `PORT` selects another server port; `npm run build` copies the HTML to `dist/index.html`.

| Action | Input |
| --- | --- |
| Start / race again | Start Race or Enter |
| Accelerate | W or ↑ |
| Brake, then reverse | S or ↓ |
| Steer | A / D or ← / → |
| Drift | Hold Space while steering at speed. Release to convert charge into mini-turbo. |
| Recover on track | R during a race; recovery returns to the last cleared gate without resetting the clock. |
| Pause / resume | P or Esc |
| Restart race | R on the finish or pause screen |

Touch driving buttons appear on touch devices. Audio starts on gameplay keyboard input or touch driving input, not on page load. Green chevron pads grant turbo when driven over. Clear eight gates in order each lap, then cross the finish after three laps. The best completed lap is stored locally when browser storage is available.

## Simulation

- Driving and spring-camera integration use 1/120-second steps. Each animation frame contributes at most 50 ms. Losing focus pauses the race, clears controls, and discards timing debt.
- Track coordinates follow an arc-length-sampled closed spline. Each gate accepts only a short forward crossing of the next expected distance. Reverse crossings, jumps over gates, and car recovery do not grant lap credit.
- A resize observer updates both the renderer drawing buffer and the perspective camera projection for viewport, orientation, and fullscreen changes.
