/*
 * Parent UI: owns the overlay host (a shadow root so our CSS and the game's never
 * mix), shared helpers (toast, input guard, item/skill metadata), the launcher
 * button and the game-event wiring, and creates the radial overlay and the
 * settings window. Everything it creates is torn down by the dispose it returns.
 */

import { createBridge, REQUEST_CMD } from './bridge.js';
import { createStore, MOD_NAME, VERSION } from './settings.js';
import { createRadial } from './ui-radial.js';
import { createSettingsUi } from './ui-settings.js';
import { buildElement } from './dom.js';
import { wheelCss } from './wheel.js';

const CSS =
    `
:host { all: initial; }
* { box-sizing: border-box; font-family: system-ui, "Segoe UI", Roboto, sans-serif; }
.layer { position: fixed; inset: 0; pointer-events: none; }
.toast { position: fixed; left: 50%; bottom: 96px; transform: translateX(-50%); padding: 7px 14px; border-radius: 6px;
  background: rgba(16, 22, 38, .94); color: #f4f6fb; font-size: 13px; border: 1px solid rgba(190,205,235,.3); max-width: 80vw; }
.toast.err { background: #5a1f24; border-color: #c96a72; }
.launcher { position: fixed; width: 24px; height: 24px; border-radius: 50%; pointer-events: auto; cursor: pointer;
  background: rgba(28, 39, 64, .92); border: 1px solid rgba(190,205,235,.5); display: grid; place-items: center; padding: 0; }
.launcher:hover { background: rgba(48, 66, 104, .96); }
.launcher { color: #dbe2f2; }
.launcher svg { width: 62%; height: 62%; }
.ghost { position: fixed; pointer-events: none; padding: 4px 8px; border-radius: 4px; background: #f0c24f; color: #2a1f00; font-size: 12px; z-index: 5; }
/* fallback window, only used when api.ui.window is missing */
.fb { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); pointer-events: auto; display: none;
  width: 900px; max-width: 96vw; max-height: 92vh; overflow: auto; background: rgba(21,28,46,.97); border: 1px solid #44527a; border-radius: 8px; color: #dbe2f2; }
.fbt { display: flex; justify-content: space-between; padding: 8px 12px; background: #26345a; font-weight: 600; }
.fbt button { background: none; border: 0; color: inherit; font-size: 18px; cursor: pointer; }
` + wheelCss('');

const ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/></svg>`;

/** The page plus every open shadow root in it (the game's windows live in them), except ours. */
const collectRoots = (ownRoot) => {
    const roots = [document];
    for (let i = 0; i < roots.length && roots.length < 300; i++) {
        let elements;
        try {
            elements = roots[i].querySelectorAll('*');
        } catch {
            continue;
        }
        for (const element of elements) {
            if (element.shadowRoot && element.shadowRoot !== ownRoot) roots.push(element.shadowRoot);
        }
    }
    return roots;
};

/** The look of a button, as computed styles. Copied so ours matches the other mods' launchers. */
const COPIED_LOOK = [
    'width',
    'height',
    'borderTopWidth',
    'borderTopStyle',
    'borderTopColor',
    'borderRadius',
    'backgroundColor',
    'backgroundImage',
    'color',
    'boxShadow',
    'backdropFilter',
    'opacity',
];

/**
 * Find another mod's launcher button (class "launcher") and give `button` the
 * same size, shape, colours and shadow. Returns true once it found one.
 */
const copyLauncherLook = (button, ownRoot) => {
    for (const root of collectRoots(ownRoot)) {
        const sibling = root.querySelector('.launcher');
        if (!sibling || sibling === button) continue;
        const computed = window.getComputedStyle(sibling);
        if (!/px$/.test(computed.width)) continue; // not laid out (hidden), try the next one
        for (const property of COPIED_LOOK) button.style[property] = computed[property];
        return true;
    }
    return false;
};

export const createUi = (params, api) => {
    if (window.__RADIAL && window.__RADIAL.dispose) window.__RADIAL.dispose();

    const bridge = createBridge(api);
    const store = createStore(api, bridge.charKey);

    const disposers = [];
    const onDispose = (fn) => disposers.push(fn);
    const addTrackedListener = (target, type, fn, opts) => {
        target.addEventListener(type, fn, opts);
        onDispose(() => target.removeEventListener(type, fn, opts));
    };

    /* ---- overlay host ---- */
    const host = document.createElement('div');
    host.id = 'radial-menu-host';
    host.style.cssText = 'position:fixed;inset:0;width:0;height:0;z-index:2147483000;';
    const root = host.attachShadow({ mode: 'open' });
    root.append(buildElement('style', {}, CSS));
    const layer = buildElement('div', { class: 'layer' });
    root.append(layer);
    document.body.append(host);
    onDispose(() => host.remove());

    /* ---- shared helpers ---- */
    const toast = (msg, isErr = false, ms = 1800) => {
        const t = buildElement('div', { class: 'toast' + (isErr ? ' err' : '') }, msg);
        layer.append(t);
        setTimeout(() => t.remove(), ms);
    };

    /** Ask the game to ignore mouse and keys (movement, clicks) until released. */
    const suspendInput = () => {
        try {
            return api.input && api.input.suspend ? api.input.suspend() : () => {};
        } catch {
            return () => {};
        }
    };

    /** Keep the world from reacting to the pointer while it is over `el`. */
    const guardPointer = (el) => {
        let release = null;
        el.addEventListener('mouseenter', () => {
            if (!release) release = suspendInput();
        });
        el.addEventListener('mouseleave', () => {
            if (release) release();
            release = null;
        });
        for (const t of ['mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu', 'wheel']) {
            el.addEventListener(t, (e) => e.stopPropagation());
        }
    };

    const skillById = () => new Map((bridge.skills || []).map((s) => [s.id, s]));

    /** A name saved by an older version ("Skill #46") is a placeholder, not a real name. */
    const realStoredName = (slot) => (slot.name && !/^(Skill|Item) #\d+$/.test(slot.name) ? slot.name : null);

    /** Name / sub-label / whether it is usable right now, for a slot. */
    const describeSlot = (slot) => {
        if (slot.type === 'macro') {
            const macro = store.macros.find((entry) => entry.id === slot.id);
            return {
                name: macro ? macro.name : slot.name || 'Missing macro',
                sub: macro ? macro.command : 'deleted',
                known: !!macro,
            };
        }
        if (slot.type === 'item') {
            const stock = bridge.itemState.get(slot.id);
            const info = bridge.itemInfo(slot.id);
            return {
                name: (info && info.name) || realStoredName(slot) || `Item #${slot.id}`,
                sub: stock ? `x${stock.count}` : '',
                known: stock ? stock.count > 0 : true,
            };
        }
        const learned = skillById().get(slot.id);
        return {
            name: (learned && learned.name) || bridge.skillName(slot.id) || realStoredName(slot) || `Skill #${slot.id}`,
            sub: learned ? `Lv ${learned.level}` : slot.level ? `Lv ${slot.level}` : '',
            known: bridge.skills ? !!learned : true,
        };
    };

    /** The picture for a macro's { type: 'skill'|'item', id } icon, or null. */
    const iconUrlFor = (icon) => {
        if (!icon) return Promise.resolve(null);
        return icon.type === 'item' ? bridge.itemIcon(icon.id) : bridge.skillIcon(icon.id);
    };
    const loadIcon = (slot) => {
        if (slot.type === 'macro') {
            const macro = store.macros.find((entry) => entry.id === slot.id);
            return iconUrlFor(macro && macro.icon);
        }
        return slot.type === 'item' ? bridge.itemIcon(slot.id) : bridge.skillIcon(slot.id);
    };

    const itemIds = () => store.loadout.filter((s) => s.type === 'item').map((s) => s.id);
    const refreshData = () => Promise.all([bridge.refreshSkills(), bridge.refreshItems(itemIds())]);

    const context = {
        api,
        bridge,
        store,
        root,
        layer,
        toast,
        suspendInput,
        guardPointer,
        addTrackedListener,
        onDispose,
        describeSlot,
        loadIcon,
        iconUrlFor,
        skillById,
        refreshData,
        state: { capturing: null }, // set by the settings window while it waits for a hotkey
    };

    /* ---- the two halves ---- */
    const radial = createRadial(context);
    const settingsUi = createSettingsUi(context);

    /* ---- launcher button (draggable, same column as the other mods' buttons) ---- */
    const launcher = buildElement('button', { class: 'launcher', title: 'Radial menu settings' });
    launcher.innerHTML = ICON_SVG;
    guardPointer(launcher);
    const placeLauncher = () => {
        const saved = store.settings.launcher;
        launcher.style.right = Math.min(innerWidth - 28, Math.max(4, saved.right)) + 'px';
        launcher.style.top = Math.min(innerHeight - 28, Math.max(4, saved.top)) + 'px';
    };
    placeLauncher();
    // Other mods' buttons may load after ours, so keep looking for a few seconds.
    let lookAttempts = 0;
    const lookTimer = setInterval(() => {
        if (copyLauncherLook(launcher, root) || ++lookAttempts > 20) clearInterval(lookTimer);
    }, 1500);
    onDispose(() => clearInterval(lookTimer));
    launcher.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        const sx = e.clientX;
        const sy = e.clientY;
        const r0 = launcher.getBoundingClientRect();
        let moved = false;
        const move = (ev) => {
            if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) return;
            moved = true;
            launcher.style.right =
                Math.min(innerWidth - 28, Math.max(4, innerWidth - (r0.right + ev.clientX - sx))) + 'px';
            launcher.style.top = Math.min(innerHeight - 28, Math.max(4, r0.top + ev.clientY - sy)) + 'px';
        };
        const up = () => {
            window.removeEventListener('mousemove', move, true);
            window.removeEventListener('mouseup', up, true);
            if (moved)
                store.setLauncher({ right: parseFloat(launcher.style.right), top: parseFloat(launcher.style.top) });
            else settingsUi.toggle();
        };
        window.addEventListener('mousemove', move, true);
        window.addEventListener('mouseup', up, true);
    });
    layer.append(launcher);
    addTrackedListener(window, 'resize', placeLauncher);

    /* ---- game events ---- */
    const trackDisposer = (fn) => {
        if (typeof fn === 'function') onDispose(fn);
    };
    let itemTimer = null;
    try {
        trackDisposer(
            api.on('map:enter', () => {
                store.ensureLoadout();
                refreshData();
            })
        );
        trackDisposer(
            api.on('item:use', () => {
                clearTimeout(itemTimer);
                itemTimer = setTimeout(() => bridge.refreshItems(itemIds()), 900);
            })
        );
        trackDisposer(
            api.on('server:event', ({ command, text } = {}) => {
                if (command === REQUEST_CMD && text === 'open') settingsUi.open();
            })
        );
    } catch (e) {
        console.warn(`[${MOD_NAME}] event hookup failed`, e);
    }
    onDispose(() => clearTimeout(itemTimer));

    /* ---- teardown + console hooks ---- */
    const dispose = () => {
        while (disposers.length) {
            try {
                disposers.pop()();
            } catch {
                /* ignore */
            }
        }
        if (window.__RADIAL && window.__RADIAL.version === VERSION) delete window.__RADIAL;
    };
    window.__RADIAL = {
        version: VERSION,
        bridge,
        store,
        radial,
        probe: settingsUi.report,
        open: settingsUi.open,
        dispose,
        get settings() {
            return store.settings;
        },
        get loadout() {
            return store.loadout;
        },
    };
    return dispose;
};
