// Builds the 12-month SEMRS content plan from the editorial topic lists.
//
//   node content-src/blog/keywords/build-year-plan.mjs   (run from the semrs-site folder)
//
// Topics: year-topics.txt and year-topics-2.txt ("focus keyword | working title" under "## Category").
// Schedule: one article a day for six months from 2026-12-27, then two a day for six months.
// Each focus keyword is matched to semrs-keywords-all.csv for volume, competition and CPC, and gets
// up to six supporting keywords from the same cluster. Writes plan-12-month.json and
// semrs-12-month-content-plan.csv.
import fs from 'fs';
import path from 'path';

const DIR = path.join('content-src', 'blog', 'keywords');
const START = Date.UTC(2026, 11, 27); // the day after the last scheduled December post
const ONE_A_DAY = 182; // days at one article a day (about six months)
const TWO_A_DAY = 183; // then days at two a day
const VOL_CAP = 10000; // searches a month counted for ordering (see the value line below)
const TIMES = { one: ['14:00'], two: ['14:00', '21:00'] }; // UTC (9 am and 4 pm US Eastern)

const CAT_ID = { 'SEO & AI Search': 293, 'Local SEO': 26, 'PPC & Paid Ads': 27, 'Web Design & WordPress': 24, 'Content & Social Media': 294, 'AI Marketing': 296, 'Digital Marketing': 1, 'Marketing Costs & ROI': 292, 'Industry Marketing (Finance & Insurance)': 25, 'Industry Marketing (Legal & Health)': 298, 'Business Finance': 297 };

