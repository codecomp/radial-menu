/*
 * Using a wheel slot: a skill or item goes through the borrowed hotbar slot, a
 * macro sends its command. Problems are reported with a toast.
 */

import { SERVER_TO_CLIENT_INDEX_OFFSET } from './bridge.js';

/** A macro sends its command to the server. There is no reply to wait for, so say that it was sent. */
const fireMacro = (app, slot) => {
    const { bridge, store, toast } = app;
    const macro = store.macros.find((entry) => entry.id === slot.id);
    if (!macro)
        return toast('That macro was deleted. Remove it from the wheel in the radial menu settings.', true, 3000);
    const result = bridge.runCommand(macro.command);
    bridge.lastUse = { type: 'macro', id: slot.id, ...result, at: new Date().toISOString() };
    toast(
        result.ok ? `Sent ${macro.command}` : `Couldn't send ${macro.command}. See radial menu > Options… > Diagnostics.`,
        !result.ok,
        result.ok ? 1200 : 3500
    );
};

export const fireSlot = async (app, slot) => {
    if (slot.type === 'macro') return fireMacro(app, slot);
    const { bridge, store, toast, describeSlot, lowerCastLevel } = app;
    const description = describeSlot(slot);
    const hotbarOptions = { slot: store.settings.scratchSlot, settleMs: store.settings.settleMs };
    let result;
    if (slot.type === 'skill') {
        if (bridge.skills && !bridge.skills.some((skill) => skill.id === slot.id))
            return toast(`${description.name} isn't learned`, true);
        // Below the learned level: needs the learned level to count wheel notches from (see bridge.useViaHotbar).
        const level = lowerCastLevel(slot);
        const learned = bridge.skills && bridge.skills.find((skill) => skill.id === slot.id);
        const lower = level && learned ? { level, learned: learned.level } : undefined;
        result = await bridge.useViaHotbar('skill', [slot.id], { ...hotbarOptions, lower });
    } else {
        let stock = bridge.itemState.get(slot.id);
        // The game only accepts an item by its inventory position, which only the server script can tell us.
        if ((!stock || stock.idx == null) && !bridge.itemsError) {
            await bridge.refreshItems([slot.id]);
            stock = bridge.itemState.get(slot.id);
        }
        if (!stock)
            return toast(
                `Can't ask the server where ${description.name} is. See radial menu > Options… > Diagnostics.`,
                true,
                3500
            );
        if (stock.count <= 0) return toast(`No ${description.name} left`, true);
        if (stock.idx == null)
            return toast(
                `Couldn't find ${description.name} in your inventory. See radial menu > Options… > Diagnostics.`,
                true,
                3500
            );
        result = await bridge.useViaHotbar('item', [stock.idx + SERVER_TO_CLIENT_INDEX_OFFSET], hotbarOptions);
        setTimeout(() => bridge.refreshItems([slot.id]), 800);
    }
    bridge.lastUse = { type: slot.type, id: slot.id, ...result, at: new Date().toISOString() };
    if (!result.ok) toast(`Couldn't use ${description.name}. See radial menu > Options… > Diagnostics.`, true, 3500);
};
