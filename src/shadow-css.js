/*
 * Tailwind CSS, ready to go inside a shadow root.
 *
 * Tailwind 4 gives its internal variables (--tw-shadow, --tw-translate-y, ...) their defaults
 * with `@property` rules. Browsers ignore `@property` inside a shadow root, so those variables
 * stay undefined there, and utilities that combine several of them (shadow-*, ring-*,
 * translate-*, rotate-*, filters...) silently produce invalid values.
 *
 * Fix: read the `@property` rules and set the same defaults on every element in the shadow
 * root, in Tailwind's `properties` layer (the same thing Tailwind does for older browsers).
 */

import tailwindCss from './styles.css?inline';

const PROPERTY_RULE = /@property\s+(--[\w-]+)\s*\{([^}]*)\}/g;
const INITIAL_VALUE = /initial-value\s*:\s*([^;]+)/;

const propertyDefaults = (css) => {
    const declarations = [];
    for (const [, name, body] of css.matchAll(PROPERTY_RULE)) {
        const initial = body.match(INITIAL_VALUE);
        declarations.push(`${name}: ${initial ? initial[1].trim() : 'initial'};`);
    }
    if (!declarations.length) return '';
    return `@layer properties { :host, *, ::before, ::after, ::backdrop { ${declarations.join(' ')} } }`;
};

export const shadowCss = tailwindCss + '\n' + propertyDefaults(tailwindCss);
