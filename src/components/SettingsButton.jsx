/*
 * The launcher: a small "Radial Menu" button that opens the settings window. Drag it
 * to move it (the spot is saved). It looks like the other mods' launchers (off-white,
 * blue border) and, like them, only shows while a character is in the game.
 *
 * It is rendered into its own host (see index.jsx), not the main overlay: the overlay
 * sits above everything, but this button must stay under the game's windows.
 */

import { useEffect, useRef, useState } from 'preact/hooks';
import { useApp, useDrag, usePointerGuard, useValue } from '../hooks.js';

/** The button's CSS. Its host has no Tailwind; this is all it needs. */
export const launcherCss = `
.launcher { position: fixed; z-index: 8999; font: bold 11px Tahoma, sans-serif; padding: 4px 9px;
  border: 1px solid #6d8fc2; border-radius: 4px; background: linear-gradient(#f4f7fd, #d5e0f2);
  color: #1f3f73; cursor: pointer; user-select: none; white-space: nowrap; box-shadow: 0 1px 3px #0005; }
.launcher:hover { border-color: #3c6fc0; color: #0d2b5a; }
* { cursor: inherit !important; }
`;

/** Roughly the button's size, to keep it on screen. */
const WIDTH = 82;
const HEIGHT = 24;

/** Keep the button on screen. */
const clampPosition = ({ right, top }) => ({
    right: Math.min(innerWidth - WIDTH, Math.max(0, right)),
    top: Math.min(innerHeight - HEIGHT, Math.max(0, top)),
});

export const SettingsButton = () => {
    const { store, toggleSettings, inGame } = useApp();
    const showing = useValue(inGame);
    const guard = usePointerGuard();
    const startDrag = useDrag();
    const button = useRef(null);
    const [position, setPosition] = useState(() => clampPosition(store.settings.launcher));

    // Follow the window size, and pick up the saved spot if it changes.
    useEffect(() => {
        const place = () => setPosition(clampPosition(store.settings.launcher));
        window.addEventListener('resize', place);
        const off = store.onChange((kind) => kind === 'settings' && place());
        return () => {
            window.removeEventListener('resize', place);
            off();
        };
    }, [store]);

    if (!showing) return null;

    // Drag to move (the spot is saved on release); a press that doesn't move is a click.
    const onMouseDown = (event) => {
        event.stopPropagation();
        const startX = event.clientX;
        const startY = event.clientY;
        const startRect = button.current.getBoundingClientRect();
        let last = position;
        startDrag(event, {
            onMove: (ev) => {
                last = clampPosition({
                    right: innerWidth - (startRect.right + ev.clientX - startX),
                    top: startRect.top + ev.clientY - startY,
                });
                setPosition(last);
            },
            onDrop: () => store.setLauncher(last),
            onClick: toggleSettings,
        });
    };

    return (
        <div
            ref={button}
            class="launcher"
            title="Radial menu settings (@radial)"
            style={{ right: `${position.right}px`, top: `${position.top}px` }}
            {...guard}
            onMouseDown={onMouseDown}
        >
            Radial Menu
        </div>
    );
};
