import { access, readdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { asOf, sourceAliases, models, entrants, benchmarks, sources } from '../data/catalog.mjs';
import { latestPulse, rsiData } from '../data/insights.mjs';

const rootDir = fileURLToPath(new URL('../', import.meta.url));
const checkUrls = process.argv.includes('--check-urls');

const issues = [];
const warnings = [];

// 1. Check unused sourceAliases
const usedRefs = new Set([
  ...models.flatMap(m => m.sources),
  ...entrants.flatMap(e => e.sources),
  ...benchmarks.sources
]);
for (const alias of Object.keys(sourceAliases)) {
  if (!usedRefs.has(alias)) {
    warnings.push(`Unused sourceAlias: "${alias}"`);
  }
}

// 2. Check CITATION.cff date-released alignment
const citation = await readFile(resolve(rootDir, 'CITATION.cff'), 'utf8');
if (!citation.includes(`date-released: ${asOf}`)) {
  issues.push(`CITATION.cff date-released does not match asOf (${asOf})`);
}
const pkg = JSON.parse(await readFile(resolve(rootDir, 'package.json'), 'utf8'));
const expectedVersion = asOf.replaceAll('-', '.');
if (pkg.version !== expectedVersion) {
  issues.push(`package.json version (${pkg.version}) does not match asOf (${expectedVersion})`);
}

// 3. Check relative Markdown links across top-level and docs/*.md files
const mdFiles = [
  'README.md',
  'README.zh-CN.md',
  'EVIDENCE.md',
  'CONTRIBUTING.md',
  'CHANGELOG.md',
  'docs/architecture-deep-dive.en.md',
  'docs/architecture-deep-dive.zh-CN.md',
  'docs/deepseek-v4.1-flash-1214-deep-dive.md',
  'docs/gemini-4-post-training-interview-deep-dive.en.md',
  'docs/gemini-4-post-training-interview-deep-dive.md',
  'docs/trends-2026.en.md',
  'docs/trends-2026.zh-CN.md',
  'docs/glossary.en.md',
  'docs/glossary.zh-CN.md'
];

const linkRe = /!?\[[^\]]*\]\(([^)#\s]+)(?:#[^)]*)?\)/g;
for (const rel of mdFiles) {
  const full = resolve(rootDir, rel);
  let text;
  try {
    text = await readFile(full, 'utf8');
  } catch {
    issues.push(`Missing expected documentation file: ${rel}`);
    continue;
  }
  for (const m of text.matchAll(linkRe)) {
    const target = m[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const resolvedTarget = resolve(dirname(full), target);
    try {
      await access(resolvedTarget);
    } catch {
      issues.push(`Broken relative link in ${rel} -> ${target}`);
    }
  }
}

// 3.5 Verify all assets/*.svg files are well-formed XML (catch unescaped &, NaN, malformed roots)
const assetFiles = await readdir(resolve(rootDir, 'assets'));
for (const fname of assetFiles.filter(f => f.endsWith('.svg')).sort()) {
  const svg = await readFile(resolve(rootDir, 'assets', fname), 'utf8');
  const trimmed = svg.trim();
  if (!trimmed.startsWith('<svg ') || !trimmed.endsWith('</svg>')) {
    issues.push(`Malformed SVG root in assets/${fname}`);
  }
  if (/\bNaN\b|\bundefined\b/.test(trimmed)) {
    issues.push(`Found NaN/undefined in assets/${fname}`);
  }
  if (/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/.test(trimmed)) {
    issues.push(`Unescaped ampersand (&) in assets/${fname}`);
  }
}

// 4. Optional live URL check for latestPulse + recent sources (--check-urls)
if (checkUrls) {
  const urls = [...new Set([
    ...latestPulse.flatMap(p => p.urls),
    ...rsiData.entries.slice(-4).flatMap(e => e.urls)
  ])];
  console.log(`Probing ${urls.length} recent primary-source URLs...`);
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(8000) });
      if (res.status >= 400 && res.status !== 403 && res.status !== 405 && res.status !== 429) {
        warnings.push(`HTTP ${res.status} on ${url}`);
      }
    } catch (err) {
      warnings.push(`Network error on ${url}: ${err.message}`);
    }
  }
}

console.log(`Health audit (${asOf}): ${models.length} models, ${entrants.length} entrants, ${rsiData.entries.length} RSI, ${sources.length} sources.`);
if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (issues.length) {
  console.error(`Errors (${issues.length}):`);
  for (const e of issues) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('Health audit passed with 0 errors.');
