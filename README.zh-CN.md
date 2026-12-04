<p align="center"><a href="README.md">English</a> · <b>简体中文</b></p>

<p align="center">
  <a href="https://hyfine.github.io/frontier-models-horizon/?lang=zh">
    <img src="assets/mark.svg" width="76" height="76" alt="Frontier Models Horizon 徽标">
  </a>
</p>

<h1 align="center">Frontier Models Horizon · 前沿大模型视界</h1>

<p align="center">
  <strong>从 117M 稠密预训练到 2.8T 稀疏 MoE、门控 Loop Transformer、百万窗口线性-稀疏混合注意力与异构芯片软硬协同。</strong><br>
  <em>一座一手来源驱动的中英双语前沿大模型全景图谱与交互式观测站（2018 — 2026-12-04）。</em>
</p>

<p align="center">
  <a href="https://hyfine.github.io/frontier-models-horizon/?lang=zh"><strong>打开交互式观测站（中文）→</strong></a> ·
  <a href="CATALOG.md">285 节点完整总表</a> ·
  <a href="docs/architecture-deep-dive.zh-CN.md">架构深度精讲</a> ·
  <a href="docs/trends-2026.zh-CN.md">2026–2027 趋势研判</a> ·
  <a href="EVIDENCE.md">证据与口径规范</a>
</p>

