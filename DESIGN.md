# Kelp Shepherd: design

What is implemented, where it lives, and what was checked. Two parts own the look:

- **The game** (`src/game/**`): the 3D reef and everything drawn on the HUD canvas.
- **The platform kit** (`src/platform/shell.css`, read-only): title, pause, settings, controls and end screens, meters, counters, notices and touch buttons. The game only gives it words, three theme colours and values.

## Overview

A real-time 3D game seen from above. A diver with a lamp on a crook calls glowing seahorses out of kelp and leads them into three pens of whale ribs before the tide turns. A moray eel hunts the strays, jellies scatter them, and surges carry them off.

One idea carries the look: **warm, living light in a cool, dim sea.** Anything that glows matters to play (seahorses, lamp, pearls, lanterns, pen gates and shells). The one cold glow is violet, and it stings. Everything else is lit by one pale moon, a hemisphere light and a moving net of light on the sand. When the tide is about to turn, the fog and that net drift from teal to violet.

### How a run plays

A run has three acts, one for each pen's worth of seahorses (12) brought in. The numbers are in `tuning.ts`.

| Act | What is new | What it asks |
| --- | --- | --- |
| Slack water | Call, pens, the first moray, a clam opening near the start | Learn to call, lead and flash |
| The bloom | Moon jellies drift in; the music gains a pulse | Keep a clear path; kick |
| The turn | Surges sweep the basin; on Strong a second moray joins | Shelter strays, then hurry the last pen in |

Each rule touches the others:

- **Call** holds five seahorses while breath lasts, slows the diver and wakes a resting moray sooner.
- **Flash** drives off a moray and frees what it holds, but scatters seahorses close by and draws jellies to the spot.
- **Kick** costs breath and shoves jellies aside. A jelly just shoved is limp and startles nothing.
- **Pearls** are the risk for a reward: a pearl takes about a second to prise out and refills breath, but a clam that shuts on the diver costs health and breath. Two of the seven beds lie at the mouths of the moray's holes.
- **Plant** turns a pearl into a lantern. It gathers seahorses, shelters them from surges and keeps morays out, and it draws jellies, which burn it down faster.
- **Morays** hunt strays. One that strikes or carries through a jelly is stung and turns for home, so a jelly can be used against it.
- **Tide**: every seahorse penned wins back seconds, and fewer in each act.

| Tide | Slack water | Seconds per seahorse, by act | Jellies, by act | Second moray | Surges from | Score on a win |
| --- | --- | --- | --- | --- | --- | --- |
| Gentle | 116 s | 8.5, 7.5, 6.5 | 0, 5, 7 | never | act 3 | x1 |
| Strong | 108 s | 8, 7.2, 6.4 | 0, 7, 9 | act 3 | act 3 | x1.25 |
| Wild | 100 s | 7.6, 6.8, 6.2 | 2, 7, 10 | act 2 | act 2 | x1.6 |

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
| Jellies: bell, chart mark | `0xb48dff`, `#c9a4ff` | `medusae.ts`, `JELLY` in `overlay.ts` |
| Pearls, lantern light | `0xfff2dc`, `0xffd095` | `shells.ts`, `lamps.ts` |
| Clam shell, lip, flesh | `0xe39a86 0x2fb6c9 0x6a2f63` | `shells.ts` |
| Surge arrows | `#a9f1ff` | `overlay.ts` |
| Rising words: good, bad | `#ffe9b0`, `#ffb3ab` | `overlay.ts` |
| Alarm (the moray, its prey) | `#ff6b5e` | `ALARM` in `overlay.ts` |
| Overlay panel and ink | `rgba(3, 22, 29, 0.72)`, `rgba(234, 250, 244, 0.96)` | `PANEL`, `INK` in `overlay.ts` |
| Water, and water as the tide turns | `0x06303d`, `0x2b1836` | `DEEP`, `TURNED` in `reef.ts` |
| Diver: suit, trim, tanks, brass | `0x2c4a63 0xff7a3c 0xffc63c 0xd9a441` | `diver.ts` |

Red is only ever the moray, lost health or a shell about to shut. It never stands alone: on the chart the moray is a cross, a pearl a diamond, a jelly an open square and a lantern a ring; a shell about to shut also shakes; its prey gets a ring and a `!`, and pens show a count as well as a colour.

## Typography

- Kit panels: Rubik, a variable font (400 to 800) embedded in `shell.css` as a data URI. Title `clamp(34px, 5.4vw, 58px)`, weight 800; panel headings `clamp(26px, 3.4vw, 34px)`; body 15px at line height 1.5.
- Kit HUD: system sans, 15px; labels 11px; counter figures 26px, tabular.
- Game overlay: one face and one size, `700 14px` system sans (`FACE` in `overlay.ts`), for pen counts, rising words and the `!`.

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
- The pointers, the row of five followers, the ring round a pearl and the surge arrows sit around the diver or the clam, so they stay near the middle of any view.
- Rising words are drawn only where they fit inside `free` and off the chart.
- Action names stay short (Call, Flash, Kick, Plant). A longer one widens the kit's touch buttons over the meters on an upright phone.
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
| Clams, lanterns | `shells.ts`, `lamps.ts` | A shell opens about its hinge; a lantern's ring marks where its guard ends |
| Creatures | `diver.ts`, `seahorses.ts`, `moray.ts`, `medusae.ts` | View only; they read state and change none |
| Rules | `run.ts`, `tuning.ts`, `flock.ts`, `eel.ts`, `jellies.ts`, `clams.ts`, `lanterns.ts`, `surge.ts`, `map.ts` | No drawing, so they can be simulated |
| Words | `Coach`, `coach.ts` | Lessons wait their turn and are given once a run; news goes straight up |
| Overlay | `drawOverlay()`, `overlay.ts` | Chart, pen counts, followers, prey mark, pointers, surge arrows, rising words, screen edges |
| Sound | `createSound()`, `audio.ts` | Bed, pad, pulse, call, dread and named effects, all to `kit.audio.out` |

