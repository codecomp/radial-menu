/*
 * The strip of wheels across the top of the settings window: each wheel with its
 * key and how full it is. Click one to edit it; "+ New wheel" adds one.
 */

import { useApp, useStore } from '../../hooks.js';
import { describeTrigger, MAX_SLOTS, MAX_WHEELS } from '../../settings.js';
import { cx } from '../../cx.js';

export const WheelList = () => {
    const { toast } = useApp();
    const store = useStore();
    const wheels = store.wheels;
    const selected = store.editingId;
    return (
        <div class="flex flex-wrap items-stretch gap-1.5">
            {wheels.map((wheel) => (
                <button
                    key={wheel.id}
                    class={cx('w-32 px-2 py-1 text-left', wheel.id === selected && 'bg-selected')}
                    title={wheel.name}
                    onClick={() => store.selectWheel(wheel.id)}
                >
                    <div class="truncate font-semibold">{wheel.name}</div>
                    <div class="flex gap-2 text-[11px] font-normal text-muted">
                        <span class={cx('min-w-0 flex-1 truncate', !wheel.trigger && 'text-bad')}>
                            {describeTrigger(wheel.trigger)}
                        </span>
                        <span class="flex-none">
                            {wheel.slots.length}/{MAX_SLOTS}
                        </span>
                    </div>
                </button>
            ))}
            <button
                class="px-3"
                disabled={wheels.length >= MAX_WHEELS}
                title={wheels.length >= MAX_WHEELS ? `${MAX_WHEELS} wheels at most` : 'Add a wheel'}
                onClick={() => store.addWheel() === 'full' && toast(`${MAX_WHEELS} wheels at most`, true)}
            >
                + New wheel
            </button>
        </div>
    );
};
