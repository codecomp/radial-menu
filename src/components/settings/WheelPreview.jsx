/*
 * The wheel as it will look, scaled to fit. Hover a slot to see its name, drag it
 * onto another slot to swap them, drag it off or right-click to remove it. Things
 * dragged in from the picker are dropped here.
 */

import { useState } from 'preact/hooks';
import { useApp } from '../../hooks.js';
import { Wheel, wheelSize } from '../Wheel.jsx';
import { useWheelDropZone } from './WheelDropZone.jsx';

/** The preview has to fit in the 280px stage, less a little margin. */
const STAGE_FIT = 268;

const STAGE = 'relative mx-auto size-70 overflow-hidden rounded-md border border-dashed border-edge';

export const WheelPreview = () => {
    const { store, describeSlot } = useApp();
    const { stage, pressToMove } = useWheelDropZone();
    const [hovered, setHovered] = useState(-1);
    const loadout = store.loadout;

    if (!loadout.length) {
        return (
            <div class={STAGE} ref={stage}>
                <div class="absolute inset-0 grid place-items-center p-5 text-center whitespace-pre-line text-muted">
                    {'Nothing on the wheel yet.\nClick or drag something in from the list.'}
                </div>
            </div>
        );
    }

    const scale = store.settings.size / 100;
    const size = wheelSize(loadout.length, scale);
    const fit = Math.min(1, STAGE_FIT / size);
    const slotProps = (index) => ({
        onMouseEnter: () => setHovered(index),
        onMouseLeave: () => setHovered(-1),
        onContextMenu: (event) => {
            event.preventDefault();
            store.removeFromLoadout(index);
        },
        onMouseDown: pressToMove(index, describeSlot(loadout[index]).name),
    });

    return (
        <div class={STAGE} ref={stage}>
            <div
                class="absolute top-1/2 left-1/2"
                style={{
                    transform: `translate(-50%, -50%) scale(${fit})`,
                    width: `${size}px`,
                    height: `${size}px`,
                }}
            >
                <Wheel
                    slots={loadout}
                    scale={scale}
                    showLabels={store.settings.showLabels}
                    active={hovered < loadout.length ? hovered : -1}
                    idleText={'Drag to reorder\nRight-click to remove'}
                    interactive
                    animate={false}
                    slotProps={slotProps}
                />
            </div>
        </div>
    );
};
