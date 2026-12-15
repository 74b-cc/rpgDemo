# Dustline Rally

Open `index.html` directly in a browser to play. The game runs offline: its desert scenery, rally cars, interface, and Web Audio sounds are generated inside the HTML file. No install or build is required.

## Redrock Pass

Reach five checkpoints before the clock expires. Start with 30 seconds; each intermediate gate adds 14 seconds. Avoid striped barriers: an impact costs speed, two seconds, and your drift multiplier. Gravel shoulders slow the car. Stages two and four upgrade the engine.

| Action | Keys |
| --- | --- |
| Start / resume / race again | Enter |
| Accelerate / brake | ↑ / ↓ or W / S |
| Steer | ← / → or A / D |
| Drift | Hold Space while steering at speed; release on the road to bank points and restore boost |
| Boost | Shift; release to recharge after depletion |
| Pause / resume | P or Esc |

Touch driving controls appear on touch devices during a race. Switching tabs or leaving the window automatically pauses the clock and clears held inputs.

## Optional development commands

- `npm start` serves the single-file game at `http://localhost:8080`. Set `PORT` to change the port.
- `npm run build` copies the playable file into `dist/index.html`.

The simulation runs in 1/120-second steps. Each animation frame contributes at most 50 ms of elapsed time, and resuming resets the frame clock. Collisions check the distance crossed during each step rather than relying on a single sampled position.
