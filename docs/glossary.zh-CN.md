# 前沿大模型架构与评测术语词表

<p align="center"><a href="glossary.en.md">English</a> · <b>简体中文</b> · <a href="../README.zh-CN.md">← 返回中文主页</a></p>

> 由 [`data/insights.mjs`](../data/insights.mjs) 自动同步生成（共 20 条核心术语 · 截至 `2026-12-14`）。

| 英文术语 | 中文译名 | 核心工程含义 |
|---|---|---|
| **MoE (Mixture-of-Experts)** | 混合专家架构 | 每个 token 仅路由激活少数 FFN 专家（如 256–896 选 4–16），将总参数容量与单步算力解耦。 |
| **MLA (Multi-head Latent Attention)** | 多头潜在注意力 | DeepSeek-V2/V3 提出的低秩潜在投影技术，将 KV 压缩至低维潜向量以大幅削减显存占用。 |
| **DSA / CSA2 / MSA2 / QSA** | 可学习稀疏全局注意力 | 可学习分块稀疏注意力家族，为每个查询动态选取 top-k 关键上下文块，打破百万窗口二次复杂度。 |
| **KDA / Gated DeltaNet** | 线性递归状态注意力 | 固定尺寸递归状态矩阵线性注意力，在 70%–85% 的层内实现每 token O(1) 内存占用。 |
| **CED (Asymmetric Prefill/Decode)** | 预填/解码非对称激活 | DeepSeek-V4.1-Flash 首创的分阶段稀疏激活：算力受限预填激活 8B，访存受限解码激活 16B。 |
| **Loop Transformer (Recurrent Depth)** | 循环深度 Transformer | 沿网络深度多轮复用同一权重块（如 GLM-5.4 28 层×2 轮、Inkling 2 Mini 12 层×3 轮），在不倍增显存的前提下提升有效深度。 |
| **Engram / PLE N-gram Embedding** | 参数化静态查表记忆 | O(1) 稀疏静态词法/事实查表层，将记忆负载迁出昂贵激活 FFN，但会增大磁盘/存储总权重体积。 |
| **MFlashKV** | SSD 分层 KV 卸载 | MiniMax M4 的 4 KiB 对齐 SSD KV 分层卸载方案，将百万上下文冷 KV 块迁至 NVMe 以突破 HBM 容量瓶颈。 |
| **LatentMoE** | 潜在空间混合专家 | 在 MoE 路由前将隐藏状态投影至紧凑潜在空间，显著降低跨卡 Expert Parallelism 通信开销。 |
| **AttnRes / mHC / iHC** | 跨层残差连接改进 | 改进跨层残差聚合的机制（AttnRes/mHC/iHC），用于稳定超深稀疏 MoE 大规模训练收敛。 |
| **IndexShare / IndexCache** | 跨层/跨轮稀疏索引复用 | 在相邻层或相邻循环轮次间共享 top-k 稀疏块索引，消除重复检索计算开销。 |
| **GRPO / CISPO / GRS-GAR** | 无 Critic 组内强化学习 | 无需独立 Critic 网络的组内相对优势 RL 算法家族，大幅降低大规模可验证 RL 显存与算力开销。 |
| **MOPD / MOPD2** | 多教师在线策略蒸馏 | 先在数十个可验证细分领域并行训出专家教师，再通过在线策略蒸馏合并为单一全能旗舰模型。 |
| **MTP / DSpark / DFly2** | 多 Token 预测与投机草稿头 | 内置轻量级多 token 预测草稿头，单步前向预测 3–7 个候选 token 并无损校验，实现 2×–5× 解码提速。 |
| **Persistent Mode (24h Reasoning)** | 持久自主推理模式 | GPT-6.3 Astra 引入的长时自主推理档位，允许模型围绕单个高难目标持续思考、调用工具并自我校验最长 24 小时。 |
| **Trainium3SR / Disaggregated Decode** | 预填/SRAM 解码硬件分离 | 将算力密集的预填与高带宽 SRAM 解码拆分至异构芯片，助力 Amazon Ergo 跑出 2,200 tok/s。 |
| **AA Intelligence Index v5.0.2** | AA 智能指数 v5.0.2 | Artificial Analysis 独立综合评测，9 项基准等权覆盖知识工作、代码、科学与通用（各 25%），不可与旧版 v4.3.2 相减。 |
| **Cost per Task ($/Task)** | 单任务总成本 | 完成单道评测题的实际总账单（单价 × 输入/缓存/输出总量）；同等单价下精炼模型可省 4–6 倍。 |
| **Open Weights vs. OSI Open Source** | 开放权重 vs OSI 开源 | 可下载权重不等于宽松开源：须严格区分 MIT/Apache-2.0 与含 MaaS/MAU 商用限制的自定义许可。 |
| **Immutable Verification Gate (RSI)** | 不可篡改验证门禁 | 在 RSI 闭环中将留出集评估器彻底隔离在 Agent 可修改范围之外，防止自评分虚高与奖励过拟合。 |
