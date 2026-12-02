/*
 * The ornate wheel (Ornate dark / Ornate light themes). Drawn by Wheel.jsx, which
 * picks it or ClassicWheel from the theme; takes the same props as Wheel.
 *
 * The look: a dark ring round a see-through middle with a small boss at the centre,
 * gilt filigree on the lines between slots, icons loose on the ring with item counts
 * in their bottom-right corner, and a yellow-green wedge on the chosen slot.
 */

import { useId } from 'preact/hooks';
import { useApp } from '../hooks.js';
import { cx } from '../cx.js';
import { layout, slotCenterAngle, sectorPath } from '../geometry.js';
import { Badge } from './Badge.jsx';

/* ---- spacing: change these two numbers to retune the look (pixels at 100% size) ---- */

/** Empty space between the see-through middle and the ring of slots. */
const HUB_GAP = 5;

/** Width of the empty lane between neighbouring slots, for the settings preview's hit areas. */
const SEGMENT_GAP = 0;

const slotKey = (slot) => `${slot.type}:${slot.id}`;

const RAD = Math.PI / 180;
const f = (v) => +v.toFixed(2);
/** A whole circle as a path, so two of them can make a ring with fill-rule evenodd. */
const circlePath = (r) => `M${f(r)} 0 A${f(r)} ${f(r)} 0 1 1 ${f(-r)} 0 A${f(r)} ${f(r)} 0 1 1 ${f(r)} 0Z`;
const polar = (radius, deg) => `${f(radius * Math.cos(deg * RAD))} ${f(radius * Math.sin(deg * RAD))}`;

/** An outline behind light text, so it reads on the disc and on whatever the game shows through it. */
const OUTLINE = '0 0 3px var(--color-shade), 0 0 2px var(--color-shade), 0 1px 1px var(--color-shade)';

/**
 * One filigree divider, drawn along +x from radius r0 to r1 (the caller rotates it into place):
 * a bead at the hub, a thin tapering shaft, a diamond part-way out, and a spearhead with two
 * curls at the rim.
 */
const Filigree = ({ r0, r1, s, angle }) => {
    const m = r0 + (r1 - r0) * 0.5;
    const tip = r1 + 5 * s;
    return (
        <g transform={`rotate(${f(angle)})`}>
            <path
                class="fill-gild"
                d={`M${f(r0)} 0 L${f(m)} ${f(-1.3 * s)} L${f(r1 - 10 * s)} 0 L${f(m)} ${f(1.3 * s)}Z`}
            />
            <path
                class="fill-gild-bright stroke-gild"
                stroke-width={f(0.8 * s)}
                d={`M${f(m - 7 * s)} 0 L${f(m)} ${f(-3.2 * s)} L${f(m + 7 * s)} 0 L${f(m)} ${f(3.2 * s)}Z`}
            />
            <path
                class="fill-none stroke-gild"
                stroke-width={f(1.1 * s)}
                stroke-linecap="round"
                d={
                    `M${f(r1 - 11 * s)} ${f(-1 * s)} C${f(r1 - 14 * s)} ${f(-7 * s)} ${f(r1 - 4 * s)} ${f(-10 * s)} ${f(r1 - 1 * s)} ${f(-5.5 * s)} ` +
                    `M${f(r1 - 11 * s)} ${f(1 * s)} C${f(r1 - 14 * s)} ${f(7 * s)} ${f(r1 - 4 * s)} ${f(10 * s)} ${f(r1 - 1 * s)} ${f(5.5 * s)}`
                }
            />
            <path
                class="fill-gild-bright stroke-gild"
                stroke-width={f(0.6 * s)}
                d={`M${f(r1 - 13 * s)} 0 L${f(r1 - 5 * s)} ${f(-2.6 * s)} L${f(tip)} 0 L${f(r1 - 5 * s)} ${f(2.6 * s)}Z`}
            />
            <circle class="fill-gild" cx={f(r1 - 1 * s)} cy={f(-5.5 * s)} r={f(1.1 * s)} />
            <circle class="fill-gild" cx={f(r1 - 1 * s)} cy={f(5.5 * s)} r={f(1.1 * s)} />
            <circle class="fill-gild-bright stroke-gild" stroke-width={f(0.6 * s)} cx={f(r0)} r={f(1.8 * s)} />
        </g>
    );
};

