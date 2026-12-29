# Kelp Shepherd: design

What is implemented, where it lives, and what was checked. Two parts own the look:

- **The game** (`src/game/**`): the 3D reef and everything drawn on the HUD canvas.
- **The platform kit** (`src/platform/shell.css`, read-only): title, pause, settings, controls and end screens, meters, counters, notices and touch buttons. The game only gives it words, three theme colours and values.

## Overview

A real-time 3D game seen from above. A diver with a lamp on a crook calls glowing seahorses out of kelp and leads them into three pens of whale ribs before the tide turns. A moray eel hunts the strays.

One idea carries the look: **warm, living light in a cool, dim sea.** Anything that glows matters to play (seahorses, lamp, pen gates and shells). Everything else is lit by one pale moon, a hemisphere light and a moving net of light on the sand. When the tide is about to turn, the fog and that net drift from teal to violet.

## Colors

### Theme given to the kit (`gameDefinition.theme`, `src/game/index.ts`)

| Token | Value | Job |
| --- | --- | --- |
| `accent` | `#ffb84d` | Meter fill, objective rule, Call button edge, tagline dot |
| `ink` | `#eafaf4` | HUD text |
| `surface` | `#04181f` | Tint behind the pause, settings and controls screens |

### Kit panels (`src/platform/shell.css`)

`--t-panel #f3f2ee`, `--t-card #f8f7f4`, `--t-line #dcdad4`, `--t-ink #232220`, `--t-mute #6b6862`. The panel itself is `rgba(236, 235, 231, .97)`.

### Play colours

| Role | Value | Source |
| --- | --- | --- |
| Amber, Rose, Jade pens | `0xffb84d`, `0xff7d9c`, `0x5fe8b0` | `PENS` in `map.ts`; reused for lamps, light, chart and pointers |
| Seahorses | `0xffb648 0xff7f9f 0x58ecc8 0xffe27a 0x8fb4ff` | `HUES` in `seahorses.ts` |
| Alarm (the moray, its prey) | `#ff6b5e` | `ALARM` in `overlay.ts` |
| Overlay panel and ink | `rgba(3, 22, 29, 0.72)`, `rgba(234, 250, 244, 0.96)` | `PANEL`, `INK` in `overlay.ts` |
| Water, and water as the tide turns | `0x06303d`, `0x2b1836` | `DEEP`, `TURNED` in `reef.ts` |
| Diver: suit, trim, tanks, brass | `0x2c4a63 0xff7a3c 0xffc63c 0xd9a441` | `diver.ts` |

Red is only ever the moray or lost health. It never stands alone: the moray is a cross on the chart, its prey gets a ring and a `!`, and pens show a count as well as a colour.

## Typography

- Kit panels: Rubik, a variable font (400 to 800) embedded in `shell.css` as a data URI. Title `clamp(34px, 5.4vw, 58px)`, weight 800; panel headings `clamp(26px, 3.4vw, 34px)`; body 15px at line height 1.5.
- Kit HUD: system sans, 15px; labels 11px; counter figures 26px, tabular.
- Game overlay: one face and one size, `700 14px` system sans (`FACE` in `overlay.ts`), for pen counts and the `!`.

The kit sets HUD labels and the objective in tracked capitals. The game writes them in sentence case.

## Layout

The kit reports where its pieces are through `kit.hud.layout()`. `overlay.ts` reads it every frame and copies no sizes from the kit's CSS.

| Shape | Kit | Game overlay |
| --- | --- | --- |
| `wide` | Objective top left, meters bottom left, counters bottom right | Chart top right of `free`, radius up to 76, margin 20 |
| `upright` | Notice and meters beside the action buttons, counters along the bottom | Chart under the pause button, radius up to 48, margin 10 |
| `short` | Counters in the top row, buttons at the right | Chart under the pause button, radius up to 48, margin 10 |

- `chartAt()` also limits the chart to a fifth of the free width and a third of its height, and never below 24.
- Pen counts and the prey mark are drawn only where they fit inside `free` and off the chart.
- The two pointers circle the diver, so they stay near the middle of any view.
- The camera is 24 m from the diver and looks down at 1.0 rad (0.72 to 1.38 with look). On a narrow view it moves back by up to 1.45 times (`placeCamera` in `index.ts`).

## Elevation & Depth

- Depth in the scene comes from fog (`FogExp2`, 0.0135), one shadow-casting moon whose shadow box follows the diver, shafts of light, and pools of light under each seahorse.
- Bloom (strength 0.5, radius 0.75, threshold 0.95) runs at medium and high quality. `underwater()` caps every lit surface at `BRIGHTEST` (5) so one sharp highlight cannot white out the view.
- Kelp between the camera and the diver dissolves (`cutaway` in `water.ts`).
- Kit panels carry a 1px border and a shadow. The overlay is flat.

## Shapes

- Models are built from one swept tube of varying thickness (`sweep()` in `shapes.ts`) and joined into single meshes: curved and tapering, with no boxes except the fins.
- Overlay marks are round (chart, prey ring, pen counts with a 13px radius) or arrowheads (diver, pointers).
- Kit panels use a 24px radius, 20px on upright phones and 18px in short views; buttons are pills.

