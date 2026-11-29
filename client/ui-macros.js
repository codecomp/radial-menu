/*
 * The Macros tab of the settings window.
 *
 * A macro is a name, a command like "@autoloot", and an optional picture borrowed
 * from a skill or an item. Macros live in one library shared by every character;
 * a wheel slot just points at a macro by id, so editing a macro updates every wheel.
 *
 * The tab has three views, all drawn into the same list area:
 *   list  - the library, with "+ New macro"; click a macro to put it on the wheel
 *   form  - name, command and icon for one macro
 *   icon  - search skills or items to pick the macro's picture
 */

import { applyBadgeIcon, badgeColor, buildElement, getInitials } from './dom.js';
import { listSkillData } from './skill-info.js';
import {
    MAX_MACROS,
    MAX_MACRO_COMMAND_LENGTH,
    MAX_MACRO_NAME_LENGTH,
    isValidMacroCommand,
    nextMacroId,
} from './settings.js';

export const MACRO_CSS = `
.rm input[type=text] { background: #121a2e; color: inherit; border: 1px solid #44527a; border-radius: 4px; padding: 4px 6px; font-size: 12px; width: 100%; }
.rm .macro-form { padding: 8px; display: flex; flex-direction: column; gap: 8px; }
.rm .macro-form label { display: block; margin-bottom: 2px; color: #b9c6e6; font-size: 11px; }
.rm .macro-icon-row { display: flex; align-items: center; gap: 8px; }
.rm .macro-icon-row .badge { width: 32px; height: 32px; font-size: 12px; flex: none; }
.rm .macro-actions { display: flex; gap: 6px; }
.rm .macro-actions .spacer { flex: 1; }
.rm .newmacro { margin: 8px; }
.rm .item .edit { margin-left: auto; padding: 1px 6px; flex: none; }
.rm .item .stack { display: flex; flex-direction: column; min-width: 0; }
.rm .item .stack .command { color: #8fa0c8; font-size: 10px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rm .icon-tabs { display: flex; gap: 4px; padding: 6px; }
.rm .icon-tabs button { flex: 1; }
.rm .icon-search { padding: 0 6px 6px; }
`;

/**
 * context: the shared UI context.
 * attachAddBehaviour(row, entry, label): makes a row clickable / draggable onto the wheel.
 */
