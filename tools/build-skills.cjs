// Generates skill-data.js for each era from rAthena's skill_db.yml.
// Run from the root:  npm run build:skills   (or node tools/build-skills.cjs; Node 18+, needs internet on the first run; downloads are cached in ./.cache)
//
// Output, relative to the root (one level up from this script):
//   pre-renewal/client/skill-data.js
//   renewal/client/skill-data.js
//
// Format:
//   export const SKILLS = {
//       47: { name: 'Arrow Shower', aegisName: 'ac_shower', lower: true },
//   };
//
// Every skill gets `lower: true` when it can be cast at a lower level (bSeperateLv: true in roBrowserLegacy's src/DB/Skills/SkillInfo.js, matched by skill id and downloaded like the rAthena files),
// otherwise `lower: false` (also for skills missing from SkillInfo.js, and for TargetType: Self skills: the game only lets
// the level be lowered with the mouse wheel while its target cursor is up, and a self skill is used without one).
//
// id    = skill Id in skill_db.yml
// name  = Description field (display name)
// aegisName  = Name field (the AegisName, e.g. AC_SHOWER) lowercased
// lower = can be cast at a lower level (see above)
//
// Only active skills are written: anything whose TargetType is Passive (or missing, which defaults to Passive) is skipped.

const fs = require('fs');
const path = require('path');

const RA = 'https://raw.githubusercontent.com/rathena/rathena/master/db/';
const CACHE = path.join(__dirname, '..', '.cache');
const ROOT = path.join(__dirname, '..');
// roBrowserLegacy's skill tables, downloaded and cached like the rAthena files. SkillInfo.js has the bSeperateLv flag (can be cast at a lower
// level); its keys are SK.<constant> where the constant NAMES in SkillConst.js are sometimes misspelled but the ids are right, so skills are matched by id.
// Both common default branch names are tried in order.
const RB = (f) =>
    ['main', 'master'].map((b) => `https://raw.githubusercontent.com/Flux159/roBrowserLegacy/${b}/src/DB/Skills/${f}`);

const ERAS = [
    { era: 'pre-re', dir: 'pre-renewal', renewal: false },
    { era: 're', dir: 'renewal', renewal: true },
];

// AegisName prefixes that belong to player skills ("AL_HEAL" -> "AL").
// Anything else (NPC_ monster skills, etc.) is left out. Edit to taste.
const PLAYER_PREFIXES = [
    'NV',
    'SM',
    'MG',
    'AC',
    'AL',
    'MC',
    'TF',
    'KN',
    'CR',
    'PR',
    'MO',
    'WZ',
    'SA',
    'HT',
    'BA',
    'DC',
    'BD',
    'AS',
    'RG',
    'BS',
    'AM',
    'LK',
    'PA',
    'HP',
    'CH',
    'HW',
    'PF',
    'SN',
    'CG',
    'ASC',
    'ST',
    'WS',
    'TK',
    'SG',
    'SL',
    'GS',
    'NJ',
];
// Only exist on a renewal server
const RENEWAL_PREFIXES = [
    'RK',
    'WL',
    'GC',
    'AB',
    'RA',
    'NC',
    'SC',
    'LG',
    'SR',
    'MI',
    'WA',
    'WM',
    'SO',
    'GN',
    'RL',
    'SJ',
    'SP',
    'KO',
    'KG',
    'OB',
    'SU',
    'SH',
    'NW',
    'SS',
    'DK',
    'AG',
    'IQ',
    'IG',
    'CD',
    'SHC',
    'MT',
    'BO',
    'ABC',
    'WH',
    'TR',
    'EM',
    'SOA',
    'HN',
    'SKE',
];
// Hidden helper skills that a player cannot use
const SKIP = new Set(['NV_BASIC', 'WL_READING_SB_READING']);

async function fetchCached(file, urls) {
    fs.mkdirSync(CACHE, { recursive: true });
    const f = path.join(CACHE, file);
    if (!fs.existsSync(f)) {
        const errors = [];
        for (const url of [].concat(urls)) {
            const res = await fetch(url);
            if (res.ok) {
                fs.writeFileSync(f, await res.text());
                break;
            }
            errors.push(`${url}: ${res.status}`);
        }
        if (!fs.existsSync(f)) throw new Error(errors.join('\n'));
    }
    return fs.readFileSync(f, 'utf8');
}

