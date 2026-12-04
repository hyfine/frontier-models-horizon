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

**Z.ai GLM-5.4** (announced Nov 23, API GA Dec 2, 2026) is the **first production Loop Transformer flagship**:
- Loops **28 layers** of the GLM-5 base for **2 iterations** to reach effective reasoning depth comparable to 2T–3T models without multiplying weight memory.
- Uses **per-token dynamic write gates (`βΔ`)**: pass 1 builds global context conservatively; pass 2 opens gates selectively on harder tokens.
- Solves the naive `2×` KV blowup via **cross-loop sparse KV sharing + a local sliding window** for pass 2, while reusing pass-1 sparse attention indices at **zero indexing overhead**—sustaining `70–80 tok/s` peak and `200 tok/s` off-peak at 1M context.

### M4. Parametric N-gram / Engram Tables & SSD KV Offloading
Static factual/lexical lookup no longer needs expensive active FFN FLOPs:
- **Qwen4-Max:** `328B` n-gram embedding alongside the `2.4T / 71B` MoE backbone.
- **DeepSeek-V4.1-Flash:** `196B` Engram memory table separate from the `552B` backbone.
- **Tencent Hy4 flash:** `64B` Engram + `LatentMoE (16/512)` cuts KV cache to **1/6 of Hy4** and **1/24 of Hy3**.
- **MiniMax M4 (`MFlashKV`):** Offloads cold 1M-context KV cache blocks to NVMe SSD, breaking HBM capacity ceilings across heterogeneous accelerators.

### M5. Multi-Domain Verifiable RL & MOPD Consolidation
Post-training now centers on parallel verifiable environments followed by **Multi-Teacher On-Policy Distillation (MOPD)**:
- **MiniMax M4** trains **28 domain-specialized RL experts** across 7+ domains in parallel, then merges them via MOPD.
- **Xiaomi MiMo-V2.6** pairs asynchronous large-batch RL (`GRS/GAR`) with `MOPD2` distillation and open-sources both checkpoints under MIT.
- **OpenAI GPT-6.2 Astra** optimizes **output conciseness** directly, slashing AA v5.0.1 output volume to `65.8M` tokens vs `275M` for Claude Fable 5.2 (`$4.00` vs `$26.54` per task at identical `$8/$40` list rates).

### M6. Disaggregated Silicon & Speculative Drafters
![End-to-End Lifecycle Flowchart](../assets/inference-flow.svg)

- Built-in 3–5 layer speculative drafters (`MTP`, `DSpark`, `DFly2`, `UltraSpeed`) are now standard across DeepSeek, Tencent Hy4, Mistral Large 4, MiniMax, and Xiaomi MiMo.
- Hardware disaggregation arrived at frontier scale in Dec 2026: **Amazon Ergo** pairs **Trainium3** (prefill, `>400 tok/s`) with SRAM-based **Trainium3SR** (`2,200 tok/s` decode), while **MiniMax M4** reaches `1,589 tok/s/chip` on **Huawei Ascend 950DT**.
