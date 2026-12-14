# 2026–2027 Frontier Model Trends & Falsifiable Calls

<p align="center"><b>English</b> · <a href="trends-2026.zh-CN.md">简体中文</a> · <a href="../README.md">← Back to Overview</a></p>

![Time Trajectory and Dec 2026 AA v5.0.1 Pareto Frontier](../assets/trajectory-frontier.svg)

## Six Structural Shifts Observed Through December 14, 2026

### 1. Cost-per-Task Replaces Price-per-Token
List token prices are now deeply misleading for agentic workloads. **Claude Fable 5.2**, **GPT-6.3 Astra**, and **GPT-6.2 Astra** all charge `$8 / $40` per million input/output tokens, yet on **AA Intelligence Index v5.0.2** (Dec 14, 2026), GPT-6.3 Astra scores **64.0** for **`$6.13/task`** (`44.6k` output tokens/task) and GPT-6.2 Astra scores `62.2` for **`$4.00/task`**, while Fable 5.2 costs **`$26.54/task`** (`275M` total output tokens). Similarly, **MiniMax M4** reaches **46.7** for **`$1.74/task`** — less than half Kimi K3.1 Pro's `$3.68/task`. Prompt-cache read discounts (up to 95% on Neon at `$0.15/M`, `$0.20/M` on Fable 5.2, `$0.05/M` on MiniMax M4) and output conciseness now govern real production spend.

> **Falsifiable Call #1:** By Q2 2027, primary evaluation leaderboards will headline Pareto frontiers over `($/solved task, wall-clock minutes)` rather than unbudgeted accuracy alone.

### 2. Three-Way Architectural Convergence: 2.5T+ MoE, Hybrid Attention, and Loop Depth
Monolithic dense frontier pretraining has effectively ended. Open-weight flagships converged on `1T–2.8T` sparse MoE (`2%–5%` active), `70%–85%` linear/SWA layers interleaved with sparse global retrieval (`KDA+DSA`, `DeltaNet+QSA`, `MSA2`), parametric `Engram/PLE` memory tables, and production Loop Transformers—now validated at both flagship scale (**GLM-5.4**: `28L × 2 passes`, jumping `+9.7` AA pts to `41.7`) and edge scale (**Thinking Machines Inkling 2 Mini**: `26.4B/3.4B`, middle `12L × 3 passes` in `~20GB` Apache-2.0).

> **Falsifiable Call #2:** At least two additional `>500B` frontier releases in 2027 will adopt recurrent depth looping or cross-loop KV reuse.

### 3. Open Weights Close the Capability Gap While Fragmenting on Licensing
**Kimi K3.1 Pro (`46.6`)**, **Amazon Ergo 1.0 (`38.0`)**, **Tencent Hy4 (`34.6`)**, **DeepSeek-V4.1-Flash (`33.0`, `$0.60/task`)**, **Inkling 2 Small (`31.0`, Apache-2.0)**, and **Qwen4-35B-A3B (`25.0`, Apache-2.0 `#1 <150B`)** prove self-hosted open weights cover every cluster and workstation tier. Yet licensing is fracturing fast: final **Tencent Hy4** weights shifted from preview Apache-2.0 to **Tencent Hy License 1.0** (requiring a separate license for MaaS `>$50M` revenue or `>100M` MAU), joining MaaS-restricted **Mistral Large 4**, custom **Kimi K3.1 / Muse Spark Open**, and delayed *"weights to follow"* launches (**MiniMax M4**, **GLM-5.4**, **Step 5**).

> **Falsifiable Call #3:** Among `>1T` open-weight releases in 2027, MaaS-restricted custom licenses will outnumber pure MIT/Apache-2.0 releases.

### 4. Non-NVIDIA Hardware Co-Design Reaches Frontier Scale
Within 48 hours in early December 2026, **Amazon Ergo** delivered `>400 tok/s` on AWS Trainium3 and `2,200 tok/s` on SRAM-assisted **Trainium3SR**, while **MiniMax M4** demonstrated `1,589 tok/s/chip` on **Huawei Ascend 950DT** via `MSA2 + MFlashKV`. Architecture choices (active ratio, KV offloading, speculative drafters) are now explicitly co-designed around non-NVIDIA memory hierarchies.

> **Falsifiable Call #4:** Prefill/decode hardware disaggregation (HBM prefill + SRAM/high-bandwidth decode) will reduce frontier interactive latency by `>3×` across major clouds in 2027.

### 5. Planner–Executor Tiering, 24h Persistent Mode & Real-Time Async Thinking
Every major lab now ships a paired stack: `Fable 5.2 / Opus 5.5 + Haiku 5.5`; `GPT-6.3 Astra (24h Persistent + Audio/Video) + GPT-6.2 Sol + Luna`; `Gemini 4 Neon + Hydrogen + Live`; `Meta Wonder + Ember ($0.10/$0.50)`; `Tencent Hy4 + Hy4 flash ($0.07/$0.28)`. Production agents split sub-second voice/tool loops from multi-hour persistent research.

> **Falsifiable Call #5:** Multi-model planner+executor harnesses will outperform single-flagship loops on cost-adjusted SWE and enterprise automation benchmarks by `>40%`.

### 6. RSI Reality Check: Automated R&D Works; Unbounded Self-Training Remains Unproven
![RSI Verification Boundary](../assets/rsi-triad.svg)

Automated R&D loops (`Recursive Flint`, `GAIR 801-30B-A3B`, `CoworkOS`, `RSI-Dojo`, `InfraRSI` with `1.83×` training speedup, and `RSI-Env` demonstrating `H0/M0 → H1/M1` continuation) measurably accelerate infra, recipes, and post-training. However, **Seed/TokenWave’s Aspire** (`1/30` retained held-out gains), **CogRSI**, and **Causality-Driven RSI** (showing naive reward reuse doubles false positives to `11%`) confirm that immutable, statistically sound external verifiers remain mandatory.

> **Falsifiable Call #6:** Credible 2027 RSI papers will be evaluated strictly by separated ablations: `(fixed harness, new weights θ)` vs `(frozen weights θ, new harness H)` vs `(extra search compute)`.