Every action and every hit answers in the same step with light, particles, sound and a word: `show()` in `index.ts` holds them all. Reduced motion removes camera shake, the short slowing of time on a hit, the draw back on a kick, moving arrows, the hit flash, the blinking diver and pulsing marks, and cuts the lamp flash to 30 per cent. Low quality drops bloom and shadows and thins plants, fish and particles.

## Do's and Don'ts

- Do make a thing glow only if the player should go to it, follow it or fear it.
- Do pass new materials through `underwater()`, or they will look dry and can overdrive the bloom.
- Do place anything new on the HUD canvas from `layout.free`, and test all three shapes.
- Don't use the alarm red for anything but danger, or colour as the only signal.
- Don't put rules in the view files or drawing in the rule files.

To add a place: add its circle or site to `map.ts`, build it in `reef.ts` with `instances()` and `underwater()`, and add it to `drawChart()` if players must find it.

## Validation

The README is a protected file in this job, so results are recorded here. The README already covers install, preview and rebuild. These results are for stage 2.

The machine had no graphics card and was shared, so Chromium drew in software at 2 to 30 seconds a frame. Whole runs were therefore played in a test copy whose renderer draws nothing, with input, HUD, screens and rules as shipped. Pictures came from a second copy that draws one frame at low quality.

### Commands and results

| Check | Result |
| --- | --- |
| `npm run build` | Source check clean (26 files), build succeeds |
| `npx tsc --noEmit -p .` | Exit 0 |
| Whole run in the page, real key events, Gentle | Won at 3:18, 36 of 36 penned, win screen and results shown, `progress` never fell, three meters and four counters always up |
| The same on Strong, final source | Won at 4:41, 36 of 36 penned, `progress` never fell |
| No input in the page, Wild | Lost at 1:40 with the end screen |
| Play again, pause | A new run starts from zero; the pause screen opens |
| Touch at 390x844: Call, Flash, Kick, Plant | Each did what it says: breath fell, the lamp emptied, the diver shot forward, a lantern was planted |
| Kit pieces at 320x640, 390x844, 844x390, 1280x720 | None overlaps another or leaves the view |
| Rules simulated, no input, 8 runs a tide | Lost every time, at 116, 108 and 100 s |

Simulated players (`steady` reacts in 0.35 s and sometimes drifts; `sharp` reacts in 0.15 s). They always know where everything is and rarely plant lanterns, so a person will play differently.

| Tide | steady, 8 runs | sharp, 10 runs |
| --- | --- | --- |
| Gentle | 8 won, 248 s on average | 10 won, 201 s |
| Strong | 2 won, 275 s | 10 won, 226 s |
| Wild | 2 won, 268 s | 4 won, 253 s, before Wild was eased |

The shortest sharp run on Gentle took 145 s, under the three minutes aimed for; its average is above it. The steady player reached act 2 at about 55 s and act 3 at about 130 to 170 s.

The design probe (`taste.mjs` at 320, 390 and 1440 wide) could not take its pictures of the real export here. On the copy that draws nothing, it passed 13 of 16 checks. The three failures:

- `render`: a script error from the stand-in renderer, not from the game.
- `share`: `index.html` has no description, favicon, `og:title` or `og:image`. That file is protected in this job.
- `chrome`: the kit's panel has both a border and a shadow (`src/platform/shell.css`, protected).

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Source, and touch in the page | Every chart mark has its own shape; reduced motion covers the new effects. Not checked: screen reader, 200% zoom |
| Layout | Measured at four sizes, pictures at 390 upright and wide | Kit pieces and overlay stay apart |
| Writing | Source, and every notice from the page runs | Lessons name the control for the device in use; the action is the verb Plant, the thing it sets down is a lantern |
| Typography | Source | Overlay still uses one size |
| Colors | Source and pictures | Text over the scene has a dark panel or outline; its contrast was not measured |
| UI | Source and pictures | Overlay stays flat |

Fixed during the review:

- High: the action name Lantern made the touch buttons wide enough to cover the meters on an upright phone. It is now Plant (`index.ts`).
- High: the objective was rewritten every frame, which made the page lay itself out each time. It is now written when it changes (`index.ts`, `readouts`).
- Medium: jellies gathered into walls that stopped a herd. They now keep about 8 m apart (`jellies.ts`, `SPREAD`).
- Medium: jellies read as flat purple discs from above. The bell is now clear, with a bright rim and threads that fan out (`medusae.ts`).
- Medium: clams were lost against the sand (`shells.ts`).
- Medium: a lantern whited out the seahorses under it (`lamps.ts`). The dimmer light was not pictured again.
- Low: the Breath meter was given a second label that the kit never shows. Running out now raises the words Out of breath (`index.ts`).

### Limitations

- Frame rate on a real graphics card was not measured. At low quality a frame is about 355,000 triangles in 59 draw calls with everything on show, against 282,000 in 33 for stage 1.
- Not pictured: medium and high quality, a surge, a moray carrying a seahorse, a filled pen, and the sideways phone with the new overlay.
- Whole runs in the page were by keyboard, on Gentle and Strong. Wild was won only in simulation. In those page runs no lantern was planted; planting was checked by touch and in the lantern picture.
- Not tested: physical phones, controllers with the new action, Safari, Firefox. Sound was not listened to.
