# Kelp Shepherd: design

What is implemented, where it lives, and what was checked. Two parts own the look:

- **The game** (`src/game/**`): the 3D reef and everything drawn on the HUD canvas.
- **The platform kit** (`src/platform/shell.css`, read-only): title, pause, settings, controls and end screens, meters, counters, notices and touch buttons. The game only gives it words, three theme colours and values.

## Overview

A real-time 3D game seen from above. A diver with a lamp on a crook calls glowing seahorses out of kelp and leads them into three pens of whale ribs before the tide turns. A moray eel hunts the strays, jellies scatter them, and surges carry them off.

One idea carries the look: **warm, living light in a cool, dim sea.** Anything that glows matters to play (seahorses, lamp, pearls, lanterns, pen gates and shells). The one cold glow is violet, and it stings. Everything else is lit by one blue moon, a hemisphere light and a moving net of light on the sand, all kept low so the glow leads the eye. The water changes with the run: teal in slack water, deeper blue in the bloom, indigo at the turn, and violet as the tide is about to go.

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
- **The end** plays out for 2.4 seconds before the end screen (`leave()` in `index.ts`): beams and ripples from all three pens on a win, the current carrying everything off when the tide turns, the lamp going dark when health runs out.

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
| Water by act, and as the tide turns | `0x05283a 0x0a2050 0x171b4c`, `0x2b1836` | `DEEP`, `TURNED` in `reef.ts` |
| Moon, hemisphere sky and ground | `0xa8d8ff`, `0x69b4e6`, `0x12303c` | `reef.ts` |
| Lamp light | `0xffc88a` | `diver.ts` |
| Corals | `0xe8644e 0xe09a4c 0xc9568f 0x8f5f9c 0xcfae58 0x3fa8a0` | `reef.ts` |
| Ripples: call, flash, danger, sting | `0xffcf86`, `0xf4fff0`, `0xff4a3a`, `0xb98cff` | `rings.ts`, `show()` in `index.ts` |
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
- Pen counts, the prey mark and the ring round a pearl are drawn only where they fit inside `free` and off the chart. A count's pill is as wide as its words.
- Pointers and surge arrows sit around the diver and move inward until they are inside `free` (`reach()`). The row of five followers goes above the diver when there is no room below.
- Rising words step up over a pen count or over each other, and are drawn only where they fit.
- Behind a menu the camera frames the diver around the panel: above it on an upright phone, to its right elsewhere (`placeCamera`). A few seahorses keep the diver company on the title screen.
- End screen values stay short (`36/36`), or they wrap in the two columns of a short view.
- Action names stay short (Call, Flash, Kick, Plant). A longer one widens the kit's touch buttons over the meters on an upright phone.
- The camera is 24 m from the diver and looks down at 1.0 rad (0.72 to 1.38 with look). On a narrow view it moves back by up to 1.45 times (`placeCamera` in `index.ts`).

## Elevation & Depth

- Depth in the scene comes from fog (`FogExp2`, 0.0155), one shadow-casting moon whose 52 m shadow box follows the diver, shafts of light, specks that hang in the water and slide past as the camera moves (`snow.ts`), and pools of light under each seahorse.
- Everything that stands on the floor has a dark patch painted under it, with pale paths worn to each pen (`ground.ts`). Swimmers have a soft one that follows them (`blobs.ts`). Low quality has no shadows, so there these do all the work.
- Water takes the red out of what lies deep and leaves it in what stands tall (`underwater()`).
- The lens (`post.ts`, medium and high quality): bloom (strength 0.62, radius 0.7, threshold 0.9), a slow waver, a little colour split at the corners, cool shadows and warm lights, and dark edges. The waver grows in a surge and stops with reduced motion. `underwater()` caps every lit surface at `BRIGHTEST` (5).
- Kelp between the camera and the diver dissolves (`cutaway` in `water.ts`).
- Kit panels carry a 1px border and a shadow. The overlay is flat.

## Shapes

