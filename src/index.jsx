/*
 * Radial Menu: a Ragnarok Offline client mod.
 *
 * Hold a key, a wheel of your chosen skills and items appears at the mouse,
 * drift towards one, release the key to use it.
 *
 * Entry point: export default (params, api) => ... `api` is the supported
 * Client API; nothing here touches roBrowser internals.
 *
 * We live inside a larger page, so we only ever add our own host element to
 * <body> (with a shadow root so our CSS and the game's never mix) and remove it
 * again on dispose. The UI is Preact components (src/components/); the services
 * they share come from app.js through AppContext.
 */

import { render } from 'preact';
import { shadowCss } from './shadow-css.js';
import { AppContext } from './hooks.js';
import { createApp, exposeDebugHandle } from './app.js';
import { MOD_NAME } from './settings.js';
import { Settings } from './components/Settings.jsx';
import { SettingsButton } from './components/SettingsButton.jsx';
import { RadialMenu } from './components/RadialMenu.jsx';
import { Toasts } from './components/Toasts.jsx';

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

export default (params, api) => {
    if (!api || typeof api.on !== 'function') {
        console.error(`[${MOD_NAME}] no Client API (second argument). Update the app.`);
        return false;
    }

    let host = null;
    let mount = null;
    let app = null;
    let hideDebugHandle = null;
    let cancelled = false;

    const dispose = () => {
        cancelled = true;
        document.removeEventListener('DOMContentLoaded', start);
        if (mount) render(null, mount); // unmount the Preact tree (runs effect cleanups)
        if (app) app.dispose();
        if (hideDebugHandle) hideDebugHandle();
        if (host) host.remove();
        host = mount = app = hideDebugHandle = null;
    };

    const start = () => {
        if (cancelled) return;
        try {
            // Tear down a previous load (e.g. a hot reload without dispose).
            if (window.__RADIAL && window.__RADIAL.dispose) window.__RADIAL.dispose();
            document.getElementById(HOST_ID)?.remove();

            // Zero-size fixed host so it never affects the page's layout or catches clicks itself.
            host = document.createElement('div');
            host.id = HOST_ID;
            host.style.cssText = 'position:fixed;inset:0;width:0;height:0;z-index:2147483000;';
            const root = host.attachShadow({ mode: 'open' });

            // Tailwind and the components' CSS live only inside the shadow root.
            const style = document.createElement('style');
            style.textContent = shadowCss;
            root.append(style);

            // Full-screen layer that lets clicks through; children opt back in with pointer-events:auto.
            mount = document.createElement('div');
            mount.style.cssText = 'position:fixed;inset:0;pointer-events:none;';
            root.append(mount);
            document.body.append(host);

            app = createApp(api);
            hideDebugHandle = exposeDebugHandle(app, dispose);

            render(
                <AppContext.Provider value={app}>
                    <>
                        <Settings />
                        <SettingsButton />
                        <RadialMenu />
                        <Toasts />
                    </>
                </AppContext.Provider>,
                mount
            );
        } catch (e) {
            console.error(`[${MOD_NAME}]`, e);
            showFatal(e && e.message ? e.message : String(e));
        }
    };

    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start, { once: true });

    return dispose;
};
