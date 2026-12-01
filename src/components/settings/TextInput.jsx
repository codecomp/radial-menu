/*
 * A text, search or number box that keeps the game from treating what you type
 * as hotkeys while it has focus.
 *   <TextInput type="search" value={query} onValue={setQuery} onEnter={save} />
 */

import { useEffect, useRef } from 'preact/hooks';
import { useApp } from '../../hooks.js';

export const TextInput = ({ value, onValue, onEnter, onCommit, onBlur, ...rest }) => {
    const { typing } = useApp();
    const focused = useRef(false);
    // A focused box that goes away (a view changes) doesn't always blur first.
    useEffect(
        () => () => {
            if (focused.current) typing.release();
        },
        []
    );
    return (
        <input
            type="text"
            {...rest}
            value={value}
            onInput={onValue ? (event) => onValue(event.currentTarget.value) : undefined}
            onChange={onCommit ? (event) => onCommit(event.currentTarget.value) : undefined}
            onKeyDown={onEnter ? (event) => event.key === 'Enter' && onEnter() : undefined}
            onFocus={() => {
                focused.current = true;
                typing.acquire();
            }}
            onBlur={(event) => {
                focused.current = false;
                typing.release();
                if (onBlur) onBlur(event);
            }}
        />
    );
};
