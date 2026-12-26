// Ekstrak array/objek data tingkat atas (mis. ROWS, ITEMS, VIDEOS, ARCH) dari
// pages/*.js (ekspor Canvas) menjadi JSON di /tmp/perp_shelf_items.json.
// Dipakai oleh scripts/build_search_index.py.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dir = path.join(ROOT, 'pages');
const OUT = process.argv[2] || '/tmp/perp_shelf_items.json';

function grab(s, name) {
  const re = new RegExp('(?:const|var|let)\\s+' + name + '\\s*(?::[^=]*)?= ');
  const m = re.exec(s);
  if (!m) return null;
  let i = m.index + m[0].length;
  const open = s[i];
  if (open !== '[' && open !== '{') return null;
  const close = open === '[' ? ']' : '}';
  let depth = 0, inStr = false, esc = false, q = '';
  for (let j = i; j < s.length; j++) {
    const c = s[j];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === q) inStr = false;
      continue;
    }
    if (c === '"' || c === "'" || c.charCodeAt(0) === 96) { inStr = true; q = c; continue; }
    if (c === open) depth++;
    else if (c === close) {
      depth--;
      if (depth === 0) {
        try { return (0, eval)('(' + s.slice(i, j + 1) + ')'); } catch (e) { return null; }
      }
    }
  }
  return null;
}

const out = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
  const s = fs.readFileSync(path.join(dir, f), 'utf8');
  const names = [...new Set([...s.matchAll(/(?:const|var|let)\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?::[^=]*)?=\s*[\[{]/g)].map((m) => m[1]))];
  const rec = {};
  for (const n of names) {
    const v = grab(s, n);
    if (v !== null) rec[n] = v;
  }
  const htmlPath = path.join(dir, f.replace(/\.js$/, '.html'));
  if (fs.existsSync(htmlPath)) {
    const h = fs.readFileSync(htmlPath, 'utf8');
    const t = /<title>([^<]*)/.exec(h);
    rec.__title = t ? t[1].replace(/&amp;/g, '&').replace(/&#x27;/g, "'").trim() : '';
  }
  out[f.replace(/\.js$/, '')] = rec;
}
fs.writeFileSync(OUT, JSON.stringify(out));
console.log('ok', Object.keys(out).length);
