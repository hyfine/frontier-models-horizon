# 前沿大模型架构深度精讲（2018–2026）

<p align="center"><a href="architecture-deep-dive.en.md">English</a> · <b>简体中文</b> · <a href="../README.zh-CN.md">← 返回中文主页</a></p>

![2026 前沿大模型六大核心机制动态图](../assets/hero-frontier-flow.svg)

## 1. 为什么纯稠密扩展在 2025–2026 撞上推理墙？

从 **GPT-1（117M，2018）** 到 **Llama 3.1（405B，2024）**，主流路线是同步放大稠密参数与全注意力上下文。进入长程 Agent 时代后，两堵物理墙倒逼架构全面重写：

1. **百万窗口 KV 显存墙：** 在 1,048,576 token 下，传统全注意力 KV Cache 会膨胀至单用户数百 GB，直接摧毁并发吞吐。
2. **预填与解码极端不对称：** 仓库级代码与文档 Agent 通常输入 200K–800K token（算力受限的 Prefill），却只输出数千至数万 token（访存带宽受限的 Decode），用同一套稠密权重硬算两阶段造成巨大算力与带宽浪费。

## 2. 定义 2026 前沿格局的六大核心机制

### M1. 极稀疏 MoE 与阶段解耦激活（CED）
- **超万亿总参 + 极低激活比：** Kimi K3.1 Pro（`2.8T / 104B`，896 专家选 16）、MiniMax M4（`2.74T / 66B`，68 层 × 384 专家选 4+1）、Qwen4-Max（`2.4T / 71B`）、Amazon Ergo（`1.1T / 55B`）将每 token 激活比例压至 `1.5%–5%`。
- **预填/解码非对称激活（CED）：** **DeepSeek-V4.1-Flash**（552B 骨干）首创按阶段切换激活量——预填阶段激活 **8B**、解码阶段激活 **16B**，在长上下文 Agent 中把预填算力直接腰斩，AA 单任务成本低至 `$0.60`。

### M2. 线性状态层 × 可学习稀疏全局注意力
前沿模型普遍采用 **70%–85% 线性递归/滑窗层 + 15%–30% 稀疏全局检索层** 的混合堆叠：
- **Kimi K3.1 Pro：** `69` 层 Kimi Delta Attention（KDA）+ `24` 层 Gated DSA（约 3:1）+ `AttnRes` 跨层残差。
- **Qwen3-Next → Qwen4-Max：** Gated DeltaNet 线性注意力与 QSA/全局注意力交替。
- **MiniMax M3 → M4：** MiniMax Sparse Attention（MSA / MSA2）在 1M 窗口实现 >9× 预填与 >15× 解码加速。
- **小米 MiMo V2.x：** 5:1 局部滑窗（128-token SWA）与全局注意力配比。

### M3. 门控循环深度（Loop Transformer）
![四大 2026 标志性架构内部对比](../assets/architecture-anatomy.svg)

**智谱 GLM-5.4**（2026-11-23 发布，12-02 开放 API）成为**首个量产级 Loop Transformer 旗舰**，端侧则有 **Thinking Machines Inkling 2 Mini**（11-20 Apache-2.0，中间 12 层循环 3 轮，等效 48 层仅占 `~20GB`）：
- **GLM-5.4** 复用 GLM-5 底座中的 **28 层循环执行 2 轮**，底座参数不变却在 AA v5.0.2 暴涨 **`+9.7` 分（`32.0 → 41.7`）**，幻觉率低至 `11.9%`（全榜第三低）。
- 引入**逐 token 动态写入门控（`βΔ`）**：第一轮保守汇总全局上下文，第二轮对难题 token 动态打开门控精修输出。
- 攻克循环 KV 翻倍难题：第二轮复用第一轮稀疏 KV 并叠加独立局部滑窗（SWA），同时**零开销复用第一轮稀疏索引**（AA 每任务 `13.2` 分钟）。

### M4. 参数化 N-gram / Engram 查表与 SSD KV 卸载
将静态词法/事实记忆迁出昂贵的激活 FFN，转向 O(1) 查表与分级存储：
- **Qwen4-Max 与 Qwen4-35B-A3B：** `Qwen4-Max` 配 `328B` n-gram 嵌入表；12-04 开源的 Apache-2.0 **Qwen4-35B-A3B**（`35B/3B` 骨干 + `20B` PLE 分层 n-gram + `2B` MTP，实存 `56.8B`）以 AA `25.0` 登顶 `150B` 以下开放权重。
- **DeepSeek-V4.1-Flash：** 独立配置 `196B` Engram 参数化记忆表。
- **腾讯 Hy4 flash：** `64B` Engram + `LatentMoE (16/512)` 将 KV 体积压至 **Hy4 的 1/6、Hy3 的 1/24**。
- **MiniMax M4（MFlashKV）：** 将百万上下文冷 KV 块按 4 KiB SSD 对齐卸载至 NVMe，实现 **AA `46.7` 分仅 `$1.74/任务`**。

### M5. 多领域可验证 RL、MOPD 与 24h 持久推理
![端到端训练推理与验证闭环流程图](../assets/inference-flow.svg)

- **MiniMax M4** 在 7+ 大类任务上并行训练 **28 个领域专精 RL 专家**，再经 **MOPD** 融合为单模型。
- **小米 MiMo-V2.6** 将全异步大批量联合 RL（`GRS/GAR`）与 `MOPD2` 蒸馏结合，并开源全部 MIT 权重与训练环境。
- **OpenAI GPT-6.3 Astra**（12-11）兼顾精炼输出（AA `64.0` 仅 `$6.13/任务`，vs Fable 5.2 `$26.54`）与最长 **24 小时 Persistent 持久自主推理模式**（开放数学研究由 `67.3%` 提至 `78.5%`）。

### M6. 异构芯片软硬协同与内置投机草稿头
- 内置 3–5 层投机草稿头（`MTP`、`DSpark`、`DFly2`）已成为开放旗舰标配。
- 2026 年 12 月迎来硬件异构分离里程碑：**Amazon Ergo** 通过 Trainium3 预填（`400+ tok/s`）+ SRAM 专用解码芯片 **Trainium3SR** 跑出 **`2,200 tok/s`**；**MiniMax M4** 在**华为昇腾 950DT** 单芯跑出 `1,589 tok/s`。