- Models are built from one swept tube of varying thickness (`sweep()` in `shapes.ts`) and joined into single meshes: curved and tapering, with no boxes except the fins.
- Overlay marks are round (chart, prey ring, pen counts with a 13px radius) or arrowheads (diver, pointers).
- Kit panels use a 24px radius, 20px on upright phones and 18px in short views; buttons are pills.

## Components

| Component | Source | Notes |
| --- | --- | --- |
| Underwater material | `underwater(material, look)`, `water.ts` | Use for every lit surface. `look`: `sway`, `cutaway`, `caustic`, `glow`, `swims` (tail and fin motion), `floor` |
| Ripples | `buildRings()`, `rings.ts` | One per event in its own colour, bright at the front; also the call and a lantern's ring |
| Scenery tiles | `scatter()`, `reef.ts` | Still scenery in 34 m tiles, so what is out of view is not drawn |
| Painted surfaces | `textures.ts` | Colour and relief pairs: sand, rock, kelp, coral, brain coral, eel, plates |
| Reef, pens | `reef.ts`, `pens.ts` | Instanced scenery; a pen lights one shell per seahorse, sends up a beam as each comes in, and closes when full. One light serves all three pens |
| Clams, lanterns | `shells.ts`, `lamps.ts` | A shell opens about its hinge; a lantern's ring marks where its guard ends |
| Creatures | `diver.ts`, `seahorses.ts`, `moray.ts`, `medusae.ts` | View only; they read state and change none |
| Rules | `run.ts`, `tuning.ts`, `flock.ts`, `eel.ts`, `jellies.ts`, `clams.ts`, `lanterns.ts`, `surge.ts`, `map.ts` | No drawing, so they can be simulated |
| Words | `Coach`, `coach.ts` | Lessons wait their turn and are given once a run; news goes straight up |
| Overlay | `drawOverlay()`, `overlay.ts` | Chart, pen counts, followers, prey mark, pointers, surge arrows, rising words, screen edges |
| Sound | `createSound()`, `audio.ts` | See Sound |

### Sound

All of it is made in `audio.ts` and goes through one limiter to `kit.audio.out`.

- **Bed**: low water noise and slow chords, always on, on the title and end screens too.
- **Music**: a harp in slack water, a bass and a pulse from the bloom, drums at the turn. The tempo rises with each act. A tune comes in once a few seahorses are home, grows as pens fill, and falls silent while the moray is close.
- **Voices**: the diver's hummed call, chirps from followers, a glassy ring near a jelly, two beating low notes near a moray, a heartbeat as the tide runs out.
- **Effects**: one for each event, panned and faded by where it happens (`place()`).

### Events

Every action and every hit answers in the same step with light, particles, sound and a word: `show()` in `index.ts` holds them all. Reduced motion removes camera shake, the short slowing of time on a hit, the draw back on a kick, moving arrows, the hit flash, the blinking diver and pulsing marks, and cuts the lamp flash to 30 per cent. Reduced motion also stills the lens. Low quality drops the lens and shadows and thins plants, fish and particles.

## Do's and Don'ts

- Do make a thing glow only if the player should go to it, follow it or fear it.
- Do pass new materials through `underwater()`, or they will look dry and can overdrive the bloom.
- Do place anything new on the HUD canvas from `layout.free`, and test all three shapes.
- Don't use the alarm red for anything but danger, or colour as the only signal.
- Don't put rules in the view files or drawing in the rule files.

To add a place: add its circle or site to `map.ts`, build it in `reef.ts` with `instances()` and `underwater()`, and add it to `drawChart()` if players must find it.

## Validation

These are the results for stage 3. The README covers install, preview and rebuild; it and `index.html` are protected files in this job.

**How it was measured.** The machine has no graphics card. Headless Chromium 161 drew in software at 3 to 12 seconds a frame. Whole runs were played in a test build of the same source that takes the kit's frames one at a time and draws only when a picture is wanted. Rules, input, HUD and screens are the shipped code. A scripted player drove it with key events, a simulated controller, or touch events on the kit's stick and buttons.

### Commands and results

