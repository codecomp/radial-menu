/*
 * "Wheels (this character)": a tab per wheel and "+" to add one; the selected
 * wheel's name, key or button, and Delete; then its preview, slot count, Clear,
 * and slot list.
 */

import { useState } from 'preact/hooks';
import { useApp, useValue } from '../../hooks.js';
import { describeTrigger, MAX_SLOTS, MAX_WHEEL_NAME_LENGTH, MAX_WHEELS } from '../../settings.js';
import { WheelPreview } from './WheelPreview.jsx';
import { SlotList } from './SlotList.jsx';
import { Tabs } from './Tabs.jsx';
import { TextInput } from './TextInput.jsx';
import { Note, Row, Section } from './parts.jsx';

/** Click, then press the new key or mouse button (RadialMenu hands it over through app.capture). */
const TriggerButton = ({ wheel }) => {
    const { store, capture, toast } = useApp();
    const capturing = useValue(capture);
    return (
        <button
            class="min-w-0 flex-1 truncate"
            title="Middle, back and forward mouse buttons work too"
            onClick={() =>
                capture.set((trigger) => {
                    if (!trigger) return;
                    const problem = store.setWheelTrigger(wheel.id, trigger);
                    if (problem) toast(`${describeTrigger(trigger)} already opens "${problem.takenBy}"`, true, 2500);
                })
            }
        >
            {capturing ? 'Press a key or mouse button… (Esc cancels)' : describeTrigger(wheel.trigger)}
        </button>
    );
};

/** The wheel's name; saved on Enter or when the box loses focus. */
const NameInput = ({ wheel }) => {
    const { store } = useApp();
    const [typed, setTyped] = useState(null);
    const save = () => {
        if (typed != null) store.renameWheel(wheel.id, typed);
        setTyped(null);
    };
    return (
        <TextInput
            class="min-w-0 flex-1"
            maxLength={MAX_WHEEL_NAME_LENGTH}
            value={typed ?? wheel.name}
            onValue={setTyped}
            onEnter={save}
            onBlur={save}
        />
    );
};

/** Deleting a wheel with something on it takes a second click. */
const DeleteButton = ({ wheel, only }) => {
    const { store } = useApp();
    const [armed, setArmed] = useState(false);
    return (
        <button
            disabled={only}
            title={only ? 'Every character keeps at least one wheel' : undefined}
            onMouseLeave={() => setArmed(false)}
            onClick={() => {
                if (armed || !wheel.slots.length) store.removeWheel(wheel.id);
                else setArmed(true);
            }}
        >
            {armed ? 'Click to confirm' : 'Delete wheel'}
        </button>
    );
};

export const WheelEditor = () => {
    const { store, toast } = useApp();
    const wheels = store.wheels;
    const wheel = store.editingWheel;
    if (!wheel) return <Section title="Wheels (this character)" />;
    return (
        <Section title="Wheels (this character)">
            <Tabs
                class="mb-1 flex-wrap"
                tabs={wheels.map((entry) => ({ id: entry.id, label: entry.name }))}
                value={wheel.id}
                onChange={store.selectWheel}
            >
                <button
                    title="Add a wheel"
                    disabled={wheels.length >= MAX_WHEELS}
                    onClick={() => store.addWheel() === 'full' && toast(`${MAX_WHEELS} wheels at most`, true)}
                >
                    +
                </button>
            </Tabs>
            <Row label="Name">
                <NameInput key={wheel.id} wheel={wheel} />
            </Row>
            <Row label="Hold to open">
                <TriggerButton wheel={wheel} />
            </Row>
            <WheelPreview />
            <Row class="justify-between">
                <span>
                    {store.loadout.length}/{MAX_SLOTS}
                </span>
                <span class="flex gap-1.5">
                    <button onClick={() => store.setLoadout([])}>Clear wheel</button>
                    <DeleteButton key={wheel.id} wheel={wheel} only={wheels.length <= 1} />
                </span>
            </Row>
            <SlotList />
            <Note class="mt-1.5">
                Drag a slot to reorder, drag it off the wheel or right-click to remove. Or use ↑ ↓ ✕ above.
            </Note>
        </Section>
    );
};
