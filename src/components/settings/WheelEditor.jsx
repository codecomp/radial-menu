/*
 * The selected wheel (picked in WheelList): WheelEditor has its preview, slot
 * count, Clear and Delete; WheelSlots has its name and key or button, then lists
 * its slots.
 */

import { useState } from 'preact/hooks';
import { useApp, useValue } from '../../hooks.js';
import { describeTrigger, MAX_SLOTS, MAX_WHEEL_NAME_LENGTH } from '../../settings.js';
import { WheelPreview } from './WheelPreview.jsx';
import { SlotList } from './SlotList.jsx';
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
    const { store } = useApp();
    const wheels = store.wheels;
    const wheel = store.editingWheel;
    if (!wheel) return <Section title="Wheel" />;
    return (
        <Section title={wheel.name}>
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
            <Note class="mt-1.5">
                Click or drag things in from the left to add them. Drag a slot to reorder, drag it off the wheel or
                right-click to remove. Or use ↑ ↓ ✕ in the list on the right.
            </Note>
        </Section>
    );
};

/** The third column: the selected wheel's name and key, then its slots as a list. */
export const WheelSlots = () => {
    const { store } = useApp();
    const wheel = store.editingWheel;
    if (!wheel) return null;
    return (
        <div class="flex min-w-0 flex-col gap-3">
            <Section title="Settings">
                <Row label="Name">
                    <NameInput key={wheel.id} wheel={wheel} />
                </Row>
                <Row label="Hold to open">
                    <TriggerButton wheel={wheel} />
                </Row>
            </Section>
            <Section title="On this wheel">
                {store.loadout.length ? <SlotList /> : <Note>Nothing on this wheel yet.</Note>}
            </Section>
        </div>
    );
};
