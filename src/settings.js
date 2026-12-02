/*
 * Settings utility: defaults, sanitising, trigger helpers, and the store that
 * keeps settings (global) and the wheels (per character) in api.preferences.
 * No DOM here.
 */

import { insertAt, swapItems } from './geometry.js';

export const MOD_NAME = 'radial-menu';
export const VERSION = '0.5.0';

export const MAX_SLOTS = 16;
export const MAX_WHEELS = 8;
export const MAX_WHEEL_NAME_LENGTH = 20;
export const MAX_MACROS = 50;
export const MAX_MACRO_NAME_LENGTH = 24;
export const MAX_MACRO_COMMAND_LENGTH = 100;

/** The trigger a character's first wheel gets. */
export const DEFAULT_TRIGGER = { kind: 'key', code: 'Backquote', key: '`', ctrl: false, alt: false, shift: false };

/** Mouse buttons a wheel can open from (MouseEvent.button). Left and right click stay with the game. */
export const MOUSE_BUTTONS = { 1: 'Middle mouse', 3: 'Mouse back', 4: 'Mouse forward' };

/**
 * The themes, as setting value -> name in the Theme list. Each is a light or dark colour set
 * (themeMode) and a wheel design (wheelStyle); our windows only follow the colour set.
 */
export const THEMES = {
    dark: 'Dark',
    light: 'Light',
    'ornate-dark': 'Ornate dark',
    'ornate-light': 'Ornate light',
};

/** 'light' | 'dark': the colour set a theme uses. */
export const themeMode = (theme) => (theme === 'light' || theme === 'ornate-light' ? 'light' : 'dark');

/** 'ornate' | 'classic': the wheel a theme draws. */
export const wheelStyle = (theme) => (String(theme).startsWith('ornate-') ? 'ornate' : 'classic');

export const DEFAULTS = {
    mode: 'release', // 'release' = letting go uses it, 'drift' = uses it once you drift far enough
    size: 100, // percent
    deadZone: 28, // px of drift before anything highlights
    driftDistance: 90, // px, drift mode only
    timeoutMs: 0, // 0 = never auto-hide
    showLabels: true,
    theme: 'dark', // one of THEMES: the look of the wheel and our windows
    scratchSlot: 35, // hotbar slot (0..35) the wheel borrows to fire things
    settleMs: 60, // wait between assigning that slot and pressing it
    launcher: { right: 145, top: 118 },
};

export const clamp = (v, lo, hi, d) => {
    v = Number(v);
    return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d;
};

export const sanitizeSettings = (raw) => {
    const r = raw && typeof raw === 'object' ? raw : {};
    const la = r.launcher && typeof r.launcher === 'object' ? r.launcher : {};
    return {
        mode: r.mode === 'drift' ? 'drift' : 'release',
        size: clamp(r.size, 60, 150, DEFAULTS.size),
        deadZone: clamp(r.deadZone, 10, 80, DEFAULTS.deadZone),
        driftDistance: clamp(r.driftDistance, 40, 250, DEFAULTS.driftDistance),
        timeoutMs: clamp(r.timeoutMs, 0, 10000, 0),
        showLabels: r.showLabels !== false,
        theme: Object.hasOwn(THEMES, r.theme) ? r.theme : DEFAULTS.theme,
        scratchSlot: Math.round(clamp(r.scratchSlot, 0, 35, DEFAULTS.scratchSlot)),
        settleMs: Math.round(clamp(r.settleMs, 0, 1000, DEFAULTS.settleMs)),
        launcher: {
            right: clamp(la.right, 0, 4000, DEFAULTS.launcher.right),
            top: clamp(la.top, 0, 4000, DEFAULTS.launcher.top),
        },
    };
};

/**
 * A slot is { type: 'skill'|'item'|'macro', id, name?, level?, castLevel? }. A macro slot's id points into the
 * macro library. A skill's `level` is the level it had when added (for display only); `castLevel` is the level
 * the player chose to use it at, left out to use the learned level.
 */
export const sanitizeSlots = (raw) => {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    const out = [];
    for (const s of raw) {
        if (!s || (s.type !== 'skill' && s.type !== 'item' && s.type !== 'macro')) continue;
        const id = Number(s.id);
        const k = s.type + ':' + id;
        if (!Number.isInteger(id) || id <= 0 || seen.has(k)) continue;
        seen.add(k);
        out.push({
            type: s.type,
            id,
            name: typeof s.name === 'string' ? s.name.slice(0, 40) : undefined,
            level: s.type === 'skill' && Number.isInteger(s.level) && s.level > 0 ? s.level : undefined,
            castLevel: s.type === 'skill' && Number.isInteger(s.castLevel) && s.castLevel > 0 ? s.castLevel : undefined,
        });
        if (out.length >= MAX_SLOTS) break;
    }
    return out;
};

