---
name: frontier-horizon-update
description: Autonomously update and refactor the Frontier Models Horizon repository (frontier-models-horizon). Use when asked to run a daily/periodic frontier LLM update, search for the latest models/papers/repos/Artificial Analysis benchmarks since asOf, verify open-weight licenses, audit and refactor the repository, or rebuild all bilingual docs, SVGs, and interactive observatory artifacts.
---

# Frontier Models Horizon — Autonomous Update & Refactor Skill

## Overview

End-to-end maintenance workflow for **Frontier Models Horizon** (`frontier-models-horizon`): autonomously discover newly released frontier LLMs, arXiv technical reports, open-weight repositories, Artificial Analysis leaderboard updates, and RSI papers since the repo's current `asOf` snapshot; apply strictly primary-sourced bilingual (EN + 简体中文) updates; perform a global repository quality & refactoring audit; rebuild all deterministic SVGs, exports, catalog, glossary, and README tables; and pass every automated verification gate.

## When to Use

- User asks to update `frontier-models-horizon` ("日常更新", "自动更新 repo", "检索最新 paper 和 repo 更新", "update frontier models horizon", "/frontier-horizon-update").
- User asks to refresh Artificial Analysis benchmark scores, check whether previously pending open weights went live, or audit newly published RSI papers.
- User asks to review and refactor the repo's build pipeline, SVGs, interactive observatory (`index.html` / `assets/app.js`), docs, or CI checks.

## Operating Modes

1. **Full Update + Refactor (default):** Run Phases 0 through 5 end-to-end.
2. **Benchmark & License Refresh:** Focus Phase 1 on Artificial Analysis leaderboard + pending open-weight repos (e.g., MiniMax M4, GLM-5.4, Step 5), update `data/catalog.mjs` / `data/insights.mjs`, then run Phase 5.
3. **Audit & Refactor Only:** Skip web research; run Phase 4 (code, SVG, web UI, link, and schema audit) + Phase 5.

## Mandatory Epistemic Guardrails

Never violate these rules (see `EVIDENCE.md` and `references/update-checklist.md` for full schemas):

1. **Primary sources only (`https://`).** Every added or modified milestone must cite an official blog/announcement, API changelog, Hugging Face / GitHub model card, arXiv paper, or Artificial Analysis page. Never rely solely on aggregator summaries for release dates or parameter counts.
2. **Honest date precision.** Use `YYYY-MM-DD` (`datePrecision: "day"`) only when confirmed from an official launch/publication date; otherwise use `YYYY-MM` (`month`) or `YYYY` (`year`). **Never** substitute Hugging Face `createdAt` timestamps for public release dates.
3. **Never estimate proprietary parameters.** Mark undisclosed closed-model parameters and architectures as `Undisclosed` (`未公开`).
4. **Decompose auxiliary parameter tables.** Separate static lookup tables (`Engram` / `PLE n-gram`), vision encoders (`ViT`), and speculative drafters (`MTP` / `DFly2` / `DSpark`) from the language MoE backbone.
5. **Open weights ≠ OSI open source ≠ promised weights.**
   - Set `isOpen: true` **only** when downloadable checkpoints and a license file are live.
   - Explicitly distinguish permissive licenses (`MIT`, `Apache-2.0`) from MaaS/MAU-capped or custom licenses (`Tencent Hy License 1.0`, `Mistral Ecosystem Open-Weight License`, `Kimi K3.1 Pro License`, `Muse`, `Llama`).
   - Check previously pending open-weight promises on every run!
6. **Benchmark hygiene.** Record Artificial Analysis Intelligence Index version accurately (e.g., `v5.0.2`). Never subtract across major index versions (e.g., `v5.0.x` vs `v4.3.2`). Leave unmeasured cost/time as `null` (`N/A`), never `0`.
7. **RSI boundary.** Strictly classify every RSI system into `weights` (updates `θ`), `auto-rd` (automated R&D for target models `R`), or `harness` (frozen-base harness/infra/search `H`). Always state what the evidence does *not* prove (`limit` / `limitZh`).
8. **Zero shell-expansion corruption.** When editing JSON/JS via scripts, **always** use single-quoted heredocs (`node - <<'EOF'`) or the file `edit` tool so `$0`/`$4`/`$8` prices are never mangled into `/bin/bash` or empty strings.

## Workflow

### Phase 0 · Baseline Inspection

1. Check `git status`, recent `git log --oneline -n 5`, and read `asOf` from `data/catalog.mjs`.
2. Determine today's date (`YYYY-MM-DD`) and the delta window (`old asOf` → `today`).
3. Run baseline health checks:
   ```bash
   npm run check && npm run audit:health
   ```

### Phase 1 · Autonomous Web Research (`old asOf` → `today`)

Run parallel web searches across four distinct tracks (space queries cleanly if rate-limited):

1. **13 Core Lineages** — OpenAI (`GPT`/`o`/`gpt-oss`), Anthropic (`Claude`/`Fable`/`Mythos`), Google (`Gemini`/`Gemma`), Meta (`Llama`/`Muse`), DeepSeek, Qwen, GLM / Z.ai, MiniMax, Xiaomi MiMo, Tencent Hunyuan (`Hy`), Moonshot / Kimi, Mistral AI, xAI / Grok.
2. **Emerging Frontier Entrants & Pending Weights** — Check existing entrants (`Amazon Ergo`, `StepFun Step 5`, `Thinking Machines Inkling 2`), check if any pending weights (`MiniMax M4`, `GLM-5.4`, `Step 5`, etc.) dropped on Hugging Face/GitHub, and scan for new frontier entrants (`ByteDance Seed`, `NVIDIA Nemotron`, `Cohere`, `AI2 Olmo`, `Baidu ERNIE`, etc.).
3. **Artificial Analysis Leaderboard** — Query `site:artificialanalysis.ai` for the current Intelligence Index version, newly scored models, `score`, `cost` (`$/task`), `timeMinutes` (`Min/Task`), and pricing changes.
4. **RSI & Architecture Papers / Repos** — Query `site:arxiv.org` and GitHub for new Recursive Self-Improvement, automated model R&D, Loop Transformer, hybrid linear-sparse attention, or disaggregated serving papers/repos published since `old asOf`.

