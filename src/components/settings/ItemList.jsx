/* The Items tab: search the item database by name or ID. */

import { useState } from 'preact/hooks';
import { isSearchableItemQuery, useApp, useItemSearch } from '../../hooks.js';
import { PickerPanel } from './PickerPanel.jsx';
import { ListNote } from './parts.jsx';
import { PickerRow } from './PickerRow.jsx';

export const ItemList = () => {
    const { bridge } = useApp();
    const [query, setQuery] = useState('');
    const text = query.trim().toLowerCase();
    const results = useItemSearch(text);
    const search = { value: query, onValue: setQuery, placeholder: 'Search items by name or ID' };

    if (!isSearchableItemQuery(text)) {
        return (
            <PickerPanel search={search} note="">
                <ListNote>Type at least 2 letters, or an item ID.</ListNote>
            </PickerPanel>
        );
    }

    const note = 'Items use the inventory, so the wheel greys out ones you have none of.';
    if (!results) return <PickerPanel search={search} note={note} />;

    // An ID the search didn't find can still be added.
    const found = results.slice();
    if (/^\d+$/.test(text) && !found.some((item) => item.id === +text)) {
        found.unshift({ id: +text, name: (bridge.itemInfo(+text) || {}).name || `Item #${text}` });
    }

    return (
        <PickerPanel search={search} note={note}>
            {found.length ? (
                found.map((item) => (
                    <PickerRow key={item.id} type="item" id={item.id} name={item.name} sub={`#${item.id}`} />
                ))
            ) : (
                <ListNote>No matches. If you know the item ID, type it.</ListNote>
            )}
        </PickerPanel>
    );
};
