/*
 * Settings utility: defaults, sanitising, hotkey helpers, and the store that
 * keeps settings (global) and the loadout (per character) in api.preferences.
 * No DOM here.
 */

export const MOD_NAME = 'radial-menu';
export const VERSION = '0.4.0';

export const MAX_SLOTS = 16;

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

/** A slot is { type: 'skill'|'item', id, name?, level? }. */
export const sanitizeLoadout = (raw) => {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    const out = [];
    for (const s of raw) {
        if (!s || (s.type !== 'skill' && s.type !== 'item')) continue;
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
    };
    return store;
};
