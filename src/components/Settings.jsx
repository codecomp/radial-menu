/*
 * Our two windows. The settings window (wheels, picker, editor) is opened by the
 * launcher button, by @radial on the server (app.openSettings), or from the console
 * (__RADIAL.open()). The options window (shared settings, diagnostics) is opened
 * from the settings window.
 */

import { useApp, useValue } from '../hooks.js';
import { GameWindow } from './settings/GameWindow.jsx';
import { SettingsPanel } from './settings/SettingsPanel.jsx';
import { OptionsPanel } from './settings/OptionsPanel.jsx';
import { DragGhost } from './settings/DragGhost.jsx';

export const Settings = () => {
    const app = useApp();
    const settingsRequest = useValue(app.settingsOpen);
    const optionsRequest = useValue(app.optionsOpen);
    return (
        <>
            <GameWindow
                id="radial-menu"
                title="Radial menu"
                width={880}
                height={600}
                request={settingsRequest}
                onClose={app.closeSettings}
                onReady={app.setSettingsWindow}
            >
                <SettingsPanel open={settingsRequest.open} />
            </GameWindow>
            <GameWindow
                id="radial-menu-options"
                title="Radial menu options"
                width={440}
                height={600}
                request={optionsRequest}
                onClose={app.closeOptions}
                onReady={app.setOptionsWindow}
            >
                <OptionsPanel open={optionsRequest.open} />
            </GameWindow>
            {/* In our overlay, not the windows, so it can follow the mouse anywhere on screen. */}
            <DragGhost />
        </>
    );
};
