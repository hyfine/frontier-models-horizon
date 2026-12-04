# Frontier Architecture & Evaluation Glossary

<p align="center"><b>English</b> · <a href="glossary.zh-CN.md">简体中文</a> · <a href="../README.md">← Back to Overview</a></p>

| Term | Chinese | Concise Technical Definition |
|---|---|---|
| **MoE (Mixture-of-Experts)** | 混合专家架构 | Routes each token to a sparse subset of FFN experts (e.g., 4–16 of 256–896), decoupling total capacity from active FLOPs. |
| **MLA (Multi-head Latent Attention)** | 多头潜在注意力 | Compresses KV heads into a low-rank latent vector (pioneered in DeepSeek-V2/V3) to slash KV cache memory. |
| **DSA / CSA2 / MSA2** | 可学习稀疏全局注意力 | DeepSeek Sparse Attention (DSA), Compressed Sparse Attention v2 (CSA2), and MiniMax Sparse Attention 2 (MSA2) select top-k relevant blocks per query to keep 1M context sub-quadratic. |
| **KDA / Gated DeltaNet** | 线性递归状态注意力 | Kimi Delta Attention (KDA) and Qwen’s Gated DeltaNet maintain fixed-size O(1) recurrent memory states across 70%–85% of layers. |
| **CED (Asymmetric Prefill/Decode)** | 预填/解码非对称激活 | DeepSeek-V4.1-Flash design activating 8B during compute-bound prefill and 16B during memory-bound decode. |
| **Loop Transformer** | 循环深度 Transformer | Reuses a shared block across depth passes (e.g., GLM-5.4 loops 28 layers ×2 with per-token write gates) to scale reasoning depth without doubling weights. |
| **Engram / N-gram Table** | 参数化静态查表记忆 | Large O(1) lookup tables (Qwen4 328B, DeepSeek V4.1 196B, Hy4 flash 64B) offloading static lexical/factual recall from active FFN compute. |
| **MFlashKV** | SSD 分层 KV 卸载 | MiniMax M4’s KV management offloading cold 1M-context blocks to NVMe SSD to overcome HBM limits. |
| **LatentMoE** | 潜在空间混合专家 | Projects hidden states into a compact latent space prior to MoE routing (Kimi K3, Tencent Hy4 flash) to cut router/all-to-all overhead. |
| **AttnRes / mHC / iHC** | 跨层残差连接改进 | Attention Residuals (Kimi K3), Manifold-Constrained Hyper-Connections (DeepSeek V4 / GLM-5.3-Flash), and iHC (Tencent Hy4) stabilize deep sparse training. |
| **IndexShare / IndexCache** | 跨层/跨轮稀疏索引复用 | Reuses top-k sparse attention indices across adjacent layers (GLM-5.2, Hy4) or across loop iterations (GLM-5.4) with zero extra indexing cost. |
| **GRPO / CISPO / GRS-GAR** | 无 Critic 组内强化学习 | Group-relative policy optimization methods normalizing advantages within rollout groups without a separate critic network. |
| **MOPD / MOPD2** | 多教师在线策略蒸馏 | Multi-Teacher On-Policy Distillation merges dozens of domain-specialized RL experts (e.g., MiniMax M4’s 28 experts, MiMo V2.6) into one student model. |
| **MTP / DSpark / DFly2** | 多 Token 预测与投机草稿头 | Lightweight built-in drafter layers predicting 3–7 tokens per step for lossless speculative verification (2×–5× decode speedup). |
| **Trainium3SR** | 预填/SRAM 解码异构芯片 | Disaggregated AWS inference setup pairing Trainium3 (prefill) with SRAM decode chips to reach 2,200 tok/s on Amazon Ergo. |
| **AA Intelligence Index v5.0.1** | AA 智能指数 v5.0.1 | Artificial Analysis composite weighting Knowledge Work, Coding, Science, and General Knowledge equally (25% each); not comparable to v4.3.2. |
| **Cost per Task ($/Task)** | 单任务总成本 | Real benchmark cost = token price × input/cached/output volume. Output conciseness can swing task cost by >6× at identical token rates. |
| **Open Weights vs. OSI Open Source** | 开放权重 vs OSI 开源 | Downloadable weights may carry MaaS hosting restrictions (Mistral Large 4) or custom terms (Kimi K3.1, Muse); only MIT/Apache-2.0 are permissive. |
