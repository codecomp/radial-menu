/*
 * A row of tab buttons; the selected one is highlighted.
 *   <Tabs tabs={[{ id: 'skills', label: 'Skills' }]} value={tab} onChange={setTab} />
 * Children are added after the tabs (the icon chooser's Back button). `class` adds spacing.
 */

import { cx } from '../../cx.js';

export const Tabs = ({ tabs, value, onChange, class: className, children }) => (
    <div class={cx('flex gap-1 *:flex-1', className)}>
        {tabs.map((tab) => (
            <button key={tab.id} class={cx(value === tab.id && 'bg-selected')} onClick={() => onChange(tab.id)}>
                {tab.label}
            </button>
        ))}
        {children}
    </div>
);