export const OrnateWheel = ({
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
    const uid = useId().replace(/[^A-Za-z0-9_-]/g, '');
    const s = scale;
    const slotCount = slots.length;
    const ring = layout(slotCount, s);
    const size = ring.size;
    const half = size / 2;
    const hubRadius = Math.max(8, ring.inner - HUB_GAP * s);
    const discRadius = ring.outer + 3 * s;
    const centreRadius = f(Math.max(3, hubRadius * 0.22));
    const sectorSpan = 360 / slotCount;
    const boxSize = ring.slot * 1.12;
    const badgeSize = ring.slot * 0.7;
    const descriptions = slots.map((slot) => describeSlot(slot));
    const pointer = interactive ? 'pointer-events-auto cursor-grab' : '';
    const on = active >= 0 && active < slotCount;
    const activeAngle = on ? slotCenterAngle(active, slotCount) : null;

    const activeDescription = on ? descriptions[active] : null;
    const glowEdge = ring.outer + 2 * s;
    // A whole circle has no edges to draw a wedge between, so a lone slot stops just short.
    const halfSpan = Math.min(sectorSpan, 359.5) / 2;

    const ids = { disc: `${uid}-disc`, wedge: `${uid}-wedge`, glow: `${uid}-glow` };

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
                <defs>
                    <radialGradient id={ids.disc} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={discRadius}>
                        <stop offset="0" style={{ stopColor: 'var(--color-disc-core)', stopOpacity: 0.86 }} />
                        <stop offset="0.55" style={{ stopColor: 'var(--color-disc-core)', stopOpacity: 0.8 }} />
                        <stop offset="1" style={{ stopColor: 'var(--color-disc)', stopOpacity: 0.92 }} />
                    </radialGradient>
                    <radialGradient id={ids.wedge} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={glowEdge}>
                        <stop offset={f(hubRadius / glowEdge)} style={{ stopColor: 'var(--color-glow)', stopOpacity: 0 }} />
                        <stop offset="0.8" style={{ stopColor: 'var(--color-glow)', stopOpacity: 0.16 }} />
                        <stop offset="1" style={{ stopColor: 'var(--color-glow)', stopOpacity: 0.5 }} />
                    </radialGradient>
                    <filter id={ids.glow} x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation={f(2.5 * s)} result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* the ring the icons sit on; the middle is left see-through */}
                <path
                    fill={`url(#${ids.disc})`}
                    fill-rule="evenodd"
                    d={`${circlePath(discRadius)} ${circlePath(hubRadius)}`}
                />

                {/* the chosen slot: a wedge brightening towards the rim, and a glowing arc along it */}
                {on ? (
                    <g>
                        <path
                            fill={`url(#${ids.wedge})`}
                            d={sectorPath(hubRadius, glowEdge, activeAngle - halfSpan, activeAngle + halfSpan, 0)}
                        />
                        <path
                            class="fill-none stroke-glow"
                            stroke-width={f(2.6 * s)}
                            stroke-linecap="round"
                            filter={`url(#${ids.glow})`}
                            d={
                                `M${polar(glowEdge, activeAngle - halfSpan + 1)} ` +
                                `A${f(glowEdge)} ${f(glowEdge)} 0 ${2 * halfSpan > 180 ? 1 : 0} 1 ${polar(glowEdge, activeAngle + halfSpan - 1)}`
                            }
                        />
                    </g>
                ) : null}

                <circle class="fill-none stroke-gild" stroke-opacity="0.75" stroke-width={f(1.2 * s)} r={ring.outer} />
                <circle class="fill-none stroke-gild" stroke-opacity="0.3" stroke-width={f(0.6 * s)} r={discRadius} />

                {/* small ticks on the rim, outside each slot */}
                {slots.map((slot, index) => {
                    const angle = slotCenterAngle(index, slotCount);
                    return (
                        <path
                            key={slotKey(slot)}
                            class="stroke-gild"
                            stroke-opacity="0.7"
                            stroke-width={f(1 * s)}
                            d={`M${polar(ring.outer - 3 * s, angle)} L${polar(ring.outer + 3 * s, angle)}`}
                        />
                    );
                })}

                {/* filigree between the slots (none for a lone slot: nothing to divide) */}
                {slotCount > 1
                    ? slots.map((slot, index) => (
                          <Filigree
                              key={slotKey(slot)}
                              r0={hubRadius + 5 * s}
                              r1={ring.outer}
                              s={s}
                              angle={slotCenterAngle(index, slotCount) - sectorSpan / 2}
                          />
                      ))
                    : null}

                {/* the edge of the see-through middle, and the boss at the very centre */}
                <circle
                    class="fill-none stroke-gild"
                    stroke-opacity="0.8"
                    stroke-width={f(1.1 * s)}
                    r={hubRadius}
                />
                <circle
                    fill={`url(#${ids.disc})`}
                    class="stroke-gild"
                    stroke-width={f(1 * s)}
                    r={centreRadius}
                />
                <circle class="fill-gild" r={f(Math.max(1.5, centreRadius * 0.28))} />

                {/* hit areas for the settings preview: transparent, on top of everything drawn */}
                {interactive
                    ? slots.map((slot, index) => {
                          const centerAngle = slotCenterAngle(index, slotCount);
                          return (
                              <path
                                  key={slotKey(slot)}
                                  class={cx('fill-transparent', pointer)}
                                  d={sectorPath(
                                      hubRadius,
                                      ring.outer,
                                      centerAngle - sectorSpan / 2,
                                      centerAngle + sectorSpan / 2,
                                      SEGMENT_GAP * s
                                  )}
                                  {...(slotProps ? slotProps(index) : null)}
                              />
                          );
                      })
                    : null}
            </svg>

            {slots.map((slot, index) => {
                const description = descriptions[index];
                const angle = slotCenterAngle(index, slotCount) * RAD;
                const chosen = index === active;
                const count = description.count;
                return (
                    <div
                        key={slotKey(slot)}
                        class={cx(
                            'absolute flex flex-col items-center justify-center gap-0.5 text-center leading-[1.1] text-ink',
                            !description.known && 'opacity-45 grayscale',
                            pointer
                        )}
                        style={{
                            width: `${boxSize}px`,
                            height: `${boxSize}px`,
                            left: `${half + ring.mid * Math.cos(angle) - boxSize / 2}px`,
                            top: `${half + ring.mid * Math.sin(angle) - boxSize / 2}px`,
                            fontSize: `${10 * s}px`,
                            textShadow: OUTLINE,
                        }}
                        {...(slotProps ? slotProps(index) : null)}
                    >
                        <div
                            class={cx('relative transition-transform duration-75', chosen && 'scale-115')}
                            style={{
                                filter: chosen
                                    ? `drop-shadow(0 0 ${f(5 * s)}px var(--color-glow))`
                                    : `drop-shadow(0 ${f(1 * s)}px ${f(2 * s)}px rgb(0 0 0 / 0.8))`,
                            }}
                        >
                            <Badge
                                type={slot.type}
                                id={slot.id}
                                name={description.name}
                                icon={slotIcon(slot)}
                                plain
                                style={{
                                    width: `${badgeSize}px`,
                                    height: `${badgeSize}px`,
                                    fontSize: `${13 * s}px`,
                                }}
                            />
                            {count !== null && count !== undefined ? (
                                <span
                                    class="absolute font-bold text-count tabular-nums"
                                    style={{
                                        right: `${-4 * s}px`,
                                        bottom: `${-3 * s}px`,
                                        fontSize: `${11 * s}px`,
                                        lineHeight: 1,
                                    }}
                                >
                                    {count}
                                </span>
                            ) : null}
                        </div>
                        {showLabels ? (
                            <div class={cx('max-w-full truncate', chosen && 'text-title')}>{description.name}</div>
                        ) : null}
                    </div>
                );
            })}

            {/* the chosen slot's name, below the hub's centre; or the idle hint */}
            <div
                class="pointer-events-none absolute left-1/2 w-3/5 -translate-x-1/2 text-center leading-tight whitespace-pre-line"
                style={{
                    top: `${half + Math.max(4, hubRadius * 0.3)}px`,
                    textShadow: OUTLINE,
                }}
            >
                {activeDescription ? (
                    <>
                        <div class="font-semibold text-title" style={{ fontSize: `${13 * s}px` }}>
                            {activeDescription.name}
                        </div>
                        {activeDescription.sub ? (
                            <div class="text-ink" style={{ fontSize: `${10 * s}px` }}>
                                {activeDescription.sub}
                            </div>
                        ) : null}
                    </>
                ) : (
                    <div class="text-xs text-ink opacity-80">{idleText}</div>
                )}
            </div>
        </div>
    );
};
