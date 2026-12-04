# 2026–2027 Frontier Model Trends & Falsifiable Calls

<p align="center"><b>English</b> · <a href="trends-2026.zh-CN.md">简体中文</a> · <a href="../README.md">← Back to Overview</a></p>

![Time Trajectory and Dec 2026 AA v5.0.1 Pareto Frontier](../assets/trajectory-frontier.svg)

## Six Structural Shifts Observed Through December 4, 2026

### 1. Cost-per-Task Replaces Price-per-Token
List token prices are now deeply misleading for agentic workloads. **Claude Fable 5.2** and **GPT-6.2 Astra** both charge `$8 / $40` per million input/output tokens, yet on **AA Intelligence Index v5.0.1** (Dec 4, 2026), Astra costs **`$4.00/task`** (`65.8M` output tokens) while Fable 5.2 costs **`$26.54/task`** (`275M` output tokens). Even **Gemini 4 Neon** (`$3 / $15`) costs `$6.44/task` due to longer reasoning traces (`283M` output tokens). Prompt-cache read discounts (up to 95% on Neon at `$0.15/M`, `$0.20/M` on Fable 5.2, `$0.05/M` on MiniMax M4) and output conciseness now govern real production spend.

> **Falsifiable Call #1:** By Q2 2027, primary evaluation leaderboards will headline Pareto frontiers over `($/solved task, wall-clock minutes)` rather than unbudgeted accuracy alone.

### 2. Three-Way Architectural Convergence: 2.5T+ MoE, Hybrid Attention, and Loop Depth
Monolithic dense frontier pretraining has effectively ended. Open-weight flagships converged on `1T–2.8T` sparse MoE (`2%–5%` active), `70%–85%` linear/SWA layers interleaved with sparse global retrieval (`KDA+DSA`, `DeltaNet+QSA`, `MSA2`), parametric `Engram/n-gram` memory tables, and—with **GLM-5.4**—gated recurrent depth looping (`28 layers × 2 passes`).

> **Falsifiable Call #2:** At least two additional `>500B` frontier releases in 2027 will adopt recurrent depth looping or cross-loop KV reuse.

### 3. Open Weights Close the Capability Gap While Fragmenting on Licensing
**Kimi K3.1 Pro (`46.6`)**, **Amazon Ergo 1.0 (`38`)**, **Tencent Hy4 (`34.6`)**, and **DeepSeek-V4.1-Flash (`33` at `$0.60/task`)** prove self-hosted open weights handle serious long-horizon engineering. Yet licensing is fracturing: pure MIT/Apache-2.0 (`DeepSeek`, `MiMo`, `Hy4`, `Gemma 4`, `Muse Glimmer`) now coexists with MaaS-restricted open weights (`Mistral Large 4`), custom commercial ecosystems (`Kimi K3.1`, `Muse Spark Open`), and delayed *"weights to follow"* launches (`MiniMax M4`, `Step 5`, smaller `Qwen4`).

> **Falsifiable Call #3:** Among `>1T` open-weight releases in 2027, MaaS-restricted custom licenses will outnumber pure MIT/Apache-2.0 releases.

### 4. Non-NVIDIA Hardware Co-Design Reaches Frontier Scale
Within 48 hours in early December 2026, **Amazon Ergo** delivered `>400 tok/s` on AWS Trainium3 and `2,200 tok/s` on SRAM-assisted **Trainium3SR**, while **MiniMax M4** demonstrated `1,589 tok/s/chip` on **Huawei Ascend 950DT** via `MSA2 + MFlashKV`. Architecture choices (active ratio, KV offloading, speculative drafters) are now explicitly co-designed around non-NVIDIA memory hierarchies.

> **Falsifiable Call #4:** Prefill/decode hardware disaggregation (HBM prefill + SRAM/high-bandwidth decode) will reduce frontier interactive latency by `>3×` across major clouds in 2027.

### 5. Planner–Executor Tiering & Real-Time Async Thinking Replace Single-Model Loops
Every major lab now ships a paired stack: `Fable 5.2 / Opus 5.5 + Haiku 5.5`; `GPT-6.2 Astra + Sol + Luna`; `Gemini 4 Carbon/Neon + Hydrogen + Live`; `Meta Wonder + Ember ($0.10/$0.50)`; `Tencent Hy4 + Hy4 flash ($0.07/$0.28)`. Production agents increasingly route planning to a frontier model and repetitive tool calls to a `$0.10`-class executor.

> **Falsifiable Call #5:** Multi-model planner+executor harnesses will outperform single-flagship loops on cost-adjusted SWE and enterprise automation benchmarks by `>40%`.

### 6. RSI Reality Check: Automated R&D Works; Unbounded Self-Training Remains Unproven
![RSI Verification Boundary](../assets/rsi-triad.svg)

Automated R&D loops (`Recursive Flint`, `GAIR 801-30B-A3B`, `CoworkOS`, `Frontis-MA1`) measurably accelerate recipes, kernels, and post-training. However, **Seed/TokenWave’s Aspire** (only `1/30` runs retained held-out gains) and **CogRSI** confirm that self-grading without an immutable external verifier correlates near zero with genuine capability improvement.

> **Falsifiable Call #6:** Credible 2027 RSI papers will be evaluated strictly by separated ablations: `(fixed harness, new weights θ)` vs `(frozen weights θ, new harness H)` vs `(extra search compute)`.
