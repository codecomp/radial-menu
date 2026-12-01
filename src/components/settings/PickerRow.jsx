/*
 * One skill or item in the picker: click it to add it to the wheel, or drag it
 * onto the preview to put it in a particular place. Greyed out once it is on the wheel.
 */

import { useApp } from '../../hooks.js';
import { Badge } from '../Badge.jsx';
import { useWheelDropZone } from './WheelDropZone.jsx';
import { ListRow, RowSub } from './parts.jsx';

export const PickerRow = ({ type, id, name, sub, level }) => {
    const { store } = useApp();
    const { pressToAdd } = useWheelDropZone();
    const used = store.loadout.some((slot) => slot.type === type && slot.id === id);
    return (
        <ListRow used={used} onMouseDown={pressToAdd({ type, id, name, level }, name)}>
            <Badge class="size-6 text-[10px]" type={type} id={id} name={name} icon={{ type, id }} />
            <span class="truncate">{name}</span>
            <RowSub>{sub}</RowSub>
        </ListRow>
    );
};
