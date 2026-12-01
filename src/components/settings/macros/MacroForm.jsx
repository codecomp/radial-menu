/* Name, command and icon for one macro, with Save / Cancel / Delete. */

import { useState } from 'preact/hooks';
import { useApp } from '../../../hooks.js';
import {
    MAX_MACROS,
    MAX_MACRO_COMMAND_LENGTH,
    MAX_MACRO_NAME_LENGTH,
    isValidMacroCommand,
    nextMacroId,
} from '../../../settings.js';
import { Badge } from '../../Badge.jsx';
import { PickerPanel } from '../PickerPanel.jsx';
import { Note } from '../parts.jsx';
import { TextInput } from '../TextInput.jsx';

const Field = ({ label, children }) => (
    <div>
        <label class="mb-0.5 block text-[11px] text-label">{label}</label>
        {children}
    </div>
);

/** Asks once ("Click again to delete") before calling onDelete. */
const DeleteButton = ({ onDelete }) => {
    const [confirming, setConfirming] = useState(false);
    return (
        <button onClick={() => (confirming ? onDelete() : setConfirming(true))}>
            {confirming ? 'Click again to delete' : 'Delete'}
        </button>
    );
};

/**
 * draft:        { id: number | null, name, command, icon } (id null = a new macro)
 * onChange:     (patch) => void, to edit the draft
 * onChooseIcon: open the icon chooser
 * onDone:       back to the list (after save, cancel or delete)
 */
export const MacroForm = ({ draft, onChange, onChooseIcon, onDone }) => {
    const { store } = useApp();
    const [error, setError] = useState('');

    const save = () => {
        const name = draft.name.trim();
        const command = draft.command.trim();
        if (!name) return setError('Give the macro a name.');
        if (!isValidMacroCommand(command)) {
            return setError(
                `The command must start with @ or # (like @autoloot) and be at most ${MAX_MACRO_COMMAND_LENGTH} characters.`
            );
        }
        const macros = store.macros;
        const isNew = draft.id == null;
        if (isNew && macros.length >= MAX_MACROS) return setError(`You can keep ${MAX_MACROS} macros at most.`);
        const macro = { id: isNew ? nextMacroId(macros) : draft.id, name, command, icon: draft.icon };
        onDone();
        store.setMacros(
            isNew ? [...macros, macro] : macros.map((existing) => (existing.id === macro.id ? macro : existing))
        );
    };

    const remove = () => {
        const macroId = draft.id;
        store.setLoadout(store.loadout.filter((slot) => !(slot.type === 'macro' && slot.id === macroId)));
        store.setMacros(store.macros.filter((macro) => macro.id !== macroId));
        onDone();
    };

    return (
        <PickerPanel note="">
            <div class="flex flex-col gap-2 p-2">
                <div class="flex items-center gap-2">
                    <Badge class="size-8 text-xs" type="macro" id={draft.id} name={draft.name} icon={draft.icon} />
                    <button onClick={onChooseIcon}>{draft.icon ? 'Change icon' : 'Choose icon'}</button>
                    {draft.icon ? <button onClick={() => onChange({ icon: null })}>No icon</button> : null}
                </div>
                <Field label="Name (shown on the wheel)">
                    <TextInput
                        class="w-full"
                        placeholder="Autoloot"
                        maxLength={MAX_MACRO_NAME_LENGTH}
                        value={draft.name}
                        onValue={(name) => onChange({ name })}
                    />
                </Field>
                <Field label="Command">
                    <TextInput
                        class="w-full"
                        placeholder="@autoloot"
                        maxLength={MAX_MACRO_COMMAND_LENGTH}
                        spellcheck={false}
                        value={draft.command}
                        onValue={(command) => onChange({ command })}
                        onEnter={save}
                    />
                </Field>
                <Note bad>{error}</Note>
                <div class="flex gap-1.5">
                    <button onClick={save}>Save</button>
                    <button onClick={onDone}>Cancel</button>
                    <span class="flex-1" />
                    {draft.id == null ? null : <DeleteButton onDelete={remove} />}
                </div>
            </div>
        </PickerPanel>
    );
};
