/*
 * The wheel's slots as a list, with ↑ ↓ ✕ buttons for when dragging is awkward, and a
 * level to use each skill at (for skills the game lets you use below the learned level).
 */

import { useApp } from '../../hooks.js';
import { cx } from '../../cx.js';
import { canUseLowerLevel } from '../../skill-info.js';
import { LIST_BOX } from './parts.jsx';

const TYPE_MARK = { item: '◻ ', macro: '▶ ' };

/**
 * Choose the level a skill slot is used at: "Max" (follows the learned level, so it goes up
 * when the skill does) or a fixed lower one. Shown only for skills that allow it, once the
 * server has said what level the character has.
 */
const LevelSelect = ({ slot, index }) => {
    const { store, skillById, lowerCastLevel } = useApp();
    if (slot.type !== 'skill' || !canUseLowerLevel(slot.id)) return null;
    const learned = skillById().get(slot.id);
    if (!learned || learned.level < 2) return null;
    const chosen = lowerCastLevel(slot);
    const levels = Array.from({ length: learned.level - 1 }, (_, i) => learned.level - 1 - i);
    return (
        <select
            class="flex-none px-1 py-px"
            title="Level to use this skill at"
            value={chosen ?? ''}
            onChange={(event) => {
                const value = Number(event.currentTarget.value);
                store.setSlotCastLevel(index, value > 0 ? value : null);
            }}
        >
            <option value="">Max (Lv {learned.level})</option>
            {levels.map((level) => (
                <option key={level} value={level}>
                    Lv {level}
                </option>
            ))}
        </select>
    );
};

export const SlotList = () => {
    const { store, describeSlot } = useApp();
    const loadout = store.loadout;
    if (!loadout.length) return null;
    return (
        <div class={cx('max-h-90', LIST_BOX)}>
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
                        <LevelSelect slot={slot} index={index} />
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
