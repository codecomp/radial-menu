/* Short messages at the bottom of the screen. Raised anywhere with app.toast(message, isError, ms). */

import { useApp, useValue } from '../hooks.js';
import { cx } from '../cx.js';

export const Toasts = () => {
    const { toasts } = useApp();
    const list = useValue(toasts);
    if (!list.length) return null;
    return (
        <div class="fixed bottom-24 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5">
            {list.map((entry) => (
                <div
                    key={entry.id}
                    class={cx(
                        'max-w-[80vw] rounded-md border px-3.5 py-1.5 text-[13px]',
                        entry.isError ? 'border-error-rim bg-error text-error-ink' : 'border-rim/30 bg-hub/95 text-bright'
                    )}
                >
                    {entry.message}
                </div>
            ))}
        </div>
    );
};
