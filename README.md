<p align="center"><b>English</b> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center">
  <a href="https://hyfine.github.io/frontier-models-horizon/">
    <img src="assets/mark.svg" width="76" height="76" alt="Frontier Models Horizon emblem">
  </a>
</p>

<h1 align="center">Frontier Models Horizon</h1>

<!-- AUTO:BADGES:START -->
<p align="center">
  <a href="https://github.com/hyfine/frontier-models-horizon/actions/workflows/validate.yml"><img src="https://github.com/hyfine/frontier-models-horizon/actions/workflows/validate.yml/badge.svg" alt="Validate CI"></a>
  <img src="https://img.shields.io/badge/snapshot-2026--12--15-0b7e8c?style=flat" alt="Snapshot 2026-12-15">
  <img src="https://img.shields.io/badge/milestones-288-1e40af?style=flat" alt="288 milestones">
  <img src="https://img.shields.io/badge/open_weights-137-047857?style=flat" alt="137 open-weight nodes">
  <img src="https://img.shields.io/badge/RSI-18_audited-b45309?style=flat" alt="18 RSI audits">
  <img src="https://img.shields.io/badge/license-CC_BY_4.0_%2F_MIT-475569?style=flat" alt="License CC BY 4.0 / MIT">
</p>
<!-- AUTO:BADGES:END -->

<p align="center">
  <strong>From 117M dense pretraining to 2.8T sparse MoE, gated Loop Transformers, million-token hybrid attention, and hardware-codesigned serving.</strong><br>
  <em>An evidence-grounded bilingual atlas &amp; interactive observatory of frontier LLMs (2018 – 2026-12-15).</em>
</p>

<p align="center">
  <a href="https://hyfine.github.io/frontier-models-horizon/"><strong>Open Interactive Observatory →</strong></a> ·
  <a href="CATALOG.md">Master Catalog (288 Releases)</a> ·
  <a href="docs/deepseek-v4.1-flash-1214-deep-dive.md">DeepSeek-V4.1-Flash-1214 Deep Dive</a> ·
  <a href="docs/gemini-4-post-training-interview-deep-dive.en.md">Gemini 4 Post-Training Interview Report</a> ·
  <a href="docs/architecture-deep-dive.en.md">Architecture Deep Dive</a> ·
  <a href="docs/trends-2026.en.md">2026–2027 Trends</a> ·
  <a href="#autonomous-daily-updates--refactoring-ai-skill">AI Auto-Update Skill</a>
</p>

