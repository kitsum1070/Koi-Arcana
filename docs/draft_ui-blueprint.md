# Draft UI Blueprint

> Edited by the user on 23 Dec 2026 (22:45)
> Treat every screen, label, flow, and art slot below as open to revision.
> *Everything can be subjected to changes during the development.*

## Example daily scenarios

These walkthroughs illustrate one possible way fragmented free time and long-term goals could interact.

1. At 14:12 during a lecture, the user thinks of preparing tomorrow's breakfast, opens the PWA, taps `+`, enters the note, selects `10m` and `At home`, and saves it quickly.
2. At 17:40 waiting for the bus, instead of opening Threads, the user opens the PWA and taps `5m` and `Anywhere`. The navigator shows one card tied to the long-term goal of boosting English (for example shadowing a 1-minute clip), filtering out the breakfast task because the user is away from home. Marking it done updates the navigator expression and logs the completed moment.
3. At 21:30 at home with 15 minutes free, the user taps `15m` and `At home`. The breakfast task now qualifies. Tapping `Another` swaps it for an alternative such as a saved article or a short step toward sending a CV (for example tightening two project bullets).

## Navigation options under consideration

| Option   | Tabs                        | Trade-off summary                                                                                                                               |
| -------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Option A | `Now` and `Goals`           | Keeps saved reading inside the `Now` suggestion pool alongside chores and goal micro-steps, leaving bookmarks on the user's existing Start Page |
| Option B | `Now`, `Goals`, and `Shelf` | Adds a `Shelf` tab to browse saved reading items and pinned app shortcuts as a quiet categorised list                                           |

User comment: *Option B looks better.*

## Exploratory mobile wireframes (390px)

Markers labelled `[ART]` denote candidate places where custom user-made assets could replace standard UI visuals.

User feedback: *I would not approve the design stated in the blueprint markdown yet. Please propose an updated design, please produce a html file to increase its fidelity. I prefer reading a high fidelity prototype so you might also include the flow in your prototype.*

```text
SCREEN 1: NOW (HOME / RESCUE)             SCREEN 2: GOALS
+---------------------------------+       +---------------------------------+
| Tue 23 Dec · Winter  [Theme][+] |       | Long-term goals             [+] |
+---------------------------------+       +---------------------------------+
| [ART: subtle seasonal corner]   |       | +-----------------------------+ |
| +---------------+               |       | | [ART: stamp] Boost English  | |
| |   Character   |  +----------+ |       | | 4 wins this month           | |
| |  (waist-up,   |<<| "Got ten | |       | | Next tiny steps:            | |
| |   breathing,  |  |  mins?   | |       | |  o Shadow 1-min clip (5m)   | |
| |   blinking)   |  |  Let's   | |       | |  o Read 1 article (10m)     | |
| +---------------+  |  use it."| |       | |  + Add one <15m step        | |
|                    +----------+ |       | +-----------------------------+ |
|                                 |       |                                 |
|  [ 5m ]  [ 15m ]  [ 30m ]       |       | +-----------------------------+ |
|  [ Anywhere ]  [ At home ]      |       | | [ART: stamp] Send CV        | |
|                                 |       | | 2 wins this month           | |
| +-----------------------------+ |       | | Next tiny steps:            | |
| | [Goal: Send CV] · 10m · Home| |       | |  o Fix 2 project bullets    | |
| |                             | |       | |  o Bookmark 3 grad roles    | |
| | Rewrite 2 bullets on the    | |       | |  + Add one <15m step        | |
| | Koi-Jarvis project entry.   | |       | +-----------------------------+ |
| |                             | |       |                                 |
| | [ Another ]      [  Done  ] | |       |  Rescued moments log (14)  ->   |
| +-----------------------------+ |       |  (quiet archive, zero streaks)  |
+---------------------------------+       +---------------------------------+
|   (Now)     Goals    [Shelf?]   |       |    Now     (Goals)   [Shelf?]   |
+---------------------------------+       +---------------------------------+

OVERLAY: QUICK CAPTURE (+)                SCREEN 3 (OPTIONAL): THEME & ROOM
+---------------------------------+       +---------------------------------+
| What popped into your head?     |       | Themes & Atmosphere             |
| +-----------------------------+ |       |  [* Crimson Study]  [Warm Paper]|
| | Prepare tomorrow's breakfast| |       |  [Midnight Ink]     [Seasonal]  |
| +-----------------------------+ |       |                                 |
| Duration:  (5m) [15m] (30m)     |       | Seasonal & Festive              |
| Context:   (Anywhere) [At home] |       |  Auto festivals:  [ON]          |
| Kind:      [One-off] (Repeat)   |       |  Custom dates: Birthday, Exams  |
| Link to:   (None) (English)(CV) |       |                                 |
|                       [ Save ]  |       | Navigator preview (full-body)   |
+---------------------------------+       +---------------------------------+
```

## Candidate custom art slots

These are optional starting points to inform future custom artwork once the layout is settled.

- Subtle tileable surface textures (such as paper grain, fabric weave, or dot grids) tailored per theme.
- Small hand-drawn stamps or seals for goal categories and rescued-moment records.
- Restrained corner motifs for seasonal atmosphere (such as winter snow, plum blossom for Lunar New Year, or a lantern for Mid-Autumn Festival) kept clear of main text.
- Custom speech bubble tails or frame accents matching each character's visual style.

User comments: *Please prioritise reusing things from `manosaba` folder first.*