/**
 * A trigger is { kind: 'key', code, key, ctrl, alt, shift } or { kind: 'mouse', button, ctrl, alt, shift },
 * or null (not set). A hotkey saved before there were several wheels has no kind: it is a key.
 */
export const sanitizeTrigger = (raw) => {
    if (!raw || typeof raw !== 'object') return null;
    const mods = { ctrl: !!raw.ctrl, alt: !!raw.alt, shift: !!raw.shift };
    if (raw.kind === 'mouse') {
        const button = Number(raw.button);
        return MOUSE_BUTTONS[button] ? { kind: 'mouse', button, ...mods } : null;
    }
    if (typeof raw.code !== 'string' || !raw.code) return null;
    return { kind: 'key', code: raw.code, key: String(raw.key ?? raw.code), ...mods };
};

/** Is `event` (a keyboard or mouse event) this trigger being pressed? */
export const matchesTrigger = (event, trigger) => {
    if (!trigger) return false;
    if (trigger.kind === 'mouse' ? event.button !== trigger.button : event.code !== trigger.code) return false;
    return (
        !!event.ctrlKey === trigger.ctrl &&
        !!event.altKey === trigger.alt &&
        !!event.shiftKey === trigger.shift &&
        !event.metaKey
    );
};

export const sameTrigger = (a, b) =>
    !!a &&
    !!b &&
    a.kind === b.kind &&
    (a.kind === 'mouse' ? a.button === b.button : a.code === b.code) &&
    a.ctrl === b.ctrl &&
    a.alt === b.alt &&
    a.shift === b.shift;

export const describeTrigger = (trigger) => {
    if (!trigger) return 'Not set';
    let main;
    if (trigger.kind === 'mouse') main = MOUSE_BUTTONS[trigger.button];
    else {
        const k = trigger.key && trigger.key.length === 1 ? trigger.key.toUpperCase() : trigger.key || trigger.code;
        main = k === ' ' ? 'Space' : k;
    }
    return [trigger.ctrl && 'Ctrl', trigger.alt && 'Alt', trigger.shift && 'Shift', main].filter(Boolean).join('+');
};

/**
 * A character's wheels: [{ id, name, trigger, slots }]. Ids are unique; a trigger already
 * used by an earlier wheel is dropped (two wheels can't open from the same key).
 */
export const sanitizeWheels = (raw) => {
    if (!Array.isArray(raw)) return [];
    const wheels = [];
    for (const entry of raw) {
        if (!entry || typeof entry !== 'object') continue;
        const id = Number(entry.id);
        if (!Number.isInteger(id) || id <= 0 || wheels.some((wheel) => wheel.id === id)) continue;
        let trigger = sanitizeTrigger(entry.trigger);
        if (wheels.some((wheel) => sameTrigger(wheel.trigger, trigger))) trigger = null;
        const name =
            (typeof entry.name === 'string' ? entry.name.trim().slice(0, MAX_WHEEL_NAME_LENGTH) : '') ||
            `Wheel ${wheels.length + 1}`;
        wheels.push({ id, name, trigger, slots: sanitizeSlots(entry.slots) });
        if (wheels.length >= MAX_WHEELS) break;
    }
    return wheels;
};

/** A name like "Wheel 3" that no wheel has yet. */
const freshWheelName = (wheels) => {
    for (let n = wheels.length + 1; ; n++) {
        const name = `Wheel ${n}`;
        if (!wheels.some((wheel) => wheel.name === name)) return name;
    }
};

/**
 * A macro command is an atcommand or charcommand: it has to start with @ or #.
 * Anything else would be sent to the server as ordinary chat.
 */