// Editorial topics.
const topics = [];
for (const f of ['year-topics.txt', 'year-topics-2.txt']) {
	let cat = '';
	for (const line of fs.readFileSync(path.join(DIR, f), 'utf8').split(/\r?\n/)) {
		const h = line.match(/^## (.+)$/);
		if (h) { cat = h[1].trim(); continue; }
		if (!line.trim() || line.startsWith('#')) continue;
		const [kw, title] = line.split('|').map((s) => s.trim());
		if (!CAT_ID[cat]) throw new Error('Unknown category: ' + cat);
		topics.push({ cat, kw: kw.toLowerCase(), title });
	}
}
const seen = new Set();
for (const t of topics) { if (seen.has(t.kw)) throw new Error('Duplicate focus keyword: ' + t.kw); seen.add(t.kw); }
const done = JSON.parse(fs.readFileSync(path.join(DIR, 'plan.json'), 'utf8'));
for (const d of done) if (seen.has(d.kw)) throw new Error('Already covered: ' + d.kw);
const slots = ONE_A_DAY + TWO_A_DAY * 2;
if (topics.length !== slots) throw new Error(`Need ${slots} topics, have ${topics.length}`);

// Keyword pool.
const parse = (l) => { const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') { q = !q; continue; } if (ch === ',' && !q) { o.push(c); c = ''; continue; } c += ch; } o.push(c); return o; };
const raw = fs.readFileSync(path.join(DIR, 'semrs-keywords-all.csv'), 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(Boolean);
const head = parse(raw[0]); const col = (n) => head.indexOf(n);
const STOP = new Set('a an and the for of to in on with by at or your you is are what how why when which can do does my our'.split(' '));
const stem = (w) => w.replace(/ies$/, 'y').replace(/([^s])s$/, '$1');
const toks = (k) => [...new Set(k.split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w)).map(stem))];
const pool = raw.slice(1).map(parse).map((r) => { const kw = r[col('Keyword')].trim().toLowerCase(); return { cat: r[col('Category')], kw, t: toks(kw), vol: +r[col('Monthly searches')] || 0, comp: r[col('Competition')] + ' ' + r[col('Competition index')], ci: +r[col('Competition index')] || 0, cpc: +r[col('Avg CPC (PKR)')] || 0, fit: r[col('Niche fit')] }; });
const jac = (a, b) => { const B = new Set(b); const i = a.filter((x) => B.has(x)).length; return i / (a.length + b.length - i); };
const BRAND = /\b(semrush|ahrefs|moz|wix|squarespace|shopify|godaddy|hubspot|mailchimp|hootsuite|zoho|bluehost|siteground|accuranker|neil patel)\b/;
const byKw = new Map(pool.map((p) => [p.kw, p]));
const focusSet = new Set([...topics.map((t) => t.kw), ...done.map((d) => d.kw)]);

// Data for a topic: the exact keyword, else the closest variant that keeps all its words (at most one
// extra word, or the same words in another order). No match means the topic is not in the export.
for (const t of topics) {
	const tt = toks(t.kw);
	let m = byKw.get(t.kw);
	if (!m) m = pool.filter((p) => tt.every((x) => p.t.includes(x)) && p.t.length <= tt.length + 1).sort((a, b) => b.vol - a.vol)[0] || null;
	t.vol = m ? m.vol : ''; t.comp = m ? m.comp : ''; t.cpcPkr = m ? m.cpc : ''; t.matched = m ? m.kw : '';
	// Value for ordering: monthly ad value (volume x CPC), lifted for low ad competition so winnable topics come first.
	// Volume is capped at VOL_CAP: above that, most searchers want an app, login or free tool (whatsapp business,
	// google search console, ai image generator), so the raw number says little about readers for an article.
	t.value = m ? Math.min(m.vol, VOL_CAP) * m.cpc * (m.ci <= 33 ? 1.3 : m.ci <= 66 ? 1 : 0.8) : 0;
}

// Spread categories across the year in proportion to their size, never the same category twice in a row.
const groups = {};
for (const t of topics) (groups[t.cat] = groups[t.cat] || []).push(t);
// Within each category: proven high-value topics first, topics without data after (check them in Keyword Planner).
for (const a of Object.values(groups)) a.sort((x, y) => y.value - x.value);
// Articles already written (any status other than Planned) keep their slot, so a rebuild never moves them.
const prevPlan = (() => { try { return JSON.parse(fs.readFileSync(path.join(DIR, 'plan-12-month.json'), 'utf8')); } catch (e) { return []; } })();
const prev = Object.fromEntries(prevPlan.map((p) => [p.kw, p.st]));
const prevNote = Object.fromEntries(prevPlan.filter((p) => p.note).map((p) => [p.kw, p.note]));

// Supporting and related keywords. Every unplanned keyword from Keyword Planner goes to the ONE article it
// fits best, so two articles never share a keyword (no cannibalisation).
//   supporting: up to 6 close variants (contain the focus words, or share at least half of them), for H2/H3s.
//   related:    up to 12 more topic keywords, low volume welcome, for body text, H3s and FAQ questions.
// Written articles keep the lists they were written with, and those keywords stay reserved.
const NAV = /\b(download|downloader|login|log in|sign in|sign up|apk|near me|customer service number|phone number|stock price|careers?|jobs?|salary|reddit|youtube video|pdf|ppt|quizlet)\b/;
const BRAND2 = /\b(chase|canva|otter|deepl|onetrust|one trust|kroger|boots|bni|vwo|morgan|yoast|updraftplus|unsplash|tgs|trustage|wsba|lso|impact guru|lemonade|samsung|amazon|chipotle|bath and body|staples|pandora|farmers|lic|bright local|admob|google ads library|meta ads library)\b/;
const STALE = /\b20(0\d|1\d|2[0-5])\b/;
const sig = (t) => [...t].sort().join(' ');
const prevLists = Object.fromEntries(prevPlan.filter((p) => p.st !== 'Planned').map((p) => [p.kw, { supporting: p.supporting || [], related: p.related || [] }]));
const reserved = new Set([...focusSet, ...done.flatMap((d) => d.supporting || []), ...Object.values(prevLists).flatMap((l) => [...l.supporting, ...l.related])]);
// A keyword must contain the focus keyword's rarer words (seo for accounting firms → "accounting" and "firm"),
// so common words like seo, marketing or ai never pull in another topic's keywords.
const df = {};
for (const p of pool) for (const x of p.t) df[x] = (df[x] || 0) + 1;
const open = topics.filter((t) => !prevLists[t.kw]).map((t) => {
	const tt = toks(t.kw);
	const must = [...tt].sort((a, b) => (df[a] || 0) - (df[b] || 0)).slice(0, Math.ceil(tt.length / 2));
	return { t, tt, must, cands: [] };
});
const takenSig = new Set([...focusSet].map((k) => sig(toks(k))));
const candPool = pool.filter((p) => p.fit === 'Yes' && p.t.length && !reserved.has(p.kw) && !BRAND.test(p.kw) && !BRAND2.test(p.kw) && !NAV.test(p.kw) && !STALE.test(p.kw) && !/[*_]/.test(p.kw) && !takenSig.has(sig(p.t)))
	.sort((a, b) => b.vol - a.vol);
const seenSig = new Set();
for (const p of candPool) {
	const s = sig(p.t);
	if (seenSig.has(s)) continue; // same words in another order: keep only the most searched phrasing
	let best = null, bestScore = 0;
	for (const o of open) {
		const shared = o.tt.filter((x) => p.t.includes(x)).length;
		const all = shared === o.tt.length;
		if (!(all || (shared >= Math.min(2, o.tt.length) && o.must.every((x) => p.t.includes(x))))) continue;
		const score = jac(o.tt, p.t) + (all ? 0.5 : 0);
		if (score > bestScore) { bestScore = score; best = o; }
	}
	if (!best) continue;
	seenSig.add(s);
	best.cands.push({ kw: p.kw, vol: p.vol, close: bestScore >= 1 || jac(best.tt, p.t) >= 0.5 });
}
for (const o of open) {
	const close = o.cands.filter((c) => c.close), rest = o.cands.filter((c) => !c.close);
	o.t.supporting = close.slice(0, 6).map((c) => c.kw);
	o.t.related = [...close.slice(6), ...rest].sort((a, b) => b.vol - a.vol).slice(0, 12).map((c) => c.kw);
}
for (const t of topics) if (prevLists[t.kw]) { t.supporting = prevLists[t.kw].supporting; t.related = prevLists[t.kw].related; }
const pinned = new Map(prevPlan.filter((p) => p.st !== 'Planned' && topics.some((t) => t.kw === p.kw)).map((p) => [p.n - 1, p.kw]));
const pinnedKw = new Set(pinned.values());
for (const c of Object.keys(groups)) groups[c] = groups[c].filter((t) => !pinnedKw.has(t.kw));
const size = Object.fromEntries(Object.entries(groups).map(([c, a]) => [c, a.length || 1]));
const order = []; let last = '';
for (let i = 0; i < topics.length; i++) {
	if (pinned.has(i)) { const t = topics.find((x) => x.kw === pinned.get(i)); order.push(t); last = t.cat; continue; }
	const live = Object.keys(groups).filter((c) => groups[c].length);
	const cands = live.filter((c) => c !== last);
	const pick = (cands.length ? cands : live).sort((a, b) => groups[b].length / size[b] - groups[a].length / size[a] || groups[b].length - groups[a].length)[0];
	order.push(groups[pick].shift()); last = pick;
}

const slugify = (k) => k.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
const plan = []; let n = 0;
for (let d = 0; d < ONE_A_DAY + TWO_A_DAY; d++) {
	const date = new Date(START + d * 86400000).toISOString().slice(0, 10);
	for (const time of d < ONE_A_DAY ? TIMES.one : TIMES.two) {
		const t = order[n++];
		const catId = t.cat === 'Business Finance' && /insurance/.test(t.kw) ? 299 : CAT_ID[t.cat];
		plan.push({ n, date, time, month: date.slice(0, 7), cat: t.cat, catId, title: t.title, slug: slugify(t.kw), kw: t.kw, vol: t.vol, comp: t.comp, cpcPkr: t.cpcPkr, cpcUsd: t.cpcPkr === '' ? '' : Math.round(t.cpcPkr / 280 * 100) / 100, poolMatch: t.matched, supporting: t.supporting, related: t.related, st: prev[t.kw] || 'Planned', ...(prevNote[t.kw] ? { note: prevNote[t.kw] } : {}) });
	}
}
fs.writeFileSync(path.join(DIR, 'plan-12-month.json'), JSON.stringify(plan, null, 1) + '\n');
const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
const csv = ['No.,Date,Time (UTC),Category,Working title,URL slug,Focus keyword,Monthly searches,Competition,Avg CPC (PKR),Avg CPC (USD approx.),Supporting / LSI keywords,Status,Related keywords']
	.concat(plan.map((p) => [p.n, p.date, p.time, p.cat, p.title, '/' + p.slug + '/', p.kw, p.vol, p.comp, p.cpcPkr, p.cpcUsd, p.supporting.join('; '), p.st, p.related.join('; ')].map(q).join(',')));
fs.writeFileSync(path.join(DIR, 'semrs-12-month-content-plan.csv'), '﻿' + csv.join('\r\n') + '\r\n');
const months = {}; plan.forEach((p) => { months[p.month] = (months[p.month] || 0) + 1; });
// Keywords with no data in the export, one per line, to paste into Google Keyword Planner
// ("Get search volume and forecasts"); add the download to semrs-keywords-all.csv and rebuild.
fs.writeFileSync(path.join(DIR, 'keywords-to-check.txt'), plan.filter((p) => p.vol === '').map((p) => p.kw).join('\n') + '\n');
console.log(plan.length, 'articles,', plan[0].date, '→', plan[plan.length - 1].date, '| matched in pool:', plan.filter((p) => p.vol !== '').length);
console.log(months);
