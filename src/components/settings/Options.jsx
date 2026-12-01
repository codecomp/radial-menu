/* "Settings": hotkey, behaviour, size and the other shared options. */

import { useState } from 'preact/hooks';
import { useApp, useValue } from '../../hooks.js';
import { describeHotkey } from '../../settings.js';
import { TextInput } from './TextInput.jsx';
import { Note, Row, Section } from './parts.jsx';

/** Click, then press the new hotkey (RadialMenu hands it over through app.capture). */
const HotkeyButton = () => {
    const { store, capture } = useApp();
    const capturing = useValue(capture);
    return (
        <button
            class="flex-1"
            onClick={() =>
                capture.set((hotkey) => {
                    if (hotkey) store.patchSettings({ hotkey });
                })
            }
        >
            {capturing ? 'Press a key… (Esc cancels)' : describeHotkey(store.settings.hotkey)}
        </button>
    );
};

const SliderRow = ({ label, setting, min, max, step, format }) => {
    const { store } = useApp();
    const value = store.settings[setting];
    return (
        <Row label={label}>
            <input
                type="range"
                class="min-w-0 flex-1 accent-label"
                min={min}
                max={max}
                step={step}
                value={value}
                onInput={(event) => store.patchSettings({ [setting]: +event.currentTarget.value })}
            />
            <span class="w-11 flex-none text-right text-[11px] text-muted">{format(value)}</span>
        </Row>
    );
};

/**
 * A number box that saves on change (Enter, blur or the arrows). While you type it shows
 * what you typed, so a redraw doesn't snap it back to the saved value mid-edit.
 * toStored / fromStored convert between the box and the setting (seconds <-> ms).
 */
const NumberInput = ({ setting, min, max, toStored = Number, fromStored = (value) => value }) => {
    const { store } = useApp();
    const [typed, setTyped] = useState(null);
    return (
        <TextInput
            type="number"
            class="w-16 flex-none"
            min={min}
            max={max}
            value={typed ?? String(fromStored(store.settings[setting]))}
            onValue={setTyped}
            onCommit={(text) => {
                setTyped(null);
                store.patchSettings({ [setting]: toStored(text) });
            }}
            onBlur={() => setTyped(null)}
        />
    );
};

export const Options = () => {
    const { store } = useApp();
    const settings = store.settings;
    return (
        <Section title="Settings">
            <Row label="Hotkey (hold)">
                <HotkeyButton />
            </Row>
            <Row label="Use when">
                <select
                    class="flex-1"
                    value={settings.mode}
                    onChange={(event) => store.patchSettings({ mode: event.currentTarget.value })}
                >
                    <option value="release">Release the key</option>
                    <option value="drift">Drift far enough</option>
                </select>
            </Row>
            <SliderRow label="Size" setting="size" min={60} max={150} step={5} format={(v) => `${v}%`} />
            <SliderRow label="Dead zone" setting="deadZone" min={10} max={80} step={2} format={(v) => `${v}px`} />
            <SliderRow
                label="Drift distance"
                setting="driftDistance"
                min={40}
                max={250}
                step={5}
                format={(v) => `${v}px`}
            />
            <Row label="Hotbar slot" title="0-35, borrowed to fire things">
                <NumberInput setting="scratchSlot" min={0} max={35} />
                <Note>0-35, borrowed to fire things</Note>
            </Row>
            <Row label="Settle (ms)" title="delay before it is pressed">
                <NumberInput setting="settleMs" min={0} max={1000} />
                <Note>delay before it is pressed</Note>
            </Row>
            <Row label="Auto-hide (s)">
                <NumberInput
                    setting="timeoutMs"
                    min={0}
                    max={10}
                    toStored={(text) => (parseFloat(text) || 0) * 1000}
                    fromStored={(ms) => Math.round(ms / 1000)}
                />
                <Note>0 = never</Note>
            </Row>
            <Row label="Show names">
                <input
                    type="checkbox"
                    class="accent-label"
                    checked={settings.showLabels}
                    onChange={(event) => store.patchSettings({ showLabels: event.currentTarget.checked })}
                />
            </Row>
            <button onClick={() => store.resetSettings()}>Reset settings</button>
            <Note class="mt-1.5">
                Each character has its own wheel. Settings are shared. The chosen hotbar slot is overwritten every time
                the wheel fires something.
            </Note>
        </Section>
    );
};
