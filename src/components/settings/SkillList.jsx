/* The Skills tab: the character's learned skills that can be used. */

import { useState } from 'preact/hooks';
import { useApp } from '../../hooks.js';
import { lookupSkill } from '../../skill-info.js';
import { PickerPanel } from './PickerPanel.jsx';
import { ListNote } from './parts.jsx';
import { PickerRow } from './PickerRow.jsx';

export const SkillList = () => {
    const { bridge } = useApp();
    const [query, setQuery] = useState('');
    const search = { value: query, onValue: setQuery, placeholder: 'Search learned skills' };

    if (!bridge.skills) {
        const note = bridge.skillsError
            ? "The server script isn't answering, so there is no skill list. Open Options… > Diagnostics > Run check for what to look at."
            : 'Asking the server for your skills…';
        return <PickerPanel search={search} note={note} bad />;
    }

    // Only skills we have data for: the data holds usable skills only, so this hides passives (which can't be triggered).
    const usable = bridge.skills.filter((skill) => lookupSkill(skill.id));
    const text = query.trim().toLowerCase();
    const matching = usable.filter((skill) => !text || skill.name.toLowerCase().includes(text));
    const hidden = bridge.skills.length - usable.length;
    const note =
        'Click to add, or drag onto the wheel.' +
        (hidden
            ? ` ${hidden} learned skill${hidden === 1 ? ' is' : 's are'} hidden: passives, or not in skill-data.js.`
            : '');

    return (
        <PickerPanel search={search} note={note}>
            {matching.length ? (
                matching.map((skill) => (
                    <PickerRow
                        key={skill.id}
                        type="skill"
                        id={skill.id}
                        name={skill.name}
                        sub={`Lv ${skill.level}`}
                        level={skill.level}
                    />
                ))
            ) : (
                <ListNote>No matching skills.</ListNote>
            )}
        </PickerPanel>
    );
};
