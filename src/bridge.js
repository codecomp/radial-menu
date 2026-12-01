/*
 * Bridge: everything that talks to the game, through the supported `api`.
 *
 *   - Learned skills / item counts / inventory indexes come from the server
 *     script (npc/radial-menu.txt) via api.server.request. The client cannot
 *     list them itself.
 *   - Using a skill or item: put it in one reserved hotbar slot with
 *     api.actions.perform('shortcut:assign'), then press that slot with
 *     api.actions.perform('shortcut'). That is the game's own path, so ground
 *     and target skills get the normal targeting cursor.
 *
 * Nothing here touches roBrowser internals or `require`.
 */

import { lookupSkill, skillIconPath, countSkillData } from './skill-info.js';

export const REQUEST_CMD = 'radialmenu';

/**
 * The server script counts inventory slots from 0; the game's hotbar counts from 2.
 * shortcut:assign wants the game's number, so add this to the index the server reports.
 */
export const SERVER_TO_CLIENT_INDEX_OFFSET = 2;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * "id:lv|id:lv|..." from the NPC script ("-" means none). An optional third
 * field, "id:lv:Name_With_Underscores", is still accepted. name is null when absent.
 */
export const parseSkills = (text) => {
    const trimmed = String(text || '').trim();
    if (!trimmed || trimmed === '-') return [];
    return trimmed
        .split('|')
        .map((entry) => {
            const [id, level, ...nameParts] = entry.split(':');
            const name = nameParts.join(':').replace(/_/g, ' ').trim();
            return { id: Number(id), level: Number(level), name: name || null };
        })
        .filter((skill) => skill.id > 0 && skill.level > 0);
};

/** "id:count:idx|..." -> Map(id -> { count, idx|null }). idx -1 means "none". */
export const parseItems = (text) => {
    const items = new Map();
    const trimmed = String(text || '').trim();
    if (!trimmed || trimmed === '-') return items;
    for (const entry of trimmed.split('|')) {
        const [id, count, index] = entry.split(':').map(Number);
        if (id > 0) items.set(id, { count: count || 0, idx: Number.isInteger(index) && index >= 0 ? index : null });
    }
    return items;
};

