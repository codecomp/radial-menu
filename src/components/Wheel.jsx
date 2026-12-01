/*
 * The wheel, shared by the overlay (RadialMenu) and the preview in the settings
 * window (WheelPreview). Purely presentational: the parent says which slot is
 * active, and can hand each slot extra props (event handlers) with `slotProps`.
 */

import { useApp } from '../hooks.js';
import { cx } from '../cx.js';
import { layout, slotCenterAngle, sectorPath } from '../geometry.js';
import { Badge } from './Badge.jsx';

/* ---- spacing: change these two numbers to retune the look (pixels at 100% size) ---- */

/** Empty space between the centre hub and the ring of slots. */
export const HUB_GAP = 5;

/** Width of the empty lane between neighbouring slots. Stays the same width from the hub to the rim. */
export const SEGMENT_GAP = 5;

/** The wheel's width and height in pixels, for `count` slots at `scale`. */
export const wheelSize = (count, scale = 1) => layout(count, scale).size;

const slotKey = (slot) => `${slot.type}:${slot.id}`;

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
export const Wheel = ({
    slots,
    scale = 1,
    showLabels = true,
    active = -1,
    idleText = '',
    interactive = false,
    animate = true,
    slotProps,
    style,
}) => {
    const { describeSlot, slotIcon } = useApp();
    const slotCount = slots.length;
    const ring = layout(slotCount, scale);
    const size = ring.size;
    const half = size / 2;
    const hubRadius = Math.max(8, ring.inner - HUB_GAP * scale);
    const sectorSpan = 360 / slotCount;
    const boxSize = ring.slot * 1.12;
    const badgeSize = ring.slot * 0.7;
    const descriptions = slots.map((slot) => describeSlot(slot));
    const pointer = interactive ? 'pointer-events-auto cursor-grab' : '';

    const activeDescription = active >= 0 ? descriptions[active] : null;
    const hubText = activeDescription
        ? activeDescription.name + (activeDescription.sub ? `\n${activeDescription.sub}` : '')
        : idleText;

    return (
        <div
            class={cx('pointer-events-none absolute', animate && 'animate-pop motion-reduce:animate-none')}
            style={{ width: `${size}px`, height: `${size}px`, ...style }}
        >
            <svg
                class="absolute top-0 left-0 overflow-visible"
                viewBox={`${-half} ${-half} ${size} ${size}`}
                width={size}
                height={size}
            >
                <circle class="fill-hub/80 stroke-rim/25" stroke-width="1" r={hubRadius} />
                {slots.map((slot, index) => {
                    const centerAngle = slotCenterAngle(index, slotCount);
                    return (
                        <path
                            key={slotKey(slot)}
                            class={cx(
                                'transition-[fill] duration-50',
                                index === active ? 'fill-accent stroke-accent-rim' : 'fill-wheel/90 stroke-rim/30',
                                pointer
                            )}
                            stroke-width="1.2"
                            d={sectorPath(
                                ring.inner,
                                ring.outer,
                                centerAngle - sectorSpan / 2,
                                centerAngle + sectorSpan / 2,
                                SEGMENT_GAP * scale
                            )}
                            {...(slotProps ? slotProps(index) : null)}
                        />
                    );
                })}
            </svg>
            {slots.map((slot, index) => {
                const description = descriptions[index];
                const angle = (slotCenterAngle(index, slotCount) * Math.PI) / 180;
                const on = index === active;
                return (
                    <div
                        key={slotKey(slot)}
                        class={cx(
                            'absolute flex flex-col items-center justify-center gap-0.5 text-center leading-[1.1]',
                            on ? 'text-accent-ink' : 'text-ink',
                            !description.known && 'opacity-40',
                            pointer
                        )}
                        style={{
                            width: `${boxSize}px`,
                            height: `${boxSize}px`,
                            left: `${half + ring.mid * Math.cos(angle) - boxSize / 2}px`,
                            top: `${half + ring.mid * Math.sin(angle) - boxSize / 2}px`,
                            fontSize: `${10 * scale}px`,
                        }}
                        {...(slotProps ? slotProps(index) : null)}
                    >
                        <Badge
                            type={slot.type}
                            id={slot.id}
                            name={description.name}
                            icon={slotIcon(slot)}
                            class={cx(
                                'border transition-transform duration-75',
                                on ? 'scale-110 border-badge-rim' : 'border-badge-rim/30'
                            )}
                            style={{ width: `${badgeSize}px`, height: `${badgeSize}px`, fontSize: `${13 * scale}px` }}
                        />
                        {showLabels ? <div class="max-w-full truncate">{description.name}</div> : null}
                    </div>
                );
            })}
            <div class="pointer-events-none absolute top-1/2 left-1/2 w-3/5 -translate-1/2 text-center text-xs leading-tight font-semibold whitespace-pre-line text-bright">
                {hubText}
            </div>
        </div>
    );
};
