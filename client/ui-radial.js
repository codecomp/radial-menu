/*
 * The radial overlay: hold the hotkey, the wheel opens at the mouse, drift to a
 * slot, release to use it. Owns the key/mouse handling and firing. Reads
 * settings and the loadout from the store; draws through wheel.js.
 */

import { buildWheel } from './wheel.js';
import { clampCenter, pickSlot } from './geometry.js';
import { matchesHotkey } from './settings.js';
import { SERVER_TO_CLIENT_INDEX_OFFSET } from './bridge.js';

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

export const createRadial = (context) => {
    const { bridge, store, layer, toast, suspendInput, addTrackedListener, onDispose, describeSlot, loadIcon } =
        context;
    const currentSettings = () => store.settings;

    const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
    const wheelState = {
        open: false,
        held: false,
        wheel: null,
        element: null,
        px: 0,
        py: 0,
        slots: [],
        active: -1,
        timer: null,
        release: null,
    };

    const openWheel = () => {
        const loadout = store.ensureLoadout();
        if (!loadout.length) {
            toast('Radial menu is empty. Add skills or items in its settings (type @radial, or the ring button).');
            return;
        }
        context.refreshData(); // answers land for the next open and for the fire-time checks
        wheelState.slots = loadout.slice();
        wheelState.wheel = buildWheel(wheelState.slots, {
            scale: currentSettings().size / 100,
            showLabels: currentSettings().showLabels,
            describeSlot,
            loadIcon,
            idleText: 'Drift to choose\nRelease to cancel',
        });
        const center = clampCenter(mouse.x, mouse.y, wheelState.wheel.size / 2, innerWidth, innerHeight);
        wheelState.element = wheelState.wheel.element;
        wheelState.element.style.left = center.x - wheelState.wheel.size / 2 + 'px';
        wheelState.element.style.top = center.y - wheelState.wheel.size / 2 + 'px';
        layer.append(wheelState.element);
        wheelState.px = mouse.x;
        wheelState.py = mouse.y;
        wheelState.active = -1;
        wheelState.open = true;
        wheelState.release = suspendInput();
        MOUSE_BLOCK.forEach((t) => window.addEventListener(t, blockMouse, true));
        if (currentSettings().timeoutMs > 0)
            wheelState.timer = setTimeout(() => closeWheel(false), currentSettings().timeoutMs);
    };

    const closeWheel = (fire) => {
        if (!wheelState.open) return;
        const slot = fire && wheelState.active >= 0 ? wheelState.slots[wheelState.active] : null;
        wheelState.open = false;
        clearTimeout(wheelState.timer);
        wheelState.element && wheelState.element.remove();
        wheelState.element = wheelState.wheel = null;
        MOUSE_BLOCK.forEach((t) => window.removeEventListener(t, blockMouse, true));
        if (wheelState.release) wheelState.release();
        wheelState.release = null;
        if (slot) fireSlot(slot);
    };

    /** A macro sends its command to the server. There is no reply to wait for, so say that it was sent. */
    const fireMacro = (slot) => {
        const macro = store.macros.find((entry) => entry.id === slot.id);
        if (!macro)
            return toast('That macro was deleted. Remove it from the wheel in the radial menu settings.', true, 3000);
        const result = bridge.runCommand(macro.command);
        bridge.lastUse = { type: 'macro', id: slot.id, ...result, at: new Date().toISOString() };
        toast(
            result.ok ? `Sent ${macro.command}` : `Couldn't send ${macro.command}. See radial menu > Diagnostics.`,
            !result.ok,
            result.ok ? 1200 : 3500
        );
    };

    const fireSlot = async (slot) => {
        if (slot.type === 'macro') return fireMacro(slot);
        const description = describeSlot(slot);
        const hotbarOptions = { slot: currentSettings().scratchSlot, settleMs: currentSettings().settleMs };
        let result;
        if (slot.type === 'skill') {
            if (bridge.skills && !bridge.skills.some((s) => s.id === slot.id))
                return toast(`${description.name} isn't learned`, true);
            result = await bridge.useViaHotbar('skill', [slot.id], hotbarOptions);
        } else {
            let stock = bridge.itemState.get(slot.id);
            // The game only accepts an item by its inventory position, which only the server script can tell us.
            if ((!stock || stock.idx == null) && !bridge.itemsError) {
                await bridge.refreshItems([slot.id]);
                stock = bridge.itemState.get(slot.id);
            }
            if (!stock)
                return toast(
                    `Can't ask the server where ${description.name} is. See radial menu > Diagnostics.`,
                    true,
                    3500
                );
            if (stock.count <= 0) return toast(`No ${description.name} left`, true);
            if (stock.idx == null)
                return toast(
                    `Couldn't find ${description.name} in your inventory. See radial menu > Diagnostics.`,
                    true,
                    3500
                );
            result = await bridge.useViaHotbar('item', [stock.idx + SERVER_TO_CLIENT_INDEX_OFFSET], hotbarOptions);
            setTimeout(() => bridge.refreshItems([slot.id]), 800);
        }
        bridge.lastUse = { type: slot.type, id: slot.id, ...result, at: new Date().toISOString() };
        if (!result.ok) toast(`Couldn't use ${description.name}. See radial menu > Diagnostics.`, true, 3500);
    };

    const onMouseMove = (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        if (!wheelState.open) return;
        const dx = e.clientX - wheelState.px;
        const dy = e.clientY - wheelState.py;
        const idx = pickSlot(dx, dy, wheelState.slots.length, currentSettings().deadZone);
        wheelState.active = idx;
        wheelState.wheel.setActive(idx);
        if (
            currentSettings().mode === 'drift' &&
            idx >= 0 &&
            Math.hypot(dx, dy) >= Math.max(currentSettings().driftDistance, currentSettings().deadZone + 10)
        ) {
            closeWheel(true);
        }
    };

    const onKeyDown = (e) => {
        // The settings window is waiting for a new hotkey: hand it the key.
        if (context.state.capturing) {
            if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            const cb = context.state.capturing;
            context.state.capturing = null;
            cb(
                e.key === 'Escape'
                    ? null
                    : { code: e.code, key: e.key, ctrl: e.ctrlKey, alt: e.altKey, shift: e.shiftKey }
            );
            return;
        }
        if (wheelState.open && e.key === 'Escape') {
            e.preventDefault();
            e.stopImmediatePropagation();
            closeWheel(false);
            return;
        }
        if (!matchesHotkey(e, currentSettings().hotkey) || isTypingTarget(e)) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.repeat || wheelState.held) return;
        wheelState.held = true;
        openWheel();
    };

    const onKeyUp = (e) => {
        if (e.code !== currentSettings().hotkey.code || !wheelState.held) return;
        wheelState.held = false;
        e.preventDefault();
        e.stopImmediatePropagation();
        closeWheel(true);
    };

    const cancelAll = () => {
        wheelState.held = false;
        closeWheel(false);
    };
    addTrackedListener(window, 'keydown', onKeyDown, true);
    addTrackedListener(window, 'keyup', onKeyUp, true);
    addTrackedListener(window, 'mousemove', onMouseMove, true);
    addTrackedListener(window, 'blur', cancelAll);
    addTrackedListener(document, 'visibilitychange', () => document.hidden && cancelAll());
    onDispose(cancelAll);

    return { isOpen: () => wheelState.open, cancel: cancelAll };
};
