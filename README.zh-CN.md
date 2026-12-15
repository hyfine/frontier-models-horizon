<p align="center"><a href="README.md">English</a> · <b>简体中文</b></p>

<p align="center">
  <a href="https://hyfine.github.io/frontier-models-horizon/?lang=zh">
    <img src="assets/mark.svg" width="76" height="76" alt="Frontier Models Horizon 徽标">
  </a>
</p>

<h1 align="center">Frontier Models Horizon · 前沿大模型视界</h1>

<!-- AUTO:BADGES:START -->
<p align="center">
  <a href="https://github.com/hyfine/frontier-models-horizon/actions/workflows/validate.yml"><img src="https://github.com/hyfine/frontier-models-horizon/actions/workflows/validate.yml/badge.svg" alt="Validate CI"></a>
  <img src="https://img.shields.io/badge/snapshot-2026--12--15-0b7e8c?style=flat" alt="Snapshot 2026-12-15">
  <img src="https://img.shields.io/badge/核验节点-288-1e40af?style=flat" alt="288 milestones">
  <img src="https://img.shields.io/badge/开放权重-137-047857?style=flat" alt="137 open-weight nodes">
  <img src="https://img.shields.io/badge/RSI-18_audited-b45309?style=flat" alt="18 RSI audits">
  <img src="https://img.shields.io/badge/license-CC_BY_4.0_%2F_MIT-475569?style=flat" alt="License CC BY 4.0 / MIT">
</p>
<!-- AUTO:BADGES:END -->

<p align="center">
  <strong>从 117M 稠密预训练到 2.8T 稀疏 MoE、门控 Loop Transformer、百万窗口线性-稀疏混合注意力与异构芯片软硬协同。</strong><br>
  <em>一座一手来源驱动的中英双语前沿大模型全景图谱与交互式观测站（2018 — 2026-12-15）。</em>
</p>

<p align="center">
  <a href="https://hyfine.github.io/frontier-models-horizon/?lang=zh"><strong>打开交互式观测站（中文）→</strong></a> ·
  <a href="CATALOG.md">288 节点完整总表</a> ·
  <a href="docs/deepseek-v4.1-flash-1214-deep-dive.md">DeepSeek-V4.1-Flash-1214 深度解析</a> ·
  <a href="docs/gemini-4-post-training-interview-deep-dive.md">Gemini 4 后训练访谈技术报告</a> ·
  <a href="docs/architecture-deep-dive.zh-CN.md">架构深度精讲</a> ·
  <a href="docs/trends-2026.zh-CN.md">2026–2027 趋势研判</a> ·
  <a href="#ai-skill-自动日常更新与重构">AI 自动更新 Skill</a>
</p>