export const isValidMacroCommand = (text) =>
    typeof text === 'string' && text.length <= MAX_MACRO_COMMAND_LENGTH && /^[@#]\S/.test(text);

/** Macro library entries are { id, name, command, icon: { type: 'skill'|'item', id } | null }. */
export const sanitizeMacros = (raw) => {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    const macros = [];
    for (const entry of raw) {
        if (!entry || typeof entry !== 'object') continue;
        const id = Number(entry.id);
        const name = typeof entry.name === 'string' ? entry.name.trim().slice(0, MAX_MACRO_NAME_LENGTH) : '';
        const command = typeof entry.command === 'string' ? entry.command.trim() : '';
        if (!Number.isInteger(id) || id <= 0 || seen.has(id) || !name || !isValidMacroCommand(command)) continue;
        seen.add(id);
        const icon = entry.icon;
        const hasIcon =
            icon && (icon.type === 'skill' || icon.type === 'item') && Number.isInteger(icon.id) && icon.id > 0;
        macros.push({ id, name, command, icon: hasIcon ? { type: icon.type, id: icon.id } : null });
        if (macros.length >= MAX_MACROS) break;
    }
    return macros;
};

/** The next unused macro id. */
export const nextMacroId = (macros) => macros.reduce((highest, macro) => Math.max(highest, macro.id), 0) + 1;

/** api.preferences when the client has it, localStorage otherwise. */
const makePref = (api) => {
    const has = !!(api && api.preferences && typeof api.preferences.get === 'function');
    const LS = 'radial-menu:v3:';
    return {
        backend: has ? 'api.preferences' : 'localStorage',
        get(k, d) {
            try {
                if (has) {
                    const v = api.preferences.get(k, d);
                    return v === undefined ? d : v;
                }
                const raw = localStorage.getItem(LS + k);
                return raw ? JSON.parse(raw) : d;
            } catch {
                return d;
            }
        },
        set(k, v) {
            try {
                if (has) return api.preferences.set(k, v) !== false;
                localStorage.setItem(LS + k, JSON.stringify(v));
                return true;
            } catch {
                return false;
            }
        },
    };
};

/**
 * The one place settings and the wheels live. UI code reads store.settings /
 * store.wheels / store.loadout, changes them through the methods, and subscribes
 * with onChange ('settings' | 'wheels' | 'macros') to redraw.
 *
 * The settings window edits one wheel at a time (store.editingId): store.loadout is
 * that wheel's slots, and the *Loadout methods change that wheel.
 */
export const createStore = (api, charKey = () => null) => {
    const pref = makePref(api);
    const rawSettings = pref.get('settings', null);
    // Before there were several wheels, the one hotkey lived in the settings. Saving the settings
    // drops it, so keep it on its own for characters whose wheel hasn't been moved over yet.
    const oldHotkey = sanitizeTrigger(rawSettings && rawSettings.hotkey);
    if (oldHotkey) pref.set('legacyHotkey', oldHotkey);
    const legacyTrigger = sanitizeTrigger(pref.get('legacyHotkey', null)) || DEFAULT_TRIGGER;
    let settings = sanitizeSettings(rawSettings);
    let macros = sanitizeMacros(pref.get('macros', []));
    let wheels = [];
    let wheelsKey = null;
    let editingId = null;
    const subs = new Set();
    const emit = (kind) =>
        subs.forEach((fn) => {
            try {
                fn(kind);
            } catch (e) {
                console.warn('[radial-menu] subscriber failed', e);
            }
        });

    /** This character's wheels. A character from before there were several gets its old wheel as "Wheel 1". */
    const loadWheels = (k) => {
        const saved = sanitizeWheels(pref.get('wheels:' + k, null));
        if (saved.length) return saved;
        const migrated = sanitizeWheels([
            { id: 1, name: 'Wheel 1', trigger: legacyTrigger, slots: pref.get('loadout:' + k, []) },
        ]);
        pref.set('wheels:' + k, migrated);
        return migrated;
    };

    const editing = () => wheels.find((wheel) => wheel.id === editingId) || wheels[0];

    const saveWheels = (next) => {
        wheels = sanitizeWheels(next);
        if (!wheels.some((wheel) => wheel.id === editingId)) editingId = wheels[0] ? wheels[0].id : null;
        pref.set('wheels:' + wheelsKey, wheels);
        emit('wheels');
    };

    const changeWheel = (id, change) => {
        store.ensureWheels();
        saveWheels(wheels.map((wheel) => (wheel.id === id ? { ...wheel, ...change(wheel) } : wheel)));
    };

    const store = {
        backend: pref.backend,
        get settings() {
            return settings;
        },
        /** This character's wheels: [{ id, name, trigger, slots }]. */
        get wheels() {
            return wheels;
        },
        get wheelsKey() {
            return wheelsKey;
        },
        /** The id of the wheel the settings window is editing. */
        get editingId() {
            const wheel = editing();
            return wheel ? wheel.id : null;
        },
        /** The wheel the settings window is editing, or undefined before any are loaded. */
        get editingWheel() {
            return editing();
        },
        /** The slots of the wheel being edited. */
        get loadout() {
            const wheel = editing();
            return wheel ? wheel.slots : [];
        },
        /** The macro library: shared by every character, unlike the wheels. */
        get macros() {
            return macros;
        },
        onChange(fn) {
            subs.add(fn);
            return () => subs.delete(fn);
        },
        patchSettings(patch) {
            settings = sanitizeSettings({ ...settings, ...patch });
            pref.set('settings', settings);
            emit('settings');
        },
        resetSettings() {
            settings = sanitizeSettings({ ...DEFAULTS, launcher: settings.launcher });
            pref.set('settings', settings);
            emit('settings');
        },
        setLauncher(pos) {
            settings = sanitizeSettings({ ...settings, launcher: pos });
            pref.set('settings', settings);
        },
        setMacros(next) {
            macros = sanitizeMacros(next);
            pref.set('macros', macros);
            emit('macros');
        },
        /** Load this character's wheels if the character changed. Returns them. */
        ensureWheels() {
            const k = charKey() || 'unassigned';
            if (k !== wheelsKey) {
                wheelsKey = k;
                wheels = loadWheels(k);
                editingId = wheels[0] ? wheels[0].id : null;
                emit('wheels');
            }
            return wheels;
        },
        /** Edit this wheel in the settings window. */
        selectWheel(id) {
            if (id === editingId || !wheels.some((wheel) => wheel.id === id)) return;
            editingId = id;
            emit('wheels');
        },
        /** Add an empty wheel with no trigger and select it. Returns null, or 'full'. */
        addWheel() {
            store.ensureWheels();
            if (wheels.length >= MAX_WHEELS) return 'full';
            const id = wheels.reduce((highest, wheel) => Math.max(highest, wheel.id), 0) + 1;
            editingId = id;
            saveWheels([...wheels, { id, name: freshWheelName(wheels), trigger: null, slots: [] }]);
            return null;
        },
        /** Delete a wheel. The last one stays. */
        removeWheel(id) {
            store.ensureWheels();
            if (wheels.length <= 1) return;
            const index = wheels.findIndex((wheel) => wheel.id === id);
            if (index < 0) return;
            const next = wheels.filter((wheel) => wheel.id !== id);
            if (editingId === id) editingId = next[Math.max(0, index - 1)].id;
            saveWheels(next);
        },
        renameWheel(id, name) {
            const trimmed = String(name || '')
                .trim()
                .slice(0, MAX_WHEEL_NAME_LENGTH);
            if (trimmed) changeWheel(id, () => ({ name: trimmed }));
        },
        /** Returns null when set, or { takenBy: name } when another wheel already opens from it. */
        setWheelTrigger(id, trigger) {
            store.ensureWheels();
            const clean = sanitizeTrigger(trigger);
            const other = wheels.find((wheel) => wheel.id !== id && sameTrigger(wheel.trigger, clean));
            if (other) return { takenBy: other.name };
            changeWheel(id, () => ({ trigger: clean }));
            return null;
        },
        /** The wheel that `event` (a key or mouse press) opens, or undefined. */
        wheelFor(event) {
            return store.ensureWheels().find((wheel) => matchesTrigger(event, wheel.trigger));
        },
        /** Take a macro off every one of this character's wheels. */
        removeMacroEverywhere(macroId) {
            store.ensureWheels();
            saveWheels(
                wheels.map((wheel) => ({
                    ...wheel,
                    slots: wheel.slots.filter((slot) => !(slot.type === 'macro' && slot.id === macroId)),
                }))
            );
        },
        setLoadout(next) {
            store.ensureWheels();
            const wheel = editing();
            if (wheel) changeWheel(wheel.id, () => ({ slots: sanitizeSlots(next) }));
        },
        /**
         * Put { type, id, name?, level? } on the wheel being edited at `index` (the end by default).
         * Returns null when added, or why not: 'full' | 'duplicate'.
         */
        addToLoadout(entry, index) {
            store.ensureWheels();
            const current = store.loadout;
            if (current.length >= MAX_SLOTS) return 'full';
            if (current.some((slot) => slot.type === entry.type && slot.id === entry.id)) return 'duplicate';
            const { type, id, name, level } = entry;
            store.setLoadout(insertAt(current, index ?? current.length, { type, id, name, level }));
            return null;
        },
        /** Use the skill at `index` at this level, or at the learned level when `level` is null. */
        setSlotCastLevel(index, level) {
            const slot = store.loadout[index];
            if (!slot || slot.type !== 'skill') return;
            const next = store.loadout.slice();
            next[index] = { ...slot, castLevel: level ?? undefined };
            store.setLoadout(next);
        },
        removeFromLoadout(index) {
            store.setLoadout(store.loadout.filter((_, i) => i !== index));
        },
        /** Exchange the slots at two positions; every other slot stays where it is. Out-of-range is ignored. */
        swapInLoadout(first, second) {
            const count = store.loadout.length;
            if (first === second || first < 0 || second < 0 || first >= count || second >= count) return;
            store.setLoadout(swapItems(store.loadout, first, second));
        },
    };
    return store;
};
