<p align="center"><b>English</b> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center">
  <a href="https://hyfine.github.io/frontier-models-horizon/">
    <img src="assets/mark.svg" width="76" height="76" alt="Frontier Models Horizon emblem">
  </a>
</p>

<h1 align="center">Frontier Models Horizon</h1>

<p align="center">
  <strong>From 117M dense pretraining to 2.8T sparse MoE, gated Loop Transformers, million-token hybrid attention, and hardware-codesigned serving.</strong><br>
  <em>An evidence-grounded bilingual atlas &amp; interactive observatory of frontier LLMs (2018 – 2026-12-04).</em>
</p>

<p align="center">
  <a href="https://hyfine.github.io/frontier-models-horizon/"><strong>Open Interactive Observatory →</strong></a> ·
  <a href="CATALOG.md">Master Catalog (285 Releases)</a> ·
  <a href="docs/architecture-deep-dive.en.md">Architecture Deep Dive</a> ·
  <a href="docs/trends-2026.en.md">2026–2027 Trends</a> ·
  <a href="EVIDENCE.md">Evidence Rules</a>
</p>

[![Six Architectural Pillars of the 2026 Frontier: asymmetric MoE CED, hybrid linear+sparse attention, gated Loop Transformer depth, Engram + MFlashKV offload, multi-domain RL to MOPD distillation, and disaggregated silicon.](assets/hero-frontier-flow.svg)](https://hyfine.github.io/frontier-models-horizon/#architectures)

> **Read the six panels as orthogonal engineering levers, not one monolithic stack:** **M1** splits active compute between prefill and decode, **M2** replaces quadratic attention at 1M context, **M3** trades recurrent passes for depth without doubling weights, **M4** moves static knowledge and cold KV out of HBM, **M5** merges dozens of verifiable RL specialists via MOPD, and **M6** co-designs models with SRAM/Ascend accelerators. [Explore interactively →](https://hyfine.github.io/frontier-models-horizon/#architectures)

---

## Why This Repository Exists

Tracking frontier LLMs in late 2026 is distorted by four recurring traps: **API list prices** hide 6× output-verbosity differences; **"open weights"** conflates MIT/Apache-2.0 with MaaS-restricted or promised-but-unreleased models; **parameter counts** mix active backbone FLOPs with 300B+ static n-gram/Engram tables; and **agent harness edits** get marketed as recursive weight self-training.

**Frontier Models Horizon** indexes **13 core frontier lineages** (`285` verified release milestones from GPT-1 in June 2018 through MiniMax M4 on December 3, 2026), **2 December 2026 emerging frontier entrants** (Amazon Ergo 1.0 & StepFun Step 5), **14 audited RSI systems**, and **353 primary-source references** — driven by one machine-validated data catalog powering both static Markdown and a zero-dependency bilingual web observatory.

---

## Frontier Pulse · November 4 – December 4, 2026

| Date | Lineage | Milestone | Verified Specs &amp; Why It Matters |
|---|---|---|---|
| **2026-12-03** | **MiniMax** | [**MiniMax M4**](https://github.com/MiniMax-AI/MiniMax-M4) | **2.74T / 66B active** native multimodal MoE (`68×384` top-4+1, `631M` ViT), `1M` ctx, **MSA2 + MFlashKV** SSD offload, 28-domain RL → MOPD, `1,589 tok/s/chip` on Ascend 950DT. API `$0.80/$3.10`; weights announced *"to follow"* (not yet counted as live open weights). |
| **2026-12-02** | **Google** | [**Gemini 4 Live**](https://aistudio.google.com/docs/changelog?hl=en) | Unifies sub-second conversational voice (`>3×` faster Time to First Audio vs 3.8 Live) with configurable `LOW/MEDIUM/HIGH` background thinking &amp; async tool use on one endpoint. |
| **2026-12-01** | **Amazon ★** | [**Amazon Ergo 1.0**](https://www.aboutamazon.com/amazon-ergo) | AWS’s **first open-weight frontier model** (`1.1T / 55B` MoE, `1M` ctx, HF weights). Scores **38** on AA v5.0.1 at `$1.65/task` (**#1 US open-weight**); `>400 tok/s` on Trainium3 and **`2,200 tok/s`** on disaggregated SRAM **Trainium3SR**. |
| **2026-11-30** | **StepFun ★** | [**Step 5**](https://www.openlux.ai/ai-news/397) | `600B / 27B` native image+video MoE at `$1.00/$2.70`. Reaches **40.4** on AA v5.0.1 in just **`8.1 min/task`** (`109 tok/s`, `4.3×` faster per task than Kimi K3.1 Pro). Open weights promised. |
| **2026-11-23** | **GLM / Z.ai** | [**GLM-5.4**](https://z.ai/blog/glm-5.4) | **First production Loop Transformer flagship** (API GA Dec 2, `$1.40/$4.40`). Loops 28 GLM-5 layers ×2 with per-token write gates, cross-loop sparse KV + local SWA, and zero-overhead index reuse (`1M` ctx, `70–200 tok/s`). |
| **2026-11-18** | **Google** | [**Gemini 4 Neon**](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) | Hits **#3 on AA v5.0.1 (`61.5`)** in `13.9 min/task`—outscoring Carbon (`60.1`) at `$3/$15` with a **95% cache discount (`$0.15`)** and unified `1M` in+out window. |
| **2026-11-17** | **OpenAI** | [**GPT-6.2 Astra &amp; Sol**](https://openai.com/index/introducing-gpt-6-2-astra-sol/) | Astra hits **#2 on AA v5.0.1 (`62.2`)** at **`$4.00/task`** &amp; `11.5 min`—same `$8/$40` list rate as Fable 5.2, but **4.2× fewer output tokens**. Sol reaches `57.3` at `$1.86/task` (`7.9 min`). |
| **2026-11-16** | **Qwen / Tencent** | [**Qwen4-Max**](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max) &amp; [**Hy4 flash**](https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/) | Qwen4-Max debuts `2.4T / 71B` + `328B` n-gram on cloud API (AA `43`, `$1.50/$4.50`). Following Nov 4 Apache-2.0 **Hy4 GA**, **Hy4 flash** (`224B/12B`, LatentMoE + `64B` Engram) slashes KV `6×` at `$0.07/$0.28`. |
| **2026-11-09** | **Anthropic / Meta** | [**Claude Fable 5.2**](https://www.anthropic.com/claude-fable-and-mythos-5-2) &amp; [**Muse Ember**](https://research.meta.ai/blog/muse-ember) | Fable 5.2 leads AA v5.0.1 at **`64.8`** (`$8/$40`, `$0.20` cache reads, flat `1M` pricing). Meta ships **Muse Ember** (`$0.10/$0.50`, `1M` ctx, `512K` out) as a high-frequency agent runner. |

---

## Choose Your Reading Route

| Time | Path | What You Will Take Away |
|---|---|---|
| **3 min** | [Decision Compass](https://hyfine.github.io/frontier-models-horizon/#overview) → [AA v5.0.1 Pareto](https://hyfine.github.io/frontier-models-horizon/#benchmarks) | Pick the right model tier for quality, `$/task`, open licensing, or multimodal latency—and see why token price misleads. |
| **15 min** | [Timeline Replay](https://hyfine.github.io/frontier-models-horizon/#swimlanes) → [Family Tree](#evolutionary-family-tree-20182026) → [Architecture Blueprints](#inside-four-landmark-2026-architectures) | Trace how 13 lineages evolved from dense Transformers to 2.8T MoE, KDA+DSA hybrids, Engram tables, and Loop Transformers. |
| **45 min** | [Architecture Deep Dive](docs/architecture-deep-dive.en.md) · [2026–2027 Trends](docs/trends-2026.en.md) · [Master Catalog](CATALOG.md) · [Glossary](docs/glossary.en.md) | Audit all 285 verified milestones, 14 RSI systems, primary-source links, and 6 falsifiable 2027 engineering calls. |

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

## Time Trajectory &amp; AA v5.0.1 Cost-per-Task Pareto Frontier

[![Dual-panel scaling trajectory (2018-2026) and Artificial Analysis Intelligence Index v5.0.1 Intelligence versus Cost per Task Pareto frontier as of December 4, 2026.](assets/trajectory-frontier.svg)](https://hyfine.github.io/frontier-models-horizon/#benchmarks)

| Lineage | Evaluated Configuration (AA v5.0.1, Dec 4 2026) | Score | $/Task | Min/Task ↓ | API $/1M (In/Out) | Open Weights |
|---|---|---:|---:|---:|---|---|
| **Anthropic** | Claude Fable 5.2 (Max, Default Fallback) | **64.8** | $26.54 | 40.9 | `$8 / $40` | Closed |
| **OpenAI** | GPT-6.2 Astra (Max) | **62.2** | **$4.00** | **11.5** | `$8 / $40` | Closed |
| **Google** | Gemini 4 Neon (Xhigh) | **61.5** | $6.44 | 13.9 | `$3 / $15` | Closed |
| **OpenAI (Ref)** | GPT-6.2 Sol (Max) | **57.3** | **$1.86** | **7.9** | `$2 / $10` | Closed |
| **Meta** | Muse Wonder Full (Max) | **50.0** | N/A | N/A | Preview | Closed |
| **Moonshot / Kimi** | **Kimi K3.1 Pro** *(Global Open #1)* | **46.6** | $3.68 | 34.6 | `$2 / $10` | Open (Custom) |
| **Qwen** | Qwen4-Max | **43.0** | $3.27 | 32.1 | `$1.50 / $4.50` | Closed (API) |
| **StepFun ★** | Step 5 *(Dec 1 Entrant)* | **40.4** | $2.53 | **8.1** | `$1.00 / $2.70` | Pending |
| **Amazon ★** | **Amazon Ergo 1.0** *(US Open #1)* | **38.0** | **$1.65** | 14.2 | `$1 / $3` | **Open (HF)** |
| **xAI / Grok** | Grok 4.7 (Xhigh) | **35.0** | $7.77 | 24.8 | API | Closed |
| **Tencent Hy** | Tencent Hy4 | **34.6** | $1.03 | 13.6 | `$0.90 / $2.70` | **Apache-2.0** |
| **DeepSeek** | DeepSeek-V4.1-Flash-1017 (Max) | **33.0** | **$0.60** | 13.0 | `$0.15 / $0.60` | **MIT** |
| **GLM / Z.ai** | GLM-5.3 (Max) *(GLM-5.4 AA pending)* | **32.0** | $5.01 | 22.1 | `$1.40 / $4.40` | Open (Custom) |
| **Xiaomi MiMo** | MiMo-V2.6-Pro | **30.0** | **$0.26** | 37.8 | `$0.435 / $0.87` | **MIT** |
| **MiniMax** | MiniMax-M3.1-Flash *(M4 AA pending)* | **29.0** | $0.49 | 15.9 | `$0.15 / $0.60` | Open (Custom) |
| **Mistral AI** | Mistral Large 4 (High) | **26.0** | $2.06 | 18.0 | `$0.70 / $2.10` | Open (MaaS lim.) |

> **Key insight:** **Claude Fable 5.2** and **GPT-6.2 Astra** carry the exact same `$8/$40` list price, yet Astra completes the AA suite using **65.8M output tokens ($4.00/task)** versus Fable 5.2’s **275M output tokens ($26.54/task)**. Always budget by **cost per solved task**, not token rate.

---

## Special Track · RSI &amp; Automated Model R&amp;D

[![Animated RSI Verification Boundary separating Weight Post-Training, Automated Model R&D, and Frozen-Base Harness Evolution.](assets/rsi-triad.svg)](https://hyfine.github.io/frontier-models-horizon/#rsi)

Agentic tool use and harness iteration are **not** recursive weight training. We audit **14 recent RSI systems**—separating weight post-training (`Frontis-MA1`, `DCE+SRCL`, `Evo²`, `R²Orch`), automated model R&amp;D (`Recursive Flint`, `GAIR 801-30B-A3B`, `CoworkOS`), and frozen-base harness evolution (`Dream-RSI`, `NVIDIA SoL-Pi`, `AReaL-RSI`, `SwarmRSI`, `RSIHub`, `Aspire`, `CogRSI`). [Explore all 14 audits →](https://hyfine.github.io/frontier-models-horizon/#rsi)

---

## Repository Structure &amp; Local Reproduction

```text
frontier-models-horizon/
├── index.html                   # Offline-first bilingual Interactive Observatory (EN default + 中文)
├── README.md / README.zh-CN.md  # English (default) & Chinese homepages
├── CATALOG.md                   # Generated master catalog (285 releases + 353 sources)
├── EVIDENCE.md                  # Epistemic rules, date precision, licensing & benchmark boundaries
├── data/
│   ├── catalog.mjs              # Single source of truth: 13 lineages, 2 entrants, AA v5.0.1
│   ├── insights.mjs             # Bilingual mechanisms, blueprints, 6 trends, 14 RSI audits, glossary
│   ├── models-seed.json         # Normalized bilingual dataset of all 285 verified milestones
│   └── models.json / .csv       # Exported machine-readable tables + benchmarks.json + sources.json
├── assets/                      # 8 bespoke animated & publication SVGs + app.js + style.css
├── docs/                        # Bilingual deep dives (architecture, 2026–2027 trends, glossary)
└── scripts/
    ├── build.mjs                # Validates data, generates SVGs, exports JSON/CSV/bundle & CATALOG.md
    └── render-svgs.mjs          # Pure-Node deterministic SVG generator (zero external dependencies)
```

Open `index.html` directly in any browser (zero CDN, zero server required), or regenerate &amp; validate all artifacts with Node.js 20+:

```bash
node scripts/build.mjs          # Rebuild all 8 SVGs, JSON/CSV exports, bundle.js & CATALOG.md
node scripts/build.mjs --check  # Verify reproducibility, schema, dates & zero translation leaks
```

---

## Scope, Citation &amp; Licensing

- **Evidence &amp; Inclusion Rules:** [EVIDENCE.md](EVIDENCE.md) · **Contribute:** [CONTRIBUTING.md](CONTRIBUTING.md) · **Cite:** [CITATION.cff](CITATION.cff)
- **License:** Original text, taxonomy, and SVG diagrams under **CC BY 4.0**; code and build tooling under **MIT** ([LICENSE](LICENSE)). Linked third-party model weights and papers retain their respective vendor licenses.
