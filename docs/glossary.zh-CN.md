# 前沿大模型架构与评测术语词表

<p align="center"><a href="glossary.en.md">English</a> · <b>简体中文</b> · <a href="../README.zh-CN.md">← 返回中文主页</a></p>

| 英文术语 | 中文译名 | 核心工程含义 |
|---|---|---|
| **MoE (Mixture-of-Experts)** | 混合专家架构 | 每个 token 仅路由至极少数 FFN 专家（如 256–896 中选 4–16），将总容量与单步算力彻底解耦。 |
| **MLA (Multi-head Latent Attention)** | 多头潜在注意力 | DeepSeek-V2/V3 提出的低秩潜在压缩 KV 机制，大幅降低长上下文显存占用。 |
| **DSA / CSA2 / MSA2** | 可学习稀疏全局注意力 | DeepSeek（DSA/CSA2）与 MiniMax（MSA2）的块级 top-k 稀疏全局检索，使 1M 窗口保持亚二次复杂度。 |
| **KDA / Gated DeltaNet** | 线性递归状态注意力 | Kimi（KDA）与 Qwen（Gated DeltaNet）在 70%–85% 层维护固定大小 O(1) 状态矩阵以替代全注意力。 |
| **CED (Asymmetric Prefill/Decode)** | 预填/解码非对称激活 | DeepSeek-V4.1-Flash 首创架构：算力受限预填激活 8B，访存受限解码激活 16B。 |
| **Loop Transformer** | 循环深度 Transformer | 沿深度多轮复用同一层块（如 GLM-5.4 将 28 层循环 2 轮配逐 token 门控），在不倍增权重下提升推理深度。 |
| **Engram / N-gram Table** | 参数化静态查表记忆 | 超大 O(1) 稀疏查表（Qwen4 328B、DeepSeek 196B、Hy4 flash 64B），把静态事实记忆迁出激活 FFN。 |
| **MFlashKV** | SSD 分层 KV 卸载 | MiniMax M4 的系统协同设计，将百万上下文冷 KV 透明卸载至 NVMe SSD，打破 HBM 容量瓶颈。 |
| **LatentMoE** | 潜在空间混合专家 | 在 MoE 路由前先将隐状态投影至紧凑潜在空间（Kimi K3、腾讯 Hy4 flash），降低跨机通信开销。 |
| **AttnRes / mHC / iHC** | 跨层残差连接改进 | Kimi K3 的 AttnRes、DeepSeek/GLM 的 mHC 与腾讯 Hy4 的 iHC，用于稳定超深稀疏网络训练。 |
| **IndexShare / IndexCache** | 跨层/跨轮稀疏索引复用 | 在相邻层（GLM-5.2、Hy4）或循环轮次间（GLM-5.4）直接复用稀疏注意力块索引，零额外索引开销。 |
| **GRPO / CISPO / GRS-GAR** | 无 Critic 组内强化学习 | 在采样组内直接归一化优势函数，省去独立 Critic 网络，支撑大规模可验证长程 RL。 |
| **MOPD / MOPD2** | 多教师在线策略蒸馏 | 将数十个领域专精 RL 专家（如 MiniMax M4 的 28 个领域专家、MiMo V2.6）融合为统一学生模型。 |
| **MTP / DSpark / DFly2** | 多 Token 预测与投机草稿头 | 内置 3–5 层轻量草稿头单步预测 3–7 个 token，配合无损校验实现 2×–5× 解码加速。 |
| **Trainium3SR** | 预填/SRAM 解码异构芯片 | AWS 为 Amazon Ergo 打造的分离式推理架构：Trainium3 负责预填，SRAM 芯片负责解码达 2,200 tok/s。 |
| **AA Intelligence Index v5.0.1** | AA 智能指数 v5.0.1 | Artificial Analysis 独立评测，知识工作、代码、科学、通用各占 25%，严禁与旧版 v4.3.2 直接相减。 |
| **Cost per Task ($/Task)** | 单任务总成本 | 真实解一题账单 = 单价 × 总输入/缓存/输出量；同等单价下输出长度差异可造成 6 倍以上账单差。 |
| **Open Weights vs. OSI Open Source** | 开放权重 vs OSI 开源 | 可下载权重可能带商业 MaaS 限制（Mistral Large 4）或自定义条款（Kimi K3.1、Muse），仅 MIT/Apache-2.0 最宽松。 |
