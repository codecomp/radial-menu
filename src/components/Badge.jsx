/*
 * A badge for a skill, item or macro: its icon when one loads, its initials on a
 * stable colour until then (or when there is no icon). Item icons sit in a coloured
 * circle; skill icons are shown square, as they are.
 */

import { useEffect, useState } from 'preact/hooks';
import { useApp } from '../hooks.js';
import { cx } from '../cx.js';

/** Up to two letters for a badge with no icon: "Magnum Break" -> "MA". */
export const getInitials = (name) => {
    return (
        String(name)
            .replace(/[^A-Za-z0-9 ]/g, '')
            .trim()
            .slice(0, 2) || '?'
    ).toUpperCase();
};

/** A stable colour for a badge, so the same skill or item always looks the same. */
export const badgeColor = (type, id) => {
    const family = { item: 160, macro: 280 }[type] ?? 0;
    return `hsl(${(family + id * 47) % 360} 42% 40%)`;
};

/** The image url for a { type, id } icon, or null while it loads / when there is none. */
const useIconUrl = (icon) => {
    const { iconUrlFor } = useApp();
    const [url, setUrl] = useState(null);
    const iconType = icon ? icon.type : null;
    const iconId = icon ? icon.id : null;
    useEffect(() => {
        let current = true;
        setUrl(null);
        iconUrlFor(iconType ? { type: iconType, id: iconId } : null)
            .then((next) => current && setUrl(next || null))
            .catch(() => {});
        return () => {
            current = false;
        };
    }, [iconType, iconId]);
    return url;
};

/**
 * type / id: what the badge stands for (picks the fallback colour).
 * name:      used for the initials.
 * icon:      { type: 'skill'|'item', id } whose picture to show, or null for none.
 * class:     size and anything else the place it sits in needs.
 * plain:     show any icon loose, with no coloured circle (initials keep theirs).
 * style:     extra inline styles (the wheel sizes its badges this way, as it scales).
 */
export const Badge = ({ type, id, name, icon, plain = false, class: className, style }) => {
    const url = useIconUrl(icon);
    // A skill's icon is drawn as is: no coloured circle behind it, and no rounding to clip its corners.
    // `plain` does the same for every icon (the wheel draws them all loose on its disc).
    const bare = Boolean(url) && (plain || icon.type === 'skill');
    return (
        <div
            class={cx(
                'grid flex-none place-items-center bg-center bg-no-repeat font-bold text-white',
                bare ? 'border-transparent! bg-contain' : 'rounded-full bg-cover',
                className
            )}
            style={{
                backgroundColor: bare ? '' : badgeColor(type, id || 0),
                backgroundImage: url ? `url("${url}")` : '',
                ...style,
            }}
        >
            {url ? null : getInitials(name || '?')}
        </div>
    );
};
