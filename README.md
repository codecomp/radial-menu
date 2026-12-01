# Radial Menu 0.7.1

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
    index.jsx           entry point: shadow-root host, renders the components below
    app.js              shared services (bridge, store, toasts, input guard, slot info) + game events
    hooks.js            AppContext, a tiny observable value, useStore / useValue / usePointerGuard
    fire.js             using a slot: hotbar for skills and items, a command for macros
    components/
      Settings.jsx        the settings window (contents in settings/)
      SettingsButton.jsx  the draggable launcher button
      RadialMenu.jsx      the overlay: hotkey, drift, fire
      Toasts.jsx          short messages at the bottom of the screen
      Wheel.jsx           wheel renderer (used by the overlay and the settings preview)
      Badge.jsx           skill / item / macro icon with initials fallback
      settings/           window frame, wheel list, picker tabs, wheel preview, slot list; the options window (options, diagnostics)
        macros/           the Macros tab: library of named commands with an icon
    bridge.js           everything that talks to the game through `api`
    settings.js         defaults, sanitising, hotkey helpers, settings + per-character loadout store
    skill-info.js       skill name / icon aegisName lookups, backed by skill-data.js
    geometry.js         pure wheel maths
    styles.css          Tailwind entry + theme (colours, px scales) and the shared button/field look;
                        imported with `?inline` and injected into each shadow root
    cx.js               joins class names
  renewal/
    skill-data.js       (generated): export const SKILLS = { 5: { name: 'Bash', aegisName: 'sm_bash', lower: true }, ... }
  pre-renewal/
    skill-data.js       (generated): export const SKILLS = { 5: { name: 'Bash', aegisName: 'sm_bash', lower: true }, ... }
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

- Type `@radial` or click the Radial Menu button to open settings. The first wheel opens on `` ` `` (hold).
- Add more wheels with **+** above the wheel preview (up to 8). Give each a name and its own key or mouse button to hold:
  any key with Ctrl / Alt / Shift, or the middle, back or forward mouse button. Two wheels can't share one.
- Add skills and items by clicking or dragging them onto the selected wheel. Skills can also be added by ID, items by ID or search.
- Skills that the game lets you use below their learned level (Bash, Heal, Fire Bolt...) get a level box in the "On this wheel" list:
  "Max" follows your learned level, or pick a lower one. Other skills always use the learned level.
  The game can't put a skill on the hotbar below its learned level, so the wheel presses the skill and then turns the
  mouse wheel for you while the target cursor is up, as you would by hand. That's why self skills (Teleport, Endure...)
  can't be lowered: they're used without a target cursor.
- Each character has its own wheels (names, keys and contents); the other settings are shared.
- Items: if they do nothing, flip "Items use" between "Inventory index" and "Item ID" in the settings.

## Skill names and icons

The server only knows skill ids and levels, so names and icons come from `client/skill-data.js`. Its `SKILLS` table is keyed by
skill id; each entry needs `name`, `aegisName` (the skill's internal name, e.g. `KN_PIERCE`; lower-cased it is the icon's
file name) and `lower` (whether it can be used below the learned level). The icon is loaded with `api.screens.image('item/<aegisName>.bmp')`. Only usable skills belong in the table: the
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

Settings window > Options… > Run check (in the Diagnostics section) shows what the server script answered, which API pieces exist, and the last
use. Copy report sends all of it.