function parseSkills(yml, renewal) {
    const prefixes = new Set(renewal ? [...PLAYER_PREFIXES, ...RENEWAL_PREFIXES] : PLAYER_PREFIXES);
    const out = [];
    for (const block of yml.split(/^  - Id: /m).slice(1)) {
        const id = Number(/^(\d+)/.exec(block)[1]);
        const aegis = /^    Name: (\w+)/m.exec(block)?.[1];
        const desc = /^    Description: (.*)$/m.exec(block)?.[1]?.trim();
        const max = Number(/^    MaxLevel: (\d+)/m.exec(block)?.[1] || 0);
        // TargetType defaults to Passive when the field is missing, so only skills that name a non-passive target are active
        const target = /^    TargetType: (\w+)/m.exec(block)?.[1] ?? 'Passive';
        // no name / description / max level, NPC-only skills and helper skills cannot be used by a player
        if (!aegis || !desc || !max || SKIP.has(aegis) || block.includes('\n      IsNpc: true')) continue;
        if (target.toLowerCase() === 'passive') continue;
        if (!prefixes.has(aegis.split('_')[0])) continue;
        out.push({ id, name: desc.replace(/^"|"$/g, ''), aegisName: aegis.toLowerCase(), self: target === 'Self' });
    }
    return out.sort((a, b) => a.id - b.id);
}

// skill id -> true/false (bSeperateLv). Both files are ES modules with aliased imports, so they are parsed as text, not imported.
async function loadLowerLevel() {
    // SkillConst.js: constant name -> id
    const consts = new Map();
    for (const m of (await fetchCached('SkillConst.js', RB('SkillConst.js'))).matchAll(
        /\b([A-Za-z_]\w*)\s*[:=]\s*(\d+)\b/g
    ))
        consts.set(m[1], Number(m[2]));
    if (!consts.size) throw new Error('no constants found in SkillConst.js: its layout may have changed');
    // SkillInfo.js: SkillInfo[SK.NAME] = { ... bSeperateLv: true ... }  (a plain number key works too)
    const info = new Map();
    const unresolved = [];
    for (const chunk of (await fetchCached('SkillInfo.js', RB('SkillInfo.js'))).split(/^SkillInfo\[/m).slice(1)) {
        const key = /^\s*(?:SK\.(\w+)|(\d+))\s*\]/.exec(chunk);
        if (!key) continue;
        const id = key[2] ? Number(key[2]) : consts.get(key[1]);
        if (id === undefined) {
            unresolved.push(key[1]);
            continue;
        }
        info.set(id, /\bbSeperateLv:\s*true\b/.test(chunk));
    }
    if (!info.size) throw new Error('no skills found in SkillInfo.js: its layout may have changed');
    if (unresolved.length)
        console.log(`SkillInfo.js keys with no id in SkillConst.js (ignored): ${unresolved.join(', ')}`);
    return info;
}

const q = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

(async () => {
    const lowerInfo = await loadLowerLevel();
    for (const { era, dir, renewal } of ERAS) {
        const yml = await fetchCached(`skill_db_${era}.yml`, `${RA}${era}/skill_db.yml`);
        const skills = parseSkills(yml, renewal);
        const lower = (s) => !s.self && lowerInfo.get(s.id) === true;
        const body = skills
            .map((s) => `    ${s.id}: { name: ${q(s.name)}, aegisName: ${q(s.aegisName)}, lower: ${lower(s)} },`)
            .join('\n');
        const missing = skills.filter((s) => !lowerInfo.has(s.id));
        const target = path.join(ROOT, dir, 'client', 'skill-data.js');
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(
            target,
            `// Generated by tools/build-skills.js. Do not edit by hand.\nexport const SKILLS = {\n${body}\n};\n`
        );
        console.log(
            `${era}: ${skills.length} skills (${skills.filter(lower).length} castable at a lower level) -> ${dir}/client/skill-data.js`
        );
        if (missing.length)
            console.log(`  not in SkillInfo.js (written as lower: false): ${missing.map((s) => s.aegisName).join(', ')}`);
    }
})().catch((e) => {
    console.error(e);
    process.exit(1);
});