| Check | Result |
| --- | --- |
| `npm run build` | Source check clean (31 files), build succeeds, 854 kB of script |
| `npx tsc --noEmit -p .` | Exit 0 |
| Whole run, keyboard, Strong | Won at 4:05, 36/36 penned, win screen and results shown |
| Whole run, touch at 390x844, Strong | Won at 4:09 |
| Whole run, controller, Strong and Wild | Won at 3:24 and 4:25 (before the last overlay and camera fixes) |
| Mouse and keys | Left button calls, right button flashes, Shift kicks, E plants, L looks, P pauses and time stops, Restart and Play again start from zero |
| No input, Gentle, Strong, Wild | Lost at 118.4, 110.5 and 102.4 s, end screen included |
| Overlay against kit pieces, every half second or less of whole runs, several lanterns planted | No overlap at 1280x720 (1427 checks), 390x844 (509), 844x390 with reduced motion (556). No kit piece overlaps another or leaves the view |
| Sound rendered offline for 44 s of staged play | Never silent. About -21 dB calm, -15 dB busy, peak 0.77, no clipped samples. All 29 effects sound |
| Sound in a live page | Sound clock running, no silent window in 4 s |
| The built `dist/`, title and play at 390x844 and 844x390 | Loads its own script and style only, no console error, no sideways scroll |
| Cost of a frame at 1280x720, high quality | About 750,000 triangles with shadows, 240 draw calls, 2 ms of script |

Pictures were looked at for: the title (wide, upright), calling, penning, a full pen, a lantern, the flash, the moray rearing and hunting, jellies, a surge, the tide lost, the win, low quality, and the end screen at three sizes.

The design probe (`taste.mjs`) timed out on the real export, because software drawing never pauses long enough for its screenshot. On a copy that draws one plain frame and is otherwise the same it passed 14 of 16. The two failures are in protected files:

- `share`: `index.html` has no description, favicon, `og:title` or `og:image`, and its title is "Game".
- `chrome`: the kit's panel has both a border and a shadow (`src/platform/shell.css`).

### Better Interface review

| Domain | Coverage | Result |
| --- | --- | --- |
| Accessibility | Source, keyboard and touch in the page, reduced motion in a whole run | Every chart mark has its own shape; focus ring seen on Play and Play again. Not checked: screen reader, 200% zoom |
| Layout | Pixels and pictures at three sizes, probe at 320, 390 and 1440 | Clean after the fixes below |
| Writing | Source and pictures | Briefing cut to three short sentences; the tagline no longer repeats it |
| Typography | Source, probe | Overlay keeps one size; probe passes sizes and faces |
| Colors | Pictures, probe contrast check on the title | Text over the scene has a dark panel or outline. Its contrast over the moving scene was not measured |
| UI | Source and pictures | Overlay stays flat |

Fixed in this stage:

- High: the chart stayed on screen behind the end panel in Chromium (`clearOverlay`, `overlay.ts`).
- High: the scene was lit like a lawn by day, and the seahorses' glow was lost in it (`reef.ts`, `seahorses.ts`, `post.ts`).
- Medium: seahorses bleached white in a group or a pen (`seahorses.ts`, `pens.ts`).
- Medium: "10 of 12" ran over its dot, and rising words over the pill (`overlay.ts`).
- Medium: a surge arrow could touch the notice on a sideways phone (`reach()`, `overlay.ts`).
- Medium: results wrapped on the end screen of a sideways phone (`finish()`, `index.ts`).
- Medium: at low quality scenery had nothing under it (`ground.ts`, `blobs.ts`).
- Low: the diver was hidden behind the title panel on an upright phone (`placeCamera`, `index.ts`).

### Limitations

- **The frame rate on a real graphics card was not measured**, so 30 frames a second at 1280x720 is unproven here. The kit lowers the resolution if the rate stays low.
- Nobody has listened to the sound. It was measured, not heard.
- Not tested: physical phones, a physical controller, Safari, Firefox.
- The scripted player always knows where everything is. On Gentle it finishes with the tide clock nearly full, so practised players may want Strong or Wild.
