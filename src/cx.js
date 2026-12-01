/**
 * Join class names, skipping falsy ones: cx('a', on && 'b') -> 'a b' or 'a'.
 * Write whole class names (not 'bg-' + colour) so Tailwind can find them in the source.
 */
export const cx = (...names) => names.filter(Boolean).join(' ');
