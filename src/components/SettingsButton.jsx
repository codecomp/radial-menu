/*
 * The launcher: a small round button that opens the settings window. Drag it to
 * move it (the spot is saved); it copies the look of the other mods' launchers so
 * they sit together as a column.
 */

import { useEffect, useRef, useState } from 'preact/hooks';
import { useApp, useDrag, usePointerGuard } from '../hooks.js';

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
const copyLauncherLook = (button) => {
    for (const root of collectRoots(button.getRootNode())) {
        const sibling = root.querySelector('.launcher');
        if (!sibling || sibling === button) continue;
        const computed = window.getComputedStyle(sibling);
        if (!/px$/.test(computed.width)) continue; // not laid out (hidden), try the next one
        for (const property of COPIED_LOOK) button.style[property] = computed[property];
        return true;
    }
    return false;
};

/** Keep the button on screen. */
const clampPosition = ({ right, top }) => ({
    right: Math.min(innerWidth - 28, Math.max(4, right)),
    top: Math.min(innerHeight - 28, Math.max(4, top)),
});

const LauncherIcon = () => (
    <svg
        class="size-[62%]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
    >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
    </svg>
);

export const SettingsButton = () => {
    const { store, toggleSettings } = useApp();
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

    // Other mods' buttons may load after ours, so keep looking for a few seconds.
    useEffect(() => {
        let attempts = 0;
        const timer = setInterval(() => {
            if (!button.current || copyLauncherLook(button.current) || ++attempts > 20) clearInterval(timer);
        }, 1500);
        return () => clearInterval(timer);
    }, []);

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

    // "launcher" is not a style: it is how the mods find each other's buttons (see copyLauncherLook).
    return (
        <button
            ref={button}
            class="launcher pointer-events-auto fixed grid size-6 place-items-center rounded-full border-rim/50 bg-wheel/90 p-0 text-ink hover:bg-selected"
            title="Radial menu settings"
            style={{ right: `${position.right}px`, top: `${position.top}px` }}
            {...guard}
            onMouseDown={onMouseDown}
        >
            <LauncherIcon />
        </button>
    );
};
