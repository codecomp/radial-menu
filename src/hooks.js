/*
 * Shared Preact plumbing: the app context, a tiny observable value, and the hooks
 * components use to read the store and keep the game's input away from our UI.
 */

import { createContext } from 'preact';
import { useContext, useEffect, useReducer, useRef, useState } from 'preact/hooks';

/** The app services from app.js (bridge, store, toast, ...). Provided once in index.jsx. */
export const AppContext = createContext(null);

export const useApp = () => useContext(AppContext);

/**
 * A value that components can watch: get(), set(next), update(fn), subscribe(fn) -> unsubscribe.
 * Used for small bits of app-wide UI state (is settings open, toasts, the drag ghost...).
 */
export const createValue = (initial) => {
    let current = initial;
    const subscribers = new Set();
    const value = {
        get: () => current,
        set: (next) => {
            if (next === current) return;
            current = next;
            subscribers.forEach((fn) => fn(current));
        },
        update: (fn) => value.set(fn(current)),
        subscribe: (fn) => {
            subscribers.add(fn);
            return () => subscribers.delete(fn);
        },
    };
    return value;
};

/** Re-render when a createValue() value changes, and return its current value. */
export const useValue = (value) => {
    // Always set through an updater function: the value itself may be a function (see app.capture).
    const [current, setCurrent] = useState(() => value.get());
    useEffect(() => {
        setCurrent(() => value.get()); // in case it changed between render and subscribe
        return value.subscribe((next) => setCurrent(() => next));
    }, [value]);
    return current;
};

/**
 * Re-render whenever the store changes (settings, wheels or macros), and return the store.
 * Read store.settings / store.wheels / store.loadout / store.macros during render as usual.
 */
export const useStore = () => {
    const { store } = useApp();
    const [, rerender] = useReducer((n) => n + 1, 0);
    useEffect(() => store.onChange(rerender), [store]);
    return store;
};

/** A function that re-renders the component: for redrawing after the bridge's data changes under us. */
export const useRedraw = () => useReducer((n) => n + 1, 0)[1];

/**
 * Mouse-driven dragging, with a threshold so a press that barely moves is still a click.
 * Returns startDrag(mousedownEvent, options); call it from onMouseDown. Options:
 *   threshold: pixels to move before it counts as a drag (default 5)
 *   onMove(event):  every mouse move once dragging
 *   onDrop(event):  released after dragging (the mouseup event)
 *   onClick():      released without dragging
 *   onEnd():        always, on release (or if the component unmounts mid-drag)
 * Only the left button starts a drag.
 */
export const useDrag = () => {
    const stopCurrent = useRef(null);
    useEffect(() => () => stopCurrent.current && stopCurrent.current(), []);
    return (event, { threshold = 5, onMove, onDrop, onClick, onEnd }) => {
        if (event.button !== 0) return;
        event.preventDefault();
        if (stopCurrent.current) stopCurrent.current();
        const startX = event.clientX;
        const startY = event.clientY;
        let dragging = false;
        const move = (ev) => {
            if (!dragging && Math.hypot(ev.clientX - startX, ev.clientY - startY) < threshold) return;
            dragging = true;
            if (onMove) onMove(ev);
        };
        const stop = () => {
            window.removeEventListener('mousemove', move, true);
            window.removeEventListener('mouseup', up, true);
            stopCurrent.current = null;
            if (onEnd) onEnd();
        };
        const up = (ev) => {
            stop();
            if (!dragging) onClick && onClick();
            else onDrop && onDrop(ev);
        };
        window.addEventListener('mousemove', move, true);
        window.addEventListener('mouseup', up, true);
        stopCurrent.current = stop;
    };
};

/** An item ID, or at least 2 letters: anything shorter would match too much. */
export const isSearchableItemQuery = (query) => query.length >= 2 || /^\d+$/.test(query);

/**
 * Search the client's item database for `query` (already trimmed and lower-cased).
 * Returns the matches, or null while there is nothing to show (too short, or still waiting).
 * An answer to an older query never replaces a newer one.
 */
export const useItemSearch = (query, limit = 40) => {
    const { bridge } = useApp();
    const [results, setResults] = useState(null);
    useEffect(() => {
        setResults(null);
        if (!isSearchableItemQuery(query)) return;
        let current = true;
        bridge.itemSearch(query, limit).then((found) => current && setResults(found));
        return () => {
            current = false;
        };
    }, [query, limit]);
    return results;
};

const STOPPED_MOUSE_EVENTS = ['onMouseDown', 'onMouseUp', 'onClick', 'onDblClick', 'onContextMenu', 'onWheel'];

/**
 * Props that keep the game world from reacting to the pointer while it is over an element:
 * the game's input is suspended while hovered, and mouse events don't bubble out to it.
 *   <div {...usePointerGuard()}>
 * A component with its own onMouseDown etc. should call event.stopPropagation() itself.
 */
export const usePointerGuard = () => {
    const { suspendInput } = useApp();
    const release = useRef(null);
    const drop = () => {
        if (release.current) release.current();
        release.current = null;
    };
    useEffect(() => drop, []); // give the game its input back if we unmount while hovered
    const props = {
        onMouseEnter: () => {
            if (!release.current) release.current = suspendInput();
        },
        onMouseLeave: drop,
    };
    for (const name of STOPPED_MOUSE_EVENTS) props[name] = (event) => event.stopPropagation();
    return props;
};
