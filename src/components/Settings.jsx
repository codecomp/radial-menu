/*
 * The settings window. Opened by the launcher button, by @radial on the server
 * (app.openSettings), or from the console (__RADIAL.open()).
 */

import { useApp, useValue } from '../hooks.js';
import { SettingsWindow } from './settings/SettingsWindow.jsx';
import { SettingsPanel } from './settings/SettingsPanel.jsx';
import { DragGhost } from './settings/DragGhost.jsx';

export const Settings = () => {
    const { settingsOpen } = useApp();
    const request = useValue(settingsOpen);
    return (
        <>
            <SettingsWindow request={request}>
                <SettingsPanel open={request.open} />
            </SettingsWindow>
            {/* In our overlay, not the window, so it can follow the mouse anywhere on screen. */}
            <DragGhost />
        </>
    );
};
