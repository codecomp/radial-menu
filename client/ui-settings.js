/*
 * The settings window: pick skills and items, see and reorder the wheel, change
 * the hotkey and behaviour, run diagnostics. Opens through api.ui.window (the
 * game keeps clicks inside it away from the world) and falls back to a box of
 * our own if that is missing.
 */

import { buildElement, getInitials, badgeColor, applyBadgeIcon } from './dom.js';
import { buildWheel, wheelCss } from './wheel.js';
import { MACRO_CSS, createMacroPicker } from './ui-macros.js';
import { lookupSkill } from './skill-info.js';
import { insertAt, insertIndexForDrop, pickSlot, swapItems } from './geometry.js';
import { DEFAULTS, MAX_SLOTS, VERSION, describeHotkey } from './settings.js';

const CONFIG_CSS =
    `
.rm { font: 13px system-ui, "Segoe UI", Roboto, sans-serif; color: #dbe2f2; background: rgba(21,28,46,.97); min-height: 100%; }
.rm * { box-sizing: border-box; }
.rm .body { display: grid; grid-template-columns: 250px 300px minmax(0, 1fr); gap: 14px; padding: 12px; }
.rm h3 { margin: 0 0 8px; font-size: 13px; font-weight: 600; color: #b9c6e6; }
.rm input[type=search], .rm input[type=number], .rm select, .rm button { background: #121a2e; color: inherit;
  border: 1px solid #44527a; border-radius: 4px; padding: 4px 6px; font-size: 12px; }
.rm button { cursor: pointer; } .rm button:hover { background: #1c2744; }
.rm button.on { background: #2b3d6b; }
.rm input[type=search] { width: 100%; margin-bottom: 6px; }
.rm .tabs { display: flex; gap: 4px; margin-bottom: 6px; }
.rm .tabs button { flex: 1; }
.rm .list { height: 250px; overflow: auto; border: 1px solid #33406a; border-radius: 4px; background: #121a2e; }
.rm .item { display: flex; align-items: center; gap: 8px; padding: 4px 8px; cursor: pointer; user-select: none; }
.rm .item:hover { background: #1c2744; }
.rm .item.used { opacity: .45; }
.rm .item .badge { width: 24px; height: 24px; font-size: 10px; flex: none; }
.rm .item .sub { margin-left: auto; color: #8fa0c8; font-size: 11px; flex: none; }
.rm .note { color: #8fa0c8; font-size: 11px; margin-top: 6px; line-height: 1.4; }
.rm .note.bad { color: #f0a0a8; }
.rm .stage { position: relative; width: 280px; height: 280px; margin: 0 auto; border: 1px dashed #44527a; border-radius: 6px; overflow: hidden; }
.rm .stage .pv { position: absolute; left: 50%; top: 50%; }
.rm .empty { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; color: #8fa0c8; padding: 20px; white-space: pre-line; }
.rm .row { display: flex; align-items: center; gap: 8px; margin: 8px 0; min-width: 0; }
.rm .row > label { width: 108px; flex: none; color: #b9c6e6; }
.rm .row input[type=range] { flex: 1; min-width: 0; }
.rm .row .val { width: 44px; text-align: right; color: #8fa0c8; font-size: 11px; flex: none; }
.rm .slots { margin-top: 8px; border: 1px solid #33406a; border-radius: 4px; background: #121a2e; max-height: 150px; overflow: auto; }
.rm .slotrow { display: flex; align-items: center; gap: 6px; padding: 3px 6px; }
.rm .slotrow .nm { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rm .slotrow button { padding: 1px 6px; }
.rm .diag { border-top: 1px solid #33406a; padding: 8px 12px 12px; }
.rm .diag summary { cursor: pointer; color: #b9c6e6; }
.rm .diag pre { margin: 8px 0; max-height: 200px; overflow: auto; background: #0f1627; padding: 8px; border-radius: 4px;
  font: 11px/1.4 ui-monospace, Menlo, Consolas, monospace; white-space: pre-wrap; user-select: text; }
.rm .diag button { margin-right: 6px; }
.rm .badge { border-radius: 50%; display: grid; place-items: center; font-weight: 700; color: #fff; background-size: cover; background-position: center; }
` +
    wheelCss('.rm ') +
    MACRO_CSS;

