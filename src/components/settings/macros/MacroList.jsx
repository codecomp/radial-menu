/* The macro library: click a macro to add it to the wheel (or drag it on), ✎ to edit it. */

import { useState } from 'preact/hooks';
import { useApp } from '../../../hooks.js';
import { Badge } from '../../Badge.jsx';
import { useWheelDropZone } from '../WheelDropZone.jsx';
import { PickerPanel } from '../PickerPanel.jsx';
import { ListRow } from '../parts.jsx';

const MacroRow = ({ macro, used, onEdit }) => {
    const { pressToAdd } = useWheelDropZone();
    return (
        <ListRow used={used} onMouseDown={pressToAdd({ type: 'macro', id: macro.id, name: macro.name }, macro.name)}>
            <Badge class="size-6 text-[10px]" type="macro" id={macro.id} name={macro.name} icon={macro.icon} />
            <div class="flex min-w-0 flex-col">
                <span class="truncate">{macro.name}</span>
                <span class="truncate text-[10px] text-muted">{macro.command}</span>
            </div>
            <button
                class="ml-auto flex-none px-1.5 py-px"
                title="Edit this macro"
                onMouseDown={(event) => event.stopPropagation()} // don't start a drag
                onClick={() => onEdit(macro)}
            >
                ✎
            </button>
        </ListRow>
    );
};

export const MacroList = ({ onEdit }) => {
    const { store } = useApp();
    const [query, setQuery] = useState('');
    const text = query.trim().toLowerCase();
    const onWheel = new Set(store.loadout.filter((slot) => slot.type === 'macro').map((slot) => slot.id));
    const matching = store.macros.filter(
        (macro) => !text || macro.name.toLowerCase().includes(text) || macro.command.toLowerCase().includes(text)
    );
    const note = store.macros.length
        ? 'Click a macro to add it to the wheel, or drag it on. ✎ edits it.'
        : 'A macro sends a command, like @autoloot, when you pick it on the wheel.';

    return (
        <PickerPanel search={{ value: query, onValue: setQuery, placeholder: 'Search macros' }} note={note}>
            <button class="m-2" onClick={() => onEdit(null)}>
                + New macro
            </button>
            {matching.map((macro) => (
                <MacroRow key={macro.id} macro={macro} used={onWheel.has(macro.id)} onEdit={onEdit} />
            ))}
        </PickerPanel>
    );
};
