// Packages the mod into release/<name>-v<version>.zip, with the name and version taken from mod.json.
// Run from the root:  npm run package   (builds first)   or   node tools/package.cjs
//
// Only the files and folders a mod is allowed to have go in the zip, at the zip's root:
// mod.json, db/, npc/, stock-npc.txt, stock-npc-remove.txt, lua/, conf/, data/, BGM/, System/, client/, host/
// The same entries are also taken from the era folders named in mod.json (renewalFolder, prerenewalFolder).
// Anything else (src/, tools/, node_modules/, README.md, ...) is left out.

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'release');

const ALLOWED = [
    'mod.json',
    'db',
    'npc',
    'stock-npc.txt',
    'stock-npc-remove.txt',
    'lua',
    'conf',
    'data',
    'BGM',
    'System',
    'client',
    'host',
];

const mod = JSON.parse(fs.readFileSync(path.join(ROOT, 'mod.json'), 'utf8'));
if (!mod.name || !mod.version) {
    console.error('mod.json needs a "name" and a "version".');
    process.exit(1);
}

// Collect [zipPath, absolutePath] for every file to include.
function walk(abs, rel, out) {
    const stat = fs.statSync(abs);
    if (stat.isDirectory()) {
        for (const entry of fs.readdirSync(abs).sort()) {
            walk(path.join(abs, entry), `${rel}/${entry}`, out);
        }
    } else if (stat.isFile()) {
        out.push([rel, abs]);
    }
}

const files = [];
const bases = [''];
for (const key of ['renewalFolder', 'prerenewalFolder']) {
    if (mod[key]) bases.push(mod[key].replace(/\\/g, '/').replace(/\/+$/, ''));
}
for (const base of bases) {
    for (const name of ALLOWED) {
        if (base && name === 'mod.json') continue;
        const rel = base ? `${base}/${name}` : name;
        const abs = path.join(ROOT, rel);
        if (fs.existsSync(abs)) walk(abs, rel, files);
    }
}

// Minimal zip writer (deflate, no zip64; fine for a mod's size).
function dosDateTime(date) {
    const time = (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1);
    const day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
    return { time, day };
}

const locals = [];
const centrals = [];
let offset = 0;

for (const [rel, abs] of files) {
    const data = fs.readFileSync(abs);
    const deflated = zlib.deflateRawSync(data, { level: 9 });
    const useDeflate = deflated.length < data.length;
    const body = useDeflate ? deflated : data;
    const crc = zlib.crc32(data);
    const nameBuf = Buffer.from(rel, 'utf8');
    const { time, day } = dosDateTime(fs.statSync(abs).mtime);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);              // version needed
    local.writeUInt16LE(0x0800, 6);          // flags: UTF-8 names
    local.writeUInt16LE(useDeflate ? 8 : 0, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(day, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    locals.push(local, nameBuf, body);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);            // version made by
    central.writeUInt16LE(20, 6);            // version needed
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(useDeflate ? 8 : 0, 10);
    central.writeUInt16LE(time, 12);
    central.writeUInt16LE(day, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(body.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt32LE(offset, 42);       // other fields stay 0
    centrals.push(central, nameBuf);

    offset += local.length + nameBuf.length + body.length;
}

const centralSize = centrals.reduce((n, b) => n + b.length, 0);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(centralSize, 12);
end.writeUInt32LE(offset, 16);

fs.mkdirSync(OUT_DIR, { recursive: true });
const zipName = `${mod.name}-v${mod.version}.zip`;
const zipPath = path.join(OUT_DIR, zipName);
fs.writeFileSync(zipPath, Buffer.concat([...locals, ...centrals, end]));

for (const [rel] of files) console.log(`  ${rel}`);
console.log(`Wrote release/${zipName} (${files.length} files)`);
