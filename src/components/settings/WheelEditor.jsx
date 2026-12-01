/* "Wheel (this character)": the preview, the slot count, Clear, and the slot list. */

import { useApp } from '../../hooks.js';
import { MAX_SLOTS } from '../../settings.js';
import { WheelPreview } from './WheelPreview.jsx';
import { SlotList } from './SlotList.jsx';
import { Note, Row, Section } from './parts.jsx';

export const WheelEditor = () => {
    const { store } = useApp();
    return (
        <Section title="Wheel (this character)">
            <WheelPreview />
            <Row class="justify-between">
                <span>
                    {store.loadout.length}/{MAX_SLOTS}
                </span>
                <button onClick={() => store.setLoadout([])}>Clear wheel</button>
            </Row>
            <SlotList />
            <Note class="mt-1.5">
                Drag a slot to reorder, drag it off the wheel or right-click to remove. Or use ↑ ↓ ✕ above.
            </Note>
        </Section>
    );
};
