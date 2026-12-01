/* The label that follows the mouse while something is dragged in the settings window. */

import { useApp, useValue } from '../../hooks.js';

export const DragGhost = () => {
    const { ghost } = useApp();
    const drag = useValue(ghost);
    if (!drag) return null;
    return (
        <div
            class="pointer-events-none fixed z-10 rounded bg-accent px-2 py-1 text-xs text-accent-ink"
            style={{ left: `${drag.x + 10}px`, top: `${drag.y + 10}px` }}
        >
            {drag.label}
        </div>
    );
};