[![2026 前沿大模型六大核心机制动态图：非对称 MoE CED、线性+稀疏混合注意力、门控 Loop Transformer 循环深度、Engram 与 MFlashKV 卸载、多领域 RL 到 MOPD 融合、异构芯片与投机草稿头。](assets/hero-frontier-flow.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#architectures)

> **如何阅读六大机制：** 它们是相互正交的工程杠杆而非单一串联流水线——**M1** 将预填与解码激活量解耦，**M2** 在百万上下文淘汰二次全注意力，**M3** 用深度循环在不倍增权重的前提下换取推理能力，**M4** 把静态记忆与冷 KV 迁出 HBM，**M5** 用 MOPD 融合数十个可验证 RL 专家，**M6** 借 SRAM/昇腾等异构硬件重构解码吞吐。[进入交互式架构实验室 →](https://hyfine.github.io/frontier-models-horizon/?lang=zh#architectures)

---

## 为什么做这个仓库？

跟踪 2026 年底的前沿大模型极易踩进四个认知陷阱：**只看 API Token 单价**却忽略输出长度导致的 6 倍账单差；**把“开放权重”混为一谈**而忽略 MIT/Apache-2.0、商业 MaaS 限制条款与“承诺即将开放”的本质区别；**把总参数与静态 Engram/n-gram 查表混算**；以及**把 Agent 框架改造误当作模型权重自我递归训练（RSI）**。

**Frontier Models Horizon（前沿大模型视界）** 以单一可校验数据源驱动，系统整理 **13 个核心前沿系列**（从 2018 年 6 月 GPT-1 至 2026 年 12 月 3 日 MiniMax M4 共 **285 个核验发版节点**）、**2 个 2026 年 12 月重磅新晋势力**（Amazon Ergo 1.0 与阶跃星辰 Step 5）、**14 项 RSI 实证审计**与 **353 条一手来源**，同时提供零依赖双语交互网页与高清动静态图谱。

---

## 前沿脉搏 · 2026 年 11 月 4 日 — 12 月 4 日

| 日期 | 系列 | 重磅节点 | 核心规格与格局意义 |
|---|---|---|---|
| **2026-12-03** | **MiniMax** | [**MiniMax M4**](https://github.com/MiniMax-AI/MiniMax-M4) | **2.74T 总 / 66B 激活**原生全模态 MoE（`68×384` 选 4+1 + `631M` ViT）、`1M` 窗口、**MSA2 + MFlashKV** SSD 卸载、28 领域并行 RL → MOPD；昇腾 950DT 单芯达 `1,589 tok/s`。API `$0.80/$3.10`，权重官方称“即将发布”（按严格口径暂不计为已开放下载）。 |
| **2026-12-02** | **Google** | [**Gemini 4 Live**](https://aistudio.google.com/docs/changelog?hl=en) | 单端点融合极速实时对话（首音频延迟较 3.8 Live 快 `3×` 以上）与可配置 `LOW/MEDIUM/HIGH` 后台深度思考及异步工具调用。 |
| **2026-12-01** | **Amazon ★** | [**Amazon Ergo 1.0**](https://www.aboutamazon.com/amazon-ergo) | 亚马逊**首个开放权重前沿模型**（`1.1T/55B` MoE、`1M` 窗口、HF 权重）。AA v5.0.1 达 **38 分**（`$1.65/任务`，**美国开放权重第一**）；Trainium3 达 `400+ tok/s`，SRAM 解码芯片 **Trainium3SR** 达 **`2,200 tok/s`**。 |
| **2026-11-30** | **StepFun ★** | [**Step 5**](https://www.openlux.ai/ai-news/397) | `600B/27B` 原生多图+视频 MoE（`$1.00/$2.70`），AA v5.0.1 跑出 **40.4 分**且单任务仅 **`8.1 分钟`**（`109 tok/s`，比 Kimi K3.1 Pro 快 `4.3×`），官方承诺后续开源权重。 |
| **2026-11-23** | **GLM / Z.ai** | [**GLM-5.4**](https://z.ai/blog/glm-5.4) | **首个量产级 Loop Transformer 旗舰**（12-02 开放 API，`$1.40/$4.40`）。28 层循环 2 轮 + 逐 token 写入门控 + 跨轮稀疏 KV 与局部滑窗共享 + 零开销索引复用（`1M` 窗口，`70–200 tok/s`）。 |
| **2026-11-18** | **Google** | [**Gemini 4 Neon**](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) | 跃居 **AA v5.0.1 第三（`61.5`）**，耗时 `13.9 分钟/任务` 全面反超 Carbon（`60.1`）；API `$3/$15`、**缓存读 95% 折扣（`$0.15`）**，统一 `1M` 总窗口。 |
| **2026-11-17** | **OpenAI** | [**GPT-6.2 Astra &amp; Sol**](https://openai.com/index/introducing-gpt-6-2-astra-sol/) | Astra 获 **AA v5.0.1 第二（`62.2`）**，单任务仅 **`$4.00`** / `11.5 分钟`——与 Fable 5.2 单价同为 `$8/$40` 但输出少 **4.2 倍**；Sol 以 `$1.86/任务` 拿到 `57.3` 分。 |
| **2026-11-16** | **通义 / 腾讯** | [**Qwen4-Max**](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max) 与 [**Hy4 flash**](https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/) | Qwen4-Max 以 `2.4T/71B` + `328B` n-gram 登陆云端（AA `43`）；腾讯继 11-04 Apache-2.0 **Hy4 正式版** 后推出 **Hy4 flash**（`224B/12B`，LatentMoE + `64B` Engram），KV 降为 Hy4 的 1/6，API 仅 `$0.07/$0.28`。 |
| **2026-11-09** | **Anthropic / Meta** | [**Claude Fable 5.2**](https://www.anthropic.com/claude-fable-and-mythos-5-2) 与 [**Muse Ember**](https://research.meta.ai/blog/muse-ember) | Fable 5.2 以 **`64.8`** 稳居 AA v5.0.1 第一（`$8/$40`、`$0.20` 缓存读、无阶梯 1M）；Meta 推出高频 Agent 执行档 **Muse Ember**（`$0.10/$0.50`，`512K` 输出）。 |

---

## 按时间选择你的阅读路径

| 预计耗时 | 推荐路径 | 核心收获 |
|---|---|---|
| **3 分钟** | [选型罗盘](https://hyfine.github.io/frontier-models-horizon/?lang=zh#overview) → [AA v5.0.1 帕累托图](https://hyfine.github.io/frontier-models-horizon/?lang=zh#benchmarks) | 按极致能力、单任务性价比、合规开放权重或全模态延迟秒定候选模型，看穿 Token 单价误区。 |
| **15 分钟** | [时间轴回放](https://hyfine.github.io/frontier-models-horizon/?lang=zh#swimlanes) → [演化家族树](#演化家族树20182026) → [架构解剖图](#2026-四大标志性架构与全链路流程图) | 一图看懂 13 大系列如何从稠密基座演进至 2.8T MoE、KDA+DSA、Engram 查表与 Loop 深度循环。 |
| **45 分钟** | [架构深度精讲](docs/architecture-deep-dive.zh-CN.md) · [2026–2027 趋势专论](docs/trends-2026.zh-CN.md) · [完整总表](CATALOG.md) · [术语词表](docs/glossary.zh-CN.md) | 逐条核验 285 个节点、14 项 RSI 实证审计与 6 条可证伪的 2027 工程预测。 |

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

## 时间轨迹与 AA v5.0.1 帕累托前沿

[![2018–2026 上下文扩展轨迹与 2026-12-04 AA Intelligence Index v5.0.1 智能度×单任务成本帕累托前沿图。](assets/trajectory-frontier.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#benchmarks)

> **关键发现：** **Claude Fable 5.2** 与 **GPT-6.2 Astra** 的官方标价同为 `$8 / $40`，但在 AA v5.0.1 全套评测中 Astra 仅输出 **6580 万 token（`$4.00/任务`）**，Fable 5.2 输出高达 **2.75 亿 token（`$26.54/任务`）**。评估 Agent 预算必须核算**每通过任务总成本**而非单价。

---

## 专题审计 · RSI 递归自我改进与自动化研发

[![动态 RSI 三路线分类与验证门禁图：区分权重后训练 θ、自动化模型研发 R 与冻结底座框架进化 H。](assets/rsi-triad.svg)](https://hyfine.github.io/frontier-models-horizon/?lang=zh#rsi)

会调用工具、会反思、会改代码框架，都**不自动等于模型在训练自己的权重**。本专题系统审计 **14 个代表性 RSI 系统**，清晰拆分为权重后训练（`Frontis-MA1`、`DCE+SRCL`、`Evo²`、`R²Orch`）、自动化研发闭环（`Recursive Flint`、`GAIR 801-30B`、`CoworkOS`）与冻结底座框架进化（`Dream-RSI`、`SoL-Pi`、`AReaL-RSI`、`SwarmRSI`、`RSIHub`、`Aspire`、`CogRSI`）。[进入 RSI 审计面板 →](https://hyfine.github.io/frontier-models-horizon/?lang=zh#rsi)

---

## 本地浏览与复现验证

无需安装依赖、无需外网 CDN，直接用浏览器打开 `index.html` 即可离线体验完整双语观测站；如需重新构建所有 SVG、导出数据并执行完整性自检：

```bash
node scripts/build.mjs          # 重新生成 8 张高清 SVG、JSON/CSV、bundle.js 与 CATALOG.md
node scripts/build.mjs --check  # 校验数据一致性、日期边界、零混语泄漏与生成产物同步
```

- **证据规范：** [EVIDENCE.md](EVIDENCE.md) · **贡献指南：** [CONTRIBUTING.md](CONTRIBUTING.md) · **引用格式：** [CITATION.cff](CITATION.cff) · **开源协议：** 正文与原创图表采用 **CC BY 4.0**，代码与构建脚本采用 **MIT**（[LICENSE](LICENSE)）。
