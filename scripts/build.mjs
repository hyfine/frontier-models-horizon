import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { asOf, methodology, families, models, entrants, benchmarks, sources } from '../data/catalog.mjs';
import { pulseWindow, latestPulse, mechanisms, blueprints, trends, rsiData, recommendations, glossary } from '../data/insights.mjs';
import { buildAllSVGs } from './render-svgs.mjs';

const root = new URL('../', import.meta.url);
const CORRUPT_PRICE_RE = /\/bin\/bash|(?<![\d$])\bat \.\d{2}\b|(?<![\d$])\bAPI \.\d{2}\b|\(\.\d{2}\//;

function assertValidDate(date, context) {
  if (!/^\d{4}(-\d{2})?(-\d{2})?$/.test(date) || date > asOf) {
    throw new Error(`Invalid or future date: ${date} on ${context}`);
  }
  const day = date.length === 10 ? date : date.length === 7 ? `${date}-01` : `${date}-01-01`;
  if (new Date(day).toISOString().slice(0, 10) !== day) {
    throw new Error(`Invalid calendar date: ${day} on ${context}`);
  }
}

function assertCleanText(val, context) {
  if (typeof val !== 'string' || !val.trim()) {
    throw new Error(`Missing or empty string on ${context}`);
  }
  if (CORRUPT_PRICE_RE.test(val)) {
    throw new Error(`Possible shell-expanded price corruption on ${context}: ${val}`);
  }
}

function assertHttpsUrl(url, context) {
  if (typeof url !== 'string' || !/^https:\/\/\S+$/.test(url)) {
    throw new Error(`Invalid HTTPS URL on ${context}: ${url}`);
  }
}

export function validateData() {
  const familyIds = new Set(families.map(f => f.id));
  const sourceIds = new Set(sources.map(s => s.id));
  const seenModelIds = new Set();
  const seenUrls = new Map();

  for (const s of sources) {
    assertHttpsUrl(s.url, `source ${s.id}`);
    if (seenUrls.has(s.url)) {
      throw new Error(`Duplicate source URL: ${s.url} (${seenUrls.get(s.url)} vs ${s.id})`);
    }
    seenUrls.set(s.url, s.id);
  }

  for (const m of models) {
    if (seenModelIds.has(m.id)) throw new Error(`Duplicate model id: ${m.id}`);
    seenModelIds.add(m.id);
    if (!familyIds.has(m.family)) throw new Error(`Unknown family: ${m.family} on ${m.id}`);
    assertValidDate(m.date, `model ${m.id}`);
    if (!Array.isArray(m.sources) || m.sources.length === 0) {
      throw new Error(`Model ${m.id} must cite at least one primary source`);
    }
    for (const ref of m.sources) {
      if (!sourceIds.has(ref)) throw new Error(`Missing source ref ${ref} on ${m.id}`);
    }
    for (const k of ['name', 'parameters', 'architecture', 'context', 'access', 'feature']) {
      assertCleanText(m[k], `model ${m.id}.${k}`);
      if (/[\u4e00-\u9fff]/.test(m[k])) throw new Error(`CJK leak in EN ${k} on ${m.id}: ${m[k]}`);
      assertCleanText(m[`${k}Zh`], `model ${m.id}.${k}Zh`);
    }
    if (m.evidenceNote) assertCleanText(m.evidenceNote, `model ${m.id}.evidenceNote`);
    if (m.evidenceNoteZh) assertCleanText(m.evidenceNoteZh, `model ${m.id}.evidenceNoteZh`);
  }

  for (const f of families) {
    if (!models.some(m => m.id === f.compare)) throw new Error(`Missing representative ${f.compare} for ${f.id}`);
    if (!models.some(m => m.family === f.id)) throw new Error(`Family has no models: ${f.id}`);
    for (const k of ['name', 'nameZh', 'thesis', 'thesisZh', 'use', 'useZh', 'caution', 'cautionZh']) {
      assertCleanText(f[k], `family ${f.id}.${k}`);
    }
  }

  const seenEntrantIds = new Set();
  for (const e of entrants) {
    if (seenEntrantIds.has(e.id)) throw new Error(`Duplicate entrant id: ${e.id}`);
    seenEntrantIds.add(e.id);
    assertValidDate(e.date, `entrant ${e.id}`);
    for (const ref of e.sources) {
      if (!sourceIds.has(ref)) throw new Error(`Missing source ref ${ref} on entrant ${e.id}`);
    }
    for (const k of ['vendor', 'vendorZh', 'name', 'nameZh', 'parameters', 'parametersZh', 'highlight', 'highlightZh']) {
      assertCleanText(e[k], `entrant ${e.id}.${k}`);
    }
  }

  if (benchmarks.asOf !== asOf) throw new Error(`benchmarks.asOf (${benchmarks.asOf}) !== asOf (${asOf})`);
  for (const r of benchmarks.rows) {
    if (r.score !== null && (!Number.isFinite(r.score) || r.score < 0 || r.score > 100)) {
      throw new Error(`Invalid AA score on ${r.model}: ${r.score}`);
    }
    if (r.cost !== null && (!Number.isFinite(r.cost) || r.cost < 0)) {
      throw new Error(`Invalid cost on ${r.model}: ${r.cost}`);
    }
    if (r.timeMinutes !== null && (!Number.isFinite(r.timeMinutes) || r.timeMinutes <= 0)) {
      throw new Error(`Invalid timeMinutes on ${r.model}: ${r.timeMinutes}`);
    }
    assertCleanText(r.note, `benchmark ${r.model}.note`);
    assertCleanText(r.noteZh, `benchmark ${r.model}.noteZh`);
  }

  if (pulseWindow.through !== asOf) {
    throw new Error(`pulseWindow.through (${pulseWindow.through}) !== asOf (${asOf})`);
  }
  for (let i = 0; i < latestPulse.length; i++) {
    const p = latestPulse[i];
    assertValidDate(p.date, `pulse[${i}]`);
    if (i > 0 && p.date > latestPulse[i - 1].date) {
      throw new Error(`latestPulse not sorted newest-first at index ${i}: ${p.date} > ${latestPulse[i - 1].date}`);
    }
    for (const k of ['title', 'titleZh', 'detail', 'detailZh']) {
      assertCleanText(p[k], `pulse[${i}].${k}`);
    }
    if (!Array.isArray(p.urls) || p.urls.length === 0) throw new Error(`pulse[${i}] missing urls`);
    for (const u of p.urls) assertHttpsUrl(u, `pulse[${i}]`);
  }

  if (rsiData.asOf !== asOf) throw new Error(`rsiData.asOf (${rsiData.asOf}) !== asOf (${asOf})`);
  const validRoutes = new Set(['weights', 'auto-rd', 'harness']);
  const seenRsiIds = new Set();
  for (const e of rsiData.entries) {
    if (seenRsiIds.has(e.id)) throw new Error(`Duplicate RSI id: ${e.id}`);
    seenRsiIds.add(e.id);
    if (!validRoutes.has(e.route)) throw new Error(`Invalid RSI route ${e.route} on ${e.id}`);
    assertValidDate(e.date, `rsi ${e.id}`);
    for (const k of ['name', 'type', 'typeZh', 'weights', 'weightsZh', 'method', 'methodZh', 'evidence', 'evidenceZh', 'limit', 'limitZh']) {
      assertCleanText(e[k], `rsi ${e.id}.${k}`);
    }
    if (!Array.isArray(e.urls) || e.urls.length === 0) throw new Error(`rsi ${e.id} missing urls`);
    for (const u of e.urls) assertHttpsUrl(u, `rsi ${e.id}`);
  }

  for (const r of recommendations) {
    for (const k of ['label', 'pick', 'why', 'caution']) {
      assertCleanText(r[k]?.en, `recommendation ${r.id}.${k}.en`);
      assertCleanText(r[k]?.zh, `recommendation ${r.id}.${k}.zh`);
    }
  }

  for (const [i, item] of glossary.entries()) {
    if (!Array.isArray(item) || item.length !== 4) {
      throw new Error(`Glossary entry ${i} must be a 4-tuple [en, zh, descEn, descZh]`);
    }
    item.forEach((v, idx) => assertCleanText(v, `glossary[${i}][${idx}]`));
  }
}

export function validateSvgContent(name, content) {
  const trimmed = content.trim();
  if (!trimmed.startsWith('<svg ') || !trimmed.endsWith('</svg>')) {
    throw new Error(`Malformed SVG root element in ${name}`);
  }
  if (/\bNaN\b|\bundefined\b/.test(trimmed)) {
    throw new Error(`Found NaN or undefined token in generated SVG ${name}`);
  }
}

async function emitOrCheck(relPath, content, checkOnly) {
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

function replaceAutoBlock(doc, tag, inner) {
  const start = `<!-- AUTO:${tag}:START -->`;
  const end = `<!-- AUTO:${tag}:END -->`;
  const si = doc.indexOf(start);
  const ei = doc.indexOf(end);
  if (si === -1 || ei === -1 || ei < si) return doc;
  return `${doc.slice(0, si + start.length)}\n${inner}\n${doc.slice(ei)}`;
}

function renderBadges(lang) {
  const openCount = models.filter(m => m.isOpen).length;
  const dateBadge = asOf.replaceAll('-', '--');
  const isZh = lang === 'zh';
  return [
    `<p align="center">`,
    `  <a href="https://github.com/hyfine/frontier-models-horizon/actions/workflows/validate.yml"><img src="https://github.com/hyfine/frontier-models-horizon/actions/workflows/validate.yml/badge.svg" alt="Validate CI"></a>`,
    `  <img src="https://img.shields.io/badge/snapshot-${dateBadge}-0b7e8c?style=flat" alt="Snapshot ${asOf}">`,
    `  <img src="https://img.shields.io/badge/${isZh ? '核验节点' : 'milestones'}-${models.length}-1e40af?style=flat" alt="${models.length} milestones">`,
    `  <img src="https://img.shields.io/badge/${isZh ? '开放权重' : 'open_weights'}-${openCount}-047857?style=flat" alt="${openCount} open-weight nodes">`,
    `  <img src="https://img.shields.io/badge/RSI-${rsiData.entries.length}_audited-b45309?style=flat" alt="${rsiData.entries.length} RSI audits">`,
    `  <img src="https://img.shields.io/badge/license-CC_BY_4.0_%2F_MIT-475569?style=flat" alt="License CC BY 4.0 / MIT">`,
    `</p>`
  ].join('\n');
}

function renderPulseTable(lang) {
  const isZh = lang === 'zh';
  const head = isZh
    ? `| 日期 | 系列 | 重磅节点 | 核心规格与格局意义 |\n|---|---|---|---|`
    : `| Date | Lineage | Milestone | Verified Specs &amp; Why It Matters |\n|---|---|---|---|`;
  const rows = latestPulse.map(p => {
    const title = isZh ? p.titleZh : p.title;
    const detail = isZh ? p.detailZh : p.detail;
    return `| **${p.date}** | **${mdCell(p.family)}** | [**${mdCell(title.split(':')[0].split('：')[0])}**](#) | ${mdCell(detail)} |`
      .replace('](#)', `](${p.urls[0]})`);
  });
  return [head, ...rows].join('\n');
}

function renderBenchTableMD(lang) {
  const isZh = lang === 'zh';
  const head = isZh
    ? `| 系列 | 评测配置（AA v${benchmarks.version}，${asOf}） | 分数 | 美元/任务 | 分钟/任务 ↓ | API 单价（入/出） | 开放权重 |\n|---|---|---:|---:|---:|---|---|`
    : `| Lineage | Evaluated Configuration (AA v${benchmarks.version}, ${asOf}) | Score | $/Task | Min/Task ↓ | API $/1M (In/Out) | Open Weights |\n|---|---|---:|---:|---:|---|---|`;
  const visibleRows = benchmarks.rows.filter(r => !r.model.includes('Carbon'));
  const rows = visibleRows.map(r => {
    const rate = r.priceIn !== null ? `\`$${r.priceIn} / $${r.priceOut}\`` : (isZh ? 'API / 预览' : 'API / Preview');
    const openLbl = r.open ? (isZh ? '**开放**' : '**Open**') : (isZh ? '闭源 / 待发' : 'Closed / Pending');
    const scoreStr = r.score !== null ? `**${r.score.toFixed(1)}**` : 'N/A';
    const costStr = r.cost !== null ? `$${r.cost.toFixed(2)}` : 'N/A';
    const timeStr = r.timeMinutes !== null ? r.timeMinutes.toFixed(1) : 'N/A';
    return `| **${mdCell(r.label)}** | ${mdCell(r.model)} | ${scoreStr} | ${costStr} | ${timeStr} | ${rate} | ${openLbl} |`;
  });
  return [head, ...rows].join('\n');
}

async function syncReadme(relPath, lang, checkOnly) {
  const target = new URL(relPath, root);
  let doc = await readFile(target, 'utf8');
  if (!doc.includes('<!-- AUTO:')) return;
  doc = replaceAutoBlock(doc, 'BADGES', renderBadges(lang));
  doc = replaceAutoBlock(doc, 'PULSE', renderPulseTable(lang));
  doc = replaceAutoBlock(doc, 'BENCHMARKS', renderBenchTableMD(lang));
  await emitOrCheck(relPath, doc, checkOnly);
}

function renderCatalogMD() {
  const sourceMap = new Map(sources.map((s, i) => [s.id, { ...s, code: `S${String(i + 1).padStart(3, '0')}` }]));
  const refs = list => list.map(id => {
    const s = sourceMap.get(id);
    return `[${s.code}](${s.url})`;
  }).join(' ');

  const lines = [
    `# Frontier Models Horizon — Complete Master Catalog`,
    ``,
    `> **Snapshot date:** \`${asOf}\` · **${families.length} Core Lineages** · **${models.length} Verified Release Milestones** · **${entrants.length} Late-2026 Frontier Entrants** · **${rsiData.entries.length} Audited RSI Systems**`,
    `>`,
    `> Generated automatically from [\`data/catalog.mjs\`](data/catalog.mjs) and [\`data/models-seed.json\`](data/models-seed.json). Open the [Interactive Observatory](https://hyfine.github.io/frontier-models-horizon/) for live filtering, timeline replay, and bilingual EN/中文 switching.`,
    ``,
    `## 1. AA Intelligence Index v${benchmarks.version} Snapshot (${asOf})`,
    ``,
    `| Lineage | Evaluated Configuration | AA v${benchmarks.version} | $/Task | Min/Task ↓ | API $/1M (In/Out) | Open Weights | Notes |`,
    `|---|---|---:|---:|---:|---|---|---|`,
    ...benchmarks.rows.map(r => `| ${mdCell(r.label)} | ${mdCell(r.model)} | ${r.score !== null ? r.score.toFixed(1) : 'N/A'} | ${r.cost !== null ? `$${r.cost.toFixed(2)}` : 'N/A'} | ${r.timeMinutes !== null ? r.timeMinutes.toFixed(1) : 'N/A'} | ${r.priceIn !== null ? `$${r.priceIn}/$${r.priceOut}` : 'N/A'} | ${r.open ? 'Yes' : 'No'} | ${mdCell(r.note)} |`),
    ``,
    `## 2. Emerging Late-2026 Frontier Entrants`,
    ``,
    `| Date | Vendor | Model | Parameters | Architecture | Context | Access | AA v${benchmarks.version} | Highlight |`,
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

function renderGlossaryMD(lang) {
  const isZh = lang === 'zh';
  const lines = isZh ? [
    `# 前沿大模型架构与评测术语词表`,
    ``,
    `<p align="center"><a href="glossary.en.md">English</a> · <b>简体中文</b> · <a href="../README.zh-CN.md">← 返回中文主页</a></p>`,
    ``,
    `> 由 [\`data/insights.mjs\`](../data/insights.mjs) 自动同步生成（共 ${glossary.length} 条核心术语 · 截至 \`${asOf}\`）。`,
    ``,
    `| 英文术语 | 中文译名 | 核心工程含义 |`,
    `|---|---|---|`,
    ...glossary.map(([en, zh, , descZh]) => `| **${mdCell(en)}** | ${mdCell(zh)} | ${mdCell(descZh)} |`),
    ``
  ] : [
    `# Frontier Architecture & Evaluation Glossary`,
    ``,
    `<p align="center"><b>English</b> · <a href="glossary.zh-CN.md">简体中文</a> · <a href="../README.md">← Back to Overview</a></p>`,
    ``,
    `> Generated automatically from [\`data/insights.mjs\`](../data/insights.mjs) (${glossary.length} core terms · as of \`${asOf}\`).`,
    ``,
    `| Term | Chinese | Concise Technical Definition |`,
    `|---|---|---|`,
    ...glossary.map(([en, zh, descEn]) => `| **${mdCell(en)}** | ${mdCell(zh)} | ${mdCell(descEn)} |`),
    ``
  ];
  return lines.join('\n');
}

export async function runBuild({ checkOnly = false } = {}) {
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
    recommendations,
    glossary,
    sources: [...sourceMap.values()]
  };

  const svgs = buildAllSVGs();
  for (const [name, content] of svgs) {
    validateSvgContent(name, content);
    await emitOrCheck(`assets/${name}`, content, checkOnly);
  }

  await emitOrCheck('data/models.json', JSON.stringify({ asOf, families: families.length, totalModels: models.length, models, entrants }, null, 2) + '\n', checkOnly);
  await emitOrCheck('data/benchmarks.json', JSON.stringify(benchmarks, null, 2) + '\n', checkOnly);
  await emitOrCheck('data/sources.json', JSON.stringify([...sourceMap.values()], null, 2) + '\n', checkOnly);
  await emitOrCheck('data/models.csv', csvContent, checkOnly);
  await emitOrCheck('assets/bundle.js', `window.HORIZON_DATA = ${JSON.stringify(bundleObj)};\n`, checkOnly);
  await emitOrCheck('CATALOG.md', renderCatalogMD(), checkOnly);
  await emitOrCheck('docs/glossary.en.md', renderGlossaryMD('en'), checkOnly);
  await emitOrCheck('docs/glossary.zh-CN.md', renderGlossaryMD('zh'), checkOnly);
  await syncReadme('README.md', 'en', checkOnly);
  await syncReadme('README.zh-CN.md', 'zh', checkOnly);

  return {
    asOf,
    families: families.length,
    models: models.length,
    entrants: entrants.length,
    rsi: rsiData.entries.length,
    sources: sources.length,
    svgs: svgs.length
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const checkOnly = process.argv.includes('--check');
  const summary = await runBuild({ checkOnly });
  console.log(
    `${checkOnly ? 'Check passed' : 'Build completed'}: ${summary.families} families, ${summary.models} models, ${summary.entrants} entrants, ${summary.rsi} RSI audits, ${summary.sources} sources, ${summary.svgs} SVGs (as of ${summary.asOf}).`
  );
}
