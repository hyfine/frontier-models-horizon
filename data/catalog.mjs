import { readFileSync } from 'node:fs';

export const asOf = '2026-12-15';

export const methodology = {
  en: [
    'Scope: 13 core frontier model families spanning general language, reasoning, coding, native multimodal understanding, and gated research branches from each lineage’s origin (2018) through 2026-12-15, plus a dedicated Emerging Frontier Entrants spotlight (Amazon Ergo 1.0, StepFun Step 5, Thinking Machines Inkling 2) and a separate RSI Training track.',
    'Consolidation: Same-day size variants and Base/Instruct pairs are grouped cleanly; quantization formats, regional mirrors, and silent server snapshots are excluded. Pure image/video generators, pure TTS/ASR, embeddings, and rerankers remain outside the main general-LLM lineage count.',
    'Dates & precision: Official announcements or first public availability dates take precedence. API vs. product, preview vs. GA, and announcement vs. open-weight release are tracked distinctly. YYYY-MM and YYYY denote verified month/year precision—never fabricated as the 1st of the month. Hugging Face repo creation timestamps are never treated as release dates.',
    'Parameters: B = billion, T = trillion. Sparse MoE models always list Total / Active parameters per token. Undisclosed proprietary counts and architectures are explicitly marked "Undisclosed"—never estimated from rumors.',
    'Context windows: Reported in tokens (preserving K/M or exact counts). Training length, native window, YaRN/RoPE extensions, unified input+output budgets (e.g., Gemini 4), and max output caps are explicitly separated.',
    'Benchmarks: Unified cross-family snapshot from Artificial Analysis Intelligence Index v5.0.2 (as of 2026-12-14; same 9-eval 4-pillar v5 scale introduced Oct 2026, weighting Knowledge Work, Coding, Science, and General Knowledge at 25% each). Represents highest-observed public configurations—NOT equal-budget rankings, and NOT directly comparable to legacy v4.3.2 scores.',
    'Cost & speed metrics: Cost per Task ($/task) reflects token price × output verbosity—explaining why GPT-6.3 Astra ($8/$40, $6.13/task) and GPT-6.2 Astra ($4.00/task) cost 4×–6× less per task than Claude Fable 5.2 ($26.54/task) at identical list rates. Speed is reported in Time per Task (minutes, lower is better).',
    'Open weights ≠ OSI Open Source: MIT and Apache-2.0 are clearly separated from custom or MaaS-restricted licenses (Llama, Muse, Kimi K3.1, Mistral Ecosystem Open-Weight, Tencent Hy License 1.0). Promised future weights (e.g., MiniMax M4, GLM-5.4, Step 5) are NOT counted as open weights until downloadable.',
    'Evidence tiers: Every record cites primary vendor announcements, official changelogs, model cards, arXiv technical reports, or independent evaluations. Missing entries are marked N/A—never zero-filled or mixed with vendor self-reported scores.'
  ],
  zh: [
    '范围：覆盖 13 个核心前沿模型系列（2018 起至 2026-12-15）的通用语言、推理、代码、原生多模态与受控研究分支，另设“2026 年底新晋前沿势力”专栏（Amazon Ergo 1.0、StepFun Step 5、Thinking Machines Inkling 2）与独立 RSI 训练专题，不混计主线节点。',
    '归并口径：合并同日同代尺寸变体与 Base/Instruct 配对；不逐一罗列量化格式、镜像或静默修订。纯文生图/视频、纯语音、Embedding 与 Reranker 不计入通用语言主线。',
    '日期与精度：以官方公告或首次对外可用日为准；区分 API 与产品、预览与 GA、公告日与开权重日。YYYY-MM/YYYY 明确表示仅核实到月/年，绝不伪造月初；不使用 Hugging Face 建仓时间充当发布日。',
    '参数口径：B=十亿，T=万亿；MoE 必须同时标明总参数与每 token 激活量。未公开的闭源参数与架构统一标注“未公开”，绝不引用网络传闻估算。',
    '上下文窗口：以 token 为单位，区分训练长度、原生窗口、外推扩展、输入输出共享总窗口（如 Gemini 4）与最大输出上限。',
    '性能评测：采用 Artificial Analysis Intelligence Index v5.0.2（截至 2026-12-14 快照，与 v5.0.1 沿用同一 9 项 4 支柱 v5 口径，知识工作、代码、科学、通用各占 25%）。展示各家最高观测配置，不是等预算排名，且严禁与旧版 v4.3.2 分数直接相减。',
    '成本与耗时：Cost per Task（美元/任务）= token 单价 × 输出长度，因此标价同为 $8/$40 的 GPT-6.3 Astra（$6.13/任务）与 Claude Fable 5.2（$26.54/任务）单任务开销相差 4.3 倍；速度列为 Time per Task（分钟，越低越好）。',
    '开放权重 ≠ OSI 开源：严格区分 MIT / Apache-2.0 与自定义商业/MaaS 限制许可（Llama、Muse、Kimi K3.1、Mistral Large 4、Tencent Hy License 1.0 等）；尚未交付的“承诺开放权重”（如 MiniMax M4、GLM-5.4、Step 5）在可下载前绝不计作已开放。',
    '来源分级：所有节点追溯至官方公告、更新日志、模型卡、arXiv 技术报告或独立评测；缺测一律标 N/A，不补零，不把厂商自报分混入统一总榜。'
  ]
};