export const createBridge = (api) => {
    const bridge = {
        skills: null, // [{id, level, name}], or null until the server has answered
        skillsError: null,
        itemState: new Map(), // item id -> { count, idx }
        itemsError: null,
        lastUse: null,
        useLog: [], // the last few uses, newest last, for Diagnostics
        skillsRequest: null,
    };

    const readSnapshot = () => {
        try {
            return (api.snapshot && api.snapshot()) || {};
        } catch {
            return {};
        }
    };

    /** Stable per-character key. null until a character is loaded. */
    bridge.charKey = () => {
        const snapshot = readSnapshot();
        const player = snapshot.player || snapshot.character || {};
        const id = player.characterId ?? snapshot.characterId ?? player.name;
        return id != null && id !== '' ? String(id) : null;
    };

    /** Raw request to the server script. Rejects on timeout or if the API is missing. */
    bridge.askServer = (text, timeoutMs = 4000) => {
        if (!api.server || typeof api.server.request !== 'function') {
            return Promise.reject(new Error('api.server.request is missing'));
        }
        return api.server.request(REQUEST_CMD, text, { timeout: timeoutMs });
    };

    bridge.refreshSkills = () => {
        if (bridge.skillsRequest) return bridge.skillsRequest;
        bridge.skillsRequest = bridge
            .askServer('skills')
            .then((reply) => {
                bridge.skills = parseSkills(reply)
                    .map((skill) => ({
                        ...skill,
                        name: (lookupSkill(skill.id) || {}).name || skill.name || `Skill #${skill.id}`,
                    }))
                    .sort((a, b) => a.name.localeCompare(b.name));
                bridge.skillsError = null;
                return bridge.skills;
            })
            .catch((error) => {
                bridge.skillsError = (error && error.message) || String(error);
                return bridge.skills;
            })
            .finally(() => {
                bridge.skillsRequest = null;
            });
        return bridge.skillsRequest;
    };

    /** Ask about the items in batches of this many (one wheel's worth), to keep each request short. */
    const ITEMS_PER_REQUEST = 16;

    bridge.refreshItems = async (itemIds) => {
        const ids = [...new Set(itemIds)].filter((id) => id > 0);
        for (let start = 0; start < ids.length; start += ITEMS_PER_REQUEST) {
            const batch = ids.slice(start, start + ITEMS_PER_REQUEST);
            try {
                const reply = parseItems(await bridge.askServer('items ' + batch.join(' ')));
                for (const id of batch) bridge.itemState.set(id, reply.get(id) || { count: 0, idx: null });
                bridge.itemsError = null;
            } catch (error) {
                bridge.itemsError = (error && error.message) || String(error);
                return;
            }
        }
    };

    /* ---- item names and icons: the client's own item database ---- */
    bridge.itemInfo = (id) => {
        try {
            return (api.items && api.items.get && api.items.get(id)) || null;
        } catch {
            return null;
        }
    };
    bridge.itemSearch = async (query, limit = 40) => {
        try {
            return (await Promise.resolve(api.items.search(query, limit))) || [];
        } catch {
            return [];
        }
    };
    bridge.itemIcon = (id) => {
        try {
            return Promise.resolve(api.items.icon(id)).then(
                (url) => url || null,
                () => null
            );
        } catch {
            return Promise.resolve(null);
        }
    };

    /* ---- skill names and icons: from skill-data.js; the icon image comes from api.screens ---- */
    bridge.skillName = (id) => (lookupSkill(id) || {}).name || null;

    const skillIconCache = new Map(); // skill id -> Promise<url|null>
    const skillIconFailures = new Map(); // skill id -> when it last failed, so we don't hammer the client
    bridge.lastIconResult = null; // what api.screens.image last handed back, for Diagnostics

    /** Turn whatever api.screens.image resolves with into something a CSS url() can use. */
    const imageResultToUrl = (result) => {
        if (!result) return null;
        if (typeof result === 'string') return result;
        if (typeof Blob !== 'undefined' && result instanceof Blob) return URL.createObjectURL(result);
        if (typeof result === 'object') {
            const url =
                result.url || result.src || result.dataUrl || result.dataURL || result.blobUrl || result.objectUrl;
            if (typeof url === 'string') return url;
            if (typeof result.toDataURL === 'function') return result.toDataURL();
            if (result.data && result.width && result.height && typeof document !== 'undefined') {
                // raw pixels (ImageData-like): paint them to a canvas
                const canvas = document.createElement('canvas');
                canvas.width = result.width;
                canvas.height = result.height;
                canvas
                    .getContext('2d')
                    .putImageData(new ImageData(new Uint8ClampedArray(result.data), result.width, result.height), 0, 0);
                return canvas.toDataURL();
            }
        }
        return null;
    };

    const describeImageResult = (result) => {
        if (result == null) return String(result);
        if (typeof result === 'string') return `string(${result.slice(0, 40)}...)`;
        if (typeof result === 'object')
            return `${(result.constructor && result.constructor.name) || 'object'}{${Object.keys(result).slice(0, 10).join(',')}}`;
        return typeof result;
    };

    bridge.skillIcon = (id) => {
        const aegisName = (lookupSkill(id) || {}).aegisName;
        if (!aegisName || !api.screens || typeof api.screens.image !== 'function') return Promise.resolve(null);
        if (skillIconCache.has(id)) return skillIconCache.get(id);
        if (Date.now() - (skillIconFailures.get(id) || 0) < 15000) return Promise.resolve(null);
        const request = Promise.resolve(api.screens.image(skillIconPath(aegisName)))
            .then((result) => {
                bridge.lastIconResult = `${skillIconPath(aegisName)} -> ${describeImageResult(result)}`;
                const url = imageResultToUrl(result);
                if (!url) skillIconFailures.set(id, Date.now());
                return url;
            })
            .catch((error) => {
                bridge.lastIconResult = `${skillIconPath(aegisName)} -> ERROR ${(error && error.message) || error}`;
                skillIconFailures.set(id, Date.now());
                return null;
            });
        request.then((url) => {
            if (!url) skillIconCache.delete(id);
        });
        skillIconCache.set(id, request);
        return request;
    };

    const logUse = (entry) => {
        bridge.useLog.push({ ...entry, at: new Date().toISOString().slice(11, 23) });
        if (bridge.useLog.length > 8) bridge.useLog.shift();
        return entry;
    };

    /**
     * Send a macro's command to the server as the player, the way the Companion Party Overhaul
     * mod sends its orders. Fire and forget: the server's answer (if any) shows up in chat.
     */
    bridge.runCommand = (commandText) => {
        if (!api.server || typeof api.server.command !== 'function') {
            return logUse({ kind: 'macro', command: commandText, ok: false, why: 'api.server.command is missing' });
        }
        try {
            const pending = api.server.command(commandText);
            if (pending && typeof pending.catch === 'function') {
                pending.catch((error) =>
                    logUse({
                        kind: 'macro',
                        command: commandText,
                        ok: false,
                        why: `rejected: ${(error && error.message) || error}`,
                    })
                );
            }
            return logUse({ kind: 'macro', command: commandText, ok: true, via: 'api.server.command' });
        } catch (error) {
            return logUse({
                kind: 'macro',
                command: commandText,
                ok: false,
                why: `threw: ${(error && error.message) || error}`,
            });
        }
    };

    /** The game's 3D view, where it listens for the mouse wheel. Its renderer names it ro-scene; otherwise the biggest canvas. */
    const gameCanvas = () => {
        const named = document.querySelector('canvas.ro-scene');
        if (named) return named;
        let biggest = null;
        for (const canvas of document.querySelectorAll('canvas')) {
            if (!biggest || canvas.clientWidth * canvas.clientHeight > biggest.clientWidth * biggest.clientHeight)
                biggest = canvas;
        }
        return biggest;
    };

    /**
     * The game has no way to put a skill on the hotbar below its learned level, but while its
     * target cursor is up (just after a targeted skill's hotbar slot is pressed) each mouse-wheel
     * notch over the game view moves the level by one, kept between 1 and the learned level, for
     * skills that allow it. That is the player's own control, so do the same: notch up to the
     * learned level first (the cursor may start lower), then down to the one wanted.
     * Returns a note for the use log.
     */
    const stepTargetingLevel = (learned, level) => {
        const canvas = gameCanvas();
        if (!canvas) return ', no game canvas to set the level on';
        const rect = canvas.getBoundingClientRect();
        const notch = (deltaY) =>
            canvas.dispatchEvent(
                new WheelEvent('wheel', {
                    deltaY,
                    deltaMode: 0,
                    clientX: rect.left + rect.width / 2,
                    clientY: rect.top + rect.height / 2,
                    bubbles: true,
                    cancelable: true,
                })
            );
        for (let i = 0; i < learned; i++) notch(-100);
        for (let i = level; i < learned; i++) notch(100);
        return `, wheel set the level to ${level} of ${learned}`;
    };

    /**
     * Borrow one hotbar slot: put the thing in it, then press it.
     * `candidateIds` is a list of things to try assigning (skills: [skillId]; items:
     * inventory index and/or item id). The next one is tried only if assign is refused.
     * `lower` ({ level, learned }, targeted skills only) uses the skill below its learned level:
     * see stepTargetingLevel.
     */
    bridge.useViaHotbar = async (kind, candidateIds, { slot, settleMs, lower }) => {
        const actions = api.actions;
        if (!actions || typeof actions.perform !== 'function') {
            return { ok: false, why: 'api.actions.perform is missing' };
        }
        const attempts = [];
        const recordUse = (result) =>
            logUse({ kind, candidateIds, level: lower ? lower.level : undefined, attempts, ...result });
        for (const id of candidateIds) {
            try {
                const assigned = await actions.perform('shortcut:assign', { slot, kind, id });
                if (assigned === false) {
                    attempts.push(`assign ${kind} ${id} refused`);
                    continue;
                }
                await delay(settleMs);
                const pressed = await actions.perform('shortcut', { index: slot });
                if (pressed === false) return recordUse({ ok: false, why: `shortcut ${slot} was not dispatched` });
                const stepped = lower ? stepTargetingLevel(lower.learned, lower.level) : '';
                return recordUse({ ok: true, via: `hotbar slot ${slot} with ${kind} ${id}${stepped}` });
            } catch (error) {
                attempts.push(`assign ${kind} ${id} threw: ${(error && error.message) || error}`);
            }
        }
        return recordUse({ ok: false, why: attempts.join('; ') || 'nothing to assign' });
    };

    /** Everything the client's `api` offers, one line: names, with the members of each namespace. */
    bridge.describeApi = () =>
        Object.keys(api)
            .sort()
            .map((name) => {
                const value = api[name];
                if (typeof value === 'function') return `${name}()`;
                if (value && typeof value === 'object') return `${name}{${Object.keys(value).join(',')}}`;
                return `${name}:${typeof value}`;
            })
            .join('  ');

    /** The top-level shape of api.snapshot(): which keys exist and how big they are. */
    bridge.describeSnapshot = () => {
        const snapshot = readSnapshot();
        return Object.keys(snapshot)
            .map((key) => {
                const value = snapshot[key];
                if (Array.isArray(value)) return `${key}[${value.length}]`;
                if (value && typeof value === 'object') return `${key}{${Object.keys(value).slice(0, 12).join(',')}}`;
                return `${key}:${typeof value}`;
            })
            .join('  ');
    };

    /** Is the server script answering at all? Resolves { alive, detail }. */
    bridge.pingServer = async () => {
        try {
            const reply = String(await bridge.askServer('ping', 3000)).trim();
            return { alive: reply === 'pong', detail: `replied "${reply.slice(0, 40)}"` };
        } catch (error) {
            return { alive: false, detail: (error && error.message) || String(error) };
        }
    };

    /** Human-readable dump for the Diagnostics panel. */
    bridge.report = async () => {
        const lines = [];
        lines.push('api: ' + bridge.describeApi());
        lines.push('snapshot keys: ' + bridge.describeSnapshot());
        lines.push(
            `charKey: ${bridge.charKey()}   api.server.command (macros): ${api.server && typeof api.server.command === 'function' ? 'yes' : 'NO'}`
        );
        lines.push(`skill data (skill-data.js): ${countSkillData()} skills`);
        lines.push(
            `api.screens.image: ${api.screens && typeof api.screens.image === 'function' ? 'yes' : 'NO'}   last icon result: ${bridge.lastIconResult || 'none yet'}`
        );

        const ping = await bridge.pingServer();
        if (ping.alive) {
            lines.push('server script: ANSWERING (ping ok)');
        } else {
            lines.push(`server script: NOT ANSWERING (${ping.detail})`);
            lines.push(
                '  -> the script is not loaded, or @radialmenu is not bound. Look in the server log for "radial-menu: loaded"',
                '     and for script errors. Make sure only one script named RadialMenu exists, then restart the SERVER.',
                '     Without it there is no skill list, no item counts and no inventory indexes.'
            );
        }
        for (const query of ['skills', 'items 501 502']) {
            try {
                const reply = await bridge.askServer(query, 3000);
                lines.push(`reply to "${query}": ${String(reply).slice(0, 200)}`);
            } catch (error) {
                lines.push(`reply to "${query}": FAILED (${(error && error.message) || error})`);
            }
        }
        lines.push(
            `skills known: ${bridge.skills ? bridge.skills.length : 'never answered'}  error: ${bridge.skillsError || 'none'}`
        );
        lines.push(`item state: ${JSON.stringify([...bridge.itemState])}  error: ${bridge.itemsError || 'none'}`);
        lines.push(`last use: ${bridge.lastUse ? JSON.stringify(bridge.lastUse) : 'none yet'}`);
        if (bridge.skills) {
            const unknown = bridge.skills.filter((skill) => !lookupSkill(skill.id)).map((skill) => skill.id);
            lines.push(`learned skills missing from skill-data.js (${unknown.length}): ${unknown.join(',') || 'none'}`);
        }
        lines.push('recent uses (oldest first):', ...bridge.useLog.map((use) => '  ' + JSON.stringify(use)));
        return lines.join('\n');
    };

    return bridge;
};
