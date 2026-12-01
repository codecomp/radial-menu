/* Small DOM helpers shared by the UI files. */

/**
 * Create an HTML element in one call.
 *   buildElement('button', { class: 'on', onclick: fn }, 'Label', childElement)
 * Props: `class`, `style` (css text), `onxxx` (event listeners), or any element property / attribute.
 */
export const buildElement = (tag, props = {}, ...children) => {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(props || {})) {
        if (value == null || value === false) continue;
        if (name === 'class') element.className = value;
        else if (name === 'style') element.style.cssText = value;
        else if (name.startsWith('on')) element.addEventListener(name.slice(2).toLowerCase(), value);
        else if (name in element) {
            try {
                element[name] = value;
            } catch {
                element.setAttribute(name, value);
            }
        } else element.setAttribute(name, value);
    }
    for (const child of children.flat()) {
        if (child != null && child !== false) {
            element.append(child.nodeType ? child : document.createTextNode(String(child)));
        }
    }
    return element;
};

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

/** Create an SVG element with the given attributes. */
export const buildSvgElement = (tag, attributes = {}) => {
    const element = document.createElementNS(SVG_NAMESPACE, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
};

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

/** Replace a badge's initials with an icon image, when one is available. */
export const applyBadgeIcon = (badge, url) => {
    if (url) {
        badge.textContent = '';
        badge.style.backgroundImage = `url("${url}")`;
    }
};
