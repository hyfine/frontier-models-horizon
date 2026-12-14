import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { asOf, families, models, entrants, benchmarks, sources, resolveSource } from '../data/catalog.mjs';
import { latestPulse, rsiData, recommendations, glossary } from '../data/insights.mjs';
import { validateData, validateSvgContent, runBuild } from '../scripts/build.mjs';
import { buildAllSVGs } from '../scripts/render-svgs.mjs';

test('data validation passes with zero schema, date, CJK-leak, or price-corruption errors', () => {
  assert.doesNotThrow(() => validateData());
});

test('resolveSource handles aliases, prefixes, and rejects unknown prefixes', () => {
  const alias = resolveSource('aa-board');
  assert.equal(alias.url, 'https://artificialanalysis.ai/leaderboards/models');
  const hf = resolveSource('hf:Qwen/Qwen4-35B-A3B');
  assert.equal(hf.url, 'https://huggingface.co/Qwen/Qwen4-35B-A3B');
  assert.equal(hf.kind, 'Model Card');
  assert.throws(() => resolveSource('unknown:foo/bar'), /Unknown source/);
});

test('catalog counts, bilingual parity, and chronological invariants hold', () => {
  assert.ok(families.length >= 13);
  assert.ok(models.length >= 287);
  assert.ok(entrants.length >= 3);
  assert.ok(rsiData.entries.length >= 18);
  assert.ok(recommendations.length >= 5);
  assert.ok(glossary.length >= 20);
  assert.equal(benchmarks.asOf, asOf);
  assert.equal(rsiData.asOf, asOf);
  for (let i = 1; i < latestPulse.length; i++) {
    assert.ok(latestPulse[i].date <= latestPulse[i - 1].date, 'latestPulse must be newest-first');
  }
  assert.ok(sources.every(s => s.url.startsWith('https://')));
});

test('all 8 generated SVGs are well-formed and free of NaN/undefined', () => {
  const svgs = buildAllSVGs();
  assert.equal(svgs.length, 8);
  for (const [name, content] of svgs) {
    assert.doesNotThrow(() => validateSvgContent(name, content));
    assert.ok(content.length > 400, `${name} unexpectedly short`);
  }
});

test('build --check passes deterministically against committed artifacts', async () => {
  const summary = await runBuild({ checkOnly: true });
  assert.equal(summary.asOf, asOf);
  assert.equal(summary.models, models.length);
  const bundleText = await readFile(new URL('../assets/bundle.js', import.meta.url), 'utf8');
  assert.ok(bundleText.startsWith('window.HORIZON_DATA = '));
});
