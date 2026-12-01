/*
 * Drag and drop onto the wheel preview.
 *
 * A drop is handled by what is dragged, not by the preview: a picker row's mouseup
 * has to know where the preview is on screen. So this component owns the preview's
 * element (`stage`) and the press handlers, and shares them through context:
 *
 *   <WheelDropZone onItemsChanged={redraw}> ... </WheelDropZone>   (around the whole window)
 *   const { stage, pressToAdd, pressToMove } = useWheelDropZone();
 *   <div ref={stage}>          the preview: where things are dropped
 *   onMouseDown={pressToAdd(entry, label)}   a picker row: click adds, drag onto the preview inserts
 *   onMouseDown={pressToMove(index, label)}  a preview slot: drag to swap, drag off to remove
 */

import { createContext } from 'preact';
import { useContext, useRef } from 'preact/hooks';
import { useApp, useDrag } from '../../hooks.js';
import { insertIndexForDrop, pickSlot } from '../../geometry.js';
import { MAX_SLOTS } from '../../settings.js';

const DropZoneContext = createContext(null);

export const useWheelDropZone = () => useContext(DropZoneContext);

/** Where a mouse event is relative to the centre of `element`, and whether it is over it. */
const pointIn = (element, event) => {
    const rect = element ? element.getBoundingClientRect() : null;
    if (!rect) return { inside: false, dx: 0, dy: 0 };
    return {
        inside:
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom,
        dx: event.clientX - (rect.left + rect.width / 2),
        dy: event.clientY - (rect.top + rect.height / 2),
    };
};

/** onItemsChanged: called once the server reports on an item just added (its count), to redraw. */
export const WheelDropZone = ({ onItemsChanged, children }) => {
    const { bridge, store, toast, suspendInput, ghost } = useApp();
    const stage = useRef(null);
    const startDrag = useDrag();

    /** Add to the wheel, saying why not when it can't be. */
    const addToWheel = (entry, index) => {
        const problem = store.addToLoadout(entry, index);
        if (problem === 'full') return toast(`The wheel holds ${MAX_SLOTS} slots at most`, true);
        if (problem === 'duplicate') return toast('Already on the wheel');
        if (entry.type === 'item') bridge.refreshItems([entry.id]).then(onItemsChanged);
    };

    /** A drag that shows `label` by the mouse, with the game's input paused until release. */
    const dragWithLabel = (event, label, { onClick, onDrop }) => {
        if (event.button !== 0) return;
        const release = suspendInput();
        startDrag(event, {
            threshold: 6,
            onMove: (ev) => ghost.set({ label, x: ev.clientX, y: ev.clientY }),
            onClick,
            onDrop,
            onEnd: () => {
                ghost.set(null);
                release();
            },
        });
    };

    const pressToAdd = (entry, label) => (event) =>
        dragWithLabel(event, label, {
            onClick: () => addToWheel(entry),
            onDrop: (dropEvent) => {
                const drop = pointIn(stage.current, dropEvent);
                if (drop.inside) addToWheel(entry, insertIndexForDrop(drop.dx, drop.dy, store.loadout.length));
            },
        });

    const pressToMove = (index, label) => (event) =>
        dragWithLabel(event, label, {
            onDrop: (dropEvent) => {
                const drop = pointIn(stage.current, dropEvent);
                if (!drop.inside) return store.removeFromLoadout(index);
                const target = pickSlot(drop.dx, drop.dy, store.loadout.length, 0);
                if (target >= 0) store.swapInLoadout(index, target);
            },
        });

    return <DropZoneContext.Provider value={{ stage, pressToAdd, pressToMove }}>{children}</DropZoneContext.Provider>;
};
