# Frontier Architecture & Evaluation Glossary

<p align="center"><b>English</b> · <a href="glossary.zh-CN.md">简体中文</a> · <a href="../README.md">← Back to Overview</a></p>

> Generated automatically from [`data/insights.mjs`](../data/insights.mjs) (20 core terms · as of `2026-12-15`).

| Term | Chinese | Concise Technical Definition |
|---|---|---|
| **MoE (Mixture-of-Experts)** | 混合专家架构 | Routes each token to a small subset of FFN experts (e.g., 4–16 of 256–896), decoupling total parameter capacity from per-token FLOPs. |
| **MLA (Multi-head Latent Attention)** | 多头潜在注意力 | DeepSeek-V2/V3 technique projecting keys and values into a low-rank latent vector to slash KV cache memory. |
| **DSA / CSA2 / MSA2 / QSA** | 可学习稀疏全局注意力 | DeepSeek Sparse Attention (DSA), CSA2, MiniMax MSA2, and Qwen QSA select top-k relevant blocks per query to keep 1M-context attention sub-quadratic. |
| **KDA / Gated DeltaNet** | 线性递归状态注意力 | Kimi Delta Attention (KDA) and Qwen’s Gated DeltaNet maintain fixed-size recurrent state matrices per layer, running O(1) memory per token across 70%–85% of layers. |
| **CED (Asymmetric Prefill/Decode)** | 预填/解码非对称激活 | DeepSeek-V4.1-Flash design activating fewer parameters during compute-bound prefill (8B) and more during memory-bound decode (16B). |
| **Loop Transformer (Recurrent Depth)** | 循环深度 Transformer | Reuses a shared layer block across depth passes (GLM-5.4 loops 28L × 2; Inkling 2 Mini loops 12L × 3), scaling reasoning depth without multiplying stored weights. |
| **Engram / PLE N-gram Embedding** | 参数化静态查表记忆 | Large O(1) sparse embedding tables (Qwen4-Max 328B, Qwen4-35B 20B PLE, DeepSeek 196B, Hy4 flash 64B) offloading static lexical/factual recall from active FFN compute. |
| **MFlashKV** | SSD 分层 KV 卸载 | MiniMax M4’s 4 KiB-aligned KV system offloading cold 1M-context blocks to NVMe SSD to break HBM capacity bottlenecks. |
| **LatentMoE** | 潜在空间混合专家 | Projects hidden states into a compact latent space before MoE routing (Kimi K3, Tencent Hy4 flash) to cut router/all-to-all communication. |
| **AttnRes / mHC / iHC** | 跨层残差连接改进 | Attention Residuals (Kimi K3), Manifold-Constrained Hyper-Connections (DeepSeek V4 / GLM-5.3-Flash), and iHC (Tencent Hy4) stabilize very deep sparse training. |
| **IndexShare / IndexCache** | 跨层/跨轮稀疏索引复用 | Reuses top-k sparse attention block indices across adjacent layers (GLM-5.2, Hy4) or across loop passes (GLM-5.4) with zero extra indexing overhead. |
| **GRPO / CISPO / GRS-GAR** | 无 Critic 组内强化学习 | Group-relative RL algorithms (DeepSeek GRPO, MiniMax CISPO, Xiaomi GRS/GAR) that normalize advantages within sampled rollout groups without a separate critic network. |
| **MOPD / MOPD2** | 多教师在线策略蒸馏 | Multi-Teacher On-Policy Distillation consolidates dozens of domain-specialized RL experts (e.g., 28 domains in MiniMax M4, MiMo V2.6) into one unified student checkpoint. |
| **MTP / DSpark / DFly2** | 多 Token 预测与投机草稿头 | Lightweight built-in drafter layers predicting 3–7 tokens per forward pass for lossless speculative verification (2×–5× decode speedup). |
| **Persistent Mode (24h Reasoning)** | 持久自主推理模式 | Extended autonomous execution tier (introduced in GPT-6.3 Astra) allowing a model to reason, verify, and iterate across tool calls for up to 24 hours on one task. |
| **Trainium3SR / Disaggregated Decode** | 预填/SRAM 解码硬件分离 | Pairs high-compute prefill accelerators (Trainium3) with high-bandwidth SRAM decode chips (Trainium3SR) to reach 2,200 tok/s on Amazon Ergo. |
| **AA Intelligence Index v5.0.2** | AA 智能指数 v5.0.2 | Independent Artificial Analysis composite equally weighting Knowledge Work, Coding, Science, and General Knowledge (25% each across 9 evals). Not comparable to legacy v4.3.2. |
| **Cost per Task ($/Task)** | 单任务总成本 | Actual bill to solve a benchmark task = token rate × total input/cached/output tokens. Concise models beat verbose models by 4×–6× at identical token rates. |
| **Open Weights vs. OSI Open Source** | 开放权重 vs OSI 开源 | Downloadable weights may carry MaaS/MAU caps (Tencent Hy License 1.0, Mistral Large 4) or custom terms (Kimi K3.1, Muse); only MIT/Apache-2.0 are OSI-permissive. |
| **Immutable Verification Gate (RSI)** | 不可篡改验证门禁 | Evaluation harness strictly isolated outside an RSI agent’s mutable surface so self-grading or reward reuse cannot inflate held-out capability claims. |
