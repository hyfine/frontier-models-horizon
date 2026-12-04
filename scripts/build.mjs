import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { asOf, methodology, families, models, entrants, benchmarks, sources } from '../data/catalog.mjs';
import { pulseWindow, latestPulse, mechanisms, blueprints, trends, rsiData, glossary } from '../data/insights.mjs';
import { generateAllSVGs } from './render-svgs.mjs';

const root = new URL('../', import.meta.url);
const checkOnly = process.argv.includes('--check');

function validateData() {
  const familyIds = new Set(families.map(f => f.id));
  const sourceIds = new Set(sources.map(s => s.id));
  const seenModelIds = new Set();

  for (const m of models) {
    if (seenModelIds.has(m.id)) throw new Error(`Duplicate model id: ${m.id}`);
    seenModelIds.add(m.id);
    if (!familyIds.has(m.family)) throw new Error(`Unknown family: ${m.family} on ${m.id}`);
    if (!/^\d{4}(-\d{2})?(-\d{2})?$/.test(m.date) || m.date > asOf) {
      throw new Error(`Invalid or future date: ${m.date} on ${m.id}`);
    }
    const day = m.date.length === 10 ? m.date : m.date.length === 7 ? `${m.date}-01` : `${m.date}-01-01`;
    if (new Date(day).toISOString().slice(0, 10) !== day) throw new Error(`Invalid calendar date: ${day}`);
    for (const ref of m.sources) {
      if (!sourceIds.has(ref)) throw new Error(`Missing source ref ${ref} on ${m.id}`);
    }
    for (const k of ['name', 'parameters', 'architecture', 'context', 'access', 'feature']) {
      if (!m[k]) throw new Error(`Missing EN ${k} on ${m.id}`);
      if (/[\u4e00-\u9fff]/.test(m[k])) throw new Error(`CJK leak in EN ${k} on ${m.id}: ${m[k]}`);
    }
  }
  for (const f of families) {
    if (!models.some(m => m.id === f.compare)) throw new Error(`Missing representative ${f.compare} for ${f.id}`);
    if (!models.some(m => m.family === f.id)) throw new Error(`Family has no models: ${f.id}`);
  }
  for (const r of benchmarks.rows) {
    if (r.score !== null && (!Number.isFinite(r.score) || r.score < 0 || r.score > 100)) {
      throw new Error(`Invalid AA score on ${r.model}: ${r.score}`);
    }
  }
}

async function emitOrCheck(relPath, content) {
  const target = new URL(relPath, root);
  if (checkOnly) {
    const existing = await readFile(target, 'utf8');
    if (existing !== content) {
      throw new Error(`Out-of-date generated file: ${relPath}. Run "node scripts/build.mjs" to regenerate.`);
    }
    return;
  }
  await mkdir(new URL('./', target), { recursive: true });
  await writeFile(target, content);
}

