/*
 * Puts the chosen theme's colour set (themeMode(settings.theme): 'dark' | 'light') on
 * everything inside it. The colours themselves are in styles.css: the light look swaps
 * the colour tokens under [data-theme='light']. Which wheel design a theme uses is
 * picked in Wheel.jsx. `display: contents` keeps the wrapper out of the layout, while
 * the custom properties still pass down to its children.
 */

import { useEffect, useState } from 'preact/hooks';
import { useApp } from '../hooks.js';
import { themeMode } from '../settings.js';

export const Themed = ({ children }) => {
    const { store } = useApp();
    const [theme, setTheme] = useState(store.settings.theme);
    useEffect(
        () => store.onChange((kind) => kind === 'settings' && setTheme(store.settings.theme)),
        [store]
    );
    return (
        <div class="contents" data-theme={themeMode(theme)}>
            {children}
        </div>
    );
};
