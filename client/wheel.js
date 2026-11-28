/*
 * The wheel renderer, shared by the overlay (ui-radial.js) and the preview in
 * the settings window (ui-settings.js). The two live in different DOM trees, so
 * the CSS is a function: wheelCss('') for the overlay, wheelCss('.rm ') for the
 * settings window, where unscoped class names like .slot or .badge would
 * otherwise collide with the game's own.
 */

import { buildElement, buildSvgElement, getInitials, badgeColor, applyBadgeIcon } from './dom.js';
import { layout, slotCenterAngle, sectorPath } from './geometry.js';

/* ---- spacing: change these two numbers to retune the look (pixels at 100% size) ---- */

/** Empty space between the centre hub and the ring of slots. */
export const HUB_GAP = 5;

/** Width of the empty lane between neighbouring slots. Stays the same width from the hub to the rim. */
export const SEGMENT_GAP = 5;

export const wheelCss = (prefix = '') => {
    return `
${prefix}.wheel { position: absolute; pointer-events: none; animation: rm-pop .09s ease-out; }
@keyframes rm-pop { from { transform: scale(.72); opacity: 0; } to { transform: scale(1); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { ${prefix}.wheel { animation: none; } }
${prefix}.wheel svg { position: absolute; left: 0; top: 0; overflow: visible; }
${prefix}.wheel .hub { fill: rgba(16, 22, 38, .82); stroke: rgba(190, 205, 235, .25); stroke-width: 1; }
${prefix}.wheel .seg { fill: rgba(28, 39, 64, .88); stroke: rgba(190, 205, 235, .28); stroke-width: 1.2; transition: fill .05s; }
${prefix}.wheel .seg.on { fill: #f0c24f; stroke: #fff6d8; }
${prefix}.wheel .slot { position: absolute; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 2px; color: #e6ebf7; font-size: var(--fs); line-height: 1.1; text-align: center; }
${prefix}.wheel .badge { border-radius: 50%; display: grid; place-items: center; font-weight: 700; color: #fff;
  background-size: cover; background-position: center; border: 1px solid rgba(255,255,255,.3); transition: transform .06s; }
${prefix}.wheel .nm { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
${prefix}.wheel .slot.on { color: #2a1f00; }
${prefix}.wheel .slot.on .badge { transform: scale(1.12); border-color: #fff; }
${prefix}.wheel .slot.dim { opacity: .38; }
${prefix}.wheel .hublabel { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 60%; text-align: center;
  color: #f4f6fb; font-size: 12px; font-weight: 600; line-height: 1.25; pointer-events: none; white-space: pre-line; }
${prefix}.wheel.preview .seg, ${prefix}.wheel.preview .slot { pointer-events: auto; cursor: grab; }
`;
};

/**
 * Build a wheel for `slots`.
 *   describeSlot(slot) -> { name, sub, known }
 *   loadIcon(slot)     -> Promise<url|null>   (optional)
 * Returns { element, size, layout, segments, slotNodes, setActive(index) }.
 */
export const buildWheel = (
    slots,
    { scale = 1, showLabels = true, describeSlot, loadIcon, interactive = false, idleText = '' }
) => {
    const slotCount = slots.length;
    const ring = layout(slotCount, scale);
    const wheelSize = ring.size;
    const halfSize = wheelSize / 2;
    const element = buildElement('div', { class: 'wheel' + (interactive ? ' preview' : '') });
    element.style.width = element.style.height = wheelSize + 'px';
    element.style.setProperty('--fs', 10 * scale + 'px');

    const svg = buildSvgElement('svg', {
        viewBox: `${-halfSize} ${-halfSize} ${wheelSize} ${wheelSize}`,
        width: wheelSize,
        height: wheelSize,
    });
    const hubRadius = Math.max(8, ring.inner - HUB_GAP * scale);
    svg.append(buildSvgElement('circle', { class: 'hub', r: hubRadius }));

    const sectorSpan = 360 / slotCount;
    const segments = slots.map((_, index) => {
        const centerAngle = slotCenterAngle(index, slotCount);
        const segment = buildSvgElement('path', {
            class: 'seg',
            d: sectorPath(
                ring.inner,
                ring.outer,
                centerAngle - sectorSpan / 2,
                centerAngle + sectorSpan / 2,
                SEGMENT_GAP * scale
            ),
        });
        svg.append(segment);
        return segment;
    });
    element.append(svg);

    const slotDescriptions = slots.map((slot) => describeSlot(slot));
    const slotNodes = slots.map((slot, index) => {
        const description = slotDescriptions[index];
        const angle = (slotCenterAngle(index, slotCount) * Math.PI) / 180;
        const boxSize = ring.slot * 1.12;
        const badgeSize = ring.slot * 0.7;
        const badge = buildElement('div', { class: 'badge' }, getInitials(description.name));
        badge.style.cssText = `width:${badgeSize}px;height:${badgeSize}px;background-color:${badgeColor(slot.type, slot.id)};font-size:${13 * scale}px`;
        const node = buildElement(
            'div',
            { class: 'slot' + (description.known ? '' : ' dim') },
            badge,
            showLabels ? buildElement('div', { class: 'nm' }, description.name) : null
        );
        node.style.cssText = `width:${boxSize}px;height:${boxSize}px;left:${halfSize + ring.mid * Math.cos(angle) - boxSize / 2}px;top:${halfSize + ring.mid * Math.sin(angle) - boxSize / 2}px`;
        if (loadIcon) {
            loadIcon(slot)
                .then((url) => applyBadgeIcon(badge, url))
                .catch(() => {});
        }
        element.append(node);
        return node;
    });

    const hubLabel = buildElement('div', { class: 'hublabel' }, idleText);
    element.append(hubLabel);

    let activeIndex = -2;
    const setActive = (index) => {
        if (index === activeIndex) return;
        activeIndex = index;
        segments.forEach((segment, i) => segment.classList.toggle('on', i === index));
        slotNodes.forEach((node, i) => node.classList.toggle('on', i === index));
        hubLabel.textContent =
            index >= 0
                ? slotDescriptions[index].name + (slotDescriptions[index].sub ? `\n${slotDescriptions[index].sub}` : '')
                : idleText;
    };
    setActive(-1);

    return { element, size: wheelSize, layout: ring, segments, slotNodes, setActive };
};
