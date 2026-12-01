/* "Add to the wheel": the Skills / Items / Macros tabs. */

import { useState } from 'preact/hooks';
import { Section } from './parts.jsx';
import { Tabs } from './Tabs.jsx';
import { SkillList } from './SkillList.jsx';
import { ItemList } from './ItemList.jsx';
import { MACRO_TAB_START, MacroTab } from './macros/MacroTab.jsx';

const TABS = [
    { id: 'skills', label: 'Skills' },
    { id: 'items', label: 'Items' },
    { id: 'macros', label: 'Macros' },
];

export const Picker = () => {
    const [tab, setTab] = useState('skills');
    const [macroState, setMacroState] = useState(MACRO_TAB_START);
    return (
        <Section title="Add to the wheel">
            <Tabs class="mb-1.5" tabs={TABS} value={tab} onChange={setTab} />
            {tab === 'skills' ? <SkillList /> : null}
            {tab === 'items' ? <ItemList /> : null}
            {tab === 'macros' ? <MacroTab state={macroState} setState={setMacroState} /> : null}
        </Section>
    );
};
