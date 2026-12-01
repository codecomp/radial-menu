/* Pick a macro's picture: search all skills, or the item database. */

import { useMemo, useState } from 'preact/hooks';
import { listSkillData } from '../../../skill-info.js';
import { Badge } from '../../Badge.jsx';
import { PickerPanel } from '../PickerPanel.jsx';
import { ListNote, ListRow } from '../parts.jsx';
import { Tabs } from '../Tabs.jsx';
import { TextInput } from '../TextInput.jsx';
import { isSearchableItemQuery, useItemSearch } from '../../../hooks.js';

const ICON_TABS = [
    { id: 'skills', label: 'Skills' },
    { id: 'items', label: 'Items' },
];

const MAX_SKILL_RESULTS = 80;

const IconChoice = ({ type, id, name, onPick }) => (
    <ListRow onClick={() => onPick({ type, id })}>
        <Badge class="size-6 text-[10px]" type={type} id={id} name={name} icon={{ type, id }} />
        <span class="truncate">{name}</span>
    </ListRow>
);

const SkillIcons = ({ query, onPick }) => {
    const allSkills = useMemo(listSkillData, []);
    const matches = allSkills
        .filter((skill) => !query || skill.name.toLowerCase().includes(query))
        .slice(0, MAX_SKILL_RESULTS);
    if (!matches.length) return <ListNote>No matching skills.</ListNote>;
    return matches.map((skill) => (
        <IconChoice key={skill.id} type="skill" id={skill.id} name={skill.name} onPick={onPick} />
    ));
};

const ItemIcons = ({ query, onPick }) => {
    const results = useItemSearch(query);
    if (!isSearchableItemQuery(query)) return <ListNote>Type at least 2 letters, or an item ID.</ListNote>;
    if (!results) return null;
    if (!results.length) return <ListNote>No matching items.</ListNote>;
    return results.map((item) => (
        <IconChoice key={item.id} type="item" id={item.id} name={item.name} onPick={onPick} />
    ));
};

/** onPick({ type, id }) with the chosen picture; onBack returns to the form unchanged. */
export const IconChooser = ({ onPick, onBack }) => {
    const [tab, setTab] = useState('skills');
    const [query, setQuery] = useState('');
    const text = query.trim().toLowerCase();
    const Results = tab === 'skills' ? SkillIcons : ItemIcons;

    return (
        <PickerPanel note="Pick the picture this macro shows on the wheel.">
            <Tabs
                class="p-1.5"
                tabs={ICON_TABS}
                value={tab}
                onChange={(next) => {
                    setTab(next);
                    setQuery('');
                }}
            >
                <button onClick={onBack}>Back</button>
            </Tabs>
            <div class="px-1.5 pb-1.5">
                <TextInput
                    type="search"
                    class="w-full"
                    placeholder={tab === 'skills' ? 'Search all skills' : 'Search items (2+ letters)'}
                    value={query}
                    onValue={setQuery}
                />
            </div>
            <Results key={tab} query={text} onPick={onPick} />
        </PickerPanel>
    );
};
