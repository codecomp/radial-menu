/*
 * The wheel, shared by the overlay (RadialMenu) and the preview in the settings
 * window (WheelPreview). Purely presentational: the parent says which slot is
 * active, and can hand each slot extra props (event handlers) with `slotProps`.
 *
 * Which wheel is drawn follows the theme: ClassicWheel for Dark / Light,
 * OrnateWheel for Ornate dark / Ornate light. Their colours come from the
 * light / dark tokens in styles.css either way.
 */

import { useApp } from '../hooks.js';
import { layout } from '../geometry.js';
import { wheelStyle } from '../settings.js';
import { ClassicWheel } from './ClassicWheel.jsx';
import { OrnateWheel } from './OrnateWheel.jsx';

/** The wheel's width and height in pixels, for `count` slots at `scale`. Both wheels share it. */
export const wheelSize = (count, scale = 1) => layout(count, scale).size;

/**
 * slots:       the loadout to draw.
 * scale:       1 = 100% size.
 * showLabels:  names under the badges.
 * active:      index of the highlighted slot, -1 for none.
 * idleText:    hub text when nothing is highlighted.
 * interactive: the slots take the pointer (the settings preview).
 * animate:     pop in when it appears.
 * slotProps:   (index) => extra props for that slot's segment and badge box.
 * style:       extra inline styles for the wheel itself (its position).
 */
export const Wheel = (props) => {
    const { store } = useApp();
    return wheelStyle(store.settings.theme) === 'ornate' ? <OrnateWheel {...props} /> : <ClassicWheel {...props} />;
};