export const sourceAliases = {
  'openai-log': ['OpenAI API Changelog', 'https://developers.openai.com/api/docs/changelog', 'Official Docs'],
  'claude-docs': ['Anthropic Claude Models Overview', 'https://platform.claude.com/docs/en/models/overview', 'Official Docs'],
  'claude-cards': ['Anthropic System Cards Directory', 'https://www.anthropic.com/system-cards', 'Official Docs'],
  'google-log': ['Gemini API Release Notes', 'https://aistudio.google.com/docs/changelog?hl=en', 'Official Docs'],
  'deepseek-log': ['DeepSeek API Updates', 'https://api-docs.deepseek.com/updates/', 'Official Docs'],
  'minimax-log': ['MiniMax Model Release Notes', 'https://platform.minimax.io/docs/release-notes/models', 'Official Docs'],
  'minimax-m4-gh': ['MiniMax-AI/MiniMax-M4 Official Repository', 'https://github.com/MiniMax-AI/MiniMax-M4', 'Official Repo'],
  'kimi-news': ['Kimi Code What’s New', 'https://www.kimi.com/code/docs/en/kimi-code/whats-new.html', 'Official Docs'],
  'aa-board': ['Artificial Analysis Model Leaderboard', 'https://artificialanalysis.ai/leaderboards/models', 'Independent Eval'],
  'aa-method': ['AA Intelligence Index v5 Methodology', 'https://artificialanalysis.ai/methodology/intelligence-benchmarking', 'Independent Eval'],
  'aa-gpt-6-3-astra': ['Artificial Analysis: GPT-6.3 Astra', 'https://artificialanalysis.ai/models/gpt-6-3-astra', 'Independent Eval'],
  'aa-minimax-m4': ['Artificial Analysis: MiniMax M4', 'https://artificialanalysis.ai/models/minimax-m4/providers', 'Independent Eval'],
  'aa-glm-5-4': ['Artificial Analysis: GLM-5.4', 'https://artificialanalysis.ai/models/glm-5-4', 'Independent Eval'],
  'llama-history': ['Meta Llama Models Repository', 'https://github.com/meta-llama/llama-models', 'Official Repo'],
  'glm-history': ['Z.ai GLM-5 Repository', 'https://github.com/zai-org/GLM-5', 'Official Repo'],
  'glm-5-4-docs': ['Z.ai GLM-5.4 Developer Overview', 'https://docs.z.ai/guides/llm/glm-5.4', 'Official Docs'],
  'mimo-home': ['Xiaomi MiMo Research Hub', 'https://mimo.xiaomi.com/', 'Official Site'],
  'mimo-v2-6': ['Xiaomi MiMo-V2.6 Release Announcement', 'https://mimo.xiaomi.com/mimo-v2-6', 'Official Announcement'],
  'hunyuan-home': ['Tencent Hunyuan Model Directory', 'https://hunyuan.tencent.com/model/hy-model', 'Official Docs'],
  'hunyuan-api': ['Tencent Cloud Hunyuan API Specs', 'https://cloud.tencent.com/document/product/1729/104753', 'Official Docs'],
  'hunyuan-launch': ['Tencent Unveils Hunyuan Announcement', 'https://www.tencent.com/tencent-unveils-hunyuan-its-proprietary-large-foundation-model-on-tencent-cloud/', 'Official Announcement'],
  'hunyuan-vision': ['Tencent Hunyuan Vision Model Catalog', 'https://hunyuan.tencent.com/modelSquare/home/list?modelKey=VisionUnderstand', 'Official Catalog'],
  'hy3-news': ['Tencent Hy3 GA Announcement', 'https://www.tencent.com/en-us/articles/2202386.html', 'Official Announcement'],
  'hy4-news': ['Tencent Hy4 Preview Announcement', 'https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/', 'Official Announcement'],
  'hy4-ga-news': ['Tencent Launches Hy4 GA Announcement', 'https://www.tencent.com/zh-hk/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/', 'Official Announcement'],
  'hy4-flash-news': ['Tencent Launches Hy4 flash Announcement', 'https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/', 'Official Announcement'],
  'hy4-flash-research': ['Tencent Hy4 flash Research Note', 'https://hy.tencent.com/research/hy4-flash', 'Official Research'],
  'glm-api': ['Zhipu / Z.ai Model Overview', 'https://docs.bigmodel.cn/cn/guide/start/model-overview', 'Official Docs'],
  'grok-docs': ['xAI Grok API Models Documentation', 'https://docs.x.ai/developers/models', 'Official Docs'],
  'argon-docs': ['Gemini 4 Argon Model Docs', 'https://ai.google.dev/gemini-api/docs/models/gemini-4-argon?hl=en', 'Official Docs'],
  'fable52': ['Introducing Claude Fable 5.2 & Mythos 5.2', 'https://www.anthropic.com/claude-fable-and-mythos-5-2', 'Official Announcement'],
  'carbon-docs': ['Gemini 4 Carbon Model Docs', 'https://aistudio.google.com/docs/models/gemini-4-carbon', 'Official Docs'],
  'hydrogen-docs': ['Gemini 4 Hydrogen Model Docs', 'https://aistudio.google.com/docs/models/gemini-4-hydrogen', 'Official Docs'],
  'neon-blog': ['Introducing Gemini 4 Neon (Google Blog)', 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/', 'Official Announcement'],
  'neon-card': ['Gemini 4 Neon Model Card (DeepMind)', 'https://deepmind.google/models/model-cards/gemini-4-neon/', 'Model Card'],
  'qwen4-release': ['Alibaba Cloud Unveils Qwen4-Max', 'https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max', 'Official Announcement'],
  'qwen4-docs': ['Qwen4-Max API Specs & Pricing', 'https://www.qwencloud.com/models/qwen4-max', 'Official Docs'],
  'amazon-ergo': ['Introducing Amazon Ergo (About Amazon)', 'https://www.aboutamazon.com/amazon-ergo', 'Official Announcement'],
  'step5-eval': ['Step 5 vs Kimi K3.1 Pro AA v5 Analysis', 'https://www.openlux.ai/ai-news/397', 'Independent Analysis']
};

const prefixes = {
  hf: ['https://huggingface.co/', 'Model Card'],
  gh: ['https://github.com/', 'Official Repo'],
  oa: ['https://openai.com/index/', 'Official Announcement'],
  od: ['https://developers.openai.com/api/docs/models/', 'Official Docs'],
  an: ['https://www.anthropic.com/news/', 'Official Announcement'],
  qb: ['https://qwenlm.github.io/blog/', 'Official Blog'],
  qa: ['https://qwen.ai/blog?id=', 'Official Blog'],
  za: ['https://z.ai/blog/', 'Official Blog'],
  gg: ['https://blog.google/', 'Official Blog'],
  fb: ['https://about.fb.com/news/', 'Official Announcement'],
  mi: ['https://mistral.ai/news/', 'Official Announcement'],
  xa: ['https://x.ai/news/', 'Official Announcement'],
  ar: ['https://arxiv.org/abs/', 'Technical Report'],
  mr: ['https://research.meta.ai/blog/', 'Official Research'],
  md: ['https://docs.mistral.ai/models/', 'Official Docs'],
  km: ['https://www.kimi.com/en/blog/', 'Official Blog']
};

export function resolveSource(ref) {
  if (sourceAliases[ref]) {
    const [title, url, kind] = sourceAliases[ref];
    return { id: ref, title, url, kind };
  }
  const split = ref.indexOf(':');
  const prefix = ref.slice(0, split);
  const path = ref.slice(split + 1);
  if (!prefixes[prefix]) throw new Error(`Unknown source: ${ref}`);
  const [base, kind] = prefixes[prefix];
  return { id: ref, title: path.replaceAll('/', ' / ').replace(/\/$/, ''), url: base + path, kind };
}

export const families = [
  {
    id: 'openai', name: 'OpenAI', nameZh: 'OpenAI', series: 'GPT · o-series · gpt-oss',
    color: '#0e8590', compare: 'gpt-6-3-astra', originYear: 2018, region: 'US',
    thesis: 'From decoder-only pretraining and RLHF to test-time reasoning, concise GPT-6.2 economics, and native audio/video + 24-hour Persistent GPT-6.3 Astra.',
    thesisZh: '从自回归预训练、RLHF 对齐走向推理时计算，再到精炼输出的 GPT-6.2 与支持原生音视频及 24 小时 Persistent 模式的 GPT-6.3 Astra。',
    evolution: [
      'GPT-1/2/3 established decoder-only scaling laws; InstructGPT & ChatGPT turned RLHF alignment into a universal interface.',
      'GPT-4o pushed native multimodality while o1/o3 pioneered test-time reasoning compute scaling.',
      'GPT-5 unified general work & reasoning; GPT-6.2 cut per-task cost via conciseness; GPT-6.3 Astra (Dec 11) added native audio+video and 24-hour Persistent mode (AA 64.0 at $6.13/task).'
    ],
    evolutionZh: [
      'GPT-1/2/3 奠定 decoder-only 缩放法则；InstructGPT 与 ChatGPT 将指令对齐变为大众入口。',
      'GPT-4o 推进原生多模态，o1/o3 开创测试时推理算力扩展路线。',
      'GPT-5 整合通用与推理；GPT-6.2 借精炼输出压低单任务成本；GPT-6.3 Astra（12-11）补齐原生音视频并新增 24 小时 Persistent 模式（AA 64.0 / $6.13）。'
    ],
    caution: 'Proprietary backbone parameter counts and Dense/MoE architecture remain undisclosed since GPT-4. GPT-6.3 Astra triggers $16/$60 rates above 272K input and does not support Ultrafast mode.',
    cautionZh: 'GPT-4 之后闭源主干参数与架构均未公开；GPT-6.3 Astra 输入超 272K 触发 $16/$60 阶梯价且不支持 Ultrafast。',
    use: 'Complex coding, native audio/video analysis, long-horizon persistent research (GPT-6.3 Astra), and high-value agents (GPT-6.2 Sol).',
    useZh: '复杂代码工程、原生音视频分析、跨小时持久研究（GPT-6.3 Astra）及高性价比 Agent（GPT-6.2 Sol）。',
    comparison: ['Proprietary API; gpt-oss open', 'Text + Image + Audio + Video (6.3)', 'Concise reasoning & 24h Persistent', 'Parameters undisclosed; >272K 2× rate'],
    comparisonZh: ['API 闭源；gpt-oss 另线开放', '6.3 原生文图音视频', '精炼推理 / 24h 持久模式', '参数未公开；>272K 触发阶梯价']
  },
  {
    id: 'anthropic', name: 'Anthropic', nameZh: 'Anthropic', series: 'Claude · Fable · Mythos',
    color: '#c4683f', compare: 'claude-fable-5-2', originYear: 2023, region: 'US',
    thesis: 'Long-horizon software engineering, Constitutional AI, adaptive thinking, and dual-safeguard frontier tiers (Fable / Mythos).',
    thesisZh: '长上下文、可控混合推理、软件工程自治与双轨防护旗舰（Fable 公开 / Mythos 受限）。',
    evolution: [
      'Claude 1/2 pioneered Constitutional AI and 100K–200K context windows.',
      'Claude 3.5 Sonnet transformed coding & computer use; 3.7 introduced hybrid extended thinking.',
      'Claude 4 through 5.5 scaled autonomous engineering; Fable 5.2 / Mythos 5.2 leads AA v5.0.1 (64.8) with flat 1M pricing and $0.20 cache reads.'
    ],
    evolutionZh: [
      'Claude 1/2 确立 Constitutional AI 与 100K–200K 长上下文标杆。',
      'Claude 3.5 Sonnet 重塑编程与计算机操作体验；3.7 推出混合扩展思考。',
      'Claude 4 至 5.5 持续领跑长程编码；Fable 5.2 登顶 AA v5.0.1（64.8），并提供无阶梯 1M 窗口与 $0.20 缓存读。'
    ],
    caution: 'Parameters and architecture are undisclosed. Default Fallback endpoints can route across models; Mythos 5.2 requires institutional vetting.',
    cautionZh: '主干参数与架构均未公开；含 Fallback 的端点不等于无回退单模型测量；Mythos 5.2 需机构审批。',
    use: 'Hardest multi-hour software refactors, formal verification, and high-stakes research (Fable 5.2); Opus 5.5 for daily flagship work.',
    useZh: '最高难度长程重构、形式化验证与研究任务（Fable 5.2）；日常旗舰推荐 Opus 5.5。',
    comparison: ['Proprietary API', 'Text + Image → Text', 'Long-horizon coding & verification', 'Fallback & verbosity drive task cost'],
    comparisonZh: ['API 闭源', '图文 → 文本', '长程代码 / 深度验证', 'Fallback 与长输出显著抬高单任务成本']
  },
  {
    id: 'google', name: 'Google', nameZh: 'Google', series: 'PaLM · Gemini · Gemma',
    color: '#2d8a4e', compare: 'gemini-4-neon', originYear: 2022, region: 'US',
    thesis: 'Native omni-modality, unified 1M-token windows, rapid execution tiers (Carbon / Neon / Hydrogen / Live), and Apache-2.0 Gemma 4.',
    thesisZh: '原生全模态、统一百万 token 窗口、多档思考（Carbon/Neon/Hydrogen/Live）与 Apache-2.0 开放家族 Gemma 4。',
    evolution: [
      'PaLM/PaLM 2 laid Pathways foundations; Gemini 1.0–1.5 brought native multimodality and 1M–2M MoE context.',
      'Gemini 2.0–3.8 scaled configurable thinking budgets and Flash workhorses while Gemma 1–3 served edge/local deployments.',
      'Gemini 4 stratified into Carbon (max depth), Neon (61.5 AA at $3/$15 & 95% cache discount), Hydrogen (everyday), and Live (real-time audio + async thinking).'
    ],
    evolutionZh: [
      'PaLM 奠基，Gemini 1.0/1.5 率先落地原生多模态与百万级 MoE 上下文。',
      'Gemini 2.0–3.8 强化可控思考与 Flash 高效档，Gemma 1–3 深耕本地部署。',
      'Gemini 4 形成 Carbon（深度）、Neon（61.5 分、$3/$15、95% 缓存折扣）、Hydrogen（日常）与 Live（极速语音+异步思考）全矩阵。'
    ],
    caution: 'Gemini 4 uses a unified 1,048,576 input+output token window—long outputs consume the same budget. Gemma 4 switched to Apache-2.0 (unlike earlier Gemma licenses).',
    cautionZh: 'Gemini 4 输入输出共享 1,048,576 总窗口；Gemma 4 已改用 Apache-2.0，不同于早期自定义许可。',
    use: 'Dense multimodal files (PDFs, video, audio), real-time voice agents (Live), and Pareto-efficient coding (Neon / Hydrogen).',
    useZh: '超长图文音视频材料、实时语音 Agent（Live）与高性价比工程任务（Neon / Hydrogen）。',
    comparison: ['Gemini API; Gemma 4 Apache-2.0', 'Text + Image + Audio + Video', 'Native omni-modality & 1M speed', 'Unified 1M window shares input+output'],
    comparisonZh: ['Gemini API；Gemma 4 Apache-2.0', '文图音视频全模态', '原生全模态 / 百万窗口效率', '输入输出共享 1M 总窗口']
  },
  {
    id: 'meta', name: 'Meta', nameZh: 'Meta', series: 'Llama · Muse',
    color: '#2b68cf', compare: 'muse-wonder', originYear: 2023, region: 'US',
    thesis: 'Llama catalyzed the global open-weight ecosystem; Muse Superintelligence Labs charts a new natively multimodal & personal-agent path.',
    thesisZh: 'Llama 点燃全球开放权重生态；Muse 实验室另辟原生多模态与个人/专业 Agent 新路线。',
    evolution: [
      'LLaMA 1 through Llama 3.3 built the global open dense backbone (1B to 405B) and vision/edge ecosystem.',
      'Llama 4 shifted the open line to sparse MoE (Scout 109B/17B at 10M; Maverick 400B/17B at 1M).',
      '2026 introduced the Muse lineage: proprietary Wonder & Ember ($0.10/$0.50 agent runner) alongside open-weight Spark Open (816B/42B) and Apache-2.0 Glimmer 30B.'
    ],
    evolutionZh: [
      'LLaMA 至 Llama 3.3 构建全球最广泛的开放稠密模型与端侧/视觉生态。',
      'Llama 4 全面转向稀疏 MoE（Scout 10M 与 Maverick 1M）。',
      '2026 年开辟 Muse 新线：闭源 Wonder 与高频执行档 Ember（$0.10/$0.50）并存，同时开放 Spark Open（816B/42B）与 Apache-2.0 Glimmer 30B。'
    ],
    caution: 'Muse is NOT Llama 5 and uses a distinct Muse Model License (except Apache-2.0 Glimmer). Scout’s 10M context does not apply to Maverick.',
    cautionZh: 'Muse 不能视为 Llama 5，Spark Open 采用独立 Muse 许可（仅 Glimmer 为 Apache-2.0）；Scout 10M 窗口不等同 Maverick。',
    use: 'Self-hosted open deployments (Llama / Glimmer / Spark Open) and high-volume planner/executor agent loops (Wonder + Ember).',
    useZh: '可控私有化部署（Llama / Glimmer / Spark Open）及规划-执行分离的高频 Agent 链路（Wonder + Ember）。',
    comparison: ['Llama/Glimmer/Spark open; Wonder API', 'Native multimodal / Agent', 'Open ecosystem & active memory', 'Muse license ≠ Llama or Apache-2.0'],
    comparisonZh: ['Llama/Glimmer/Spark 开放；Wonder 闭源', '原生多模态 / Agent', '开放生态 / 主动记忆', 'Muse 许可不等同 Llama 或 Apache-2.0']
  },
  {
    id: 'deepseek', name: 'DeepSeek', nameZh: 'DeepSeek', series: 'V-series · R1 · Coder',
    color: '#4c59cf', compare: 'deepseek-v4-1-flash-1214', originYear: 2023, region: 'CN',
    thesis: 'Systems-first MIT open-weight engineering: fine-grained MoE, MLA, GRPO, CSA2 (890 B/tok KV), Engram memory, asymmetric CED (8B/16B), and parallel-tool CUA agents.',
    thesisZh: '系统协同驱动的 MIT 开放路线：细粒度 MoE、MLA、GRPO、CSA2（890 B/tok 极简 KV）、Engram、非对称 CED（8B/16B）与并行工具 CUA Agent。',
    evolution: [
      'DeepSeekMoE, GRPO (DeepSeekMath), and MLA (V2) redefined open-weight KV and RL efficiency.',
      'V3 (671B/37B FP8 + MTP) and R1 (MIT pure-RL reasoning) reshaped the entire open reasoning landscape.',
      'V4.1-Flash pioneered CED (8B prefill / 16B decode), CSA2 FP4 KV, & Engram; Dec 14 V4.1-Flash-1214 (jointly trained on NVIDIA + Ascend 950DT) added parallel tool calling, OSWorld 83.3* CUA, and Terminal-Bench 4.1 61.1.'
    ],
    evolutionZh: [
      'DeepSeekMoE、GRPO 与 V2 的 MLA 彻底改写了开放模型的 KV 缓存与强化学习效率。',
      'V3（FP8 + MTP）与 R1（MIT 纯 RL 推理）引领全球开源推理浪潮。',
      'V4.1-Flash 首创非对称 CED（8B/16B）、CSA2 FP4 KV 与 Engram；12-14 发布的 V4.1-Flash-1214（英伟达+昇腾 950DT 联合训练）借并行工具调用与 CUA 将 Terminal-Bench 4.1 提至 61.1、OSWorld 提至 83.3*。'
    ],
    caution: 'V4.1-Flash activates 8B in prefill and 16B in decode; 552B backbone excludes 196B Engram + ~15B ViT/DSpark (763B stored, 510 GB on disk). Independent AA v5.0.2 run for 1214 is still pending.',
    cautionZh: 'V4.1 预填 8B 与解码 16B 分阶段计算；552B 骨干不含 196B Engram 与 ViT/DSpark（完整存储 763B / 510 GB）；1214 版本尚待独立 AA v5.0.2 评测。',
    use: 'MIT self-hosting, parallel-tool coding & desktop CUA agents (V4.1-Flash-1214), and ultra-low-KV (2.3 GB @ 1M) inference systems.',
    useZh: 'MIT 自由部署、并行工具编程与桌面操作 CUA Agent（V4.1-Flash-1214）及极致低 KV（1M 仅 2.3 GB）推理集群。',
    comparison: ['Open weights (MIT)', 'Text + Image → Text (CUA)', '2.3GB 1M KV & parallel tools', '510GB total disk incl. 196B Engram'],
    comparisonZh: ['开放权重 MIT', '图文 → 文本（强化 CUA）', '1M 仅 2.3GB KV / 并行工具', '含 196B Engram 磁盘共 510GB']
  },
  {
    id: 'qwen', name: 'Qwen (Alibaba)', nameZh: '通义千问 Qwen', series: 'Qwen · QwQ · Coder · VL/Omni',
    color: '#884ec9', compare: 'qwen4-max', originYear: 2023, region: 'CN',
    thesis: 'Full-spectrum size coverage (0.5B to 2.4T), multilingual & multimodal breadth, Gated DeltaNet hybrid attention, and parametric n-gram embeddings.',
    thesisZh: '全尺寸谱系（0.5B–2.4T）、多语言与全模态覆盖、Gated DeltaNet 混合注意力与参数化 n-gram 嵌入。',
    evolution: [
      'Qwen 1–2.5 established Apache-2.0 dominance across edge, Coder, Math, VL, Omni, and QwQ reasoning.',
      'Qwen3 unified thinking modes and pioneered Gated DeltaNet hybrid attention (Qwen3-Next 80B/3B).',
      'Qwen3.8 opened Max-tier weights (2.4T/95B) and Flash-Next (QSA + n-gram); Qwen4-Max (Nov 16) scaled to 2.4T/71B + 328B n-gram (AA 43), followed by Apache-2.0 Qwen4-35B-A3B (Dec 4, AA 25 #1 <150B).'
    ],
    evolutionZh: [
      'Qwen 1–2.5 在端侧、代码、数学、视觉、全模态与 QwQ 推理建立全面开源版图。',
      'Qwen3 统一思考开关，并借 Qwen3-Next（80B/3B）引入 Gated DeltaNet 混合注意力。',
      'Qwen3.8 首开 2.4T/95B 旗舰权重与 Flash-Next 预演；Qwen4-Max（11-16）达 AA 43，12-04 开放 Apache-2.0 的 Qwen4-35B-A3B（AA 25，150B 以下开放第一）。'
    ],
    caution: 'Qwen4-Max remains proprietary API only; Qwen4-35B-A3B is Apache-2.0 open-weight, but its 20B PLE n-gram + 2B MTP bring total stored weights to 56.8B (plan VRAM accordingly).',
    cautionZh: 'Qwen4-Max 仍仅限云端 API；Qwen4-35B-A3B 已按 Apache-2.0 开放，但含 20B PLE n-gram 与 2B MTP 后磁盘/显存总重达 56.8B，部署不可只按 3B 激活估算。',
    use: 'Multilingual & Chinese enterprise workloads, Apache-2.0 local deployment (Qwen4-35B-A3B / Qwen3.8), and 1M multimodal cloud tasks (Qwen4-Max).',
    useZh: '中文/多语言企业应用、本地 Apache-2.0 部署（Qwen4-35B-A3B / Qwen3.8）与云端多模态主力（Qwen4-Max）。',
    comparison: ['Qwen4-35B-A3B & 3.x open; Max API', 'Text + Image + Video → Text', 'Full size ladder & DeltaNet/QSA', '56.8B stored weight incl. PLE n-gram'],
    comparisonZh: ['Qwen4-35B-A3B 与 3.x 开放；Max API', '文图视频 → 文本', '全尺寸谱系 / DeltaNet+QSA', '35B-A3B 含 n-gram 实存 56.8B']
  },
  {
    id: 'glm', name: 'GLM / Z.ai', nameZh: '智谱 GLM / Z.ai', series: 'ChatGLM · GLM-4/5 · Loop',
    color: '#3c5e9c', compare: 'glm-5-4', originYear: 2022, region: 'CN',
    thesis: 'From bilingual ChatGLM to MIT MoE coding agents, IndexShare 1M sparse attention, and the first production Loop Transformer flagship (GLM-5.4).',
    thesisZh: '从中英双语开源先驱走向 MIT 大 MoE 代码 Agent，并凭借 GLM-5.4 率先落地首个量产级 Loop Transformer 旗舰。',
    evolution: [
      'GLM-130B and ChatGLM-6B catalyzed bilingual consumer-GPU adoption; GLM-4 expanded to 1M and vision.',
      'GLM-4.5 through GLM-5.3 scaled MoE + DSA + slime async RL + IndexShare to multi-hour engineering.',
      'GLM-5.4 (Nov 23 / Dec 2 API) loops 28 layers ×2 with write gates & cross-loop KV, leaping +9.7 pts on AA v5.0.2 to 41.7 (11.9% hallucination rate).'
    ],
    evolutionZh: [
      'GLM-130B 与 ChatGLM-6B 开启消费级显卡双语开源生态；GLM-4 拓展百万窗口与视觉。',
      'GLM-4.5 至 5.3 依托 MoE + DSA + slime 异步 RL + IndexShare 攻坚长程代码工程。',
      'GLM-5.4（11-23 发布 / 12-02 API）将 28 层循环 2 轮，AA v5.0.2 跃升 +9.7 分至 41.7（幻觉率仅 11.9%）。'
    ],
    caution: 'GLM-5.3 is text-only while GLM-5.3-Flash is a separate 320B/18B MIT multimodal backbone. GLM-5.4 open weights are planned with no release date yet ($5.08/task on AA).',
    cautionZh: 'GLM-5.3 仅支持文本，5.3-Flash 才是独立重训的 320B/18B 多模态 MIT 底座；GLM-5.4 开放权重暂无确切日期（AA 每任务 $5.08）。',
    use: 'Long-horizon agentic coding, low-hallucination reasoning & Loop Transformer research (GLM-5.4), and MIT self-hosting (GLM-5.2 / 5.3-Flash).',
    useZh: '长程代码 Agent、低幻觉推理与 Loop 架构研究（GLM-5.4）以及 MIT 自部署（GLM-5.2 / 5.3-Flash）。',
    comparison: ['5.x open (MIT/custom); 5.4 API', '5.3 text; 5.3-Flash/5.4 multimodal', 'Loop depth & 11.9% hallucination', '5.4 weights pending; $5.08/task'],
    comparisonZh: ['5.x 开放；5.4 目前 API 首发', '5.3 纯文；5.3-Flash/5.4 多模态', '循环深度 / 11.9% 低幻觉', '5.4 权重待发；单任务成本偏高']
  },
  {
    id: 'minimax', name: 'MiniMax', nameZh: 'MiniMax', series: 'abab · Text-01 · M1–M4',
    color: '#d45b5f', compare: 'minimax-m4', originYear: 2023, region: 'CN',
    thesis: 'Linear & sparse attention pioneers scaling from Lightning Attention and low-active M2 to 2.74T multimodal M4 with MFlashKV SSD offloading.',
    thesisZh: '线性与稀疏注意力先驱：从 Lightning Attention、低激活 M2 跃升至 2.74T 全模态 M4 与 MFlashKV SSD 卸载。',
    evolution: [
      'Text-01 (456B/45.9B) and M1 (Apache-2.0 CISPO) proved hybrid linear attention at 1M–4M scale.',
      'M2 through M2.7 delivered ultra-efficient 230B/10B coding agents; M3/M3.1-Flash introduced MSA sparse attention.',
      'MiniMax M4 (Dec 3) leaped to 2.74T/66B multimodal MoE (MSA2 + MFlashKV + 28-domain MOPD) and scored 46.7 on AA v5.0.2 at just $1.74/task (#1 Chinese model).'
    ],
    evolutionZh: [
      'Text-01 与 M1（Apache-2.0）验证了百万级上下文线性混合注意力与长链 RL 路线。',
      'M2–M2.7 以 230B/10B 打造高性价比代码 Agent；M3/M3.1-Flash 引入 MSA 稀疏注意力。',
      'MiniMax M4（12-03）以 2.74T/66B 全模态 MoE（MSA2 + MFlashKV + 28 领域 MOPD）在 AA v5.0.2 跑出 46.7 分且仅 $1.74/任务（中文阵营榜首）。'
    ],
    caution: 'MiniMax M4 weights remain pending safety evaluations as of 2026-12-14—do not count M4 as currently downloadable open weights yet. M3/M3.1-Flash weights are live.',
    cautionZh: '截至 2026-12-14，MiniMax M4 权重仍待安全评测后发布，暂不计为已开放下载权重；M3 / M3.1-Flash 权重已可下载。',
    use: 'Cost-sensitive 1M coding/3D/GUI multimodal agents ($1.74/task on AA) and non-NVIDIA hardware inference optimization.',
    useZh: '高性价比百万上下文代码/3D/GUI 多模态 Agent（AA 仅 $1.74/任务）及非英伟达算力协同推理。',
    comparison: ['M3/M3.1 open; M4 weights pending', 'Text + Image + Video → Text', 'AA 46.7 at $1.74 · MSA2/MFlashKV', 'Promised M4 weights ≠ live yet'],
    comparisonZh: ['M3/M3.1 已开放；M4 权重待发', '文图视频 → 文本', 'AA 46.7 / $1.74 · MSA2/MFlashKV', '“即将开放权重”不等于已可下载']
  },
  {
    id: 'mimo', name: 'Xiaomi MiMo', nameZh: '小米 MiMo', series: 'MiMo-7B · V2-Flash · V2.6',
    color: '#d47422', compare: 'mimo-v2-6-pro', originYear: 2025, region: 'CN',
    thesis: 'MIT-licensed reasoning and omnimodal scaling from 7B to 1.02T/42B MoE with 5:1 SWA hybrid attention, async joint RL, and MOPD2 distillation.',
    thesisZh: '全系 MIT 许可：从 7B 推理一路扩展至 1.02T/42B 原生全模态 MoE，主打 5:1 滑窗混合注意力、异步联合 RL 与 MOPD2 蒸馏。',
    evolution: [
      'MiMo-7B & VL-7B showed pretraining + RL-Zero reasoning gains in compact MIT checkpoints.',
      'V2-Flash (309B/15B) established 5:1 SWA/global attention and 3-layer MTP; V2.5 scaled to 1.02T/42B Pro.',
      'V2.6 (Sep 22, 2026) unified text/image/audio/video under MIT alongside RL training code, MOPD2 checkpoints, and 20× UltraSpeed serving.'
    ],
    evolutionZh: [
      'MiMo-7B 与 VL-7B 验证小模型预训练与 RL-Zero 推理潜力。',
      'V2-Flash（309B/15B）确立 5:1 滑窗混合注意力与 MTP 范式；V2.5 扩展至 1.02T/42B Pro。',
      'V2.6（09-22）以 MIT 许可发布原生全模态双档、RL 代码环境、MOPD2 蒸馏检查点及 20× UltraSpeed 服务。'
    ],
    caution: 'UltraSpeed is a faster FP4/speculative serving mode, not a separate model generation. RL and MOPD checkpoints are released distinctly.',
    cautionZh: 'UltraSpeed 是加速服务模式而非新模型代际；RL 与 MOPD 权重检查点须区分评估。',
    use: 'Permissive MIT omnimodal deployment ($0.26/task on AA), RL/distillation research, and ultra-low-cost long-context coding.',
    useZh: 'MIT 宽松商用全模态部署（AA 每任务仅 $0.26）、强化学习与多教师蒸馏研究。',
    comparison: ['Open weights (all MIT + RL code)', 'Text + Image + Audio + Video', 'Joint RL / MOPD2 / UltraSpeed', 'RL vs MOPD checkpoints are separate'],
    comparisonZh: ['全系开放权重 MIT + RL 代码', '文图音视频全模态', '联合 RL / MOPD2 / 极速推理', 'RL 与 MOPD 检查点分别发布']
  },
  {
    id: 'hunyuan', name: 'Tencent Hunyuan', nameZh: '腾讯混元', series: 'Hunyuan · Hy3 · Hy4',
    color: '#178a7a', compare: 'hy4', originYear: 2023, region: 'CN',
    thesis: 'Enterprise productivity and open-weight MoEs advancing Gated DSA, IndexCache, LatentMoE, Engram memory, and CLI/GUI computer use.',
    thesisZh: '聚焦中文办公与长程生产力：开放 Hy4（Gated DSA + IndexCache）与极致低价 Hy4 flash（LatentMoE + Engram）。',
    evolution: [
      'Hunyuan-Large (389B/52B) and A13B (80B/13B) established Tencent’s open MoE & hybrid-thinking footprint.',
      'Hy3 (295B/21B) transitioned to long-horizon agents; Hy4 Preview (Aug 28) debuted 770B/49B Gated DSA + iHC under Apache-2.0.',
      'Hy4 GA (Nov 4) added native vision/video & CLI/GUI computer use (AA 34.6; final HF weights use Tencent Hy License 1.0); Hy4 flash (Nov 16) slashed KV 6× via LatentMoE + 64B Engram at $0.07/$0.28.'
    ],
    evolutionZh: [
      'Hunyuan-Large（389B/52B）与 A13B（80B/13B）夯实腾讯开放 MoE 与快慢思考体系。',
      'Hy3 转向长程 Agent；Hy4 Preview（08-28）以 Apache-2.0 首发 770B/49B Gated DSA + iHC。',
      'Hy4 正式版（11-04）补齐原生多模态与 CLI/GUI/CAD 电脑操作（最终权重采用 Tencent Hy License 1.0）；Hy4 flash（11-16）以 LatentMoE + 64B Engram 将 KV 压至 1/6、API 低至 $0.07/$0.28。'
    ],
    caution: 'Final Hy4 weights on HF switched from Apache-2.0 (preview) to Tencent Hy License 1.0 (separate license required for MaaS >$50M revenue or >100M MAU; internal use exempt). Hy4 flash’s 224B total includes 64B Engram.',
    cautionZh: 'HF 上最终版 Hy4 权重已由预览版 Apache-2.0 改为 Tencent Hy License 1.0（商业 MaaS >$50M 营收或 >1 亿 MAU 需另行授权，内部自用免许可）；Hy4 flash 224B 含 64B Engram。',
    use: 'Chinese enterprise office/finance automation, internal self-hosting (Hy4), and ultra-low-cost daily workflows (Hy4 flash).',
    useZh: '中文办公/金融生产力、企业内部私有化部署（Hy4）与极低成本日常工作流（Hy4 flash）。',
    comparison: ['Hy4 Tencent Hy License 1.0; Preview Apache-2.0', 'Text + Image + Video → Text', 'Productivity / CLI+GUI / Engram', 'Final Hy4 ≠ pure Apache-2.0; Engram separate'],
    comparisonZh: ['Hy4 采用 Tencent Hy License 1.0', '文图视频 → 文本', '办公生产力 / 电脑操作 / Engram', '最终权重非纯 Apache-2.0；Engram 拆开看']
  },
  {
    id: 'kimi', name: 'Moonshot / Kimi', nameZh: '月之暗面 Kimi', series: 'Moonshot · Kimi K2/K3',
    color: '#2c4a82', compare: 'kimi-k3-1-pro', originYear: 2023, region: 'CN',
    thesis: 'Long-context pioneer scaling to the highest-scoring open-weight frontier model on AA v5.0.1 (K3.1 Pro: 2.8T/104B, 69 KDA + 24 Gated DSA).',
    thesisZh: '长文本先驱登顶 AA v5.0.1 开放权重榜首：Kimi K3.1 Pro（2.8T/104B、69 层 KDA + 24 层 Gated DSA、AttnRes 与 LatentMoE）。',
    evolution: [
      'Kimi Assistant pioneered consumer long-document QA; k1.5 & Moonlight validated long-context RL and Muon.',
      'Kimi K2 (1T/32B) and K2.5–K2.7 established Modified-MIT agentic coding and Agent Swarm; Kimi Linear validated KDA.',
      'Kimi K3 & K3.1 Pro (2.8T/104B, 896 experts, 1M ctx) opened downloadable weights in Nov 2026 and lead all open-weight models on AA v5.0.1 (46.6).'
    ],
    evolutionZh: [
      'Kimi 智能助手率先引爆长文档问答；k1.5 与 Moonlight 验证长上下文 RL 与 Muon 优化器。',
      'Kimi K2（1T/32B）与 K2.5–K2.7 树立代码 Agent 与多智能体蜂群标杆；Kimi Linear 首推 KDA。',
      'Kimi K3 与 K3.1 Pro（2.8T/104B、896 专家、1M 窗口）于 11 月开放权重，稳居 AA v5.0.1 开放权重第一（46.6）。'
    ],
    caution: 'K3.1 Pro uses a custom Kimi K3.1 Pro License (not pure MIT). Highspeed mode is a 2–3× faster serving tier at 2× price, not a new architecture.',
    cautionZh: 'K3.1 Pro 采用自定义 Kimi 许可而非纯 MIT；Highspeed 为 2–3× 加速服务档，并非新架构。',
    use: 'Top open-weight terminal agents, complex 3D/financial modeling, and deep long-document research.',
    useZh: '最强开放权重终端 Agent、复杂 3D/金融建模与深度长文档研究。',
    comparison: ['K3 / K3.1 open (custom license)', 'Text + Image + Video → Text', '#1 open-weight AA (46.6) & KDA', 'Highspeed is a serving tier; custom license'],
    comparisonZh: ['K3 / K3.1 已开放（自定义许可）', '文图视频 → 文本', '开放权重榜首（46.6）与 KDA', 'Highspeed 为加速档；注意自定义许可']
  },
  {
    id: 'mistral', name: 'Mistral AI', nameZh: 'Mistral AI', series: 'Mistral · Mixtral · Devstral',
    color: '#a36b32', compare: 'mistral-large-4-open', originYear: 2023, region: 'EU',
    thesis: 'European open-weight efficiency leader spanning Mistral 7B, Mixtral, Devstral coding agents, and 1T/52B 1M-context Mistral Large 4.',
    thesisZh: '欧洲高效开放权重领军者：从 Mistral 7B、Mixtral 到 Devstral 代码线，再到万亿级百万窗口 Mistral Large 4。',
    evolution: [
      'Mistral 7B (GQA + SWA) and Mixtral 8x7B defined modern compact and sparse-MoE open baselines.',
      'Large 2, Pixtral, Devstral, and Magistral expanded multilingual enterprise, vision, coding, and reasoning.',
      'Small 4 (119B/6.5B) & Medium 3.5 (128B Dense) unified capabilities; Large 4 opened 1T/52B 1M weights on Oct 29 with 3 reasoning tiers and DSpark.'
    ],
    evolutionZh: [
      'Mistral 7B（GQA+滑窗）与 Mixtral 8x7B 奠定高效小模型与开源 MoE 范式。',
      'Large 2、Pixtral、Devstral 与 Magistral 全面拓展多语言企业、视觉、代码与推理。',
      'Small 4 与 Medium 3.5 统一多能力；Large 4 于 10-29 开放 1T/52B 1M 权重，集成 3 档推理与 DSpark。'
    ],
    caution: 'Mistral Large 4 uses the Mistral Ecosystem Open-Weight License—commercial MaaS hosting requires a separate license (unlike Apache-2.0 Small 4 / Large 3).',
    cautionZh: 'Large 4 采用生态开放许可，商业 MaaS 托管需另行授权（不同于 Apache-2.0 的 Small 4 / Large 3）。',
    use: 'Sovereign EU / on-prem deployments, multilingual enterprise workflows, and low-cost $0.70/$2.10 API serving.',
    useZh: '欧洲合规与私有化部署、多语言企业应用及低成本（$0.70/$2.10）API 服务。',
    comparison: ['Large 4 open (MaaS restricted)', 'Text + Image → Text', 'EU sovereignty / efficient MoE', 'Large 4 license restricts commercial MaaS'],
    comparisonZh: ['Large 4 已开放（限制商业 MaaS）', '图文 → 文本', '欧洲主权部署 / 高效 MoE', '注意 Large 4 非纯 Apache-2.0']
  },
  {
    id: 'xai', name: 'xAI / Grok', nameZh: 'xAI / Grok', series: 'Grok 1–4.7',
    color: '#63687a', compare: 'grok-4-7', originYear: 2023, region: 'US',
    thesis: 'Real-time search integration paired with large-cluster RL scaling for multi-hour coding, self-verification, and knowledge work.',
    thesisZh: '实时信息入口与超大集群长程 RL 结合，聚焦多小时编码、结果自检与专业知识工作。',
    evolution: [
      'Grok-1 open-sourced 314B MoE base weights under Apache-2.0; Grok 1.5–2 expanded to 128K & vision.',
      'Grok 3 and Grok 4 scaled test-time compute (Heavy) and 2M-context Fast tool tiers.',
      'Grok 4.5–4.7 traded context down from 1M to 500K to maximize long-horizon coding RL (co-trained with Cursor; AA v5.0.1 score 35).'
    ],
    evolutionZh: [
      'Grok-1 以 Apache-2.0 开放 314B 基础权重；Grok 1.5–2 拓展长上下文与视觉。',
      'Grok 3 与 Grok 4 强化测试时推理计算（Heavy）及 2M 窗口 Fast 工具档。',
      'Grok 4.5–4.7 聚焦 500K 窗口下的长程编码与自检 RL（AA v5.0.1 35 分）。'
    ],
    caution: 'All post-Grok-1 parameters and architectures remain undisclosed. Real-time freshness comes from live search tools, not online weight updates.',
    cautionZh: 'Grok-1 之后参数与架构均未公开；实时性来自搜索工具而非权重实时更新。',
    use: 'Search-augmented analysis, interactive coding (Cursor / Grok Build), and high-effort verification tasks.',
    useZh: '结合实时检索的分析、编程工作流（Cursor / Grok Build）与高努力自检任务。',
    comparison: ['Grok-1 open; 1.5–4.7 API', 'Text + Image + Live Search', 'Real-time search & coding RL', 'Fast tier ≠ new generation; 500K ctx'],
    comparisonZh: ['Grok-1 开放；后续全闭源 API', '图文 + 实时搜索工具', '实时信息 / 编码 RL', 'Fast 为服务档；4.5–4.7 窗口为 500K']
  }
];

export const entrants = [
  {
    id: 'amazon-ergo-1',
    vendor: 'Amazon (AWS)', vendorZh: '亚马逊 AWS',
    name: 'Amazon Ergo 1.0', nameZh: 'Amazon Ergo 1.0',
    date: '2026-12-01', region: 'US', color: '#e08b1b',
    parameters: '1.1T / 55B active', parametersZh: '1.1T 总 / 55B 激活',
    architecture: 'Sparse MoE (Hardware Co-designed)', architectureZh: '稀疏 MoE（软硬协同设计）',
    context: '1M; max out 131K', contextZh: '1M；最大输出 131K',
    access: 'Open weights (Hugging Face) + Bedrock ($1/$3)', accessZh: '开放权重（HF）+ Bedrock API（$1/$3）',
    isOpen: true,
    aaScore: 38, aaCost: 1.65, aaTime: 14.2,
    highlight: 'Amazon’s first open-weight frontier model & #1 US open-weight on AA v5.0.1 (38 at $1.65/task). Runs >400 tok/s on Trainium3 and 2,200 tok/s on disaggregated SRAM Trainium3SR.',
    highlightZh: '亚马逊首个开放权重前沿模型，跃居 AA v5.0.1 美国第一开放权重（38 分、$1.65/任务）；Trainium3 达 400+ tok/s，异构 SRAM 芯片 Trainium3SR 达 2,200 tok/s。',
    sources: ['amazon-ergo', 'aa-board']
  },
  {
    id: 'stepfun-step-5',
    vendor: 'StepFun', vendorZh: '阶跃星辰 StepFun',
    name: 'Step 5', nameZh: 'Step 5',
    date: '2026-11-30', region: 'CN', color: '#1b99a8',
    parameters: '600B / 27B active', parametersZh: '600B 总 / 27B 激活',
    architecture: 'Multimodal Sparse MoE', architectureZh: '多模态稀疏 MoE',
    context: '1M-class; max out 64K (up to 60 images + video URL)', contextZh: '百万级；最大输出 64K（支持 60 图与视频输入）',
    access: 'Proprietary API ($1.00/$2.70; open weights promised)', accessZh: 'API（$1.00/$2.70；官方承诺随后开放权重）',
    isOpen: false,
    aaScore: 40.4, aaCost: 2.53, aaTime: 8.1,
    highlight: 'Fastest high-intelligence frontier model in its tier: AA v5.0.2 score 40.4 in just 8.1 min/task (109 tok/s, 4.3× faster per task than Kimi K3.1 Pro) with native image+video input.',
    highlightZh: '同档位速度标杆：AA v5.0.2 达 40.4 分且单任务仅耗时 8.1 分钟（109 tok/s，比 K3.1 Pro 快 4.3 倍），原生支持多图与视频输入。',
    sources: ['step5-eval', 'aa-board']
  },
  {
    id: 'thinkingmachines-inkling-2',
    vendor: 'Thinking Machines Lab', vendorZh: 'Thinking Machines Lab',
    name: 'Inkling 2 (Small & Mini)', nameZh: 'Inkling 2（Small 与 Mini）',
    date: '2026-11-12', region: 'US', color: '#8b5cf6',
    parameters: 'Small: 594B / 17B active · Mini: 26.4B / 3.4B active (Looped 3×)',
    parametersZh: 'Small：594B/17B 激活 · Mini：26.4B/3.4B 激活（3 轮循环）',
    architecture: 'Small: 48L Local/Global MoE · Mini: 24L Looped MoE (48 eff. passes)',
    architectureZh: 'Small：48 层局部/全局混合 MoE · Mini：24 层 Looped MoE（等效 48 层）',
    context: '1M native (Text + Image)', contextZh: '1M 原生（图文多模态）',
    access: 'Open weights (Apache-2.0 on HF) + Tinker ($0.30/$1.00)', accessZh: '开放权重 Apache-2.0（HF）+ Tinker（$0.30/$1.00）',
    isOpen: true,
    aaScore: 31.0, aaCost: 1.18, aaTime: 19.3,
    highlight: 'Apache-2.0 open-weight multimodal MoE line: Inkling 2 Small (594B/17B, NVFP4 ~394GB, AA 31.0 at $1.18/task) + Nov 20 Inkling 2 Mini (26.4B/3.4B 3-pass Looped MoE in ~20GB, AA 20.0).',
    highlightZh: '纯 Apache-2.0 多模态开放权重系列：Inkling 2 Small（594B/17B，NVFP4 仅 ~394GB，AA 31.0 / $1.18）与 11-20 发布的 Inkling 2 Mini（26.4B/3.4B 三轮 Looped MoE，约 20GB 单卡可跑，AA 20.0）。',
    sources: ['hf:thinkingmachines/Inkling-2-Small', 'hf:thinkingmachines/Inkling-2-Mini', 'aa-board']
  }
];

export const models = JSON.parse(
  readFileSync(new URL('./models-seed.json', import.meta.url), 'utf8')
);

export const benchmarks = {
  title: 'Artificial Analysis Intelligence Index',
  version: '5.0.2',
  asOf,
  sources: ['aa-board', 'aa-method', 'aa-gpt-6-3-astra', 'aa-minimax-m4', 'aa-glm-5-4'],
  selection: 'Top-observed public configuration per frontier lineage as of 2026-12-14 (plus late-2026 entrants Amazon Ergo, Step 5 & Thinking Machines Inkling 2). Not equal-budget; never subtract against legacy v4.3.2.',
  selectionZh: '截至 2026-12-14 各系列最高观测公开配置（含新晋 Amazon Ergo、Step 5 与 Thinking Machines Inkling 2）。非等预算比赛，严禁与旧版 v4.3.2 直接相减。',
  timeMetric: 'Time per Task (minutes, lower is better)',
  rows: [
    { family: 'anthropic', label: 'Anthropic', model: 'Claude Fable 5.2 (Max, Default Fallback)', score: 64.8, cost: 26.54, timeMinutes: 40.9, priceIn: 8.0, priceOut: 40.0, open: false, note: '#1 overall; 275M output tokens across suite; $0.20 cache reads', noteZh: '总榜第一；评测集输出达 2.75 亿 token；缓存读 $0.20' },
    { family: 'openai', label: 'OpenAI', model: 'GPT-6.3 Astra (Max)', score: 64.0, cost: 6.13, timeMinutes: 12.5, priceIn: 8.0, priceOut: 40.0, open: false, note: 'Dec 11 flagship: native audio+video & 24h Persistent mode; 4.3× cheaper/task than Fable 5.2 at same $8/$40 rate', noteZh: '12-11 新旗舰：原生音视频 + 24h 持久模式；同 $8/$40 单价下比 Fable 5.2 省 4.3 倍' },
    { family: 'openai', label: 'OpenAI (Ref)', model: 'GPT-6.2 Astra (Max)', score: 62.2, cost: 4.00, timeMinutes: 11.5, priceIn: 8.0, priceOut: 40.0, open: false, secondary: true, note: 'Prior Nov 17 flagship kept for 6.2 vs 6.3 cost/conciseness comparison ($4.00/task)', noteZh: '保留 11-17 前代旗舰用于对比 6.2→6.3 单任务成本变化（$4.00/任务）' },
    { family: 'google', label: 'Google', model: 'Gemini 4 Neon (Xhigh)', score: 61.5, cost: 6.44, timeMinutes: 13.9, priceIn: 3.0, priceOut: 15.0, open: false, note: 'Outscores Carbon (60.1) at faster task time; 95% cache discount ($0.15)', noteZh: '以不到一半耗时反超 Carbon（60.1）；缓存读 95% 折扣至 $0.15' },
    { family: 'google', label: 'Google (Ref)', model: 'Gemini 4 Carbon (High)', score: 60.1, cost: 5.48, timeMinutes: 31.8, priceIn: 4.0, priceOut: 20.0, open: false, secondary: true, note: 'Earlier Nov 10 GA flagship kept for Carbon vs Neon comparison', noteZh: '保留 11-10 正式版用于 Carbon 与 Neon 对比' },
    { family: 'openai', label: 'OpenAI (Ref)', model: 'GPT-6.2 Sol (Max)', score: 57.3, cost: 1.86, timeMinutes: 7.9, priceIn: 2.0, priceOut: 10.0, open: false, secondary: true, note: 'Matches prior GPT-6 Astra (57) at $1.86/task and 7.9 min/task', noteZh: '仅 $1.86/任务、7.9 分钟即可追平上代 GPT-6 Astra 水平' },
    { family: 'meta', label: 'Meta', model: 'Muse Wonder Full (Max)', score: 50.0, cost: null, timeMinutes: null, priceIn: null, priceOut: null, open: false, note: 'Subscription / preview tier; API cost & task time unmeasured on AA', noteZh: '订阅/预览档；AA 暂未测 API 单任务成本与耗时' },
    { family: 'minimax', label: 'MiniMax', model: 'MiniMax M4 (Max)', score: 46.7, cost: 1.74, timeMinutes: 31.9, priceIn: 0.8, priceOut: 3.1, open: false, note: '#1 Chinese model on AA v5.0.2 at <1/2 Kimi K3.1 cost ($1.74/task); weights still pending', noteZh: 'AA v5.0.2 中文阵营第一，单任务仅 $1.74（不到 K3.1 一半）；权重待发暂标闭源' },
    { family: 'kimi', label: 'Moonshot / Kimi', model: 'Kimi K3.1 Pro', score: 46.6, cost: 3.68, timeMinutes: 34.6, priceIn: 2.0, priceOut: 10.0, open: true, note: '#1 live open-weight model globally (2.8T/104B, 69 KDA + 24 Gated DSA; custom license)', noteZh: '全球已开放下载权重第一（2.8T/104B，69 KDA + 24 Gated DSA，自定义许可）' },
    { family: 'qwen', label: 'Qwen', model: 'Qwen4-Max', score: 43.0, cost: 3.27, timeMinutes: 32.1, priceIn: 1.5, priceOut: 4.5, open: false, note: '2.4T/71B + 328B n-gram cloud flagship; Apache-2.0 Qwen4-35B-A3B open weights live', noteZh: '2.4T/71B + 328B n-gram 云端旗舰；同代小尺寸 Qwen4-35B-A3B 已开源' },
    { family: 'glm', label: 'GLM / Z.ai', model: 'GLM-5.4 (Max)', score: 41.7, cost: 5.08, timeMinutes: 13.2, priceIn: 1.4, priceOut: 4.4, open: false, note: 'First Loop Transformer flagship: +9.7 pts vs GLM-5.3 (32.0), 11.9% hallucination rate; weights planned', noteZh: '首个 Loop Transformer 旗舰：较 GLM-5.3 暴涨 +9.7 分、幻觉率仅 11.9%；权重待发' },
    { family: 'entrant-step', label: 'StepFun ★', model: 'Step 5 (Dec 1)', score: 40.4, cost: 2.53, timeMinutes: 8.1, priceIn: 1.0, priceOut: 2.7, open: false, entrant: true, note: 'Late-2026 entrant: 600B/27B multimodal MoE, 8.1 min/task (109 tok/s); weights promised', noteZh: '新晋势力：600B/27B 多模态 MoE，仅 8.1 分钟/任务；承诺后续开源权重' },
    { family: 'entrant-amazon', label: 'Amazon ★', model: 'Amazon Ergo 1.0 (Dec 1)', score: 38.0, cost: 1.65, timeMinutes: 14.2, priceIn: 1.0, priceOut: 3.0, open: true, entrant: true, note: '#1 US open-weight (1.1T/55B), >400 tok/s Trainium3 / 2,200 tok/s Trainium3SR', noteZh: '美国开放权重第一（1.1T/55B），Trainium3 400+ tok/s / SRAM 芯片 2,200 tok/s' },
    { family: 'xai', label: 'xAI / Grok', model: 'Grok 4.7 (Xhigh)', score: 35.0, cost: 7.77, timeMinutes: 24.8, priceIn: null, priceOut: null, open: false, note: '500K coding & knowledge work flagship', noteZh: '500K 长程编码与专业知识工作旗舰' },
    { family: 'hunyuan', label: 'Tencent Hunyuan', model: 'Tencent Hy4', score: 34.6, cost: 1.03, timeMinutes: 13.6, priceIn: 0.9, priceOut: 2.7, open: true, note: '770B/49B multimodal MoE + CLI/GUI; final HF weights use Tencent Hy License 1.0 (MaaS cap)', noteZh: '770B/49B 多模态 MoE + 电脑操作；最终权重改用 Tencent Hy License 1.0' },
    { family: 'deepseek', label: 'DeepSeek', model: 'DeepSeek-V4.1-Flash-1017 (Max)', score: 33.0, cost: 0.60, timeMinutes: 13.0, priceIn: 0.15, priceOut: 0.6, open: true, note: 'MIT 552B MoE (8B/16B CED); Dec 14 V4.1-Flash-1214 AA v5.0.2 run pending', noteZh: 'MIT 552B MoE（8B/16B 非对称 CED）；12-14 新版 1214 尚待 AA v5.0.2 实测' },
    { family: 'entrant-tm', label: 'Thinking Machines ★', model: 'Inkling 2 Small', score: 31.0, cost: 1.18, timeMinutes: 19.3, priceIn: 0.3, priceOut: 1.0, open: true, entrant: true, note: 'Apache-2.0 594B/17B multimodal MoE (NVFP4 ~394GB); sibling Inkling 2 Mini is 26.4B Looped MoE', noteZh: '纯 Apache-2.0 594B/17B 多模态 MoE（NVFP4 约 394GB）；同系 Mini 为 26.4B 三轮循环 MoE' },
    { family: 'mimo', label: 'Xiaomi MiMo', model: 'MiMo-V2.6-Pro', score: 30.0, cost: 0.26, timeMinutes: 37.8, priceIn: 0.435, priceOut: 0.87, open: true, note: 'Lowest $/task ($0.26) in snapshot; MIT 1.02T/42B natively omnimodal', noteZh: '榜单最低单任务成本（$0.26）；MIT 1.02T/42B 原生全模态' },
    { family: 'mistral', label: 'Mistral AI', model: 'Mistral Large 4 (High)', score: 26.0, cost: 2.06, timeMinutes: 18.0, priceIn: 0.7, priceOut: 2.1, open: true, note: '1T/52B 1M-ctx open weights (Mistral Ecosystem MaaS-restricted license)', noteZh: '1T/52B 百万窗口开放权重（限制商业 MaaS 托管）' },
    { family: 'qwen', label: 'Qwen (Ref)', model: 'Qwen4-35B-A3B (Xhigh)', score: 25.0, cost: 0.55, timeMinutes: null, priceIn: 0.06, priceOut: 0.36, open: true, secondary: true, note: 'Dec 4 Apache-2.0 #1 open-weight <150B (35B/3B + 20B PLE n-gram; 1M native ctx)', noteZh: '12-04 发布 Apache-2.0，150B 以下开放权重第一（35B/3B + 20B PLE n-gram）' }
  ]
};

export const sources = [
  ...new Set([
    ...models.flatMap(m => m.sources),
    ...entrants.flatMap(e => e.sources),
    ...benchmarks.sources
  ])
].map(resolveSource);
