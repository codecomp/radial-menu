/* Small building blocks the settings window repeats, so they look the same everywhere. */

import { cx } from '../../cx.js';

/** A column of the window, with its heading. */
export const Section = ({ title, children }) => (
    <section class="min-w-0">
        <h3 class="mb-2 text-[13px] font-semibold text-label">{title}</h3>
        {children}
    </section>
);

/** A labelled line: label on the left, controls after it. */
export const Row = ({ label, title, class: className, children }) => (
    <div class={cx('my-2 flex min-w-0 items-center gap-2', className)} title={title}>
        {label ? <label class="w-27 flex-none text-label">{label}</label> : null}
        {children}
    </div>
);

/** Small grey help text; `bad` shows it as a problem. */
export const Note = ({ bad = false, class: className, children }) => (
    <div class={cx('text-[11px] leading-snug', bad ? 'text-bad' : 'text-muted', className)}>{children}</div>
);

/** A message inside a list ("No matching skills."). */
export const ListNote = ({ children }) => <Note class="p-2">{children}</Note>;

/** One clickable entry in a list; `used` greys it out (it is already on the wheel). */
export const ListRow = ({ used = false, children, ...handlers }) => (
    <div
        class={cx('flex cursor-pointer items-center gap-2 px-2 py-1 select-none hover:bg-hover', used && 'opacity-45')}
        {...handlers}
    >
        {children}
    </div>
);

/** The secondary text at the right end of a list row ("Lv 10", "#501"). */
export const RowSub = ({ children }) => <span class="ml-auto flex-none text-[11px] text-muted">{children}</span>;

/** The bordered scrolling box lists live in. */
export const LIST_BOX = 'overflow-auto rounded border border-line bg-field';
