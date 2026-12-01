# Radial Menu 0.2.0

Hold a key, a wheel of your chosen skills and items appears at the mouse, drift towards one, release the key to use it.

## Install

Build first (`npm install`, then `npm run build`), then copy this folder to the mods directory (or Settings > Mods > Install a mod), then **restart the app AND the server**:
the server restart loads `npc/radial-menu.txt`, which is how the client learns your skills and item counts.
Check the server log for `radial-menu: loaded`.

```
radial-menu/
  mod.json
  npc/radial-menu.txt   answers the client: your skills, item counts, inventory indexes
  client/               built by `npm run build` from src/ (don't edit; this is what the game serves)
  src/                  client source, compiled by Vite (Preact + Tailwind available)
    index.js            entry point; loads ui.js (dynamic import, so a bad import shows an error)
    ui.js               parent: overlay host, launcher button, shared helpers, game events
    ui-radial.js        the overlay: hotkey, drift, fire
    ui-settings.js      the settings window
    ui-macros.js        the Macros tab: library of named commands with an icon
    wheel.js            wheel renderer + its CSS (used by both UIs)
    bridge.js           everything that talks to the game through `api`
    settings.js         defaults, sanitising, hotkey helpers, settings + per-character loadout store
    skill-info.js       skill name / icon aegisName lookups, backed by skill-data.js
    geometry.js         pure wheel maths
    dom.js              small DOM helpers
    styles.css          Tailwind entry; import with `?inline` and inject into the shadow root
  renewal/
    skill-data.js       (generated): export const SKILLS = { 5: { name: 'Bash', aegisName: 'sm_bash' }, ... }
  pre-renewal/
    skill-data.js       (generated): export const SKILLS = { 5: { name: 'Bash', aegisName: 'sm_bash' }, ... }
  tools/                npm run build:skills; generates skill data, ignored by the game
```

## Develop

```
npm install
npm run build     # src/ -> client/ (minified)
npm run dev       # rebuild on change, unminified with inline source maps
```

`skill-data.js` is deliberately left out of the bundle: the game serves it from `renewal/client/` or `pre-renewal/client/`.

## Use

- Type `@radial` or click the ring button to open settings. Default hotkey is `` ` `` (hold).
- Add skills and items by clicking or dragging them onto the wheel. Skills can also be added by ID, items by ID or search.
- Each character has its own wheel; settings are shared.
- Items: if they do nothing, flip "Items use" between "Inventory index" and "Item ID" in the settings.

## Skill names and icons

The server only knows skill ids and levels, so names and icons come from `client/skill-data.js`. Its `SKILLS` table is keyed by
skill id; each entry needs `name` and `aegisName` (the skill's internal name, e.g. `KN_PIERCE`; lower-cased it is the icon's
file name). The icon is loaded with `api.screens.image('item/<aegisName>.bmp')`. Only usable skills belong in the table: the
skill picker lists learned skills that are in it, so leaving passives out hides them. A skill that is missing from the table
can still be on a wheel (it shows as `Skill #id`), it just can't be added from the picker.

## Items

The game only accepts an item by its inventory position, and only the server script can read that. The script reports it
counting from 0, while the game's hotbar counts from 2, so the client adds 2 (`SERVER_TO_CLIENT_INDEX_OFFSET` in `bridge.js`).
Nothing to configure. If an item can't be found, the wheel says so instead of firing something else.

## Macros

The Macros tab keeps a library of named commands, shared by every character. A macro is a name, a command that starts with
`@` or `#` (for example `@autoloot`), and an optional picture borrowed from a skill or an item. Put a macro on the wheel like
anything else; picking it sends the command to the server as you (`api.server.command`). Nothing comes back, so the wheel can
only say "Sent @autoloot"; whatever the server replies appears in chat. A wheel slot points at the macro, so editing a macro
changes it everywhere, and deleting one removes it from the current character's wheel.

## Diagnostics

Settings window > Diagnostics > Run check shows what the server script answered, which API pieces exist, and the last
use. Copy report sends all of it.
