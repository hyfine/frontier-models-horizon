# Changelog

All notable dataset, architectural, and tooling updates to **Frontier Models Horizon** are documented in this file.

## [2026.12.15] — 2026-12-15

### Added
- **Gemini 4 Post-Training Interview Technical Report (EN + 中文):** Added [`docs/gemini-4-post-training-interview-deep-dive.en.md`](docs/gemini-4-post-training-interview-deep-dive.en.md) & [`docs/gemini-4-post-training-interview-deep-dive.md`](docs/gemini-4-post-training-interview-deep-dive.md) (bilingual technical breakdown of the Latent Space interview with Google DeepMind's Melvin Johnson & Omar Sanseviero, complete with YouTube video + official & full transcript links, 10 structured chapters covering Frontier Code mergeability, RL graders, Kaggle benchmarks, 100K+ Antigravity dogfooding, TPU/Gemma PLE co-design, sandbox hardening, and Gemini Decisions API + calibration).
- **Standalone Deep Dive:** Added [`docs/deepseek-v4.1-flash-1214-deep-dive.md`](docs/deepseek-v4.1-flash-1214-deep-dive.md) and data-driven weight-analysis chart [`assets/deepseek-v41-1214-weight-diff.svg`](assets/deepseek-v41-1214-weight-diff.svg) covering `DeepSeek-V4.1-Flash-1214` (NVIDIA + Huawei Ascend 950DT joint training, parallel tool calling, CUA `OSWorld V2.1 83.3*`, RSI-Infra & Ascend Kernel benchmarks), 3-version vertical comparison (`V4.1-Flash` / `1017` / `1214`), horizontal frontier comparison, exact FP32-dequantized 40-layer weight analysis (`1017` vs `1214`), plus expanded chapters on **2027 RSI trends**, **Chinese Frontier Models × Domestic Silicon (Ascend 950DT vs H200/B200/B300 & top domestic vendors)**, **DeepSeek's Dec 2026 Systemic Risk Management Policy**, and **Global Industry Impact (NVIDIA / AMD / Cloud ASICs & OpenAI / Anthropic)**.
- **Catalog Snapshot (`2026-12-15`):** Added `DeepSeek-V4.1-Flash-1214` (`2026-12-14`, MIT) as milestone #288 and updated DeepSeek lineage flagship & Frontier Pulse.

## [2026.12.14] — 2026-12-14

### Added — Frontier Releases, Entrants & Papers
- **OpenAI `GPT-6.3 Astra`** (`2026-12-11`): Native audio + video understanding, 24-hour Persistent autonomous reasoning mode, AA v5.0.2 score **64.0** at `$6.13/task` (`12.5 min`), replacing GPT-6.2 Astra as OpenAI's primary flagship.
- **Alibaba `Qwen4-35B-A3B`** (`2026-12-04`): First Apache-2.0 open-weight Qwen4 model (`35B/3B` active + `20B` PLE n-gram + `2B` MTP, `1M` native context, 3:1 Gated DeltaNet / QSA hybrid), AA score **25.0** (`#1` open-weight `<150B`).
- **Emerging Entrant — Thinking Machines Lab `Inkling 2`** (`Small 594B/17B` Apache-2.0, AA `31.0`, `$1.18/task`; `Mini 26.4B/3.4B` 3-pass Looped MoE in `~20GB`, AA `20.0`).
- **AA Intelligence Index v5.0.2 Live Scores**: Added verified runs for **MiniMax M4** (**46.7**, `$1.74/task`, `#1` Chinese model), **GLM-5.4** (**41.7**, `+9.7` over GLM-5.3, `11.9%` hallucination rate), **GPT-6.3 Astra** (`64.0`), **Inkling 2 Small** (`31.0`), and **Qwen4-35B-A3B** (`25.0`).
- **4 Audited RSI Papers (`14 → 18` systems)**: `RSI-Env` (`arXiv:2611.01736`), `InfraRSI` (`arXiv:2611.11558`), `RSI-Dojo` (`arXiv:2611.03698`), and `Causality-Driven RSI` (`arXiv:2611.39123`).
- **Autonomous AI Skill**: Added `.github/skills/frontier-horizon-update/SKILL.md` + `references/update-checklist.md` and usage documentation in `README.md` / `README.zh-CN.md`.

### Fixed — Data Quality & Epistemic Accuracy
- **Fixed 14 shell-corrupted price strings** in `data/models-seed.json` (eliminated `/bin/bash` and stripped `$` artifacts) and added permanent regression validation in `scripts/build.mjs`.
- **Corrected Tencent `Hy4` final weight license**: Updated from `Apache-2.0` (preview) to `Tencent Hy License 1.0` per `huggingface.co/tencent/Hy4` (MaaS >$50M revenue or >100M MAU requires separate license; internal use exempt).
- **Fixed null-safe Pareto hover tooltip** in `assets/app.js` for models missing cost or time measurements, plus Replay button language sync.

### Refactored — Zero-Drift Automation & Repo Engineering
- Upgraded `scripts/build.mjs` to validate & check **all 8 SVGs** in `--check` mode, auto-sync `README.md` / `README.zh-CN.md` (badges, Pulse, AA table) and `docs/glossary.{en,zh-CN}.md`, and verify bilingual completeness & URL hygiene.
- Moved `recommendations` from `assets/app.js` into `data/insights.mjs`; added full Chinese `noteZh` for benchmarks and Chinese descriptions for all 20 glossary terms; added interactive Blueprint cards and Pareto label collision avoidance in the Observatory.
- Added zero-dependency `package.json`, `tests/horizon.test.mjs` (`node:test`), `scripts/audit-health.mjs`, enhanced CI workflow, and GitHub Issue/PR templates.

## [2026.12.04] — 2026-12-04

### Added
- Initial public release of **Frontier Models Horizon**: 13 core frontier lineages (`285` verified release milestones, 2018–2026-12-04), 2 December 2026 emerging entrants (`Amazon Ergo 1.0`, `StepFun Step 5`), 14 audited RSI systems, 8 bespoke SVGs, and zero-dependency bilingual Interactive Observatory.