const mdCell = v => String(v ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');

function renderCatalogMD() {
  const sourceMap = new Map(sources.map((s, i) => [s.id, { ...s, code: `S${String(i + 1).padStart(3, '0')}` }]));
  const refs = list => list.map(id => {
    const s = sourceMap.get(id);
    return `[${s.code}](${s.url})`;
  }).join(' ');

  const lines = [
    `# Frontier Models Horizon — Complete Master Catalog`,
    ``,
    `> **Snapshot date:** \`${asOf}\` · **${families.length} Core Lineages** · **${models.length} Verified Release Milestones** · **${entrants.length} Dec 2026 Frontier Entrants** · **${rsiData.entries.length} Audited RSI Systems**`,
    `>`,
    `> Generated automatically from [\`data/catalog.mjs\`](data/catalog.mjs) and [\`data/models-seed.json\`](data/models-seed.json). Open the [Interactive Observatory](https://hyfine.github.io/frontier-models-horizon/) for live filtering, timeline replay, and bilingual EN/中文 switching.`,
    ``,
    `## 1. AA Intelligence Index v${benchmarks.version} Snapshot (${asOf})`,
    ``,
    `| Lineage | Evaluated Configuration | AA v5.0.1 | $/Task | Min/Task ↓ | API $/1M (In/Out) | Open Weights | Notes |`,
    `|---|---|---:|---:|---:|---|---|---|`,
    ...benchmarks.rows.map(r => `| ${mdCell(r.label)} | ${mdCell(r.model)} | ${r.score ?? 'N/A'} | ${r.cost !== null ? `$${r.cost.toFixed(2)}` : 'N/A'} | ${r.timeMinutes !== null ? r.timeMinutes.toFixed(1) : 'N/A'} | ${r.priceIn !== null ? `$${r.priceIn}/$${r.priceOut}` : 'N/A'} | ${r.open ? 'Yes' : 'No'} | ${mdCell(r.note)} |`),
    ``,
    `## 2. Emerging December 2026 Frontier Entrants`,
    ``,
    `| Date | Vendor | Model | Parameters | Architecture | Context | Access | AA v5.0.1 | Highlight |`,
    `|---|---|---|---|---|---|---|---:|---|`,
    ...entrants.map(e => `| ${e.date} | ${mdCell(e.vendor)} | **${mdCell(e.name)}** | ${mdCell(e.parameters)} | ${mdCell(e.architecture)} | ${mdCell(e.context)} | ${mdCell(e.access)} | ${e.aaScore} | ${mdCell(e.highlight)} |`),
    ``,
    `## 3. All ${families.length} Core Lineages (${models.length} Verified Milestones)`,
    ``
  ];

  for (const f of families) {
    const famModels = models.filter(m => m.family === f.id);
    lines.push(`### ${f.name} — \`${f.series}\` (${famModels.length} milestones)`);
    lines.push(``);
    lines.push(`- **Thesis:** ${f.thesis}`);
    lines.push(`- **Best evaluated for:** ${f.use}`);
    lines.push(`- **Key caution:** ${f.caution}`);
    lines.push(``);
    lines.push(`| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |`);
    lines.push(`|---|---|---|---|---|---|---|---|`);
    for (const m of famModels) {
      const dateStr = m.date + (m.datePrecision === 'month' ? ' (mo)' : m.datePrecision === 'year' ? ' (yr)' : '');
      const feat = m.feature + (m.evidenceNote ? ` *(Note: ${m.evidenceNote})*` : '');
      lines.push(`| ${dateStr} | **${mdCell(m.name)}** | ${mdCell(m.parameters)} | ${mdCell(m.architecture)} | ${mdCell(m.context)} | ${mdCell(m.access)} | ${mdCell(feat)} | ${refs(m.sources)} |`);
    }
    lines.push(``);
  }

  lines.push(`## 4. Primary Sources Index (${sources.length} References)`);
  lines.push(``);
  for (const s of sourceMap.values()) {
    lines.push(`- **${s.code}** · ${s.kind} · [${s.title}](${s.url})`);
  }
  lines.push(``);
  return lines.join('\n');
}

validateData();

const sourceMap = new Map(sources.map((s, i) => [s.id, { ...s, code: `S${String(i + 1).padStart(3, '0')}` }]));
const csvFields = ['family', 'date', 'datePrecision', 'name', 'parameters', 'architecture', 'archType', 'context', 'has1M', 'access', 'isOpen', 'feature', 'evidenceNote', 'sourceUrls'];
const csvEsc = v => `"${String(v ?? '').replaceAll('"', '""')}"`;
const csvContent = '\uFEFF' + csvFields.join(',') + '\n' + models.map(m =>
  csvFields.map(k => csvEsc(k === 'sourceUrls' ? m.sources.map(id => sourceMap.get(id).url).join(' ; ') : m[k])).join(',')
).join('\n') + '\n';

const bundleObj = {
  asOf,
  pulseWindow,
  methodology,
  families,
  models,
  entrants,
  benchmarks,
  latestPulse,
  mechanisms,
  blueprints,
  trends,
  rsiData,
  glossary,
  sources: [...sourceMap.values()]
};

if (!checkOnly) {
  const generatedSvgs = await generateAllSVGs(new URL('assets/', root));
  console.log(`Generated ${generatedSvgs.length} SVGs:`, generatedSvgs.join(', '));
}

await emitOrCheck('data/models.json', JSON.stringify({ asOf, families: families.length, totalModels: models.length, models, entrants }, null, 2) + '\n');
await emitOrCheck('data/benchmarks.json', JSON.stringify(benchmarks, null, 2) + '\n');
await emitOrCheck('data/sources.json', JSON.stringify([...sourceMap.values()], null, 2) + '\n');
await emitOrCheck('data/models.csv', csvContent);
await emitOrCheck('assets/bundle.js', `window.HORIZON_DATA = ${JSON.stringify(bundleObj)};\n`);
await emitOrCheck('CATALOG.md', renderCatalogMD());

console.log(`${checkOnly ? 'Check passed' : 'Build completed'}: ${families.length} families, ${models.length} models, ${entrants.length} entrants, ${sources.length} sources (as of ${asOf}).`);