[![Six Architectural Pillars of the 2026 Frontier: asymmetric MoE CED, hybrid linear+sparse attention, gated Loop Transformer depth, Engram + MFlashKV offload, multi-domain RL to MOPD distillation, and disaggregated silicon.](assets/hero-frontier-flow.svg)](https://hyfine.github.io/frontier-models-horizon/#architectures)

> **Read the six panels as orthogonal engineering levers, not one monolithic stack:** **M1** splits active compute between prefill and decode, **M2** replaces quadratic attention at 1M context, **M3** trades recurrent passes for depth without doubling weights, **M4** moves static knowledge and cold KV out of HBM, **M5** merges dozens of verifiable RL specialists via MOPD, and **M6** co-designs models with SRAM/Ascend accelerators. [Explore interactively →](https://hyfine.github.io/frontier-models-horizon/#architectures)

---

## Why This Repository Exists

Tracking frontier LLMs in late 2026 is distorted by four recurring traps: **API list prices** hide 6× output-verbosity differences; **"open weights"** conflates MIT/Apache-2.0 with MaaS-restricted or promised-but-unreleased models; **parameter counts** mix active backbone FLOPs with 300B+ static n-gram/Engram tables; and **agent harness edits** get marketed as recursive weight self-training.

**Frontier Models Horizon** indexes **13 core frontier lineages** (`288` verified release milestones from GPT-1 in June 2018 through DeepSeek-V4.1-Flash-1214 on December 14, 2026), **3 late-2026 emerging frontier entrants** (Amazon Ergo 1.0, StepFun Step 5, and Thinking Machines Inkling 2), **18 audited RSI systems**, and **365 primary-source references** — driven by one machine-validated data catalog powering static Markdown, deterministic SVGs, and a zero-dependency bilingual web observatory.

> **Featured Deep Dives:**
> - [**DeepSeek-V4.1-Flash-1214 Deep Dive (`docs/deepseek-v4.1-flash-1214-deep-dive.md`)**](docs/deepseek-v4.1-flash-1214-deep-dive.md) — NVIDIA + Ascend 950DT joint training, parallel tool calling, CUA (`OSWorld 83.3*`), 3-version comparison, **40-layer weight analysis across 2,294 tensors**, RSI flywheel, domestic silicon, Systemic Risk Policy, and global impact on NVIDIA/AMD & OpenAI/Anthropic.
> - [**Gemini 4 Post-Training Interview Deep Dive (`EN`)**](docs/gemini-4-post-training-interview-deep-dive.en.md) ([`中文版`](docs/gemini-4-post-training-interview-deep-dive.md)) — Technical breakdown of the Latent Space interview with Google DeepMind VP of Post-Training **Melvin Johnson** & Head of DX **Omar Sanseviero** (Frontier Code mergeability, RL graders & Kaggle benchmarks, 100K+ Antigravity dogfooding, TPU/Gemma PLE co-design, sandbox hardening, and Gemini Decisions API + calibration).

---

## Frontier Pulse · November 15 – December 15, 2026

<!-- AUTO:PULSE:START -->
| Date | Lineage | Milestone | Verified Specs &amp; Why It Matters |
|---|---|---|---|
| **2026-12-14** | **DeepSeek** | [**DeepSeek-V4.1-Flash-1214**](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) | MIT 552B (+196B Engram) / 8B-16B CED update jointly trained on NVIDIA GPUs + Huawei Ascend 950DT. Cuts DeepSWE E2E wall-clock time 70%, jumps to 61.1 on Terminal-Bench 4.1 (+21.9), 46.5 on TB Science (+35.2), 13.1 on SWE-sweep, 83.3* on OSWorld V2.1, and 3.57× Ascend kernel speedup. |
| **2026-12-11** | **OpenAI** | [**GPT-6.3 Astra**](https://openai.com/index/introducing-gpt-6-3-astra/) | Replaces GPT-6.2 Astra at the same $8/$40 rate while adding native audio+video input and 24-hour Persistent autonomous reasoning (78.5% on open math research). Hits 64.0 on AA v5.0.2 at $6.13/task & 12.5 min (4.3× cheaper per task than Fable 5.2). |
| **2026-12-05** | **Tencent Hy** | [**Tencent Hy4 Final Weights Live on HF Under Tencent Hy License 1.0**](https://huggingface.co/tencent/Hy4) | Final Hy4, Hy4-FP8, and Hy4 base weights (770B/49B + 3.3B 5-layer DFly2, 1M ctx) are live on Hugging Face under Tencent Hy License 1.0—Apache-2.0 derived, but requiring a separate license for MaaS >$50M revenue or >100M MAU (internal use exempt). |
| **2026-12-04** | **Qwen** | [**Qwen4-35B-A3B**](https://huggingface.co/Qwen/Qwen4-35B-A3B) | 35B/3B active multimodal MoE (+20B Per-Layer N-gram Embedding + 2B MTP; 56.8B stored), 1M native context, 40 layers = 10×(3 Gated DeltaNet + 1 QSA). Scores 25.0 on AA v5 at $0.55/task (#1 open-weight <150B); API $0.06/$0.36. |
| **2026-12-03** | **MiniMax** | [**MiniMax M4**](https://github.com/MiniMax-AI/MiniMax-M4) | 2.74T/66B active MoE (68×384 + 631M ViT), 1M ctx, MSA2 + MFlashKV SSD offload, 28-domain RL→MOPD, 1,589 tok/s/chip on Ascend 950DT. Newly verified on AA v5.0.2 at 46.7 ($1.74/task, <1/2 Kimi K3.1 cost); weights still pending safety review. |
| **2026-12-02** | **Google** | [**Gemini 4 Live**](https://aistudio.google.com/docs/changelog?hl=en) | Unifies sub-second conversational voice (>3× faster Time to First Audio vs 3.8 Live) with configurable LOW/MEDIUM/HIGH background thinking and asynchronous tool execution on one Live API endpoint. |
| **2026-12-01** | **Amazon ★** | [**Amazon Ergo 1.0**](https://www.aboutamazon.com/amazon-ergo) | 1.1T total / 55B active MoE with 1M context and Hugging Face open weights. Hits AA v5.0.2 score 38.0 at $1.65/task (#1 US open-weight). Runs >400 tok/s on Trainium3 and 2,200 tok/s on disaggregated SRAM Trainium3SR. |
| **2026-11-30** | **StepFun ★** | [**Step 5**](https://www.openlux.ai/ai-news/397) | 600B total / 27B active native image+video MoE at $1.00/$2.70 per 1M tokens. Scores 40.4 on AA v5.0.2 while running 4.3× faster per task than Kimi K3.1 Pro (109 tok/s). Open weights promised. |
| **2026-11-23** | **GLM / Z.ai** | [**GLM-5.4 Loop Flagship Jumps +9.7 pts on AA v5.0.2 (41.7, 11.9% Hallucination)**](https://z.ai/blog/glm-5.4) | First production Loop Transformer flagship (28 layers × 2 passes + write gates + cross-loop KV, API GA Dec 2). Verified AA v5.0.2 score 41.7 ($5.08/task, 13.2 min) with 11.9% hallucination rate (#3 lowest on AA); weights planned. |
| **2026-11-20** | **Thinking Machines ★** | [**Inkling 2 Small (594B/17B) & Mini (26.4B 3-Pass Looped MoE) Open-Sourced**](https://huggingface.co/thinkingmachines/Inkling-2-Small) | Following Nov 12 Apache-2.0 Inkling 2 Small (594B/17B, 1M ctx, AA 31.0 at $1.18/task, NVFP4 ~394GB), Thinking Machines shipped Inkling 2 Mini (26.4B/3.4B, middle 12 layers looped 3× → 48 passes in ~20GB, AA 20.0). |
<!-- AUTO:PULSE:END -->

---

## Choose Your Reading Route

| Time | Path | What You Will Take Away |
|---|---|---|
| **3 min** | [Decision Compass](https://hyfine.github.io/frontier-models-horizon/#overview) → [AA v5.0.2 Pareto](https://hyfine.github.io/frontier-models-horizon/#benchmarks) | Pick the right model tier for quality, `$/task`, open licensing, or multimodal latency—and see why token price misleads. |
| **15 min** | [Timeline Replay](https://hyfine.github.io/frontier-models-horizon/#swimlanes) → [Family Tree](#evolutionary-family-tree-20182026) → [Architecture Blueprints](#inside-four-landmark-2026-architectures--lifecycle-flow) | Trace how 13 lineages evolved from dense Transformers to 2.8T MoE, KDA+DSA hybrids, Engram/PLE tables, and Loop Transformers. |
| **45 min** | [Architecture Deep Dive](docs/architecture-deep-dive.en.md) · [2026–2027 Trends](docs/trends-2026.en.md) · [Master Catalog](CATALOG.md) · [Glossary](docs/glossary.en.md) | Audit all 287 verified milestones, 18 RSI systems, primary-source links, and 6 falsifiable 2027 engineering calls. |

---

## Evolutionary Family Tree (2018–2026)

[![Evolutionary Family Tree of Frontier LLMs branching from 2018-2022 dense foundations into four strategic 2026 tracks.](assets/family-tree.svg)](https://hyfine.github.io/frontier-models-horizon/#family-tree)

Edges represent **within-lineage evolution**, not cross-vendor weight inheritance. Explore individual lab dossiers, evolution theses, and deployment cautions in the [Lineage Explorer →](https://hyfine.github.io/frontier-models-horizon/#family-tree)

---

## Cross-Family Synchronized Release Swimlanes (2023–2026)

[![Cross-Family Synchronized Release Swimlanes on a true calendar scale from 2023 through December 4, 2026.](assets/swimlanes-2023-2026.svg)](https://hyfine.github.io/frontier-models-horizon/#swimlanes)

Solid dots mark day-verified releases; hollow dots with dashed bars preserve month/year precision without fabricating dates. In the [Interactive Observatory](https://hyfine.github.io/frontier-models-horizon/#swimlanes), press **▶ Replay** to watch 2018–2026 milestones illuminate chronologically, filter by **Open Weights / 1M+ Context / MoE-Hybrid-Loop**, and click any node for primary sources.

---

## Inside Four Landmark 2026 Architectures &amp; Lifecycle Flow

[![Side-by-side architectural blueprints of DeepSeek-V4.1-Flash, GLM-5.4 Loop Transformer, Kimi K3.1 Pro, and MiniMax M4.](assets/architecture-anatomy.svg)](https://hyfine.github.io/frontier-models-horizon/#architectures)

[![Animated end-to-end flowchart of 2026 frontier model pretraining, 1M mid-training, verifiable RL and MOPD, disaggregated serving, and immutable verification gate.](assets/inference-flow.svg)](https://hyfine.github.io/frontier-models-horizon/#architectures)

Read the full mathematical &amp; systems breakdown in [docs/architecture-deep-dive.en.md](docs/architecture-deep-dive.en.md) ([中文架构精讲](docs/architecture-deep-dive.zh-CN.md)).

---

## Time Trajectory &amp; AA v5.0.2 Cost-per-Task Pareto Frontier

[![Dual-panel scaling trajectory (2018-2026) and Artificial Analysis Intelligence Index v5.0.2 Intelligence versus Cost per Task Pareto frontier as of December 14, 2026.](assets/trajectory-frontier.svg)](https://hyfine.github.io/frontier-models-horizon/#benchmarks)

<!-- AUTO:BENCHMARKS:START -->
| Lineage | Evaluated Configuration (AA v5.0.2, 2026-12-15) | Score | $/Task | Min/Task ↓ | API $/1M (In/Out) | Open Weights |
|---|---|---:|---:|---:|---|---|
| **Anthropic** | Claude Fable 5.2 (Max, Default Fallback) | **64.8** | $26.54 | 40.9 | `$8 / $40` | Closed / Pending |
| **OpenAI** | GPT-6.3 Astra (Max) | **64.0** | $6.13 | 12.5 | `$8 / $40` | Closed / Pending |
| **OpenAI (Ref)** | GPT-6.2 Astra (Max) | **62.2** | $4.00 | 11.5 | `$8 / $40` | Closed / Pending |
| **Google** | Gemini 4 Neon (Xhigh) | **61.5** | $6.44 | 13.9 | `$3 / $15` | Closed / Pending |
| **OpenAI (Ref)** | GPT-6.2 Sol (Max) | **57.3** | $1.86 | 7.9 | `$2 / $10` | Closed / Pending |
| **Meta** | Muse Wonder Full (Max) | **50.0** | N/A | N/A | API / Preview | Closed / Pending |
| **MiniMax** | MiniMax M4 (Max) | **46.7** | $1.74 | 31.9 | `$0.8 / $3.1` | Closed / Pending |
| **Moonshot / Kimi** | Kimi K3.1 Pro | **46.6** | $3.68 | 34.6 | `$2 / $10` | **Open** |
| **Qwen** | Qwen4-Max | **43.0** | $3.27 | 32.1 | `$1.5 / $4.5` | Closed / Pending |
| **GLM / Z.ai** | GLM-5.4 (Max) | **41.7** | $5.08 | 13.2 | `$1.4 / $4.4` | Closed / Pending |
| **StepFun ★** | Step 5 (Dec 1) | **40.4** | $2.53 | 8.1 | `$1 / $2.7` | Closed / Pending |
| **Amazon ★** | Amazon Ergo 1.0 (Dec 1) | **38.0** | $1.65 | 14.2 | `$1 / $3` | **Open** |
| **xAI / Grok** | Grok 4.7 (Xhigh) | **35.0** | $7.77 | 24.8 | API / Preview | Closed / Pending |
| **Tencent Hunyuan** | Tencent Hy4 | **34.6** | $1.03 | 13.6 | `$0.9 / $2.7` | **Open** |
| **DeepSeek** | DeepSeek-V4.1-Flash-1017 (Max) | **33.0** | $0.60 | 13.0 | `$0.15 / $0.6` | **Open** |
| **Thinking Machines ★** | Inkling 2 Small | **31.0** | $1.18 | 19.3 | `$0.3 / $1` | **Open** |
| **Xiaomi MiMo** | MiMo-V2.6-Pro | **30.0** | $0.26 | 37.8 | `$0.435 / $0.87` | **Open** |
| **Mistral AI** | Mistral Large 4 (High) | **26.0** | $2.06 | 18.0 | `$0.7 / $2.1` | **Open** |
| **Qwen (Ref)** | Qwen4-35B-A3B (Xhigh) | **25.0** | $0.55 | N/A | `$0.06 / $0.36` | **Open** |
<!-- AUTO:BENCHMARKS:END -->

> **Key insight:** **Claude Fable 5.2**, **GPT-6.3 Astra**, and **GPT-6.2 Astra** carry the exact same `$8/$40` list price, yet on AA v5.0.2 GPT-6.3 Astra scores **64.0 for `$6.13/task`** (and GPT-6.2 Astra `62.2` for `$4.00/task`) versus Fable 5.2’s **`$26.54/task`** (`275M` output tokens). Likewise, **MiniMax M4** scores **46.7 for `$1.74/task`** — less than half Kimi K3.1 Pro’s `$3.68/task`. Always budget by **cost per solved task**, not token rate.

---

## Special Track · RSI &amp; Automated Model R&amp;D

[![Animated RSI Verification Boundary separating Weight Post-Training, Automated Model R&D, and Frozen-Base Harness Evolution.](assets/rsi-triad.svg)](https://hyfine.github.io/frontier-models-horizon/#rsi)

Agentic tool use and harness iteration are **not** recursive weight training. We audit **18 recent RSI systems**—separating weight post-training (`Frontis-MA1`, `RSI-Env`, `DCE+SRCL`, `Evo²`, `R²Orch`), automated model R&amp;D (`Recursive Flint`, `GAIR 801-30B-A3B`, `CoworkOS`, `RSI-Dojo`), and frozen-base harness/infra evolution (`InfraRSI`, `Dream-RSI`, `NVIDIA SoL-Pi`, `AReaL-RSI`, `SwarmRSI`, `RSIHub`, `Aspire`, `CogRSI`, `Causality-Driven RSI`). [Explore all 18 audits →](https://hyfine.github.io/frontier-models-horizon/#rsi)

---

## Autonomous Daily Updates &amp; Refactoring (AI Skill)

This repository ships with a dedicated, reusable AI agent skill — **[`frontier-horizon-update`](.github/skills/frontier-horizon-update/SKILL.md)** (plus schema &amp; audit rules in [`references/update-checklist.md`](.github/skills/frontier-horizon-update/references/update-checklist.md)) — enabling AI coding assistants to autonomously research new releases/papers, apply evidence-grounded bilingual updates, audit &amp; refactor the repo, rebuild all generated artifacts, and verify every invariant.

### 1. Where the Skill Lives &amp; Optional Global Install

- **In-repository (automatic in GitHub Copilot / VS Code / workspace agents):** `.github/skills/frontier-horizon-update/SKILL.md`
- **Install globally for Copilot CLI / Claude Code (one-time copy):**

```bash
# GitHub Copilot CLI / VS Code user skills
mkdir -p ~/.copilot/skills
cp -r .github/skills/frontier-horizon-update ~/.copilot/skills/

# Claude Code (optional)
mkdir -p ~/.claude/skills
cp -r .github/skills/frontier-horizon-update ~/.claude/skills/
```

### 2. How to Invoke It

Open this repository in your AI assistant and use either the slash command or a natural-language prompt:

| Goal | Example Prompt |
|---|---|
| **Full Daily Update + Refactor** | `/frontier-horizon-update` — or: *"Use the frontier-horizon-update skill to search for the latest frontier LLM releases, AA leaderboard updates, and RSI papers since `asOf`, update all bilingual data/docs, audit &amp; refactor if needed, and run full verification."* |
| **Benchmarks &amp; Pulse Refresh** | *"Run `frontier-horizon-update` in benchmark-refresh mode: update AA Intelligence Index scores, costs, and open-weight license statuses only, then rebuild and validate."* |
| **Repo Refactor &amp; Quality Audit** | *"Run the refactor &amp; health-audit phase of `frontier-horizon-update`: inspect SVG/web/build code for bugs or drift, run `npm run audit:urls`, and fix any issues."* |

### 3. Built-in Epistemic Guardrails &amp; Verification Gate

Every autonomous run enforces: primary sources only (`https://`), honest date precision (`YYYY-MM` when day is unverified), zero rumor parameters, strict separation of promised vs. live open weights and OSI vs. custom licenses, zero shell-expanded price corruption, bilingual EN/中文 parity, a clean pass of `npm run build && npm run check && npm test && npm run audit:health`, and an automatic `git commit` + `git push` to publish the verified snapshot.

---

## Repository Structure &amp; Local Reproduction

```text
frontier-models-horizon/
├── index.html                           # Offline-first bilingual Interactive Observatory (EN + 中文)
├── README.md / README.zh-CN.md          # Auto-synced EN & 中文 homepages + AI Skill guide
├── CATALOG.md                           # Generated master catalog (287 releases + 363 sources)
├── CHANGELOG.md / EVIDENCE.md           # Dated release log & epistemic verification rules
├── package.json                         # Zero-dependency Node 20+ scripts (build/check/test/audit)
├── .github/
│   ├── skills/frontier-horizon-update/  # Reusable AI Skill (SKILL.md + update-checklist.md)
│   ├── workflows/validate.yml           # CI: deterministic build check, tests, health & syntax
│   └── ISSUE_TEMPLATE/                  # Structured model-release & data-correction templates
├── data/
│   ├── catalog.mjs                      # Single source of truth: 13 lineages, 3 entrants, AA v5.0.2
│   ├── insights.mjs                     # Bilingual pulse, mechanisms, blueprints, trends, 18 RSI, glossary
│   ├── models-seed.json                 # Normalized bilingual dataset of all 287 verified milestones
│   └── models.json / .csv / benchmarks.json / sources.json
├── assets/                              # 8 deterministic SVGs + app.js + style.css + bundle.js
├── docs/                                # Bilingual deep dives (architecture, trends, auto-synced glossary)
├── scripts/
│   ├── build.mjs                        # Validates data, builds/checks SVGs, exports, CATALOG & READMEs
│   ├── render-svgs.mjs                  # Pure-Node deterministic SVG generator (zero dependencies)
│   └── audit-health.mjs                 # Checks unused aliases, link integrity, metadata & live URLs
└── tests/
    └── horizon.test.mjs                 # Built-in node:test regression & determinism test suite
```

Open `index.html` directly in any browser (zero CDN, zero server required), or regenerate &amp; validate all artifacts with Node.js 20+:

```bash
npm run build         # Rebuild all 8 SVGs, JSON/CSV, bundle.js, CATALOG.md, glossary & README tables
npm run check         # Verify full reproducibility (including SVGs & README sync) and schema rules
npm test              # Run built-in node:test verification suite
npm run audit:health  # Audit relative doc links, metadata version alignment & alias hygiene
npm run audit:urls    # Optional: live HTTP HEAD probe of recent primary-source URLs
```

---

## Scope, Citation &amp; Licensing

- **Evidence &amp; Inclusion Rules:** [EVIDENCE.md](EVIDENCE.md) · **Changelog:** [CHANGELOG.md](CHANGELOG.md) · **Contribute:** [CONTRIBUTING.md](CONTRIBUTING.md) · **Cite:** [CITATION.cff](CITATION.cff)
- **License:** Original text, taxonomy, and SVG diagrams under **CC BY 4.0**; code and build tooling under **MIT** ([LICENSE](LICENSE)). Linked third-party model weights and papers retain their respective vendor licenses.