## Components

| Component | Source | Notes |
| --- | --- | --- |
| Underwater material | `underwater(material, look)`, `water.ts` | Use for every lit surface. `look`: `sway`, `cutaway`, `caustic`, `glow` |
| Painted surfaces | `textures.ts` | Colour and relief pairs: sand, rock, kelp, coral, eel, plates |
| Reef, pens | `reef.ts`, `pens.ts` | Instanced scenery; a pen lights one shell per seahorse and closes when full |
| Creatures | `diver.ts`, `seahorses.ts`, `moray.ts` | View only; they read state and change none |
| Rules | `run.ts`, `flock.ts`, `eel.ts`, `map.ts` | No drawing, so they can be simulated |
| Overlay | `drawOverlay()`, `overlay.ts` | Chart, pen counts, prey mark, pointers, screen edges |
| Sound | `createSound()`, `audio.ts` | Bed, pad, call, dread and named effects, all to `kit.audio.out` |

Reduced motion removes camera shake, the hit flash, the blinking diver and pulsing marks, and cuts the lamp flash to 30 per cent. Low quality drops bloom and shadows and thins plants, fish and particles.

## Do's and Don'ts

- Do make a thing glow only if the player should go to it, follow it or fear it.
- Do pass new materials through `underwater()`, or they will look dry and can overdrive the bloom.
- Do place anything new on the HUD canvas from `layout.free`, and test all three shapes.
- Don't use the alarm red for anything but danger, or colour as the only signal.
- Don't put rules in the view files or drawing in the rule files.

To add a place: add its circle or site to `map.ts`, build it in `reef.ts` with `instances()` and `underwater()`, and add it to `drawChart()` if players must find it.

## Validation

The README is a protected file in this job, so results are recorded here. The README already covers install, preview and rebuild. Browser checks used headless Chromium with software rendering.

### Commands and results

| Check | Result |
| --- | --- |
| `npm run build` | Source check clean (17 files), build succeeds |
| `npx tsc --noEmit -p .` | Exit 0 |
| Rules simulated, 40 runs each | A steady bot won every run on both tides, in 121 to 135 s on average. It always knows where everything is, so expect people to take longer |
| No input, 20 runs per tide | Lost every time, at 110 s (Gentle) and 95 s (Strong) |
| No input, in the page | Lost at 1:50, end screen shown, 0 of 24 penned |
| Whole runs in the page by touch, upright 390x844 and sideways 844x390 | Won, with the win screen and results |
| Whole runs in the page by keyboard, 640x360 | Won when the machine was not loaded; see Limitations |
| Mouse, controller, kick, flash, pause, resume, bite to loss, play again | Each worked. Mouse turn matched the reported pointer movement |
| `progress` during page runs | Never went down |
| Console and network | No errors. One warning, from the protected kit: three.js has dropped `PCFSoftShadowMap` |

Whole page runs used a test copy that steps the game three times a frame and draws one frame in 40, with input going through the kit as usual. The shipped source has neither change.

The design probe (`taste.mjs` at 320, 390 and 1440 wide) passed 14 of 16 checks: no overflow, no overlap, all controls at least 44px, measured text at 4.5:1 or better. It ran on the final build. The two failures are in protected files:

- `share`: `index.html` has no description, favicon, `og:title` or `og:image`. The kit sets the page title when the game starts.
- `chrome`: the kit's panel has both a border and a shadow (`shell.css:158`).

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Checked | Danger is never colour alone; reduced motion honoured. Not checked: screen reader, 200% zoom |
| Layout | Checked at 320, 390, 820, 1280 wide and short landscape | Overlay stays clear of the kit's pieces |
| Writing | Checked | Prompts name the control for the device in use |
| Typography | Checked | Overlay uses one size. The kit sets HUD capitals and tracking |
| Colors | Checked | Overlay text over the moving scene sits on a dark panel; its contrast was not measured |
| UI | Checked | Flat overlay; motion only on danger |

Fixed during the review:

- High: a mirror-sharp highlight on the diver's visor fed the bloom and whited out small views. The visor is rougher and `underwater()` now caps brightness (`water.ts`, `diver.ts`).
- High: a follower could hang behind a pen wall, or between a gate and a waiting diver. It now slides round the wall, and the gate pulls harder than the call (`flock.ts`).
- Medium: the lamp overexposed the diver (`diver.ts`).
- Medium: sand ripples read as wood grain (`textures.ts`).
- Low: the difficulty labels wrapped at 390; they are now Gentle and Strong (`index.ts`).

### Limitations

- Frame rate on a real graphics card was not measured. At high quality a frame was about 800,000 triangles, shadow pass included, before the boulders were simplified.
- Several keyboard runs in the page stalled at 5 penned when many browsers ran at once. The same bot offline won 358 of 360 runs across frame rates and reaction delays, so the rules did not trap it. The cause in the page was not established. On the final build, with fewer browsers running and the bot pressing its keys again each turn, two of two keyboard runs won.
- Not tested: physical phones, real controllers, Safari, Firefox.
- Sound was confirmed as signal at the output, not listened to.
