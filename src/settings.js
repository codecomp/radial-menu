/*
 * Settings utility: defaults, sanitising, hotkey helpers, and the store that
 * keeps settings (global) and the loadout (per character) in api.preferences.
 * No DOM here.
 */

import { insertAt, swapItems } from './geometry.js';

export const MOD_NAME = 'radial-menu';
export const VERSION = '0.5.0';

export const MAX_SLOTS = 16;
export const MAX_MACROS = 50;
export const MAX_MACRO_NAME_LENGTH = 24;
export const MAX_MACRO_COMMAND_LENGTH = 100;

export const DEFAULTS = {
    hotkey: { code: 'Backquote', key: '`', ctrl: false, alt: false, shift: false },
    mode: 'release', // 'release' = key up uses it, 'drift' = uses it once you drift far enough
    size: 100, // percent
    deadZone: 28, // px of drift before anything highlights
    driftDistance: 90, // px, drift mode only
    timeoutMs: 0, // 0 = never auto-hide
    showLabels: true,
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
    const hk = r.hotkey && typeof r.hotkey.code === 'string' ? r.hotkey : DEFAULTS.hotkey;
    const la = r.launcher && typeof r.launcher === 'object' ? r.launcher : {};
    return {
        hotkey: {
            code: String(hk.code),
            key: String(hk.key ?? hk.code),
            ctrl: !!hk.ctrl,
            alt: !!hk.alt,
            shift: !!hk.shift,
        },
        mode: r.mode === 'drift' ? 'drift' : 'release',
        size: clamp(r.size, 60, 150, DEFAULTS.size),
        deadZone: clamp(r.deadZone, 10, 80, DEFAULTS.deadZone),
        driftDistance: clamp(r.driftDistance, 40, 250, DEFAULTS.driftDistance),
        timeoutMs: clamp(r.timeoutMs, 0, 10000, 0),
        showLabels: r.showLabels !== false,
        scratchSlot: Math.round(clamp(r.scratchSlot, 0, 35, DEFAULTS.scratchSlot)),
        settleMs: Math.round(clamp(r.settleMs, 0, 1000, DEFAULTS.settleMs)),
        launcher: {
            right: clamp(la.right, 0, 4000, DEFAULTS.launcher.right),
            top: clamp(la.top, 0, 4000, DEFAULTS.launcher.top),
        },
    };
};

/** A slot is { type: 'skill'|'item'|'macro', id, name?, level? }. A macro slot's id points into the macro library. */
export const sanitizeLoadout = (raw) => {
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
        });
        if (out.length >= MAX_SLOTS) break;
    }
    return out;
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

export const matchesHotkey = (e, hk) => {
    return (
        e.code === hk.code &&
        !!e.ctrlKey === hk.ctrl &&
        !!e.altKey === hk.alt &&
        !!e.shiftKey === hk.shift &&
        !e.metaKey
    );
};

export const describeHotkey = (hk) => {
    const k = hk.key && hk.key.length === 1 ? hk.key.toUpperCase() : hk.key || hk.code;
    return [hk.ctrl && 'Ctrl', hk.alt && 'Alt', hk.shift && 'Shift', k === ' ' ? 'Space' : k].filter(Boolean).join('+');
};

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
 * The one place settings and the loadout live. UI code reads store.settings /
 * store.loadout, changes them through the methods, and subscribes with onChange
 * ('settings' | 'loadout') to redraw.
 */
export const createStore = (api, charKey = () => null) => {
    const pref = makePref(api);
    let settings = sanitizeSettings(pref.get('settings', null));
    let macros = sanitizeMacros(pref.get('macros', []));
    let loadout = [];
    let loadoutKey = null;
    const subs = new Set();
    const emit = (kind) =>
        subs.forEach((fn) => {
            try {
                fn(kind);
            } catch (e) {
                console.warn('[radial-menu] subscriber failed', e);
            }
        });

    const store = {
        backend: pref.backend,
        get settings() {
            return settings;
        },
        get loadout() {
            return loadout;
        },
        get loadoutKey() {
            return loadoutKey;
        },
        /** The macro library: shared by every character, unlike the wheel. */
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
        /** Load this character's wheel if the character changed. Returns the loadout. */
        ensureLoadout() {
            const k = charKey() || 'unassigned';
            if (k !== loadoutKey) {
                loadoutKey = k;
                loadout = sanitizeLoadout(pref.get('loadout:' + k, []));
                emit('loadout');
            }
            return loadout;
        },
        setLoadout(next) {
            store.ensureLoadout();
            loadout = sanitizeLoadout(next);
            pref.set('loadout:' + loadoutKey, loadout);
            emit('loadout');
        },
        /**
         * Put { type, id, name?, level? } on the wheel at `index` (the end by default).
         * Returns null when added, or why not: 'full' | 'duplicate'.
         */
        addToLoadout(entry, index) {
            const current = store.ensureLoadout();
            if (current.length >= MAX_SLOTS) return 'full';
            if (current.some((slot) => slot.type === entry.type && slot.id === entry.id)) return 'duplicate';
            const { type, id, name, level } = entry;
            store.setLoadout(insertAt(current, index ?? current.length, { type, id, name, level }));
            return null;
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
