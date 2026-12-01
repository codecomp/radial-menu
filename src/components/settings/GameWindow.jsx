/*
 * A frame for one of our windows (the settings, the options). Opens through
 * api.ui.window (the game keeps clicks inside it away from the world) and falls
 * back to a box of our own if that is missing. The window is made the first time
 * it is opened.
 *
 * A game window's body is outside our shadow root, so we give it a shadow root of
 * its own with the same CSS, and render into that through a portal.
 *
 *   <GameWindow id="radial-menu" title="Radial menu" width={820} height={600}
 *               request={request} onClose={close} onReady={setWindow}>...</GameWindow>
 */

import { createPortal } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { useApp, usePointerGuard } from '../../hooks.js';
import { shadowCss } from '../../shadow-css.js';
import { cx } from '../../cx.js';
import { Themed } from '../Themed.jsx';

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
const createGameWindow = (api, { id, title, width, height }) => {
    let w = null;
    try {
        if (api.ui && typeof api.ui.window === 'function') {
            w = api.ui.window({ id, title, width, height, resizable: true });
        }
    } catch (e) {
        console.warn(`[radial-menu] api.ui.window failed for ${id}, using the built-in box`, e);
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
const FallbackWindow = ({ title, width, open, onClose, children }) => {
    const guard = usePointerGuard();
    return (
        <div
            class={cx(
                'pointer-events-auto fixed top-1/2 left-1/2 max-h-[92vh] max-w-[96vw] -translate-1/2 flex-col overflow-auto rounded-lg border border-edge bg-panel text-ink',
                open ? 'flex' : 'hidden'
            )}
            style={{ width: `${width}px` }}
            {...guard}
        >
            <div class="flex items-center justify-between bg-titlebar px-3 py-2 font-semibold">
                {title}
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

/**
 * request: an { open } value. A new { open: true } shows the window again even if we think it is open.
 * onClose: the window's own close button was used. onReady: told what the window is ({ kind, isOpen() }),
 * and null when it goes away.
 */
export const GameWindow = ({ id, title, width, height, request, onClose, onReady, children }) => {
    const { api } = useApp();
    // undefined: not opened yet; null: no game window, use the fallback box.
    const [gameWindow, setGameWindow] = useState(undefined);
    const latest = useRef({ request, onClose });
    latest.current = { request, onClose };

    useEffect(() => {
        if (request.open && gameWindow === undefined)
            setGameWindow(createGameWindow(api, { id, title, width, height }));
    }, [request]);

    // Say what we are, and listen for the window's own close button.
    useEffect(() => {
        if (gameWindow === undefined) return;
        if (!gameWindow) {
            onReady && onReady({ kind: 'built-in box', isOpen: () => latest.current.request.open });
            return () => onReady && onReady(null);
        }
        gameWindow.onClose(() => latest.current.onClose());
        onReady && onReady(gameWindow);
        return () => {
            onReady && onReady(null);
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
    // A portal leaves the overlay's <Themed>'s DOM, so the window's contents get one of their own.
    if (gameWindow) return createPortal(<Themed>{children}</Themed>, gameWindow.mount);
    return (
        <FallbackWindow title={title} width={width} open={request.open} onClose={onClose}>
            {children}
        </FallbackWindow>
    );
};
