# Frontier LLM Architecture Deep Dive (2018–2026)

<p align="center"><b>English</b> · <a href="architecture-deep-dive.zh-CN.md">简体中文</a> · <a href="../README.md">← Back to Overview</a></p>

![Six Architectural Pillars of the 2026 Frontier](../assets/hero-frontier-flow.svg)

## 1. The Great Transition: Why Dense Scaling Hit a Serving Wall

From **GPT-1 (117M, 2018)** through **Llama 3.1 (405B, 2024)**, scaling meant increasing dense parameter count and quadratic attention sequence length together. By 2025–2026, two walls forced a total architectural redesign:

1. **The 1M-Token KV Cache Wall:** At 1,048,576 tokens, standard multi-head attention KV caches explode into hundreds of gigabytes per user, starving batch size and making interactive agents economically unviable.
2. **The Prefill vs. Decode Asymmetry:** Long-horizon coding and document agents read 200K–800K input tokens (compute-bound prefill) while generating 2K–50K reasoning/code tokens (memory-bandwidth-bound decode). Running identical dense weights across both phases wastes massive FLOPs and HBM bandwidth.

## 2. Six Convergent Mechanisms Defining 2026 Models

### M1. Ultra-Sparse MoE & Phase-Aware CED
- **Scale & sparsity:** Leading open architectures now reach **1T–2.8T total parameters** while activating only **1.5%–5% per token**: Kimi K3.1 Pro (`2.8T / 104B`, 896 experts top-16), MiniMax M4 (`2.74T / 66B`, 68 layers × 384 experts top-4+1), Qwen4-Max (`2.4T / 71B`), Amazon Ergo (`1.1T / 55B`).
- **Phase-decoupled activation (CED):** **DeepSeek-V4.1-Flash** (`552B` backbone) pushes sparsity further by activating **8B parameters during prefill** and **16B during decode**—halving prefill compute for input-heavy agents without weakening generation quality.

### M2. Hybrid Linear + Learned Sparse Global Attention
Instead of paying `O(L²)` across every layer, late-2026 frontier designs mix **70%–85% fixed-state linear/sliding-window layers** with **15%–30% learned top-k sparse global layers**:
- **Kimi K3.1 Pro:** `69` Kimi Delta Attention (KDA) linear layers + `24` Gated DSA layers (`~3:1` ratio) + `AttnRes`.
- **Qwen3-Next → Qwen4-Max:** Gated DeltaNet linear recurrence interleaved with QSA / global attention.
- **MiniMax M3 → M4:** MiniMax Sparse Attention (`MSA` / `MSA2`) yielding >9× prefill and >15× decode speedups at 1M context.
- **Xiaomi MiMo V2.x:** 5:1 sliding-window (128-token SWA) to global attention ratio.

### M3. Gated Recurrent Depth (Loop Transformer)
![Architectural Blueprints of Four Landmark 2026 Models](../assets/architecture-anatomy.svg)

**Z.ai GLM-5.4** (announced Nov 23, API GA Dec 2, 2026) is the **first production Loop Transformer flagship**, now joined at edge scale by **Thinking Machines Inkling 2 Mini** (Nov 20, `26.4B/3.4B` Apache-2.0 looping its middle `12` layers `3×` for `48` effective layer applications in `~20GB`):
- **GLM-5.4** loops **28 of 78 layers** of the GLM-5 base for **2 iterations**, jumping **`+9.7` AA v5.0.2 points (`32.0 → 41.7`)** with an `11.9%` hallucination rate (#3 lowest on AA) without multiplying weight memory.
- Uses **per-token dynamic write gates (`βΔ`)**: pass 1 builds global context conservatively; pass 2 opens gates selectively on harder tokens.
- Solves the naive `2×` KV blowup via **cross-loop sparse KV sharing + a local sliding window** for pass 2, while reusing pass-1 sparse attention indices at **zero indexing overhead** (`13.2 min/task` on AA).

### M4. Parametric N-gram / Engram Tables & SSD KV Offloading
Static factual/lexical lookup no longer needs expensive active FFN FLOPs:
- **Qwen4-Max & Qwen4-35B-A3B:** `328B` n-gram table on `Qwen4-Max` (`2.4T/71B`), and `20B` Per-Layer N-gram Embedding (PLE) + `2B` MTP alongside the `35B/3B` Apache-2.0 `Qwen4-35B-A3B` (`56.8B` stored, AA `25.0`, `#1 <150B`).
- **DeepSeek-V4.1-Flash:** `196B` Engram memory table separate from the `552B` backbone.
- **Tencent Hy4 flash:** `64B` Engram + `LatentMoE (16/512)` cuts KV cache to **1/6 of Hy4** and **1/24 of Hy3**.
- **MiniMax M4 (`MFlashKV`):** Offloads cold 1M-context KV cache blocks (4 KiB SSD-aligned) to NVMe SSD, achieving **46.7 AA at `$1.74/task`** across heterogeneous accelerators.

### M5. Multi-Domain Verifiable RL, MOPD & 24h Persistent Reasoning
Post-training now centers on parallel verifiable environments followed by **Multi-Teacher On-Policy Distillation (MOPD)** and extended autonomous budgets:
- **MiniMax M4** trains **28 domain-specialized RL experts** across 7+ domains in parallel, then merges them via MOPD.
- **Xiaomi MiMo-V2.6** pairs asynchronous large-batch RL (`GRS/GAR`) with `MOPD2` distillation and open-sources both checkpoints under MIT.
- **OpenAI GPT-6.3 Astra** (Dec 11) pairs output conciseness (`$6.13/task` at AA `64.0` vs Fable 5.2's `$26.54/task`) with a **24-hour Persistent mode** (lifting open math research `67.3% → 78.5%`).

### M6. Disaggregated Silicon & Speculative Drafters
![End-to-End Lifecycle Flowchart](../assets/inference-flow.svg)

- Built-in 3–5 layer speculative drafters (`MTP`, `DSpark`, `DFly2`, `UltraSpeed`) are now standard across DeepSeek, Tencent Hy4, Mistral Large 4, MiniMax, and Xiaomi MiMo.
- Hardware disaggregation arrived at frontier scale in Dec 2026: **Amazon Ergo** pairs **Trainium3** (prefill, `>400 tok/s`) with SRAM-based **Trainium3SR** (`2,200 tok/s` decode), while **MiniMax M4** reaches `1,589 tok/s/chip` on **Huawei Ascend 950DT**.
