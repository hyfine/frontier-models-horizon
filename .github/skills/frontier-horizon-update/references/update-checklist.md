# Update & Refactor Checklist (Schema Reference)

Quick reference for maintaining **Frontier Models Horizon** without schema, bilingual, or SVG regressions.

## 1. Model Record Schema (`data/models-seed.json`)

Every object in `data/models-seed.json` MUST include all fields below (no CJK characters in English fields; no empty `Zh` fields):

```json
{
  "id": "kebab-case-unique-id",
  "family": "openai | anthropic | google | meta | deepseek | qwen | glm | minimax | mimo | hunyuan | kimi | mistral | xai",
  "date": "YYYY-MM-DD | YYYY-MM | YYYY",
  "datePrecision": "day | month | year",
  "name": "English Model Name",
  "nameZh": "中文或官方模型名",
  "parameters": "Total / Active (+ auxiliary tables separated) or Undisclosed",
  "parametersZh": "总参 / 激活（辅助查表分列）或 未公开",
  "architecture": "Architecture description or Undisclosed",
  "architectureZh": "架构描述或 未公开",
  "archType": "Dense | MoE | Hybrid-MoE | Loop-MoE | Undisclosed",
  "context": "Context window (e.g., 1,048,576 native)",
  "contextZh": "上下文窗口描述",
  "has1M": true,
  "access": "Access & exact license",
  "accessZh": "开放方式与精确许可",
  "isOpen": false,
  "feature": "Concise verified EN summary (escape $ safely!)",
  "featureZh": "简洁核验中文摘要",
  "evidenceNote": "Optional nuance / date split / license caveat",
  "evidenceNoteZh": "可选口径补充说明",
  "sources": ["prefix:path-or-alias"]
}
```

### Safe JSON Editing Pattern (Never Corrupt `$` Prices!)

Always use a **single-quoted** heredoc (`<<'EOF'`) when updating `data/models-seed.json` via Node:

```bash
node - <<'EOF'
const fs = require('node:fs');
const file = 'data/models-seed.json';
const models = JSON.parse(fs.readFileSync(file, 'utf8'));
// ... mutate models safely ...
models.sort((a, b) => a.date.localeCompare(b.date) || a.family.localeCompare(b.family) || a.id.localeCompare(b.id));
fs.writeFileSync(file, JSON.stringify(models, null, 2) + '\n');
EOF
```

## 2. Source Reference Prefixes (`data/catalog.mjs`)

Prefer built-in prefixes before adding a new `sourceAliases` entry:

| Prefix | Base URL | Kind |
|---|---|---|
| `hf:` | `https://huggingface.co/` | Model Card |
| `gh:` | `https://github.com/` | Official Repo |
| `ar:` | `https://arxiv.org/abs/` | Technical Report |
| `oa:` | `https://openai.com/index/` | Official Announcement |
| `od:` | `https://developers.openai.com/api/docs/models/` | Official Docs |
| `an:` | `https://www.anthropic.com/news/` | Official Announcement |
| `gg:` | `https://blog.google/` | Official Blog |
| `mr:` | `https://research.meta.ai/blog/` | Official Research |
| `qb:` | `https://qwenlm.github.io/blog/` | Official Blog |
| `qa:` | `https://qwen.ai/blog?id=` | Official Blog |
| `za:` | `https://z.ai/blog/` | Official Blog |
| `km:` | `https://www.kimi.com/en/blog/` | Official Blog |
| `mi:` | `https://mistral.ai/news/` | Official Announcement |
| `md:` | `https://docs.mistral.ai/models/` | Official Docs |
| `xa:` | `https://x.ai/news/` | Official Announcement |

Check that no alias duplicates a prefixed URL — `validateData()` rejects duplicate URLs.

## 3. Auto-Synced Files & Markers (`npm run build`)

Running `npm run build` automatically regenerates and synchronizes:
- All 8 SVGs in `assets/` (`mark.svg`, `hero-frontier-flow.svg`, `inference-flow.svg`, `architecture-anatomy.svg`, `family-tree.svg`, `swimlanes-2023-2026.svg`, `trajectory-frontier.svg`, `rsi-triad.svg`)
- `data/models.json`, `data/models.csv`, `data/benchmarks.json`, `data/sources.json`
- `assets/bundle.js`
- `CATALOG.md`
- `docs/glossary.en.md` & `docs/glossary.zh-CN.md`
- `<!-- AUTO:BADGES -->`, `<!-- AUTO:PULSE -->`, and `<!-- AUTO:BENCHMARKS -->` blocks inside `README.md` and `README.zh-CN.md`

## 4. Manually Updated Metadata Files (Check Every Release)

- `data/catalog.mjs` → `asOf`, `benchmarks.version`, `families[].compare`
- `data/insights.mjs` → `pulseWindow`, `latestPulse`, `rsiData.asOf`, `recommendations`
- `package.json` → `version` (`YYYY.MM.DD`)
- `CITATION.cff` → `date-released` & `version`
- `EVIDENCE.md` → snapshot date, counts, deferred claims
- `CHANGELOG.md` → prepend new dated section
- `README.md` / `README.zh-CN.md` → subtitle snapshot date, narrative counts & key insight callout outside `AUTO` markers
- `docs/architecture-deep-dive.{en,zh-CN}.md` & `docs/trends-2026.{en,zh-CN}.md` → only when major architectural or benchmark shifts occur

## 5. Refactor Audit Checklist

- [ ] Does `npm run check` verify all generated files including SVGs and READMEs?
- [ ] Are any benchmark rows missing `labelOffsets` in `scripts/render-svgs.mjs` (`renderTrajectoryParetoSVG`)?
- [ ] Are any `benchmarks.rows` fields `null` (`cost` / `timeMinutes` / `priceIn`) handled safely in `assets/app.js`?
- [ ] Does `npm run audit:health` report 0 errors and 0 unused `sourceAliases`?
- [ ] Are all 20+ glossary terms and benchmark notes rendered cleanly in both EN and 简体中文 modes?
- [ ] Does `index.html` stay 100% offline-first (zero external JS/CSS/font CDNs)?
