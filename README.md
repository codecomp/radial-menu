# Radial Menu 0.1.0

Hold a key, a wheel of your chosen skills and items appears at the mouse, drift towards one, release the key to use it.

## Install

Copy this folder to the mods directory (or Settings > Mods > Install a mod), then **restart the app AND the server**:
the server restart loads `npc/radial-menu.txt`, which is how the client learns your skills and item counts.
Check the server log for `radial-menu: loaded`.

```
radial-menu/
  mod.json
  npc/radial-menu.txt   answers the client: your skills, item counts, inventory indexes
  client/
    index.js            entry point; loads ui.js (dynamic import, so a bad import shows an error)
    ui.js               parent: overlay host, launcher button, shared helpers, game events
    ui-radial.js        the overlay: hotkey, drift, fire
    ui-settings.js      the settings window
    wheel.js            wheel renderer + its CSS (used by both UIs)
    bridge.js           everything that talks to the game through `api`
    settings.js         defaults, sanitising, hotkey helpers, settings + per-character loadout store
    skill-info.js       skill name / icon aegisName lookups, backed by skill-data.js
    geometry.js         pure wheel maths
    dom.js              small DOM helpers
  renewal/
    skill-data.js       (generated): export const SKILLS = { 5: { name: 'Bash', aegisName: 'sm_bash' }, ... }
  pre-renewal/
    skill-data.js       (generated): export const SKILLS = { 5: { name: 'Bash', aegisName: 'sm_bash' }, ... }
  tools/                node tools/build-skills.js; generates skill data, ignored by the game
```

## Use

- Type `@radial` or click the ring button to open settings. Default hotkey is `` ` `` (hold).
- Add skills and items by clicking or dragging them onto the wheel.
- Each character has its own wheel; settings are shared.

## Skill names and icons

The server only knows skill ids and levels, so names and icons come from `client/skill-data.js`. Its `SKILLS` table is keyed by
skill id; each entry needs `name` and `aegisName` (the icon name, e.g. `kn_pierce`). The icon is loaded with
`api.screens.image('item/<aegisName>.bmp')`. Skills missing from the table still work; they show as `Skill #id` with initials.

## Items

The game only accepts an item by its inventory position, and only the server script can read that. The script reports it
counting from 0, while the game's hotbar counts from 2, so the client adds 2 (`SERVER_TO_CLIENT_INDEX_OFFSET` in `bridge.js`).
Nothing to configure. If an item can't be found, the wheel says so instead of firing something else.

## Diagnostics

Settings window > Diagnostics > Run check shows what the server script answered, which API pieces exist, and the last
use. Copy report sends all of it.
