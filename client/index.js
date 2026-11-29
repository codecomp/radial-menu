/*
 * Radial Menu: a Ragnarok Offline client mod.
 *
 * Hold a key, a wheel of your chosen skills and items appears at the mouse,
 * drift towards one, release the key to use it.
 *
 * Entry point: export default (params, api) => ... `api` is the supported
 * Client API; nothing here touches roBrowser internals.
 *
 * Files (all flat in client/, because files next to index.js are what the app serves):
 *   geometry.js     pure wheel maths
 *   settings.js     defaults, sanitising, hotkey helpers, the settings/loadout store
 *   skill-info.js   skill names and icon names (aegisName), looked up in skill-data.js (generated; exports SKILLS)
 *   bridge.js       everything that talks to the game through `api`
 *   dom.js          small DOM helpers
 *   wheel.js        the wheel renderer + its CSS (used by both UIs)
 *   ui-radial.js    the overlay: hotkey, drift, fire
 *   ui-settings.js  the settings window
 *   ui.js           parent: overlay host, launcher, shared helpers, events
 *
 * ui.js is loaded with a dynamic import() so that, if the app cannot resolve a
 * sibling file, you get a visible error instead of a plugin that silently does nothing.
 */

const MOD_NAME = 'radial-menu';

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
    let dispose = null;
    let cancelled = false;
    const start = () => {
        if (cancelled) return;
        import('./ui.js')
            .then(({ createUi }) => {
                if (cancelled) return;
                dispose = createUi(params, api);
            })
            .catch((e) => {
                console.error(`[${MOD_NAME}]`, e);
                showFatal(e && e.message ? e.message : String(e));
            });
    };
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start, { once: true });
    return () => {
        cancelled = true;
        dispose && dispose();
    };
};
