# Contributing to Frontier Models Horizon

Contributions that add verified frontier model releases, correct date precision, upgrade primary-source links, or improve bilingual clarity are warmly welcome.

## Rules for Model & Benchmark Additions

1. **Primary sources required.** Include an official announcement, API changelog, Hugging Face/GitHub model card, or arXiv report URL. Aggregator summaries alone are not sufficient for release dates or parameter counts.
2. **Keep date precision honest.** If only the release month is confirmed, enter `YYYY-MM` and set `datePrecision: "month"`. Never use a Hugging Face repo `createdAt` date as a launch date.
3. **Never estimate closed weights.** Mark undisclosed parameters and architectures as `Undisclosed` (`未公开`).
4. **Separate open-weight promises from live weights.** Only set `isOpen: true` when downloadable weights and a license file are publicly published.
5. **Maintain bilingual parity.** Update both English and Simplified Chinese fields in `data/models-seed.json`, `data/catalog.mjs`, and `data/insights.mjs`.

## Local Workflow

```bash
# 1. Edit data/models-seed.json, data/catalog.mjs, or data/insights.mjs
# 2. Rebuild generated SVGs, data exports, web bundle, CATALOG.md, glossary, and README tables
npm run build

# 3. Run automated consistency, determinism, unit tests, and health checks
npm run check
npm test
npm run audit:health
```

For autonomous AI-assisted updates, invoke the bundled skill at [`.github/skills/frontier-horizon-update/SKILL.md`](.github/skills/frontier-horizon-update/SKILL.md). Open a pull request summarizing the primary source(s) for every changed row.
