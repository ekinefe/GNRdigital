// Regenerates public/og/<project id>.png (1200x630), the picture a shared project link shows.
// Needs Google Chrome or Chromium. Run from frontend/ after adding or renaming a project:
//   node scripts/og/make-project-og.mjs [id ...]
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { projects, toolProjects } from '../../src/shared/content/projects.js';

const CHROME = process.env.CHROME || 'google-chrome';
const wanted = process.argv.slice(2);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const font = `file://${resolve('public/fonts/jetbrains-mono-latin.woff2')}`;

const card = (p) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:'JetBrains Mono';font-weight:100 800;src:url('${font}') format('woff2')}
html,body{margin:0;width:1200px;height:630px;background:#050505}
.frame{box-sizing:border-box;width:1200px;height:630px;padding:64px 80px;border:6px solid #333;display:flex;flex-direction:column;font-family:'JetBrains Mono',monospace;color:#eee}
.kind{font-size:28px;color:#00f3ff}
h1{margin:18px 0 0;font-size:${p.name.length > 18 ? 68 : 88}px;line-height:1.1;font-weight:800;letter-spacing:-2px}
p{margin:30px 0 0;font-size:32px;line-height:1.45;color:#a0a0a0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}
.mark{margin-top:auto;font-size:34px;display:flex;justify-content:space-between}
.mark b{font-weight:800}.mark i{font-style:normal;font-weight:300}.mark u{text-decoration:none;color:#ff318c}.by{color:#a0a0a0;font-size:26px}
</style><div class="frame"><div class="kind">${esc(p.kind)}</div><h1>${esc(p.name)}</h1><p>${esc(p.summary)}</p>
<div class="mark"><span><b>GNR</b><i>digital</i><u>_</u></span><span class="by">Ekin Efe Gungor</span></div></div>`;

mkdirSync('public/og', { recursive: true });
const dir = mkdtempSync(join(tmpdir(), 'og-'));
for (const p of [...projects, ...toolProjects]) {
    if (wanted.length && !wanted.includes(p.id)) continue;
    const file = join(dir, `${p.id}.html`);
    writeFileSync(file, card(p));
    execFileSync(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${join(dir, 'chrome')}`,
        '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=public/og/${p.id}.png`, `file://${file}`], { stdio: 'ignore' });
    console.log(`public/og/${p.id}.png`);
}
rmSync(dir, { recursive: true, force: true });
