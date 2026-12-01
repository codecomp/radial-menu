/*
 * The frame the settings live in. Opens through api.ui.window (the game keeps
 * clicks inside it away from the world) and falls back to a box of our own if
 * that is missing. The window is made the first time settings are opened.
 *
 * A game window's body is outside our shadow root, so we give it a shadow root of
 * its own with the same CSS, and render into that through a portal.
 */

import { createPortal } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { useApp, usePointerGuard } from '../../hooks.js';
import { shadowCss } from '../../shadow-css.js';
import { cx } from '../../cx.js';

/** Find the element a client window hands us to put content in. */
const resolveBody = (w) => {
    if (!w) return null;
    if (w.nodeType === 1) return w;
    for (const k of ['body', 'content', 'contentEl', 'element', 'el', 'root', 'container']) {
        if (w[k] && w[k].nodeType === 1) return w[k];
    }
    return null;
};

/** A window from api.ui.window wrapped as { kind, mount, show, hide, isOpen, onClose, destroy }, or null. */
const createGameWindow = (api) => {
    let w = null;
    try {
        if (api.ui && typeof api.ui.window === 'function') {
            w = api.ui.window({ id: 'radial-menu', title: 'Radial menu', width: 900, height: 600, resizable: true });
        }
    } catch (e) {
        console.warn('[radial-menu] api.ui.window failed, using the built-in box', e);
    }
    const body = resolveBody(w);
    if (!w || !body) return null;

    const host = document.createElement('div');
    host.style.cssText = 'display:flex;flex-direction:column;min-height:100%;';
    const root = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = shadowCss;
    const mount = document.createElement('div');
    mount.style.cssText = 'flex:1;display:flex;flex-direction:column;';
    root.append(style, mount);
    body.append(host);

    const pick = (...names) => {
        const f = names.map((n) => w[n]).find((x) => typeof x === 'function');
        return f ? f.bind(w) : null;
    };
    let opened = false;
    const show = pick('show', 'open');
    const hide = pick('hide', 'close');
    const isOpen = pick('isOpen', 'isVisible');
    const onClose = pick('onClose');
    return {
        kind: 'api.ui.window',
        mount,
        show: () => {
            opened = true;
            show && show();
        },
        hide: () => {
            opened = false;
            hide && hide();
        },
        isOpen: () => (isOpen ? !!isOpen() : opened),
        onClose: (callback) => {
            if (onClose) {
                onClose(() => {
                    opened = false;
                    callback();
                });
            }
        },
        destroy: () => host.remove(),
    };
};

/** Our own box, only used when api.ui.window is missing. */
const FallbackWindow = ({ open, onClose, children }) => {
    const guard = usePointerGuard();
    return (
        <div
            class={cx(
                'pointer-events-auto fixed top-1/2 left-1/2 max-h-[92vh] w-225 max-w-[96vw] -translate-1/2 flex-col overflow-auto rounded-lg border border-edge bg-panel text-ink',
                open ? 'flex' : 'hidden'
            )}
            {...guard}
        >
            <div class="flex items-center justify-between bg-titlebar px-3 py-2 font-semibold">
                Radial menu
                <button
                    class="border-0 bg-transparent p-0 text-lg leading-none hover:bg-transparent"
                    title="Close"
                    onClick={onClose}
                >
                    ×
                </button>
            </div>
            {children}
        </div>
    );
};

/** request: app.settingsOpen's value. A new { open: true } shows the window again even if we think it is open. */
export const SettingsWindow = ({ request, children }) => {
    const app = useApp();
    // undefined: not opened yet; null: no game window, use the fallback box.
    const [gameWindow, setGameWindow] = useState(undefined);

    useEffect(() => {
        if (request.open && gameWindow === undefined) setGameWindow(createGameWindow(app.api));
    }, [request]);

    // Tell the app what we are (for toggling and Diagnostics), and listen for the window's own close button.
    useEffect(() => {
        if (gameWindow === undefined) return;
        if (!gameWindow) {
            app.setSettingsWindow({ kind: 'built-in box', isOpen: () => app.settingsOpen.get().open });
            return () => app.setSettingsWindow(null);
        }
        gameWindow.onClose(app.closeSettings);
        app.setSettingsWindow(gameWindow);
        return () => {
            app.setSettingsWindow(null);
            gameWindow.hide();
            gameWindow.destroy();
        };
    }, [gameWindow]);

    useEffect(() => {
        if (!gameWindow) return;
        if (request.open) gameWindow.show();
        else gameWindow.hide();
    }, [request, gameWindow]);

    if (gameWindow === undefined) return null;
    if (gameWindow) return createPortal(children, gameWindow.mount);
    return (
        <FallbackWindow open={request.open} onClose={app.closeSettings}>
            {children}
        </FallbackWindow>
    );
};
