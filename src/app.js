/*
 * The app services every component shares (through AppContext): the bridge to the
 * game, the settings store, toasts, the input guard, slot descriptions and icons,
 * and the bits of UI state that more than one component cares about. Also wires
 * the game's events. No DOM here; the components draw everything.
 */

import { createBridge, REQUEST_CMD } from './bridge.js';
import { createStore, describeTrigger, MOD_NAME, VERSION } from './settings.js';
import { createValue } from './hooks.js';
import { canUseLowerLevel } from './skill-info.js';

export const createApp = (api) => {
    const bridge = createBridge(api);
    const store = createStore(api, bridge.charKey);

    const disposers = [];
    const onDispose = (fn) => {
        if (typeof fn === 'function') disposers.push(fn);
    };

    /* ---- toasts (drawn by <Toasts />) ---- */
    const toasts = createValue([]);
    let nextToastId = 1;
    const toastTimers = new Set();
    const toast = (message, isError = false, ms = 1800) => {
        const id = nextToastId++;
        toasts.update((list) => [...list, { id, message, isError }]);
        const timer = setTimeout(() => {
            toastTimers.delete(timer);
            toasts.update((list) => list.filter((entry) => entry.id !== id));
        }, ms);
        toastTimers.add(timer);
    };
    onDispose(() => toastTimers.forEach(clearTimeout));

    /** Ask the game to ignore mouse and keys (movement, clicks) until released. */
    const suspendInput = () => {
        try {
            return api.input && api.input.suspend ? api.input.suspend() : () => {};
        } catch {
            return () => {};
        }
    };

    /**
     * Keep the game from treating keystrokes in our text boxes as hotkeys. One shared hold:
     * a text box takes it on focus and gives it back on blur; closing the window gives it back too.
     */
    let releaseTyping = null;
    const typing = {
        acquire: () => {
            if (!releaseTyping) releaseTyping = suspendInput();
        },
        release: () => {
            if (releaseTyping) releaseTyping();
            releaseTyping = null;
        },
    };
    onDispose(typing.release);

    /* ---- slot metadata ---- */
    const skillById = () => new Map((bridge.skills || []).map((skill) => [skill.id, skill]));

    /** A name saved by an older version ("Skill #46") is a placeholder, not a real name. */
    const realStoredName = (slot) => (slot.name && !/^(Skill|Item) #\d+$/.test(slot.name) ? slot.name : null);

    const findMacro = (id) => store.macros.find((entry) => entry.id === id);

    /**
     * The level a skill slot asks for below the learned one, or null for "the learned level".
     * Only for skills that can be used at a lower level; a choice at or above the learned level
     * (the character re-learned it lower, or the server hasn't said) also means the learned one.
     */
    const lowerCastLevel = (slot) => {
        if (slot.type !== 'skill' || !slot.castLevel || !canUseLowerLevel(slot.id)) return null;
        const learned = skillById().get(slot.id);
        if (learned && slot.castLevel >= learned.level) return null;
        return slot.castLevel;
    };

    /** Name / sub-label / item count (items only) / whether it is usable right now, for a slot. */
    const describeSlot = (slot) => {
        if (slot.type === 'macro') {
            const macro = findMacro(slot.id);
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
                count: stock ? stock.count : null,
                known: stock ? stock.count > 0 : true,
            };
        }
        const learned = skillById().get(slot.id);
        const chosen = lowerCastLevel(slot);
        return {
            name: (learned && learned.name) || bridge.skillName(slot.id) || realStoredName(slot) || `Skill #${slot.id}`,
            sub: chosen
                ? `Lv ${chosen}${learned ? `/${learned.level}` : ''}`
                : learned
                  ? `Lv ${learned.level}`
                  : slot.level
                    ? `Lv ${slot.level}`
                    : '',
            known: bridge.skills ? !!learned : true,
        };
    };

    /** The picture a slot shows, as { type: 'skill'|'item', id }, or null. A macro borrows its icon. */
    const slotIcon = (slot) => {
        if (slot.type !== 'macro') return { type: slot.type, id: slot.id };
        const macro = findMacro(slot.id);
        return (macro && macro.icon) || null;
    };

    /** The image url for a { type: 'skill'|'item', id } icon, or null. */
    const iconUrlFor = (icon) => {
        if (!icon) return Promise.resolve(null);
        return icon.type === 'item' ? bridge.itemIcon(icon.id) : bridge.skillIcon(icon.id);
    };

    /** The item ids on `slots`, or on every one of this character's wheels by default. */
    const itemIds = (slots = store.wheels.flatMap((wheel) => wheel.slots)) =>
        slots.filter((slot) => slot.type === 'item').map((slot) => slot.id);
    /** Ask the server for skills and item counts; for the items on `slots` only, if given. */
    const refreshData = (slots) => Promise.all([bridge.refreshSkills(), bridge.refreshItems(itemIds(slots))]);

    /* ---- shared UI state ---- */

    /**
     * True while a character is in the game (from map:enter until leaving it). Out of the
     * game the launcher is hidden and the settings window can't open (and closes if it was
     * open: the loadout in it belongs to the character that just left). Starts true only
     * when the mod loads with a character already in (a reload mid-game).
     */
    const inGame = createValue(bridge.charKey() != null);

    /** True during a loading screen (zoning): from map:leave until the next map:enter. The launcher hides. */
    const loading = createValue(false);

    /** { open } for the settings window. A new object every time, so asking to open an open window shows it again. */
    const settingsOpen = createValue({ open: false });
    /** Set by <Settings /> once its window exists: { kind, isOpen() }. */
    let settingsWindow = null;
    const openSettings = () => inGame.get() && settingsOpen.set({ open: true });
    // Only when open: a window's hide() may call its onClose, which calls this again.
    const closeSettings = () => settingsOpen.get().open && settingsOpen.set({ open: false });
    const toggleSettings = () => {
        const showing = settingsOpen.get().open && (!settingsWindow || settingsWindow.isOpen());
        if (showing) closeSettings();
        else openSettings();
    };

    /** { open } for the options window (shared settings and diagnostics), opened from the settings window. */
    const optionsOpen = createValue({ open: false });
    /** Set by <Settings /> once the options window exists: { kind, isOpen() }. */
    let optionsWindow = null;
    const openOptions = () => inGame.get() && optionsOpen.set({ open: true });
    const closeOptions = () => optionsOpen.get().open && optionsOpen.set({ open: false });

    /** While the settings window waits for a new hotkey: a callback that takes the pressed key (null = cancelled). */
    const capture = createValue(null);

    // Leaving the game (logout, character select, disconnect): close both windows
    // and drop anything they were in the middle of.
    onDispose(
        inGame.subscribe((now) => {
            if (now) return;
            capture.set(null);
            typing.release();
            closeSettings();
            closeOptions();
        })
    );

    /** The label that follows the mouse while something is dragged in the settings window: { label, x, y } or null. */
    const ghost = createValue(null);

    const report = async () => {
        store.ensureWheels();
        return [
            `Radial Menu ${VERSION}`,
            `window: ${settingsWindow ? settingsWindow.kind : 'not built'}   options window: ${optionsWindow ? optionsWindow.kind : 'not built'}   storage: ${store.backend}`,
            `settings: ${JSON.stringify(store.settings)}`,
            `wheels (${store.wheelsKey}):`,
            ...store.wheels.map(
                (wheel) =>
                    `  ${wheel.id} "${wheel.name}" on ${describeTrigger(wheel.trigger)}: ${JSON.stringify(wheel.slots)}`
            ),
            await bridge.report(),
        ].join('\n');
    };

    /* ---- game events ---- */
    let itemTimer = null;
    try {
        onDispose(
            api.on('map:enter', () => {
                loading.set(false);
                inGame.set(true);
                store.ensureWheels();
                refreshData();
            })
        );
        // 'exit' is a chosen leave (logout, back to character select); a lost connection
        // only shows as map:leave with reason 'disconnected'.
        onDispose(
            api.on('exit', () => {
                loading.set(false);
                inGame.set(false);
            })
        );
        onDispose(
            api.on('map:leave', ({ reason } = {}) => {
                if (reason === 'disconnected') {
                    loading.set(false);
                    inGame.set(false);
                } else loading.set(true);
            })
        );
        onDispose(
            api.on('item:use', () => {
                clearTimeout(itemTimer);
                itemTimer = setTimeout(() => bridge.refreshItems(itemIds()), 900);
            })
        );
        onDispose(
            api.on('server:event', ({ command, text } = {}) => {
                if (command === REQUEST_CMD && text === 'open') openSettings();
            })
        );
    } catch (e) {
        console.warn(`[${MOD_NAME}] event hookup failed`, e);
    }
    onDispose(() => clearTimeout(itemTimer));

    const dispose = () => {
        while (disposers.length) {
            try {
                disposers.pop()();
            } catch {
                /* ignore */
            }
        }
    };

    return {
        api,
        bridge,
        store,
        toast,
        toasts,
        suspendInput,
        typing,
        skillById,
        lowerCastLevel,
        describeSlot,
        slotIcon,
        iconUrlFor,
        refreshData,
        settingsOpen,
        inGame,
        loading,
        openSettings,
        closeSettings,
        toggleSettings,
        setSettingsWindow: (win) => {
            settingsWindow = win;
        },
        optionsOpen,
        openOptions,
        closeOptions,
        setOptionsWindow: (win) => {
            optionsWindow = win;
        },
        capture,
        ghost,
        report,
        /** Set by <RadialMenu />: { isOpen(), cancel() }, for the console handle. */
        radial: null,
        dispose,
    };
};

/** window.__RADIAL: a console handle for poking at the running mod. `dispose` tears the whole mod down. */
export const exposeDebugHandle = (app, dispose) => {
    const { bridge, store } = app;
    window.__RADIAL = {
        version: VERSION,
        bridge,
        store,
        get radial() {
            return app.radial;
        },
        probe: app.report,
        open: app.openSettings,
        dispose,
        get settings() {
            return store.settings;
        },
        get wheels() {
            return store.wheels;
        },
    };
    return () => {
        if (window.__RADIAL && window.__RADIAL.dispose === dispose) delete window.__RADIAL;
    };
};
