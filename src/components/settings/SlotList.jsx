/* The wheel's slots as a list, with ↑ ↓ ✕ buttons for when dragging is awkward. */

import { useApp } from '../../hooks.js';
import { cx } from '../../cx.js';
import { LIST_BOX } from './parts.jsx';

const TYPE_MARK = { item: '◻ ', macro: '▶ ' };

export const SlotList = () => {
    const { store, describeSlot } = useApp();
    const loadout = store.loadout;
    if (!loadout.length) return null;
    return (
        <div class={cx('mt-2 max-h-37.5', LIST_BOX)}>
            {loadout.map((slot, index) => {
                const { name } = describeSlot(slot);
                return (
                    <div
                        key={`${slot.type}:${slot.id}`}
                        class="flex items-center gap-1.5 px-1.5 py-0.5 [&>button]:px-1.5 [&>button]:py-px"
                    >
                        <span class="w-4 text-muted">{index + 1}</span>
                        <span class="flex-1 truncate" title={name}>
                            {(TYPE_MARK[slot.type] || '') + name}
                        </span>
                        <button disabled={index === 0} onClick={() => store.swapInLoadout(index, index - 1)}>
                            ↑
                        </button>
                        <button
                            disabled={index === loadout.length - 1}
                            onClick={() => store.swapInLoadout(index, index + 1)}
                        >
                            ↓
                        </button>
                        <button onClick={() => store.removeFromLoadout(index)}>✕</button>
                    </div>
                );
            })}
        </div>
    );
};
