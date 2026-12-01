/*
 * The body of a picker tab: an optional search box, the scrolling list, and a
 * note under it.
 *   search: { value, onValue, placeholder } or null for no search box
 *   note:   text under the list; bad: show it as a problem
 */

import { cx } from '../../cx.js';
import { LIST_BOX, Note } from './parts.jsx';
import { TextInput } from './TextInput.jsx';

export const PickerPanel = ({ search, note, bad = false, children }) => (
    <>
        {search ? (
            <TextInput
                type="search"
                class="mb-1.5 w-full"
                value={search.value}
                onValue={search.onValue}
                placeholder={search.placeholder}
            />
        ) : null}
        <div class={cx('h-62.5', LIST_BOX)}>{children}</div>
        <Note bad={bad} class="mt-1.5">
            {note}
        </Note>
    </>
);