export const createMacroPicker = (context, { attachAddBehaviour }) => {
    const { bridge, store, suspendInput, iconUrlFor } = context;

    let view = 'list'; // 'list' | 'form' | 'icon'
    let draft = null; // { id: number | null, name, command, icon: { type, id } | null }
    let iconTab = 'skills';
    let iconQuery = '';
    let iconSearchToken = 0;
    let panel = null; // { list, note, search }: the elements we draw into

    /* ---- keep the game from treating keystrokes in our text boxes as hotkeys ---- */
    let releaseTyping = null;
    const acquireTyping = () => {
        if (!releaseTyping) releaseTyping = suspendInput();
    };
    const dropTyping = () => {
        if (releaseTyping) releaseTyping();
        releaseTyping = null;
    };
    const guardTyping = (input) => {
        input.addEventListener('focus', acquireTyping);
        input.addEventListener('blur', dropTyping);
    };

    const buildBadge = (macro) => {
        const badge = buildElement('div', { class: 'badge' }, getInitials(macro.name || '?'));
        badge.style.backgroundColor = badgeColor('macro', macro.id || 0);
        iconUrlFor(macro.icon).then((url) => applyBadgeIcon(badge, url));
        return badge;
    };

    const buildField = (labelText, input) => buildElement('div', {}, buildElement('label', {}, labelText), input);

    /* ---- list view ---- */
    const renderList = () => {
        const query = panel.search.value.trim().toLowerCase();
        panel.search.style.display = '';
        panel.search.placeholder = 'Search macros';
        panel.note.textContent = store.macros.length
            ? 'Click a macro to add it to the wheel, or drag it on. ✎ edits it.'
            : 'A macro sends a command, like @autoloot, when you pick it on the wheel.';
        panel.list.append(
            buildElement('button', { class: 'newmacro', onclick: () => beginEditing(null) }, '+ New macro')
        );
        const onWheel = new Set(store.loadout.filter((slot) => slot.type === 'macro').map((slot) => slot.id));
        const matching = store.macros.filter(
            (macro) => !query || macro.name.toLowerCase().includes(query) || macro.command.toLowerCase().includes(query)
        );
        for (const macro of matching) {
            const editButton = buildElement(
                'button',
                { class: 'edit', title: 'Edit this macro', onclick: () => beginEditing(macro) },
                '✎'
            );
            editButton.addEventListener('mousedown', (event) => event.stopPropagation()); // don't start a drag
            const row = buildElement(
                'div',
                { class: 'item' + (onWheel.has(macro.id) ? ' used' : '') },
                buildBadge(macro),
                buildElement(
                    'div',
                    { class: 'stack' },
                    buildElement('span', {}, macro.name),
                    buildElement('span', { class: 'command' }, macro.command)
                ),
                editButton
            );
            attachAddBehaviour(row, { type: 'macro', id: macro.id, name: macro.name }, macro.name);
            panel.list.append(row);
        }
    };

    /* ---- form view ---- */
    const beginEditing = (macro) => {
        draft = macro
            ? { id: macro.id, name: macro.name, command: macro.command, icon: macro.icon }
            : { id: null, name: '', command: '', icon: null };
        view = 'form';
        render();
    };

    const finishEditing = () => {
        view = 'list';
        draft = null;
        render();
    };

    const saveDraft = (showError) => {
        const name = draft.name.trim();
        const command = draft.command.trim();
        if (!name) return showError('Give the macro a name.');
        if (!isValidMacroCommand(command)) {
            return showError(
                `The command must start with @ or # (like @autoloot) and be at most ${MAX_MACRO_COMMAND_LENGTH} characters.`
            );
        }
        const macros = store.macros;
        if (draft.id == null && macros.length >= MAX_MACROS)
            return showError(`You can keep ${MAX_MACROS} macros at most.`);
        const isNew = draft.id == null;
        const macro = { id: isNew ? nextMacroId(macros) : draft.id, name, command, icon: draft.icon };
        view = 'list';
        draft = null;
        store.setMacros(
            isNew ? [...macros, macro] : macros.map((existing) => (existing.id === macro.id ? macro : existing))
        );
        render();
    };

    const deleteDraft = () => {
        const macroId = draft.id;
        store.setLoadout(store.loadout.filter((slot) => !(slot.type === 'macro' && slot.id === macroId)));
        store.setMacros(store.macros.filter((macro) => macro.id !== macroId));
        finishEditing();
    };

    const renderForm = () => {
        panel.search.style.display = 'none';
        panel.note.textContent = '';
        const errorLine = buildElement('div', { class: 'note bad' }, '');
        const showError = (message) => {
            errorLine.textContent = message;
        };

        const nameInput = buildElement('input', {
            type: 'text',
            placeholder: 'Autoloot',
            maxLength: MAX_MACRO_NAME_LENGTH,
            value: draft.name,
        });
        const commandInput = buildElement('input', {
            type: 'text',
            placeholder: '@autoloot',
            maxLength: MAX_MACRO_COMMAND_LENGTH,
            value: draft.command,
            spellcheck: false,
        });
        for (const input of [nameInput, commandInput]) guardTyping(input);
        nameInput.addEventListener('input', () => {
            draft.name = nameInput.value;
        });
        commandInput.addEventListener('input', () => {
            draft.command = commandInput.value;
        });
        commandInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') saveDraft(showError);
        });

        const iconRow = buildElement(
            'div',
            { class: 'macro-icon-row' },
            buildBadge({ id: draft.id || 0, name: draft.name, icon: draft.icon }),
            buildElement(
                'button',
                {
                    onclick: () => {
                        view = 'icon';
                        iconQuery = '';
                        render();
                    },
                },
                draft.icon ? 'Change icon' : 'Choose icon'
            ),
            draft.icon
                ? buildElement(
                      'button',
                      {
                          onclick: () => {
                              draft.icon = null;
                              render();
                          },
                      },
                      'No icon'
                  )
                : null
        );

        let confirmingDelete = false;
        const deleteButton =
            draft.id == null
                ? null
                : buildElement(
                      'button',
                      {
                          onclick: () => {
                              if (!confirmingDelete) {
                                  confirmingDelete = true;
                                  deleteButton.textContent = 'Click again to delete';
                                  return;
                              }
                              deleteDraft();
                          },
                      },
                      'Delete'
                  );

        const actions = buildElement(
            'div',
            { class: 'macro-actions' },
            buildElement('button', { onclick: () => saveDraft(showError) }, 'Save'),
            buildElement('button', { onclick: finishEditing }, 'Cancel'),
            buildElement('span', { class: 'spacer' }),
            deleteButton
        );

        panel.list.append(
            buildElement(
                'div',
                { class: 'macro-form' },
                iconRow,
                buildField('Name (shown on the wheel)', nameInput),
                buildField('Command', commandInput),
                errorLine,
                actions
            )
        );
    };

    /* ---- icon chooser view ---- */
    const chooseIcon = (type, id) => {
        draft.icon = { type, id };
        view = 'form';
        render();
    };

    const buildIconChoice = (type, id, name) => {
        const badge = buildElement('div', { class: 'badge' }, getInitials(name));
        badge.style.backgroundColor = badgeColor(type, id);
        iconUrlFor({ type, id }).then((url) => applyBadgeIcon(badge, url));
        return buildElement(
            'div',
            { class: 'item', onclick: () => chooseIcon(type, id) },
            badge,
            buildElement('span', {}, name)
        );
    };

    const buildNote = (text) => buildElement('div', { class: 'note', style: 'padding:8px' }, text);

    const fillIconResults = (container) => {
        container.textContent = '';
        const query = iconQuery.trim().toLowerCase();
        if (iconTab === 'skills') {
            const matches = listSkillData()
                .filter((skill) => !query || skill.name.toLowerCase().includes(query))
                .slice(0, 80);
            for (const skill of matches) container.append(buildIconChoice('skill', skill.id, skill.name));
            if (!matches.length) container.append(buildNote('No matching skills.'));
            return;
        }
        if (query.length < 2 && !/^\d+$/.test(query)) {
            container.append(buildNote('Type at least 2 letters, or an item ID.'));
            return;
        }
        const token = ++iconSearchToken;
        bridge.itemSearch(query, 40).then((found) => {
            if (token !== iconSearchToken) return;
            container.textContent = '';
            for (const item of found) container.append(buildIconChoice('item', item.id, item.name));
            if (!found.length) container.append(buildNote('No matching items.'));
        });
    };

    const renderIconChooser = () => {
        panel.search.style.display = 'none';
        panel.note.textContent = 'Pick the picture this macro shows on the wheel.';
        const tabButtons = ['skills', 'items'].map((name) =>
            buildElement(
                'button',
                {
                    class: iconTab === name ? 'on' : '',
                    onclick: () => {
                        iconTab = name;
                        iconQuery = '';
                        render();
                    },
                },
                name === 'skills' ? 'Skills' : 'Items'
            )
        );
        const backButton = buildElement(
            'button',
            {
                onclick: () => {
                    view = 'form';
                    render();
                },
            },
            'Back'
        );
        const results = buildElement('div', {});
        const searchInput = buildElement('input', {
            type: 'search',
            placeholder: iconTab === 'skills' ? 'Search all skills' : 'Search items (2+ letters)',
            value: iconQuery,
        });
        guardTyping(searchInput);
        searchInput.addEventListener('input', () => {
            iconQuery = searchInput.value;
            fillIconResults(results);
        });
        panel.list.append(
            buildElement('div', { class: 'icon-tabs' }, ...tabButtons, backButton),
            buildElement('div', { class: 'icon-search' }, searchInput),
            results
        );
        fillIconResults(results);
    };

    /* ---- entry points ---- */
    const render = () => {
        dropTyping(); // the focused box is about to be replaced
        panel.list.textContent = '';
        panel.note.className = 'note';
        if (view === 'form') renderForm();
        else if (view === 'icon') renderIconChooser();
        else renderList();
    };

    return {
        /** Draw the tab into { list, note, search }. Safe to call again; a half-edited macro survives. */
        render: (elements) => {
            panel = elements;
            render();
        },
        /** Call when the tab is left or the window closes, so the game gets its keys back. */
        leave: dropTyping,
    };
};
