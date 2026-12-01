/*
 * Geometry: pure maths for the wheel. No DOM, no game, no state.
 * Unit-tested in tools/.
 */

const RAD = Math.PI / 180;

/** Centre angle (degrees, 0 = right, clockwise) of slot i of n. Slot 0 is at 12 o'clock. */
export const slotCenterAngle = (i, n, startDeg = -90) => {
    return startDeg + (360 / n) * i;
};

/** Ring dimensions for n slots. The ring grows so neighbouring icons never overlap. */
export const layout = (n, scale = 1) => {
    const slot = 54 * scale;
    const pad = 12 * scale;
    const thick = 76 * scale;
    const minMid = 88 * scale;
    const need = n > 0 ? (n * (slot + pad)) / (2 * Math.PI) : 0;
    const mid = Math.max(minMid, need);
    return {
        slot,
        mid,
        inner: mid - thick / 2,
        outer: mid + thick / 2,
        size: Math.ceil((mid + thick / 2 + 12 * scale) * 2),
    };
};

/**
 * Which slot does a drift vector point at? -1 inside the dead zone.
 * Decided by angle alone, so it always agrees with how the wheel is drawn
 * and works at any distance from the centre.
 */
export const pickSlot = (dx, dy, n, deadZone = 0, startDeg = -90) => {
    if (n <= 0) return -1;
    if (Math.hypot(dx, dy) < deadZone) return -1;
    const ang = Math.atan2(dy, dx) / RAD;
    const span = 360 / n;
    let rel = (ang - startDeg + span / 2) % 360;
    if (rel < 0) rel += 360;
    return Math.floor(rel / span) % n;
};

/** Where a new slot dropped at (dx, dy) from the centre should be inserted. */
export const insertIndexForDrop = (dx, dy, n) => {
    return Math.max(0, pickSlot(dx, dy, n + 1, 0));
};

/**
 * The four corners of an annular sector between angles a0 and a1 (degrees).
 *
 * `gap` is the width in pixels of the empty lane left between neighbouring
 * sectors. A fixed angle would make that lane narrow towards the centre, so
 * each arc is trimmed by asin(gap / 2 / radius) at its own radius instead. That
 * keeps the two edges of a lane parallel, at exactly `gap` apart everywhere.
 */
export const sectorCorners = (innerRadius, outerRadius, a0, a1, gap = 0) => {
    const trimAt = (radius) => (gap > 0 ? Math.asin(Math.min(1, gap / 2 / radius)) / RAD : 0);
    const innerTrim = trimAt(innerRadius);
    const outerTrim = trimAt(outerRadius);
    const point = (radius, angle) => [radius * Math.cos(angle * RAD), radius * Math.sin(angle * RAD)];
    return {
        outerStart: point(outerRadius, a0 + outerTrim),
        outerEnd: point(outerRadius, a1 - outerTrim),
        innerEnd: point(innerRadius, a1 - innerTrim),
        innerStart: point(innerRadius, a0 + innerTrim),
        outerSpan: a1 - a0 - 2 * outerTrim,
        innerSpan: a1 - a0 - 2 * innerTrim,
    };
};

/** SVG path for an annular sector. See sectorCorners for what `gap` does. */
export const sectorPath = (innerRadius, outerRadius, a0, a1, gap = 0) => {
    const c = sectorCorners(innerRadius, outerRadius, a0, a1, gap);
    const f = (v) => +v.toFixed(2);
    const outerLarge = c.outerSpan > 180 ? 1 : 0;
    const innerLarge = c.innerSpan > 180 ? 1 : 0;
    return (
        `M${f(c.outerStart[0])} ${f(c.outerStart[1])} ` +
        `A${f(outerRadius)} ${f(outerRadius)} 0 ${outerLarge} 1 ${f(c.outerEnd[0])} ${f(c.outerEnd[1])} ` +
        `L${f(c.innerEnd[0])} ${f(c.innerEnd[1])} ` +
        `A${f(innerRadius)} ${f(innerRadius)} 0 ${innerLarge} 0 ${f(c.innerStart[0])} ${f(c.innerStart[1])} Z`
    );
};

/** Keep a wheel of radius r fully on screen. */
export const clampCenter = (x, y, r, vw, vh, margin = 6) => {
    const lo = r + margin;
    return {
        x: Math.min(Math.max(x, lo), Math.max(lo, vw - lo)),
        y: Math.min(Math.max(y, lo), Math.max(lo, vh - lo)),
    };
};

/** A copy of `items` with the entries at positions a and b exchanged. Nothing else moves. */
export const swapItems = (items, a, b) => {
    const swapped = items.slice();
    [swapped[a], swapped[b]] = [swapped[b], swapped[a]];
    return swapped;
};

export const insertAt = (arr, idx, item) => {
    const a = arr.slice();
    a.splice(Math.max(0, Math.min(a.length, idx)), 0, item);
    return a;
};
