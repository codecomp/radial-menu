/*
 * Radial Menu: a Ragnarok Offline client mod.
 *
 * Hold a key, a wheel of your chosen skills and items appears at the mouse,
 * drift towards one, release the key to use it.
 *
 * Entry point: export default (params, api) => ... `api` is the supported
 * Client API; nothing here touches roBrowser internals.
 *
 * TEST: currently renders a white box in the middle of the screen with Preact.
 * The old ui.js is not loaded while the UI is being rebuilt.
 *
 * We live inside a larger page, so we only ever add our own host element to
 * <body> (with a shadow root so our CSS and the game's never mix) and remove it
 * again on dispose.
 */

import { render } from 'preact';
import { shadowCss } from './shadow-css.js';

const MOD_NAME = 'radial-menu';
const HOST_ID = 'radial-menu-host';

const showFatal = (msg) => {
    try {
        const d = document.createElement('div');
        d.textContent = `Radial Menu failed to start: ${msg}`;
        d.style.cssText =
            'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483647;background:#5a1f24;color:#fff;padding:8px 14px;border-radius:6px;font:13px system-ui;max-width:90vw';
        document.body.append(d);
        setTimeout(() => d.remove(), 12000);
    } catch {
        /* nothing left to try */
    }
};

const TestBox = () => (
    <div class="pointer-events-auto fixed top-1/2 left-1/2 flex h-30 w-50 -translate-1/2 items-center justify-center rounded-lg bg-white text-sm font-semibold text-slate-800 shadow-xl ring-2 ring-sky-400">
        Tailwind in a shadow root
    </div>
);

export default (params, api) => {
    if (!api || typeof api.on !== 'function') {
        console.error(`[${MOD_NAME}] no Client API (second argument). Update the app.`);
        return false;
    }

    let host = null;
    let mount = null;
    let cancelled = false;

    const start = () => {
        if (cancelled) return;
        try {
            // Clear out a host left behind by a previous load (e.g. a hot reload without dispose).
            document.getElementById(HOST_ID)?.remove();

            // Zero-size fixed host so it never affects the page's layout or catches clicks itself.
            host = document.createElement('div');
            host.id = HOST_ID;
            host.style.cssText = 'position:fixed;inset:0;width:0;height:0;z-index:2147483000;';
            const root = host.attachShadow({ mode: 'open' });

            // Tailwind lives only inside the shadow root, so it can't touch the game's DOM (and vice versa).
            const style = document.createElement('style');
            style.textContent = shadowCss;
            root.append(style);

            // Full-screen layer that lets clicks through; children opt back in with pointer-events:auto.
            mount = document.createElement('div');
            mount.style.cssText = 'position:fixed;inset:0;pointer-events:none;';
            root.append(mount);
            document.body.append(host);

            render(<TestBox />, mount);
        } catch (e) {
            console.error(`[${MOD_NAME}]`, e);
            showFatal(e && e.message ? e.message : String(e));
        }
    };

    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start, { once: true });

    return () => {
        cancelled = true;
        document.removeEventListener('DOMContentLoaded', start);
        if (mount) render(null, mount); // unmount the Preact tree (runs effect cleanups)
        if (host) host.remove();
        host = null;
        mount = null;
    };
};