[![2026 前沿大模型六大核心机制动态图：非对称 MoE CED、线性+稀疏混合注意力、门控 Loop Transformer 循环深度、Engram 与 MFlashKV 卸载、多领域 RL 到 MOPD 融合、异构芯片与投机草稿头。](assets/hero-frontier-flow.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#architectures)

> **如何阅读六大机制：** 它们是相互正交的工程杠杆而非单一串联流水线——**M1** 将预填与解码激活量解耦，**M2** 在百万上下文淘汰二次全注意力，**M3** 用深度循环在不倍增权重的前提下换取推理能力，**M4** 把静态记忆与冷 KV 迁出 HBM，**M5** 用 MOPD 融合数十个可验证 RL 专家，**M6** 借 SRAM/昇腾等异构硬件重构解码吞吐。[进入交互式架构实验室 →](https://hyfine.github.io/frontier-models-horizon/?lang=zh#architectures)

---

## 为什么做这个仓库？

跟踪 2026 年底的前沿大模型极易踩进四个认知陷阱：**只看 API Token 单价**却忽略输出长度导致的 6 倍账单差；**把“开放权重”混为一谈**而忽略 MIT/Apache-2.0、商业 MaaS 限制条款与“承诺即将开放”的本质区别；**把总参数与静态 Engram/n-gram 查表混算**；以及**把 Agent 框架改造误当作模型权重自我递归训练（RSI）**。

**Frontier Models Horizon（前沿大模型视界）** 以单一可校验数据源驱动，系统整理 **13 个核心前沿系列**（从 2018 年 6 月 GPT-1 至 2026 年 12 月 14 日 DeepSeek-V4.1-Flash-1214 共 **288 个核验发版节点**）、**3 个 2026 年底新晋前沿势力**（Amazon Ergo 1.0、阶跃星辰 Step 5 与 Thinking Machines Inkling 2）、**18 项 RSI 实证审计**与 **365 条一手来源**，同时提供零依赖双语交互网页与高清动静态图谱。

> **专题深度报告：**
> - [**DeepSeek-V4.1-Flash-1214 深度解析（`docs/deepseek-v4.1-flash-1214-deep-dive.md`）**](docs/deepseek-v4.1-flash-1214-deep-dive.md) —— 全面拆解英伟达+昇腾 950DT 联合训练、并行工具调用、CUA（OSWorld 83.3*）、三代纵向对比、**40 层 2,294 张量逐层权重剖析**、RSI 飞轮、国产算力、系统性风险政策及对 NVIDIA/AMD 与 OpenAI/Anthropic 的全球冲击。
> - [**Gemini 4 后训练访谈技术讲解报告（`中文`）**](docs/gemini-4-post-training-interview-deep-dive.md)（[`English`](docs/gemini-4-post-training-interview-deep-dive.en.md)）—— 深度梳理 Google DeepMind 后训练 VP **Melvin Johnson** 与 Head of DX **Omar Sanseviero** 访谈全文：后训练三维质量观、Frontier Code 可合并性、RL Grader 与 Kaggle 评测转型、10 万+ Antigravity 内部 Dogfood、TPU/Gemma PLE 软硬协同、沙箱安全与 Gemini Decisions API 置信度校准。

---

## 前沿脉搏 · 2026 年 11 月 15 日 — 12 月 15 日

<!-- AUTO:PULSE:START -->
| 日期 | 系列 | 重磅节点 | 核心规格与格局意义 |
|---|---|---|---|
| **2026-12-14** | **DeepSeek** | [**DeepSeek-V4.1-Flash-1214**](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) | MIT 开源 552B（+196B Engram）/ 8B-16B CED 重大升级，由英伟达 GPU 与华为昇腾 950DT 联合训练。并行工具调用将 DeepSWE 耗时直降 70%，Terminal-Bench 4.1 达 61.1（+21.9）、TB Science 46.5、SWE-sweep 13.1、OSWorld V2.1 83.3*，昇腾 950DT 算子加速比 3.57×。 |
| **2026-12-11** | **OpenAI** | [**GPT-6.3 Astra**](https://openai.com/index/introducing-gpt-6-3-astra/) | 保持 $8/$40 定价取代 GPT-6.2 Astra，首次在 Astra 线加入原生音视频与最长 24 小时 Persistent 持久自主模式（开放数学研究题解率 78.5%）。AA v5.0.2 达 64.0 分，单任务仅 $6.13 / 12.5 分钟（比 Fable 5.2 省 4.3 倍）。 |
| **2026-12-05** | **Tencent Hy** | [**腾讯 Hy4 最终开放权重上线 HF**](https://huggingface.co/tencent/Hy4) | Hy4、Hy4-FP8 与基座最终权重（770B/49B + 3.3B DFly2）正式上线 Hugging Face，但许可由预览版 Apache-2.0 变更为 Tencent Hy License 1.0（商业 MaaS 营收超 5000 万美元或产品超 1 亿 MAU 需另行授权，内部自用免许可）。 |
| **2026-12-04** | **Qwen** | [**Qwen4-35B-A3B**](https://huggingface.co/Qwen/Qwen4-35B-A3B) | 35B/3B 激活原生文图视频 MoE（另含 20B 分层 n-gram 与 2B MTP，实存 56.8B）、1M 原生窗口、40 层采用 3:1 Gated DeltaNet/QSA。AA v5 达 25.0 分（$0.55/任务，150B 以下开放第一），API 仅 $0.06/$0.36。 |
| **2026-12-03** | **MiniMax** | [**MiniMax M4**](https://github.com/MiniMax-AI/MiniMax-M4) | 2.74T/66B 激活全模态 MoE + MSA2 + MFlashKV SSD 卸载 + 28 领域 RL→MOPD，昇腾 950DT 单芯 1,589 tok/s。AA v5.0.2 新测 46.7 分且仅 $1.74/任务（中文阵营第一、不到 K3.1 一半开销）；权重仍待安全审核后发布。 |
| **2026-12-02** | **Google** | [**Gemini 4 Live**](https://aistudio.google.com/docs/changelog?hl=en) | 单端点融合低延迟实时对话（首音频延迟快 3 倍以上）与 LOW/MEDIUM/HIGH 后台多步思考及异步工具调用。 |
| **2026-12-01** | **Amazon ★** | [**Amazon Ergo 1.0**](https://www.aboutamazon.com/amazon-ergo) | 1.1T/55B 稀疏 MoE、1M 窗口、HF 开放权重；AA v5.0.2 达 38.0 分（$1.65/任务，美国开放权重第一）。Trainium3 达 400+ tok/s，SRAM 解码加速芯片 Trainium3SR 达 2,200 tok/s。 |
| **2026-11-30** | **StepFun ★** | [**阶跃星辰 Step 5**](https://www.openlux.ai/ai-news/397) | 600B/27B 原生多图+视频 MoE，定价 $1.00/$2.70；AA v5.0.2 达 40.4 分且单任务仅 8.1 分钟（109 tok/s，比 K3.1 Pro 快 4.3 倍），官方承诺后续开源权重。 |
| **2026-11-23** | **GLM / Z.ai** | [**GLM-5.4 Loop 旗舰实测 AA 41.7 分（暴涨 +9.7 分，幻觉率仅 11.9%）**](https://z.ai/blog/glm-5.4) | 首个量产级 Loop Transformer 旗舰（28 层循环 2 轮，12-02 开放 API）。AA v5.0.2 实测 41.7 分（较 5.3 跃升 +9.7 分，13.2 分钟，$5.08/任务），幻觉率仅 11.9%（全榜第三低）；权重待发。 |
| **2026-11-20** | **Thinking Machines ★** | [**Thinking Machines 开源 Inkling 2 Small 与三轮循环 MoE Mini（Apache-2.0）**](https://huggingface.co/thinkingmachines/Inkling-2-Small) | 继 11-12 按 Apache-2.0 开源 Inkling 2 Small（594B/17B，AA 31.0 / $1.18）后，11-20 推出 20GB 单卡级 Inkling 2 Mini（26.4B/3.4B，中间 12 层循环 3 轮等效 48 层，AA 20.0）。 |
<!-- AUTO:PULSE:END -->

---

## 按时间选择你的阅读路径

| 预计耗时 | 推荐路径 | 核心收获 |
|---|---|---|
| **3 分钟** | [选型罗盘](https://hyfine.github.io/frontier-models-horizon/?lang=zh#overview) → [AA v5.0.2 帕累托图](https://hyfine.github.io/frontier-models-horizon/?lang=zh#benchmarks) | 按极致能力、单任务性价比、合规开放权重或全模态延迟秒定候选模型，看穿 Token 单价误区。 |
| **15 分钟** | [时间轴回放](https://hyfine.github.io/frontier-models-horizon/?lang=zh#swimlanes) → [演化家族树](#演化家族树20182026) → [架构解剖图](#2026-四大标志性架构与全链路流程图) | 一图看懂 13 大系列如何从稠密基座演进至 2.8T MoE、KDA+DSA、Engram/PLE 查表与 Loop 深度循环。 |
| **45 分钟** | [架构深度精讲](docs/architecture-deep-dive.zh-CN.md) · [2026–2027 趋势专论](docs/trends-2026.zh-CN.md) · [完整总表](CATALOG.md) · [术语词表](docs/glossary.zh-CN.md) | 逐条核验 287 个节点、18 项 RSI 实证审计与 6 条可证伪的 2027 工程预测。 |

---

## 演化家族树（2018–2026）

[![前沿大模型演化家族树：从 2018–2022 稠密基座分化出四条 2026 战略路线。](assets/family-tree.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#family-tree)

连线仅表示**同一系列内部演进脉络**，不代表跨厂商权重继承。前往 [交互式厂商档案 →](https://hyfine.github.io/frontier-models-horizon/?lang=zh#family-tree) 查看各家完整时间线与避坑边界。

---

## 跨系列同步发版泳道图（2023–2026）

[![2023 至 2026-12-04 真实时间比例跨系列发版泳道图。](assets/swimlanes-2023-2026.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#swimlanes)

实心圆点代表日级核验发布；空心点配虚线段严格保留月/年级日期精度。在 [交互式观测站](https://hyfine.github.io/frontier-models-horizon/?lang=zh#swimlanes) 中点击 **▶ 回放**，可动态观看 2018–2026 前沿浪潮逐月点亮，并按开放权重、1M+ 窗口、MoE/混合/Loop 筛选。

---

## 2026 四大标志性架构与全链路流程图

[![DeepSeek-V4.1-Flash、GLM-5.4 Loop、Kimi K3.1 Pro 与 MiniMax M4 内部架构对比图。](assets/architecture-anatomy.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#architectures)

[![2026 前沿大模型预训练、1M 中期扩展、多领域可验证 RL 与 MOPD、异构分离服务及不可篡改验证门禁动态流程图。](assets/inference-flow.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#architectures)

更多架构原理与工程权衡见 [docs/architecture-deep-dive.zh-CN.md](docs/architecture-deep-dive.zh-CN.md)。

---

## 时间轨迹与 AA v5.0.2 帕累托前沿

[![2018–2026 上下文扩展轨迹与 2026-12-14 AA Intelligence Index v5.0.2 智能度×单任务成本帕累托前沿图。](assets/trajectory-frontier.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#benchmarks)

<!-- AUTO:BENCHMARKS:START -->
| 系列 | 评测配置（AA v5.0.2，2026-12-15） | 分数 | 美元/任务 | 分钟/任务 ↓ | API 单价（入/出） | 开放权重 |
|---|---|---:|---:|---:|---|---|
| **Anthropic** | Claude Fable 5.2 (Max, Default Fallback) | **64.8** | $26.54 | 40.9 | `$8 / $40` | 闭源 / 待发 |
| **OpenAI** | GPT-6.3 Astra (Max) | **64.0** | $6.13 | 12.5 | `$8 / $40` | 闭源 / 待发 |
| **OpenAI (Ref)** | GPT-6.2 Astra (Max) | **62.2** | $4.00 | 11.5 | `$8 / $40` | 闭源 / 待发 |
| **Google** | Gemini 4 Neon (Xhigh) | **61.5** | $6.44 | 13.9 | `$3 / $15` | 闭源 / 待发 |
| **OpenAI (Ref)** | GPT-6.2 Sol (Max) | **57.3** | $1.86 | 7.9 | `$2 / $10` | 闭源 / 待发 |
| **Meta** | Muse Wonder Full (Max) | **50.0** | N/A | N/A | API / 预览 | 闭源 / 待发 |
| **MiniMax** | MiniMax M4 (Max) | **46.7** | $1.74 | 31.9 | `$0.8 / $3.1` | 闭源 / 待发 |
| **Moonshot / Kimi** | Kimi K3.1 Pro | **46.6** | $3.68 | 34.6 | `$2 / $10` | **开放** |
| **Qwen** | Qwen4-Max | **43.0** | $3.27 | 32.1 | `$1.5 / $4.5` | 闭源 / 待发 |
| **GLM / Z.ai** | GLM-5.4 (Max) | **41.7** | $5.08 | 13.2 | `$1.4 / $4.4` | 闭源 / 待发 |
| **StepFun ★** | Step 5 (Dec 1) | **40.4** | $2.53 | 8.1 | `$1 / $2.7` | 闭源 / 待发 |
| **Amazon ★** | Amazon Ergo 1.0 (Dec 1) | **38.0** | $1.65 | 14.2 | `$1 / $3` | **开放** |
| **xAI / Grok** | Grok 4.7 (Xhigh) | **35.0** | $7.77 | 24.8 | API / 预览 | 闭源 / 待发 |
| **Tencent Hunyuan** | Tencent Hy4 | **34.6** | $1.03 | 13.6 | `$0.9 / $2.7` | **开放** |
| **DeepSeek** | DeepSeek-V4.1-Flash-1017 (Max) | **33.0** | $0.60 | 13.0 | `$0.15 / $0.6` | **开放** |
| **Thinking Machines ★** | Inkling 2 Small | **31.0** | $1.18 | 19.3 | `$0.3 / $1` | **开放** |
| **Xiaomi MiMo** | MiMo-V2.6-Pro | **30.0** | $0.26 | 37.8 | `$0.435 / $0.87` | **开放** |
| **Mistral AI** | Mistral Large 4 (High) | **26.0** | $2.06 | 18.0 | `$0.7 / $2.1` | **开放** |
| **Qwen (Ref)** | Qwen4-35B-A3B (Xhigh) | **25.0** | $0.55 | N/A | `$0.06 / $0.36` | **开放** |
<!-- AUTO:BENCHMARKS:END -->

> **关键发现：** **Claude Fable 5.2**、**GPT-6.3 Astra** 与 **GPT-6.2 Astra** 的官方标价同为 `$8 / $40`，但在 AA v5.0.2 中 GPT-6.3 Astra 以 **`$6.13/任务`** 跑出 **64.0 分**（6.2 为 `$4.00/任务`），而 Fable 5.2 高达 **`$26.54/任务`**（2.75 亿输出 token）。同样地，**MiniMax M4** 跑出 **46.7 分仅需 `$1.74/任务`**，不到 Kimi K3.1 Pro（`$3.68`）一半。评估 Agent 预算必须核算**每通过任务总成本**而非单价。

---

## 专题审计 · RSI 递归自我改进与自动化研发

[![动态 RSI 三路线分类与验证门禁图：区分权重后训练 θ、自动化模型研发 R 与冻结底座框架进化 H。](assets/rsi-triad.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#rsi)

会调用工具、会反思、会改代码框架，都**不自动等于模型在训练自己的权重**。本专题系统审计 **18 个代表性 RSI 系统**，清晰拆分为权重后训练（`Frontis-MA1`、`RSI-Env`、`DCE+SRCL`、`Evo²`、`R²Orch`）、自动化研发闭环（`Recursive Flint`、`GAIR 801-30B`、`CoworkOS`、`RSI-Dojo`）与冻结底座框架/设施进化（`InfraRSI`、`Dream-RSI`、`SoL-Pi`、`AReaL-RSI`、`SwarmRSI`、`RSIHub`、`Aspire`、`CogRSI`、`因果探索 RSI`）。[进入 RSI 审计面板 →](https://hyfine.github.io/frontier-models-horizon/?lang=zh#rsi)

---

## AI Skill 自动日常更新与重构

本仓库内置了可复用的 AI Agent 技能 **[`frontier-horizon-update`](.github/skills/frontier-horizon-update/SKILL.md)**（配套数据 Schema 与重构核验清单见 [`references/update-checklist.md`](.github/skills/frontier-horizon-update/references/update-checklist.md)），可让 AI 编程助手自主完成“全网检索最新论文/模型/榜单 → 一手来源核验 → 双语数据与文档同步 → SVG/导出/README 自动构建 → 仓库级重构审计 → 全量测试验收”闭环。

### 1. 技能位置与全局安装（可选）

- **仓库内即开即用（GitHub Copilot / VS Code 等自动发现）：** `.github/skills/frontier-horizon-update/SKILL.md`
- **安装到本机用户目录（方便在任意会话通过 `/frontier-horizon-update` 调用）：**

```bash
# GitHub Copilot CLI / VS Code 用户级技能
mkdir -p ~/.copilot/skills
cp -r .github/skills/frontier-horizon-update ~/.copilot/skills/

# Claude Code（可选）
mkdir -p ~/.claude/skills
cp -r .github/skills/frontier-horizon-update ~/.claude/skills/
```

### 2. 日常调用方式与推荐指令

在本仓库目录下唤醒 AI 助手，直接输入斜杠命令或自然语言即可：

| 使用场景 | 推荐 Prompt / 命令 |
|---|---|
| **日常全量自动更新 + 重构** | `/frontier-horizon-update` 或：*“使用 frontier-horizon-update skill，检索自当前 `asOf` 以来最新的前沿大模型发布、arXiv 论文、开源仓库与 AA 榜单变化，完成双语更新、仓库全局审视重构并通过全部校验。”* |
| **仅刷新榜单与开放权重状态** | *“以榜单刷新模式运行 `frontier-horizon-update`：核验 AA Intelligence Index 最新分值/单任务成本及待发开源权重进展，重建产物并校验。”* |
| **仓库健康审计与代码重构** | *“运行 `frontier-horizon-update` 的重构审计阶段：检查 SVG/前端/构建脚本是否存在漂移或隐患，执行 `npm run audit:urls` 并修复问题。”* |

### 3. 内置证据护栏与自动验收门禁

每次自动更新强制执行：只采信一手来源（`https://`）、严守日期精度（未确认到日只写 `YYYY-MM`）、闭源参数绝不猜估、严格区分“承诺开源”与“可下载权重”及许可证差异、防止价格字符串损坏、确保中英双语一致，全部通过 `npm run build && npm run check && npm test && npm run audit:health` 后自动执行 `git commit` 与 `git push` 发布。

---

## 本地浏览与复现验证

无需安装依赖、无需外网 CDN，直接用浏览器打开 `index.html` 即可离线体验完整双语观测站；如需重新构建所有 SVG、导出数据、自动同步 README 并执行全套自检：

```bash
npm run build         # 生成 8 张高清 SVG、JSON/CSV、bundle.js、CATALOG.md、术语表并同步 README
npm run check         # 校验数据一致性、日期边界、零混语泄漏及全部生成产物（含 SVG 与 README）
npm test              # 运行内置 node:test 自动化测试
npm run audit:health  # 审计内部链接、版本对齐与冗余来源别名
npm run audit:urls    # 可选：在线抽检近期一手来源 URL 可达性
```

- **证据规范：** [EVIDENCE.md](EVIDENCE.md) · **更新日志：** [CHANGELOG.md](CHANGELOG.md) · **贡献指南：** [CONTRIBUTING.md](CONTRIBUTING.md) · **引用格式：** [CITATION.cff](CITATION.cff) · **开源协议：** 正文与原创图表采用 **CC BY 4.0**，代码与构建脚本采用 **MIT**（[LICENSE](LICENSE)）。
