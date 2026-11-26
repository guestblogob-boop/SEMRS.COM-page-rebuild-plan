// Adds a Keyword Planner check (checked-YYYY-MM-DD.txt) to semrs-keywords-all.csv, so build-year-plan.mjs
// can match the focus keywords and pick supporting keywords from the close variants.
//
//   node content-src/blog/keywords/add-checked.mjs checked-2026-11-26.txt   (run from the semrs-site folder)
//
// Line format: seed|searches|competition index|avg CPC (PKR)|trend|variant~searches~index~CPC;...
// The category comes from the plan entry for the seed. Keywords already in the CSV are left as they are.
import fs from 'fs';
import path from 'path';

const DIR = path.join('content-src', 'blog', 'keywords');
const file = process.argv[2];
if (!file) throw new Error('Usage: add-checked.mjs checked-YYYY-MM-DD.txt');
const csvPath = path.join(DIR, 'semrs-keywords-all.csv');
const csv = fs.readFileSync(csvPath, 'utf8');
const have = new Set(csv.split(/\r?\n/).slice(1).map((l) => (l.match(/^"[^"]*","([^"]*)"/) || [])[1]).filter(Boolean).map((k) => k.toLowerCase()));
const plan = JSON.parse(fs.readFileSync(path.join(DIR, 'plan-12-month.json'), 'utf8'));
const catOf = Object.fromEntries(plan.map((p) => [p.kw, p.cat]));
const level = (ci) => (ci === '' ? '' : +ci <= 33 ? 'Low' : +ci <= 66 ? 'Medium' : 'High');
const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
const rows = [];
const add = (cat, kw, vol, ci, cpc, trend, status) => {
	kw = kw.toLowerCase().trim();
	if (!kw || vol === '' || have.has(kw)) return;
	have.add(kw);
	rows.push([cat, kw, vol, level(ci), ci, cpc, '', '', trend, vol && cpc ? Math.round(vol * cpc) : 0, 'Yes', status].map(q).join(','));
};
let seeds = 0;
for (const line of fs.readFileSync(path.join(DIR, file), 'utf8').split(/\r?\n/)) {
	if (!line.trim() || line.startsWith('#')) continue;
	const [seed, vol, ci, cpc, trend, rel = ''] = line.split('|');
	const cat = catOf[seed] || 'Digital Marketing';
	seeds++;
	add(cat, seed, vol, ci, cpc, trend, 'Checked ' + file.replace(/^checked-|\.txt$/g, '') + ' · focus');
	for (const r of rel.split(';').filter(Boolean)) {
		const [kw, v, i, c] = r.split('~');
		add(cat, kw, v, i, c, '', 'Checked ' + file.replace(/^checked-|\.txt$/g, '') + ' · variant');
	}
}
fs.writeFileSync(csvPath, csv.replace(/\r?\n?$/, '\r\n') + rows.join('\r\n') + '\r\n');
console.log(seeds, 'seeds read,', rows.length, 'new rows added to semrs-keywords-all.csv');
