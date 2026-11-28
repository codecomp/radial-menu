/*
 * Skill reference data: what the game's client and the server script cannot tell
 * us (the server only knows skill ids and levels). Backed by skill-data.js, which
 * is generated and exports a SKILLS table keyed by skill id:
 *
 *     export const SKILLS = { 5: { name: 'Bash', aegisName: 'sm_bash' }, ... };
 *
 * `aegisName` is the skill's icon name ("kn_pierce"); the icon file is item/<aegisName>.bmp.
 * Other field names are accepted too (see the helpers below), and the table may be
 * a Map or an array of { id, ... } instead of an object.
 */

import { SKILLS } from './skill-data.js';

const findEntry = (id) => {
    if (!SKILLS) return null;
    if (SKILLS instanceof Map) return SKILLS.get(id) || null;
    if (Array.isArray(SKILLS)) return SKILLS.find((entry) => entry && entry.id === id) || null;
    return SKILLS[id] || null;
};

const entryName = (entry) =>
    typeof entry === 'string' ? entry : (entry.name ?? entry.displayName ?? entry.Name ?? null);

const entryAegisName = (entry) =>
    typeof entry === 'string' ? null : (entry.aegisName ?? entry.aegis ?? entry.aegisName ?? entry.AegisName ?? null);

/** { id, name, aegisName } for a skill id (aegisName lower-cased), or null when the table has no such skill. */
export const lookupSkill = (id) => {
    const entry = findEntry(id);
    if (!entry) return null;
    const aegisName = entryAegisName(entry);
    return { id, name: entryName(entry) || null, aegisName: aegisName ? String(aegisName).toLowerCase() : null };
};

/** Path of a skill's icon as api.screens.image wants it. */
export const skillIconPath = (aegisName) => `item/${aegisName}.bmp`;

/** How many skills the table describes (for Diagnostics). */
export const countSkillData = () => {
    if (!SKILLS) return 0;
    if (SKILLS instanceof Map) return SKILLS.size;
    return Array.isArray(SKILLS) ? SKILLS.length : Object.keys(SKILLS).length;
};
