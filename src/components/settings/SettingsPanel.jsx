/*
 * What is inside the settings window: the wheels across the top, then three
 * columns: the picker for skills, items and macros (with Options… under it), the
 * selected wheel, and its slots as a list. Shared options and diagnostics are in
 * the options window (OptionsPanel).
 */

import { useEffect } from 'preact/hooks';
import { useApp, useRedraw, useStore } from '../../hooks.js';
import { WheelDropZone } from './WheelDropZone.jsx';
import { Picker } from './Picker.jsx';
import { WheelEditor, WheelSlots } from './WheelEditor.jsx';
import { WheelList } from './WheelList.jsx';
import { Note } from './parts.jsx';

/** How often the skill list is asked for again while the window is open (skills can be learned meanwhile). */
const SKILL_POLL_MS = 5000;

export const SettingsPanel = ({ open }) => {
    const app = useApp();
    useStore(); // redraw on any settings, wheel or macro change
    const redraw = useRedraw();

    // While open: load this character's wheel, and redraw as the server's answers come in.
    useEffect(() => {
        if (!open) {
            app.typing.release(); // a focused box may be hidden without blurring
            return;
        }
        let live = true;
        const redrawIfLive = () => live && redraw();
        app.store.ensureWheels();
        app.refreshData().then(redrawIfLive);
        const poll = setInterval(() => app.bridge.refreshSkills().then(redrawIfLive), SKILL_POLL_MS);
        return () => {
            live = false;
            clearInterval(poll);
        };
    }, [open]);

    return (
        <WheelDropZone onItemsChanged={redraw}>
            <div class="flex min-h-full flex-1 flex-col gap-3 bg-panel p-3 font-sans text-[13px] text-ink">
                <WheelList />
                <div class="grid flex-1 grid-cols-[250px_300px_minmax(0,1fr)] gap-3.5 border-t border-line pt-3">
                    <div class="flex min-w-0 flex-col">
                        <Picker />
                        <div class="mt-auto pt-4">
                            <button class="w-full" onClick={app.openOptions}>
                                Options…
                            </button>
                            <Note class="mt-1">Size, behaviour, hotbar slot and diagnostics</Note>
                        </div>
                    </div>
                    <WheelEditor />
                    <WheelSlots />
                </div>
            </div>
        </WheelDropZone>
    );
};
