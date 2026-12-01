/* What is inside the options window: the settings every wheel shares, and diagnostics. */

import { useEffect } from 'preact/hooks';
import { useApp, useStore } from '../../hooks.js';
import { Options } from './Options.jsx';
import { Diagnostics } from './Diagnostics.jsx';

export const OptionsPanel = ({ open }) => {
    const { typing } = useApp();
    useStore(); // redraw on any settings change

    useEffect(() => {
        if (!open) typing.release(); // a focused box may be hidden without blurring
    }, [open]);

    return (
        <div class="min-h-full flex-1 bg-panel font-sans text-[13px] text-ink">
            <div class="flex flex-col gap-4 p-3">
                <Options />
                <Diagnostics />
            </div>
        </div>
    );
};