/** Find the element a client window hands us to put content in. */
const resolveBody = (w) => {
    if (!w) return null;
    if (w.nodeType === 1) return w;
    for (const k of ['body', 'content', 'contentEl', 'element', 'el', 'root', 'container']) {
        if (w[k] && w[k].nodeType === 1) return w[k];
    }
    return null;
};

export const createSettingsUi = (context) => {
    const {
        api,
        bridge,
        store,
        layer,
        toast,
        suspendInput,
        guardPointer,
        onDispose,
        describeSlot,
        loadIcon,
        skillById,
    } = context;
    const currentSettings = () => store.settings;

    const ui = { win: null, built: false, poll: null, tab: 'skills', itemToken: 0 };
    let rows = [];

    /* ---- the window itself ---- */
    const makeWindow = () => {
        let w = null;
        try {
            if (api.ui && typeof api.ui.window === 'function') {
                w = api.ui.window({
                    id: 'radial-menu',
                    title: 'Radial menu',
                    width: 900,
                    height: 600,
                    resizable: true,
                });
            }
        } catch (e) {
            console.warn('[radial-menu] api.ui.window failed, using the built-in box', e);
        }
        const body = resolveBody(w);
        if (w && body) {
            const pick = (...names) => {
                const f = names.map((n) => w[n]).find((x) => typeof x === 'function');
                return f ? f.bind(w) : null;
            };
            let opened = false;
            const show = pick('show', 'open');
            const hide = pick('hide', 'close');
            const isOpen = pick('isOpen', 'isVisible');
            return {
                kind: 'api.ui.window',
                body,
                show: () => {
                    opened = true;
                    show && show();
                },
                hide: () => {
                    opened = false;
                    hide && hide();
                },
                isOpen: () => (isOpen ? !!isOpen() : opened),
                onClose: (cb) => {
                    const oc = pick('onClose');
                    if (oc)
                        oc(() => {
                            opened = false;
                            cb();
                        });
                },
            };
        }
        // Fallback: our own box, with the world kept out.
        const bodyEl = buildElement('div', {});
        let closeCb = null;
        const box = buildElement(
            'div',
            { class: 'fb' },
            buildElement(
                'div',
                { class: 'fbt' },
                'Radial menu',
                buildElement('button', { onclick: () => win.hide() }, '×')
            ),
            bodyEl
        );
        guardPointer(box);
        layer.append(box);
        const win = {
            kind: 'built-in box',
            body: bodyEl,
            show: () => (box.style.display = 'block'),
            hide: () => {
                box.style.display = 'none';
                closeCb && closeCb();
            },
            isOpen: () => box.style.display === 'block',
            onClose: (cb) => (closeCb = cb),
        };
        return win;
    };

    /* ---- drag and drop (mouse driven, with a threshold so a click still clicks) ---- */
    const startDrag = (e, { label, onClick, onDrop }) => {
        if (e.button !== 0) return;
        e.preventDefault();
        const sx = e.clientX;
        const sy = e.clientY;
        let ghost = null;
        let moved = false;
        const release = suspendInput();
        const move = (ev) => {
            if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
            moved = true;
            if (!ghost) {
                ghost = buildElement('div', { class: 'ghost' }, label);
                layer.append(ghost);
            }
            ghost.style.left = ev.clientX + 10 + 'px';
            ghost.style.top = ev.clientY + 10 + 'px';
        };
        const up = (ev) => {
            window.removeEventListener('mousemove', move, true);
            window.removeEventListener('mouseup', up, true);
            ghost && ghost.remove();
            release();
            if (!moved) onClick && onClick();
            else onDrop && onDrop(ev);
        };
        window.addEventListener('mousemove', move, true);
        window.addEventListener('mouseup', up, true);
    };

    const stagePoint = (ev) => {
        const r = ui.stage.getBoundingClientRect();
        const inside = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
        return { inside, dx: ev.clientX - (r.left + r.width / 2), dy: ev.clientY - (r.top + r.height / 2) };
    };

    /* ---- loadout editing (all through the store; the UI redraws on change) ---- */
    const addSlot = (entry, idx) => {
        const loadout = store.ensureLoadout();
        if (loadout.length >= MAX_SLOTS) return toast(`The wheel holds ${MAX_SLOTS} slots at most`, true);
        if (loadout.some((s) => s.type === entry.type && s.id === entry.id)) return toast('Already on the wheel');
        store.setLoadout(
            insertAt(loadout, idx ?? loadout.length, {
                type: entry.type,
                id: entry.id,
                name: entry.name,
                level: entry.level,
            })
        );
        if (entry.type === 'item') bridge.refreshItems([entry.id]).then(() => ui.built && refreshAll());
    };
    const removeSlotAt = (i) => store.setLoadout(store.loadout.filter((_, k) => k !== i));
    /** Exchange the slots at two positions; every other slot stays where it is. */
    const swapSlots = (first, second) => {
        if (first === second || second < 0 || second >= store.loadout.length) return;
        store.setLoadout(swapItems(store.loadout, first, second));
    };

    /* ---- rendering ---- */
    const refreshAll = () => {
        refreshPreview();
        renderSlotList();
        renderPicker();
    };

    const refreshPreview = () => {
        if (!ui.stage) return;
        const loadout = store.loadout;
        ui.stage.textContent = '';
        ui.count.textContent = `${loadout.length}/${MAX_SLOTS}`;
        if (!loadout.length) {
            ui.stage.append(
                buildElement(
                    'div',
                    { class: 'empty' },
                    'Nothing on the wheel yet.\nClick or drag something in from the list.'
                )
            );
            return;
        }
        const previewWheel = buildWheel(loadout, {
            scale: currentSettings().size / 100,
            showLabels: currentSettings().showLabels,
            describeSlot,
            loadIcon,
            interactive: true,
            idleText: 'Drag to reorder\nRight-click to remove',
        });
        const fitScale = Math.min(1, 268 / previewWheel.size);
        const previewHolder = buildElement('div', { class: 'pv' }, previewWheel.element);
        previewHolder.style.transform = `translate(-50%, -50%) scale(${fitScale})`;
        previewHolder.style.width = previewHolder.style.height = previewWheel.size + 'px';
        previewWheel.element.style.animation = 'none';
        loadout.forEach((slot, index) => {
            for (const node of [previewWheel.slotNodes[index], previewWheel.segments[index]]) {
                node.addEventListener('mouseenter', () => previewWheel.setActive(index));
                node.addEventListener('mouseleave', () => previewWheel.setActive(-1));
                node.addEventListener('contextmenu', (event) => {
                    event.preventDefault();
                    removeSlotAt(index);
                });
                node.addEventListener('mousedown', (event) =>
                    startDrag(event, {
                        label: describeSlot(slot).name,
                        onDrop: (dropEvent) => {
                            const drop = stagePoint(dropEvent);
                            if (!drop.inside) return removeSlotAt(index);
                            const targetIndex = pickSlot(drop.dx, drop.dy, store.loadout.length, 0);
                            if (targetIndex >= 0 && targetIndex !== index) swapSlots(index, targetIndex);
                        },
                    })
                );
            }
        });
        ui.stage.append(previewHolder);
    };

    const renderSlotList = () => {
        if (!ui.slotList) return;
        const loadout = store.loadout;
        ui.slotList.textContent = '';
        loadout.forEach((s, i) => {
            const m = describeSlot(s);
            const makeSmallButton = (txt, fn, dis) => buildElement('button', { onclick: fn, disabled: dis }, txt);
            ui.slotList.append(
                buildElement(
                    'div',
                    { class: 'slotrow' },
                    buildElement('span', { style: 'color:#8fa0c8;width:16px' }, i + 1),
                    buildElement(
                        'span',
                        { class: 'nm', title: m.name },
                        `${{ item: '◻ ', macro: '▶ ' }[s.type] || ''}${m.name}`
                    ),
                    makeSmallButton('↑', () => swapSlots(i, i - 1), i === 0),
                    makeSmallButton('↓', () => swapSlots(i, i + 1), i === loadout.length - 1),
                    makeSmallButton('✕', () => removeSlotAt(i))
                )
            );
        });
    };

    /** Make a picker row add its entry to the wheel: a click appends it, a drop on the preview inserts it there. */
    const attachAddBehaviour = (row, entry, label) => {
        row.addEventListener('mousedown', (event) =>
            startDrag(event, {
                label,
                onClick: () => addSlot(entry),
                onDrop: (dropEvent) => {
                    const drop = stagePoint(dropEvent);
                    if (drop.inside) addSlot(entry, insertIndexForDrop(drop.dx, drop.dy, store.loadout.length));
                },
            })
        );
    };

    const macroPicker = createMacroPicker(context, { attachAddBehaviour });

    const pickerRow = (type, id, name, sub) => {
        const badge = buildElement('div', { class: 'badge' }, getInitials(name));
        badge.style.backgroundColor = badgeColor(type, id);
        (type === 'item' ? bridge.itemIcon(id) : bridge.skillIcon(id)).then((url) => applyBadgeIcon(badge, url));
        const used = store.loadout.some((s) => s.type === type && s.id === id);
        const row = buildElement(
            'div',
            { class: 'item' + (used ? ' used' : '') },
            badge,
            buildElement('span', {}, name),
            buildElement('span', { class: 'sub' }, sub)
        );
        attachAddBehaviour(
            row,
            { type, id, name, level: type === 'skill' ? (skillById().get(id) || {}).level : undefined },
            name
        );
        return row;
    };

    const renderPicker = () => {
        if (!ui.list) return;
        ui.tabs.forEach(([name, btn]) => btn.classList.toggle('on', ui.tab === name));
        ui.itemToken++; // an item search still in flight belongs to a previous drawing; its answer must not land here
        ui.search.style.display = '';
        const q = ui.search.value.trim().toLowerCase();
        ui.list.textContent = '';
        ui.pickerNote.textContent = '';
        ui.pickerNote.className = 'note';
        if (ui.tab === 'macros') {
            macroPicker.render({ list: ui.list, note: ui.pickerNote, search: ui.search });
            return;
        }
        if (ui.tab === 'skills') {
            ui.search.placeholder = 'Search learned skills';
            if (!bridge.skills) {
                ui.pickerNote.className = 'note bad';
                ui.pickerNote.textContent = bridge.skillsError
                    ? "The server script isn't answering, so there is no skill list. Open Diagnostics > Run check for what to look at."
                    : 'Asking the server for your skills…';
                return;
            }
            // Only skills we have data for: the data holds usable skills only, so this hides passives (which can't be triggered).
            const usable = bridge.skills.filter((skill) => lookupSkill(skill.id));
            for (const skill of usable.filter((entry) => !q || entry.name.toLowerCase().includes(q))) {
                ui.list.append(pickerRow('skill', skill.id, skill.name, `Lv ${skill.level}`));
            }
            if (!ui.list.children.length)
                ui.list.append(buildElement('div', { class: 'note', style: 'padding:8px' }, 'No matching skills.'));
            const hidden = bridge.skills.length - usable.length;
            ui.pickerNote.textContent =
                'Click to add, or drag onto the wheel.' +
                (hidden
                    ? ` ${hidden} learned skill${hidden === 1 ? ' is' : 's are'} hidden: passives, or not in skill-data.js.`
                    : '');
            return;
        }
        ui.search.placeholder = 'Search items by name or ID';
        if (q.length < 2 && !/^\d+$/.test(q)) {
            ui.list.append(
                buildElement('div', { class: 'note', style: 'padding:8px' }, 'Type at least 2 letters, or an item ID.')
            );
            return;
        }
        const token = ++ui.itemToken;
        bridge.itemSearch(q, 40).then((res) => {
            if (token !== ui.itemToken) return;
            ui.list.textContent = '';
            const found = res.slice();
            if (/^\d+$/.test(q) && !found.some((r) => r.id === +q)) {
                found.unshift({ id: +q, name: (bridge.itemInfo(+q) || {}).name || `Item #${q}` });
            }
            for (const it of found) ui.list.append(pickerRow('item', it.id, it.name, `#${it.id}`));
            if (!found.length) {
                ui.list.append(
                    buildElement(
                        'div',
                        { class: 'note', style: 'padding:8px' },
                        'No matches. If you know the item ID, type it, or use the ID box below.'
                    )
                );
            }
        });
        ui.pickerNote.textContent = 'Items use the inventory, so the wheel greys out ones you have none of.';
    };

    /* ---- settings controls ---- */
    const slider = (label, key, min, max, step, fmt) => {
        const val = buildElement('span', { class: 'val' });
        const input = buildElement('input', { type: 'range', min, max, step });
        input.addEventListener('input', () => store.patchSettings({ [key]: +input.value }));
        const row = buildElement('div', { class: 'row' }, buildElement('label', {}, label), input, val);
        row.sync = () => {
            input.value = currentSettings()[key];
            val.textContent = fmt(currentSettings()[key]);
        };
        return row;
    };
    const numberRow = (label, key, min, max, hint) => {
        const input = buildElement('input', { type: 'number', min, max, style: 'width:64px' });
        input.addEventListener('change', () => store.patchSettings({ [key]: +input.value }));
        const row = buildElement(
            'div',
            { class: 'row', title: hint },
            buildElement('label', {}, label),
            input,
            buildElement('span', { class: 'note', style: 'margin:0' }, hint)
        );
        row.sync = () => (input.value = currentSettings()[key]);
        return row;
    };
    const syncControls = () => {
        rows.forEach((r) => r.sync && r.sync());
        if (ui.hotkeyBtn && !context.state.capturing)
            ui.hotkeyBtn.textContent = describeHotkey(currentSettings().hotkey);
        if (ui.mode) ui.mode.value = currentSettings().mode;
        if (ui.labels) ui.labels.checked = currentSettings().showLabels;
        if (ui.timeout) ui.timeout.value = Math.round(currentSettings().timeoutMs / 1000);
    };

    const buildConfig = () => {
        ui.win = makeWindow();
        if (ui.win.onClose) {
            ui.win.onClose(() => {
                clearInterval(ui.poll);
                macroPicker.leave();
            });
        }

        ui.search = buildElement('input', { type: 'search' });
        ui.search.addEventListener('input', renderPicker);
        ui.list = buildElement('div', { class: 'list' });
        ui.pickerNote = buildElement('div', { class: 'note' });
        const tabLabels = { skills: 'Skills', items: 'Items', macros: 'Macros' };
        ui.tabs = Object.keys(tabLabels).map((name) => {
            const btn = buildElement('button', {}, tabLabels[name]);
            btn.addEventListener('click', () => {
                macroPicker.leave();
                ui.tab = name;
                ui.search.value = '';
                renderPicker();
            });
            return [name, btn];
        });
        ui.stage = buildElement('div', { class: 'stage' });
        ui.count = buildElement('span', {}, '0/' + MAX_SLOTS);
        ui.slotList = buildElement('div', { class: 'slots' });
        const clear = buildElement('button', {}, 'Clear wheel');
        clear.addEventListener('click', () => store.setLoadout([]));

        ui.hotkeyBtn = buildElement('button', { style: 'flex:1' }, '');
        ui.hotkeyBtn.addEventListener('click', () => {
            ui.hotkeyBtn.textContent = 'Press a key… (Esc cancels)';
            context.state.capturing = (hk) => {
                if (hk) store.patchSettings({ hotkey: hk });
                syncControls();
            };
        });
        ui.mode = buildElement(
            'select',
            { style: 'flex:1' },
            buildElement('option', { value: 'release' }, 'Release the key'),
            buildElement('option', { value: 'drift' }, 'Drift far enough')
        );
        ui.mode.addEventListener('change', () => store.patchSettings({ mode: ui.mode.value }));
        ui.timeout = buildElement('input', { type: 'number', min: 0, max: 10, style: 'width:60px' });
        ui.timeout.addEventListener('change', () =>
            store.patchSettings({ timeoutMs: (parseFloat(ui.timeout.value) || 0) * 1000 })
        );
        ui.labels = buildElement('input', { type: 'checkbox' });
        ui.labels.addEventListener('change', () => store.patchSettings({ showLabels: ui.labels.checked }));
        const reset = buildElement('button', {}, 'Reset settings');
        reset.addEventListener('click', () => store.resetSettings());

        rows = [
            slider('Size', 'size', 60, 150, 5, (v) => v + '%'),
            slider('Dead zone', 'deadZone', 10, 80, 2, (v) => v + 'px'),
            slider('Drift distance', 'driftDistance', 40, 250, 5, (v) => v + 'px'),
            numberRow('Hotbar slot', 'scratchSlot', 0, 35, '0-35, borrowed to fire things'),
            numberRow('Settle (ms)', 'settleMs', 0, 1000, 'delay before it is pressed'),
        ];

        ui.report = buildElement('pre', {}, '');
        const probe = buildElement('button', {}, 'Run check');
        probe.addEventListener('click', async () => {
            ui.report.textContent = 'Running…';
            ui.report.textContent = await report();
        });
        const copy = buildElement('button', {}, 'Copy report');
        copy.addEventListener('click', async () => {
            ui.report.textContent = await report();
            try {
                await navigator.clipboard.writeText(ui.report.textContent);
                toast('Report copied');
            } catch {
                toast('Select the text and copy it by hand', true);
            }
        });

        ui.win.body.append(
            buildElement('style', {}, CONFIG_CSS),
            buildElement(
                'div',
                { class: 'rm' },
                buildElement(
                    'div',
                    { class: 'body' },
                    buildElement(
                        'section',
                        {},
                        buildElement('h3', {}, 'Add to the wheel'),
                        buildElement('div', { class: 'tabs' }, ...ui.tabs.map((t) => t[1])),
                        ui.search,
                        ui.list,
                        ui.pickerNote
                    ),
                    buildElement(
                        'section',
                        {},
                        buildElement('h3', {}, 'Wheel (this character)'),
                        ui.stage,
                        buildElement('div', { class: 'row', style: 'justify-content:space-between' }, ui.count, clear),
                        ui.slotList,
                        buildElement(
                            'div',
                            { class: 'note' },
                            'Drag a slot to reorder, drag it off the wheel or right-click to remove. Or use ↑ ↓ ✕ above.'
                        )
                    ),
                    buildElement(
                        'section',
                        {},
                        buildElement('h3', {}, 'Settings'),
                        buildElement('div', { class: 'row' }, buildElement('label', {}, 'Hotkey (hold)'), ui.hotkeyBtn),
                        buildElement('div', { class: 'row' }, buildElement('label', {}, 'Use when'), ui.mode),
                        ...rows,
                        buildElement(
                            'div',
                            { class: 'row' },
                            buildElement('label', {}, 'Auto-hide (s)'),
                            ui.timeout,
                            buildElement('span', { class: 'note', style: 'margin:0' }, '0 = never')
                        ),
                        buildElement('div', { class: 'row' }, buildElement('label', {}, 'Show names'), ui.labels),
                        reset,
                        buildElement(
                            'div',
                            { class: 'note' },
                            'Each character has its own wheel. Settings are shared. The chosen hotbar slot is overwritten every time the wheel fires something.'
                        )
                    )
                ),
                buildElement(
                    'details',
                    { class: 'diag' },
                    buildElement('summary', {}, 'Diagnostics'),
                    ui.report,
                    probe,
                    copy
                )
            )
        );
        ui.built = true;
    };

    const report = async () => {
        store.ensureLoadout();
        return [
            `Radial Menu ${VERSION}`,
            `window: ${ui.win ? ui.win.kind : 'not built'}   storage: ${store.backend}`,
            `settings: ${JSON.stringify(currentSettings())}`,
            `loadout (${store.loadoutKey}): ${JSON.stringify(store.loadout)}`,
            await bridge.report(),
        ].join('\n');
    };

    const open = () => {
        if (!ui.built) buildConfig();
        store.ensureLoadout();
        ui.win.show();
        syncControls();
        refreshAll();
        // the skill answer arrives a moment later; redraw when it does
        context.refreshData().then(() => ui.built && refreshAll());
        clearInterval(ui.poll);
        ui.poll = setInterval(() => bridge.refreshSkills().then(() => ui.tab !== 'macros' && renderPicker()), 5000);
    };
    const toggle = () => {
        if (ui.built && ui.win.isOpen()) ui.win.hide();
        else open();
    };

    // redraw when the store changes under us (editing, or a different character loading)
    const off = store.onChange((kind) => {
        if (!ui.built) return;
        if (kind === 'settings') {
            refreshPreview();
            syncControls();
        } else refreshAll();
    });
    onDispose(off);
    onDispose(() => clearInterval(ui.poll));
    onDispose(() => macroPicker.leave());

    return { open, toggle, isOpen: () => ui.built && ui.win.isOpen(), report };
};