For every candidate discovery, verify primary URLs before accepting it into the dataset.

### Phase 2 · Bilingual Data Layer Update

Consult `references/update-checklist.md` for exact field schemas and source prefix conventions (`hf:`, `gh:`, `oa:`, `od:`, `an:`, `ar:`, `za:`, `km:`, etc.):

1. **`data/models-seed.json`**:
   - Append verified milestones (both EN and `Zh` fields), fix any license/price/status updates, and keep deterministic chronological sort (`date`, `family`, `id`).
2. **`data/catalog.mjs`**:
   - Bump `asOf` to today's date (`YYYY-MM-DD`).
   - Add reusable `sourceAliases` if needed (avoid duplicate URLs with prefix refs!).
   - Update `families` (`compare` representative ID if flagship changed, `thesis`/`evolution`/`caution`/`use`/`comparison` in EN & ZH).
   - Update `entrants` if new emerging frontier labs qualify or statuses change.
   - Update `benchmarks` (`version`, `asOf`, `sources`, `selection`/`selectionZh`, and `rows` including `note` & `noteZh`).
3. **`data/insights.mjs`**:
   - Update `pulseWindow` (`from` = 30 days before `asOf`, `through` = `asOf`) and `latestPulse` (keep newest-first, ~9 concise cards for a balanced 3×3 grid).
   - Update `mechanisms`, `blueprints`, `trends`, `recommendations`, and `glossary` (4-tuples `[en, zh, descEn, descZh]`) where frontier shifts warrant it.
   - Update `rsiData.asOf` and append verified RSI papers to `rsiData.entries`.

### Phase 3 · SVG Renderer, Docs & Metadata Alignment

1. **`scripts/render-svgs.mjs`**:
   - Update `callouts` in `renderSwimlanesSVG()` for new flagships.
   - Update `labelOffsets` in `renderTrajectoryParetoSVG()` for any new/renamed `benchmarks.rows` models, checking carefully for zero text overlap!
   - Refresh flagship callouts in `renderHeroMechanismsSVG()`, `renderArchitectureAnatomySVG()`, `renderFamilyTreeSVG()`, and `renderRSITriadSVG()` as needed.
2. **Prose & Metadata**:
   - Bump version/date in `package.json` (`YYYY.MM.DD`), `CITATION.cff` (`date-released` & `version`), `EVIDENCE.md`, `index.html` meta description, and top-level counts/prose in `README.md` / `README.zh-CN.md` (note: badges, Pulse table, and AA table inside `<!-- AUTO:* -->` markers are updated automatically by `npm run build`!).
   - Update `docs/architecture-deep-dive.{en,zh-CN}.md` and `docs/trends-2026.{en,zh-CN}.md` for major architectural or benchmark shifts (`docs/glossary.{en,zh-CN}.md` are auto-generated!).
   - Prepend a concise dated release entry to `CHANGELOG.md`.

### Phase 4 · Global Repo Audit & Surgical Refactoring

Inspect the repository as a maintainer aiming for a top-tier open-source GitHub repo. Check and fix only real issues (avoid churn):

- **Single Source of Truth:** Ensure no new hardcoded snapshot dates, counts, or duplicated tables crept into `index.html`, `assets/app.js`, or `scripts/`.
- **Web Observatory UX & Safety:** Check `assets/app.js` for null-safety on optional benchmark fields (`cost`/`timeMinutes`/`priceIn`), bilingual parity in EN and 中文 modes, SVG label collisions, keyboard/accessibility semantics, and offline zero-CDN compliance.
- **Validation & Tests:** If a new failure mode or schema rule was discovered, add a permanent check in `scripts/build.mjs` `validateData()` and a focused test in `tests/horizon.test.mjs`.
- **Hygiene:** Remove unused `sourceAliases`, verify all relative Markdown links, and keep CI (`.github/workflows/validate.yml`) aligned with all checks.

### Phase 5 · Deterministic Build, Verification, Commit & Push

Run the complete verification suite — **do not commit or push until every command passes with 0 errors**:

```bash
npm run build
npm run check
npm test
npm run audit:health
node --check scripts/build.mjs scripts/render-svgs.mjs scripts/audit-health.mjs assets/app.js assets/bundle.js
```

Optionally probe recent primary-source URLs:

```bash
npm run audit:urls
```

Review `git status` and `git diff --stat` to confirm all changes are clean, intentional, and contain no temporary files or secrets.

Then **always commit and push** the verified update to the remote repository (`origin main` or current tracked branch):

```bash
git add -A
git commit -m "chore(horizon): update snapshot to YYYY-MM-DD (brief highlight)"
git push origin HEAD
```

After pushing, verify `git status` is clean and report a clear summary of:
1. New models, entrants, AA benchmark updates, license corrections, and RSI papers added (with primary-source URLs).
2. Refactorings or bug fixes applied.
3. Verification command outcomes and the pushed commit hash.
