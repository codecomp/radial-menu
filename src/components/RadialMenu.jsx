/*
 * The radial overlay: hold the hotkey, the wheel opens at the mouse, drift to a
 * slot, release to use it. Owns the key/mouse handling; firing is in fire.js.
 */

import { useEffect, useRef, useState } from 'preact/hooks';
import { useApp } from '../hooks.js';
import { clampCenter, pickSlot } from '../geometry.js';
import { matchesHotkey } from '../settings.js';
import { fireSlot } from '../fire.js';
import { Wheel, wheelSize } from './Wheel.jsx';

const MOUSE_BLOCK = ['mousedown', 'mouseup', 'click', 'dblclick', 'auxclick', 'contextmenu'];
const blockMouse = (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();
};

const isTypingTarget = (e) => {
    const t = (e.composedPath && e.composedPath()[0]) || e.target;
    if (!t || !t.tagName) return false;
    if (t.isContentEditable) return true;
    const tag = t.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (tag === 'INPUT') {
        return !['checkbox', 'radio', 'button', 'range', 'submit'].includes((t.type || 'text').toLowerCase());
    }
    return false;
};

const MODIFIER_KEYS = ['Shift', 'Control', 'Alt', 'Meta'];

export const RadialMenu = () => {
    const app = useApp();
    /** What is on screen: { key, slots, left, top, scale, showLabels } while open, null otherwise. */
    const [shown, setShown] = useState(null);
    const [active, setActive] = useState(-1);
    // Everything the window listeners need between events. Not state: they must see it immediately.
    const wheel = useRef({
        open: false,
        held: false,
        slots: [],
        px: 0,
        py: 0,
        active: -1,
        timer: null,
        release: null,
        opens: 0,
        mouse: { x: innerWidth / 2, y: innerHeight / 2 },
    }).current;

    useEffect(() => {
        const { store, toast, suspendInput, capture } = app;
        const settings = () => store.settings;

        const openWheel = () => {
            const loadout = store.ensureLoadout();
            if (!loadout.length) {
                toast('Radial menu is empty. Add skills or items in its settings (type @radial, or the Radial Menu button).');
                return;
            }
            app.refreshData(); // answers land for the next open and for the fire-time checks
            const scale = settings().size / 100;
            const size = wheelSize(loadout.length, scale);
            const center = clampCenter(wheel.mouse.x, wheel.mouse.y, size / 2, innerWidth, innerHeight);
            wheel.slots = loadout.slice();
            wheel.px = wheel.mouse.x;
            wheel.py = wheel.mouse.y;
            wheel.active = -1;
            wheel.open = true;
            wheel.release = suspendInput();
            MOUSE_BLOCK.forEach((type) => window.addEventListener(type, blockMouse, true));
            if (settings().timeoutMs > 0) wheel.timer = setTimeout(() => closeWheel(false), settings().timeoutMs);
            setActive(-1);
            setShown({
                key: ++wheel.opens, // a fresh element each time, so the pop-in animation plays
                slots: wheel.slots,
                left: center.x - size / 2,
                top: center.y - size / 2,
                scale,
                showLabels: settings().showLabels,
            });
        };

        const closeWheel = (fire) => {
            if (!wheel.open) return;
            const slot = fire && wheel.active >= 0 ? wheel.slots[wheel.active] : null;
            wheel.open = false;
            clearTimeout(wheel.timer);
            MOUSE_BLOCK.forEach((type) => window.removeEventListener(type, blockMouse, true));
            if (wheel.release) wheel.release();
            wheel.release = null;
            setShown(null);
            if (slot) fireSlot(app, slot);
        };

        const onMouseMove = (e) => {
            wheel.mouse.x = e.clientX;
            wheel.mouse.y = e.clientY;
            if (!wheel.open) return;
            const dx = e.clientX - wheel.px;
            const dy = e.clientY - wheel.py;
            const index = pickSlot(dx, dy, wheel.slots.length, settings().deadZone);
            wheel.active = index;
            setActive(index);
            if (
                settings().mode === 'drift' &&
                index >= 0 &&
                Math.hypot(dx, dy) >= Math.max(settings().driftDistance, settings().deadZone + 10)
            ) {
                closeWheel(true);
            }
        };

        const onKeyDown = (e) => {
            // The settings window is waiting for a new hotkey: hand it the key.
            const takeHotkey = capture.get();
            if (takeHotkey) {
                if (MODIFIER_KEYS.includes(e.key)) return;
                e.preventDefault();
                e.stopImmediatePropagation();
                capture.set(null);
                takeHotkey(
                    e.key === 'Escape'
                        ? null
                        : { code: e.code, key: e.key, ctrl: e.ctrlKey, alt: e.altKey, shift: e.shiftKey }
                );
                return;
            }
            if (wheel.open && e.key === 'Escape') {
                e.preventDefault();
                e.stopImmediatePropagation();
                closeWheel(false);
                return;
            }
            if (!matchesHotkey(e, settings().hotkey) || isTypingTarget(e)) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            if (e.repeat || wheel.held) return;
            wheel.held = true;
            openWheel();
        };

        const onKeyUp = (e) => {
            if (e.code !== settings().hotkey.code || !wheel.held) return;
            wheel.held = false;
            e.preventDefault();
            e.stopImmediatePropagation();
            closeWheel(true);
        };

        const cancelAll = () => {
            wheel.held = false;
            closeWheel(false);
        };
        const onVisibilityChange = () => document.hidden && cancelAll();

        window.addEventListener('keydown', onKeyDown, true);
        window.addEventListener('keyup', onKeyUp, true);
        window.addEventListener('mousemove', onMouseMove, true);
        window.addEventListener('blur', cancelAll);
        document.addEventListener('visibilitychange', onVisibilityChange);
        app.radial = { isOpen: () => wheel.open, cancel: cancelAll };

        return () => {
            window.removeEventListener('keydown', onKeyDown, true);
            window.removeEventListener('keyup', onKeyUp, true);
            window.removeEventListener('mousemove', onMouseMove, true);
            window.removeEventListener('blur', cancelAll);
            document.removeEventListener('visibilitychange', onVisibilityChange);
            cancelAll();
            app.radial = null;
        };
    }, [app]);

    if (!shown) return null;
    return (
        <Wheel
            key={shown.key}
            slots={shown.slots}
            scale={shown.scale}
            showLabels={shown.showLabels}
            active={active}
            idleText={'Drift to choose\nRelease to cancel'}
            style={{ left: `${shown.left}px`, top: `${shown.top}px` }}
        />
    );
};
