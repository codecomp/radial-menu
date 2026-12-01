/*
 * What is inside the settings window: pick skills, items and macros, see and
 * reorder the wheel, change the hotkey and behaviour, run diagnostics.
 */

import { useEffect } from 'preact/hooks';
import { useApp, useRedraw, useStore } from '../../hooks.js';
import { WheelDropZone } from './WheelDropZone.jsx';
import { Picker } from './Picker.jsx';
import { WheelEditor } from './WheelEditor.jsx';
import { Options } from './Options.jsx';
import { Diagnostics } from './Diagnostics.jsx';

/** How often the skill list is asked for again while the window is open (skills can be learned meanwhile). */
const SKILL_POLL_MS = 5000;

export const SettingsPanel = ({ open }) => {
    const app = useApp();
    useStore(); // redraw on any settings, loadout or macro change
    const redraw = useRedraw();

    // While open: load this character's wheel, and redraw as the server's answers come in.
    useEffect(() => {
        if (!open) {
            app.typing.release(); // a focused box may be hidden without blurring
            return;
        }
        let live = true;
        const redrawIfLive = () => live && redraw();
        app.store.ensureLoadout();
        app.refreshData().then(redrawIfLive);
        const poll = setInterval(() => app.bridge.refreshSkills().then(redrawIfLive), SKILL_POLL_MS);
        return () => {
            live = false;
            clearInterval(poll);
        };
    }, [open]);

    return (
        <WheelDropZone onItemsChanged={redraw}>
            <div class="min-h-full flex-1 bg-panel font-sans text-[13px] text-ink">
                <div class="grid grid-cols-[250px_300px_minmax(0,1fr)] gap-3.5 p-3">
                    <Picker />
                    <WheelEditor />
                    <Options />
                </div>
                <Diagnostics />
            </div>
        </WheelDropZone>
    );
};
