/*
 * The Macros tab of the settings window.
 *
 * A macro is a name, a command like "@autoloot", and an optional picture borrowed
 * from a skill or an item. Macros live in one library shared by every character;
 * a wheel slot just points at a macro by id, so editing a macro updates every wheel.
 *
 * The tab has three views, all drawn into the same list area:
 *   list  - the library, with "+ New macro"; click a macro to put it on the wheel
 *   form  - name, command and icon for one macro
 *   icon  - search skills or items to pick the macro's picture
 *
 * Its state ({ view, draft }) is kept by the parent, so a half-edited macro survives
 * switching to another tab and back.
 */

import { IconChooser } from './IconChooser.jsx';
import { MacroForm } from './MacroForm.jsx';
import { MacroList } from './MacroList.jsx';

/** The tab's starting state. draft: { id: number | null, name, command, icon: { type, id } | null }. */
export const MACRO_TAB_START = { view: 'list', draft: null };

export const MacroTab = ({ state, setState }) => {
    const beginEditing = (macro) =>
        setState({
            view: 'form',
            draft: macro
                ? { id: macro.id, name: macro.name, command: macro.command, icon: macro.icon }
                : { id: null, name: '', command: '', icon: null },
        });
    const finishEditing = () => setState(MACRO_TAB_START);
    const changeDraft = (patch) => setState((current) => ({ ...current, draft: { ...current.draft, ...patch } }));

    if (state.view === 'form') {
        return (
            <MacroForm
                draft={state.draft}
                onChange={changeDraft}
                onChooseIcon={() => setState((current) => ({ ...current, view: 'icon' }))}
                onDone={finishEditing}
            />
        );
    }
    if (state.view === 'icon') {
        return (
            <IconChooser
                onPick={(icon) => setState((current) => ({ view: 'form', draft: { ...current.draft, icon } }))}
                onBack={() => setState((current) => ({ ...current, view: 'form' }))}
            />
        );
    }
    return <MacroList onEdit={beginEditing} />;
};
