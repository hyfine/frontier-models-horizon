export const pulseWindow = { from: '2026-11-04', through: '2026-12-04' };

export const latestPulse = [
  {
    date: '2026-12-03', family: 'MiniMax', badge: '2.74T MoE',
    title: 'MiniMax M4: 2.74T Multimodal MoE, MFlashKV SSD Offload & Ascend Co-Design',
    titleZh: 'MiniMax M4：2.74T 原生全模态 MoE、MFlashKV 与昇腾软硬协同',
    detail: '2.74T total / 66B active (68 MoE layers × 384 routed experts top-4 + 1 shared + 631M ViT), 1M context, MSA2 sparse attention, MFlashKV SSD offloading, 28-domain parallel RL + MOPD, and 1,589 tok/s/chip on Ascend 950DT. Live via API ($0.80/$3.10); weights announced "to follow".',
    detailZh: '2.74T 总参 / 66B 激活（68 层 × 384 专家选 4 + 1 共享 + 631M ViT），1M 窗口，MSA2 稀疏注意力 + MFlashKV SSD 卸载 + 28 领域并行 RL 与 MOPD 蒸馏，昇腾 950DT 单芯达 1,589 tok/s。API 已上线（$0.80/$3.10），权重公告随后开放。',
    urls: ['https://github.com/MiniMax-AI/MiniMax-M4', 'https://platform.minimax.io/docs/release-notes/models']
  },
  {
    date: '2026-12-02', family: 'Google', badge: 'Real-Time',
    title: 'Gemini 4 Live: Fast Default Dialogue + Async Background Thinking',
    titleZh: 'Gemini 4 Live：极速语音对话与可配置后台深度思考合一',
    detail: 'Unifies sub-second conversational voice (>3× faster Time to First Audio vs 3.8 Live) with configurable LOW/MEDIUM/HIGH background thinking and asynchronous tool execution on one Live API endpoint.',
    detailZh: '单端点融合低延迟实时对话（首音频延迟快 3 倍以上）与 LOW/MEDIUM/HIGH 后台多步思考及异步工具调用。',
    urls: ['https://aistudio.google.com/docs/changelog?hl=en']
  },
  {
    date: '2026-12-01', family: 'Amazon ★', badge: 'Open US #1',
    title: 'Amazon Ergo 1.0: AWS’s First Open-Weight Frontier Model + Trainium3SR',
    titleZh: 'Amazon Ergo 1.0：亚马逊首个开放权重前沿模型，跃居美国开放权重第一',
    detail: '1.1T total / 55B active MoE with 1M context and Hugging Face open weights. Hits AA v5.0.1 score 38 at $1.65/task (#1 US open-weight). Runs >400 tok/s on Trainium3 and 2,200 tok/s on disaggregated SRAM Trainium3SR.',
    detailZh: '1.1T/55B 稀疏 MoE、1M 窗口、HF 开放权重；AA v5.0.1 达 38 分（$1.65/任务，美国开放权重第一）。Trainium3 达 400+ tok/s，SRAM 解码加速芯片 Trainium3SR 达 2,200 tok/s。',
    urls: ['https://www.aboutamazon.com/amazon-ergo']
  },
  {
    date: '2026-11-30', family: 'StepFun ★', badge: '8.1 min/task',
    title: 'Step 5: 600B/27B Multimodal MoE Reaching 40.4 AA in 8.1 min/task',
    titleZh: '阶跃星辰 Step 5：600B/27B 多模态 MoE，8.1 分钟/任务跑出 AA 40.4 分',
    detail: '600B total / 27B active native image+video MoE at $1.00/$2.70 per 1M tokens. Scores 40.4 on AA v5.0.1 while running 4.3× faster per task than Kimi K3.1 Pro (109 tok/s). Open weights promised.',
    detailZh: '600B/27B 原生多图+视频 MoE，定价 $1.00/$2.70；AA v5.0.1 达 40.4 分且单任务仅 8.1 分钟（109 tok/s，比 K3.1 Pro 快 4.3 倍），官方承诺后续开源权重。',
    urls: ['https://www.openlux.ai/ai-news/397']
  },
  {
    date: '2026-11-23', family: 'GLM / Z.ai', badge: 'Loop Flagship',
    title: 'GLM-5.4: First Production Loop Transformer Flagship (API GA Dec 2)',
    titleZh: 'GLM-5.4：首个量产级 Loop Transformer 旗舰（12-02 开放 API）',
    detail: 'Loops 28 layers of the GLM-5 base for 2 passes using per-token write gates, cross-loop sparse KV reuse + local sliding window, and zero-overhead sparse index sharing. 1M context, 70–200 tok/s, $1.40/$4.40 API.',
    detailZh: '将 GLM-5 底座 28 层循环执行 2 轮，结合逐 token 写入门控、跨轮稀疏 KV + 局部滑窗共享与零开销索引复用；1M 窗口、70–200 tok/s，API 定价 $1.40/$4.40。',
    urls: ['https://z.ai/blog/glm-5.4', 'https://docs.z.ai/guides/llm/glm-5.4']
  },
  {
    date: '2026-11-18', family: 'Google', badge: 'AA #3 · 61.5',
    title: 'Gemini 4 Neon: Frontier Intelligence at $3/$15 and 95% Cache Discount',
    titleZh: 'Gemini 4 Neon：以 $3/$15 与 95% 缓存折扣跃居 AA v5.0.1 第三（61.5）',
    detail: 'Outscores Gemini 4 Carbon (61.5 vs 60.1) in less than half the task time (13.9 vs 31.8 min) with xhigh thinking, unified 1M window, and $0.15/M cached input.',
    detailZh: '在不到一半耗时（13.9 vs 31.8 分钟）内反超 Carbon（61.5 vs 60.1），支持 xhigh 思考档、统一 1M 窗口与 $0.15 缓存读价。',
    urls: ['https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/', 'https://deepmind.google/models/model-cards/gemini-4-neon/']
  },
  {
    date: '2026-11-17', family: 'OpenAI', badge: 'AA #2 · $4/task',
    title: 'GPT-6.2 Astra & Sol: Concise Reasoning Breaks the Cost-per-Task Curve',
    titleZh: 'GPT-6.2 Astra & Sol：精炼输出打破单任务成本曲线（62.2 分仅 $4/任务）',
    detail: 'Astra hits #2 on AA v5.0.1 (62.2) at $4.00/task & 11.5 min—generating 4.2× fewer output tokens than Fable 5.2 ($26.54/task) despite identical $8/$40 rates. Sol hits 57.3 at $1.86/task.',
    detailZh: 'Astra 以 62.2 分位居 AA 第二，单任务仅 $4.00 / 11.5 分钟（与 Fable 5.2 同为 $8/$40 单价但输出少 4.2 倍）；Sol 以 $1.86/任务拿到 57.3 分。',
    urls: ['https://openai.com/index/introducing-gpt-6-2-astra-sol/', 'https://developers.openai.com/api/docs/changelog']
  },
  {
    date: '2026-11-16', family: 'Qwen & Tencent', badge: '2.4T + Engram',
    title: 'Qwen4-Max (2.4T/71B) & Tencent Hy4 GA / Hy4 flash (LatentMoE + 64B Engram)',
    titleZh: 'Qwen4-Max（2.4T/71B）与腾讯 Hy4 正式版 / Hy4 flash（LatentMoE + 64B Engram）',
    detail: 'Qwen4-Max brings 2.4T/71B + 328B n-gram to cloud API (AA 43, $1.50/$4.50). Tencent followed Nov 4 Hy4 GA (Apache-2.0, vision + CLI/GUI) with Nov 16 Hy4 flash (224B/12B, KV cut 6×, $0.07/$0.28).',
    detailZh: 'Qwen4-Max 以 2.4T/71B + 328B n-gram 登陆云端（AA 43）；腾讯继 11-04 Hy4 正式版（Apache-2.0、多模态+电脑操作）后推出 11-16 Hy4 flash，以 LatentMoE + 64B Engram 将 KV 压至 1/6。',
    urls: ['https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max', 'https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/']
  },
  {
    date: '2026-11-09', family: 'Anthropic & Meta', badge: 'AA #1 · 64.8',
    title: 'Claude Fable 5.2 / Mythos 5.2 (#1 AA 64.8) & Meta Muse Ember ($0.10/$0.50)',
    titleZh: 'Claude Fable 5.2 登顶 AA v5.0.1（64.8）与 Meta Muse Ember 高频执行档',
    detail: 'Fable 5.2 sets the AA v5.0.1 ceiling (64.8) at $8/$40 with flat 1M context and 2.5× Fast mode. Meta shipped Muse Ember ($0.10/$0.50, 1M ctx, 512K out) trained with Wonder Full for high-frequency agent steps.',
    detailZh: 'Fable 5.2 以 64.8 分领跑 AA v5.0.1，价格降至 $8/$40 且提供 2.5× Fast 模式；Meta 推出 Muse Ember（$0.10/$0.50、512K 输出）专攻高频 Agent 执行步骤。',
    urls: ['https://www.anthropic.com/claude-fable-and-mythos-5-2', 'https://research.meta.ai/blog/muse-ember']
  }
];

export const mechanisms = [
  {
    code: 'M1', color: '#0ea5b7',
    title: 'Asymmetric Sparse MoE & CED', titleZh: '非对称稀疏 MoE 与阶段解耦（CED）',
    exemplars: 'DeepSeek-V4.1-Flash (8B prefill / 16B decode) · Kimi K3.1 (2.8T/104B) · MiniMax M4 (2.74T/66B)',
    summary: 'Total parameters scale past 2.8T while active compute per token stays 1%–4%. DeepSeek V4.1 splits activation by phase: 8B in compute-bound prefill vs 16B in memory-bound decode.',
    summaryZh: '总参数迈入 2.8T 级而激活比压至 1%–4%；DeepSeek V4.1 进一步按阶段解耦激活量——算力受限预填激活 8B，访存受限解码激活 16B。',
    tradeoff: 'Demands high-bandwidth all-to-all EP communication and huge HBM capacity across nodes.',
    tradeoffZh: '对跨机 Expert Parallelism 通信带宽与 HBM 显存容量提出极高要求。'
  },
  {
    code: 'M2', color: '#38bdf8',
    title: 'Hybrid Linear + Sparse Attention', titleZh: '线性注意力 × 稀疏全局混合架构',
    exemplars: 'Kimi K3.1 (69 KDA + 24 Gated DSA) · Qwen4 (Gated DeltaNet/QSA) · MiniMax M4 (MSA2) · MiMo V2.6 (5:1 SWA)',
    summary: 'Pure quadratic full attention is dead at 1M context. Frontier models interleave linear-recurrence / sliding-window layers (70%–85%) with learned top-k sparse global layers (DSA/CSA2/MSA2).',
    summaryZh: '百万窗口下纯二次全注意力已被淘汰：前沿模型普遍以 70%–85% 线性状态/滑窗层交替搭配可学习稀疏全局检索层（DSA/CSA2/MSA2）。',
    tradeoff: 'Requires custom fused kernels and careful needle-in-a-haystack recall audits at 500K–1M tokens.',
    tradeoffZh: '高度依赖定制融合算子，且在 500K–1M 区间必须实测跨段检索与长程回忆稳定性。'
  },
  {
    code: 'M3', color: '#f59e0b',
    title: 'Gated Recurrent Depth (Loop Transformer)', titleZh: '门控循环深度（Loop Transformer）',
    exemplars: 'GLM-5.4 (28 layers × 2 passes + per-token write gates + cross-loop KV + SWA)',
    summary: 'Reuses the same weight block across multiple passes to trade compute for deeper reasoning without multiplying weight storage. Cross-loop sparse KV + sliding window bounds extra KV memory.',
    summaryZh: '沿深度复用同一组权重执行多轮计算，在不倍增显存参数的前提下换取等效 2T–3T 推理深度；跨轮稀疏 KV 复用与滑窗将额外缓存锁死在可控区间。',
    tradeoff: 'Increases per-token sequential latency unless paired with fused loop kernels and speculative decoding.',
    tradeoffZh: '会增加单 token 串行深度延迟，必须配合算子融合与投机解码维持吞吐。'
  },
  {
    code: 'M4', color: '#a855f7',
    title: 'Parametric N-gram / Engram & SSD KV Offload', titleZh: '参数化 N-gram / Engram 与 SSD KV 卸载',
    exemplars: 'Qwen4-Max (328B n-gram) · DeepSeek V4.1 (196B Engram) · Hy4 flash (64B Engram) · MiniMax M4 (MFlashKV)',
    summary: 'Moves static lexical/factual recall out of expensive active FFN FLOPs into O(1) sparse embedding tables (Engram/n-gram), while MFlashKV offloads cold 1M KV blocks to NVMe SSD.',
    summaryZh: '将静态词法与事实记忆从昂贵激活 FFN 迁至 O(1) 稀疏查表（Engram/n-gram），并用 MFlashKV 将百万上下文冷 KV 块卸载至 SSD。',
    tradeoff: 'Parametric lookup tables inflate raw checkpoint bytes and complicate apples-to-apples parameter reporting.',
    tradeoffZh: '静态查表会显著放大磁盘权重体积，也使“总参数量”口径更易混淆。'
  },
  {
    code: 'M5', color: '#10b981',
    title: 'Multi-Domain Verifiable RL & MOPD Distillation', titleZh: '多领域可验证 RL 与多教师在线蒸馏（MOPD）',
    exemplars: 'MiniMax M4 (28 RL experts → MOPD) · MiMo V2.6 (GRS/GAR + MOPD2) · GPT-6.2 (token-concise RL)',
    summary: 'Labs train domain-specialized RL experts across coding, GUI, terminal, math, and science, then consolidate them via Multi-Teacher On-Policy Distillation while optimizing token conciseness.',
    summaryZh: '先在代码、终端、GUI、科学等数十个可验证环境中并行训练专家 RL，再通过多教师在线策略蒸馏（MOPD）融合为单模型并压缩冗余思考 token。',
    tradeoff: 'Susceptible to harness overfitting and reward hacking if evaluators are not strictly held out.',
    tradeoffZh: '若评估器未严格留出或与训练 harness 耦合，极易产生指标虚高与迁移衰减。'
  },
  {
    code: 'M6', color: '#ef4444',
    title: 'Disaggregated Silicon & Speculative Serving', titleZh: '异构芯片软硬协同与投机解码服务化',
    exemplars: 'Amazon Ergo (Trainium3SR 2,200 tok/s) · MiniMax M4 (Ascend 950DT 1,589 tok/s) · DFly2 / DSpark / UltraSpeed',
    summary: 'Inference speed is now a model-architecture feature: built-in 3–5 layer drafters (DFly2, DSpark, MTP) + disaggregated prefill/SRAM-decode chips unlock 400–2,200 tok/s serving.',
    summaryZh: '推理速度已内化为模型架构本身：内置多层投机草稿头（DFly2/DSpark/MTP）叠加预填/SRAM 解码分离硬件，将输出速度推至 400–2,200 tok/s。',
    tradeoff: 'Headline peak tok/s depends heavily on batch size, cache hit rate, and accelerator-specific quantization.',
    tradeoffZh: '标称峰值速度强依赖并发批次、缓存命中率与硬件专属低精度量化。'
  }
];

export const blueprints = [
  {
    id: 'deepseek-v41', name: 'DeepSeek-V4.1-Flash', lab: 'DeepSeek', license: 'MIT (Open Weights)',
    color: '#4c59cf', scale: '552B backbone (+196B Engram) · Prefill 8B / Decode 16B',
    attention: 'CSA2 (Compressed Sparse Attention v2) + FP4 KV Cache + mHC residuals',
    context: '1,048,576 tokens · Native Text + Image',
    serving: 'Asymmetric CED cuts prefill FLOPs 2× on long-prompt agents + DSpark drafter',
    takeaway: 'Best architectural exemplar of phase-aware sparsity: pay less compute on 500K input prefill, spend more capacity on token generation.',
    takeawayZh: '阶段感知稀疏化的典范：输入密集型 Agent 预填仅激活 8B，解码阶段激活 16B 保障生成质量，AA 每任务成本仅 $0.60。'
  },
  {
    id: 'glm-54', name: 'GLM-5.4', lab: 'Z.ai / GLM', license: 'Proprietary API (Dec 2 GA)',
    color: '#3c5e9c', scale: 'GLM-5 base (~744B/40B class) · 28 layers looped 2×',
    attention: 'DSA Sparse Attention + Cross-Loop KV Sharing + Local Sliding Window + Zero-Overhead Index Reuse',
    context: '1M tokens · Max output 128K',
    serving: 'Fused loop kernels sustain 70–80 tok/s peak / up to 200 tok/s off-peak ($1.40/$4.40)',
    takeaway: 'First flagship proving recurrent depth works at 1M context in production: pass 1 builds global state conservatively; pass 2 opens per-token gates to refine hard tokens.',
    takeawayZh: '首个在百万上下文量产落地的循环深度旗舰：第一轮保守构建全局上下文，第二轮动态打开逐 token 门控精修难题，且额外轮次只增一段滑窗 KV。'
  },
  {
    id: 'kimi-k31', name: 'Kimi K3.1 Pro', lab: 'Moonshot AI', license: 'Kimi K3.1 Pro License (Open Weights)',
    color: '#2c4a82', scale: '2.8T total / 104B active · 896 experts (top-16) · LatentMoE',
    attention: '69 Kimi Delta Attention (KDA) linear layers + 24 Gated DSA layers + AttnRes',
    context: '1,048,576 tokens · Native Text + Image + Video',
    serving: 'Standard ($2/$10) and 2–3× Highspeed ($4/$20); #1 open-weight on AA v5.0.1 (46.6)',
    takeaway: 'Demonstrates that scaling total MoE capacity to 2.8T with a 3:1 linear-to-sparse ratio closes much of the gap with proprietary US flagships.',
    takeawayZh: '验证了“2.8T 超大 MoE + 接近 3:1 线性/稀疏混合比例 + AttnRes”路线，以 46.6 分稳居全球开放权重第一。'
  },
  {
    id: 'minimax-m4', name: 'MiniMax M4', lab: 'MiniMax', license: 'API Live; Open Weights Pending',
    color: '#d45b5f', scale: '2.74T total / 66B active · 68 MoE layers (384 routed top-4 + 1 shared) + 631M ViT',
    attention: 'MiniMax Sparse Attention 2 (MSA2) + MFlashKV SSD Offloading',
    context: '1,000,000 tokens · Native Text + Image + Video',
    serving: '28-domain parallel RL + MOPD; 1,589 tok/s/chip on Huawei Ascend 950DT ($0.80/$3.10)',
    takeaway: 'Breaks NVIDIA-only assumptions for 2.7T+ models by pairing extreme active sparsity (2.4%) with SSD KV offloading and multi-accelerator co-design.',
    takeawayZh: '以 2.4% 极低激活比、MFlashKV SSD 卸载与 28 领域并行 RL+MOPD，打破超万亿模型对单一 GPU 生态的硬绑定。'
  }
];

export const trends = [
  {
    id: 't1', tag: 'TREND 01 · ECONOMICS',
    title: 'Cost-per-Task Replaces Price-per-Token as the True Frontier Metric',
    titleZh: '单任务成本（$/Task）取代 Token 单价成为真正的前沿分水岭',
    body: 'Claude Fable 5.2 and GPT-6.2 Astra share the exact same $8/$40 API list price—yet on Artificial Analysis v5.0.1, Astra costs $4.00/task (65.8M output tokens) while Fable 5.2 costs $26.54/task (275M output tokens). Meanwhile, Gemini 4 Neon ($3/$15) costs $6.44/task because it writes 4.3× more tokens than Astra. Token conciseness and cache-read pricing ($0.05–$0.40/M) now dominate agent bills.',
    bodyZh: 'Claude Fable 5.2 与 GPT-6.2 Astra 标价同为 $8/$40，但在 AA v5.0.1 评测中 Astra 每任务仅花 $4.00（6580 万输出 token），Fable 5.2 则高达 $26.54（2.75 亿输出 token）；单价更低的 Gemini 4 Neon（$3/$15）单任务反而花 $6.44。输出精炼度与缓存读单价已成决定 Agent 账单的核心变量。',
    call: 'Falsifiable Call: By Q2 2027, top benchmarks will report Pareto frontiers over ($/solved task, wall-clock minutes) rather than raw accuracy alone.',
    callZh: '可证伪预测：到 2027 Q2，主流榜单将以“每通过任务美元成本 × 墙钟耗时”帕累托前沿取代单一准确率排名。'
  },
  {
    id: 't2', tag: 'TREND 02 · ARCHITECTURE',
    title: 'Three-Way Architectural Convergence: 2.5T+ MoE, Hybrid Attention, and Loop Depth',
    titleZh: '架构三路合流：2.5T+ 稀疏 MoE、线性-稀疏混合注意力与循环深度',
    body: 'Late 2026 marks the end of monolithic dense Transformers at the frontier. Open flagships converge on 1T–2.8T MoE with 2%–5% active ratios, 70%–85% linear/SWA layers paired with learned sparse global layers (KDA+DSA, DeltaNet+QSA, MSA2), parametric n-gram/Engram tables, and—starting with GLM-5.4—recurrent depth looping.',
    bodyZh: '2026 年底宣告前沿稠密巨模型时代终结：开放旗舰在“1T–2.8T 极稀疏 MoE + 线性/稀疏混合注意力 + Engram/n-gram 参数化记忆”上高度收敛，而 GLM-5.4 开启的门控循环深度（Loop Transformer）成为无须倍增显存即可扩展有效深度的新维度。',
    call: 'Falsifiable Call: At least two additional >500B frontier releases in 2027 will adopt recurrent depth looping or cross-loop KV reuse.',
    callZh: '可证伪预测：2027 年内至少将有两家以上 500B+ 前沿模型采用循环深度或跨轮 KV 复用机制。'
  },
  {
    id: 't3', tag: 'TREND 03 · OPEN vs CLOSED',
    title: 'The Open-Weight Gap Narrows on Intelligence—and Fractures on Licensing',
    titleZh: '开放权重能力逼近闭源，但许可证谱系加速分化',
    body: 'Kimi K3.1 Pro (46.6), Amazon Ergo 1.0 (38), and Tencent Hy4 (34.6) prove open weights now deliver strong long-horizon agents at $0.26–$3.68/task, with MiniMax M4 (2.74T) still pending weight drop. Yet "open weights" is no longer synonymous with Apache-2.0/MIT: MaaS restrictions (Mistral Large 4), custom ecosystem terms (Kimi K3.1, Muse Spark Open), and delayed "weights to follow" launches require strict compliance audits.',
    bodyZh: 'Kimi K3.1 Pro（46.6）、Amazon Ergo 1.0（38）与腾讯 Hy4（34.6）证明开放权重已具备强劲长程 Agent 能力；但“开放权重”正在许可证层面剧烈分化——MIT/Apache-2.0 与限制 MaaS 商用、自定义协议及“承诺稍后开放”必须严格区分。',
    call: 'Falsifiable Call: Pure MIT/Apache-2.0 frontier models (>1T) will become rarer than MaaS-restricted open-weight licenses in 2027.',
    callZh: '可证伪预测：2027 年万亿级开放权重模型中，附带商业 MaaS 限制条款的自定义许可数量将超过纯 MIT/Apache-2.0。'
  },
  {
    id: 't4', tag: 'TREND 04 · HARDWARE',
    title: 'Non-NVIDIA Silicon Co-Design Moves from Lab Demo to Frontier Launch',
    titleZh: '非英伟达异构芯片软硬协同从演示走向前沿旗舰首发',
    body: 'Within 48 hours in Dec 2026, Amazon Ergo demonstrated 400+ tok/s on AWS Trainium3 and 2,200 tok/s on disaggregated SRAM Trainium3SR, while MiniMax M4 reported 1,589 tok/s/chip on Huawei Ascend 950DT using MSA2 + MFlashKV. Model architectures are now explicitly shaped around HBM capacity, SRAM decode accelerators, and SSD KV tiers.',
    bodyZh: '2026 年 12 月初短短 48 小时内，Amazon Ergo 在 Trainium3/Trainium3SR 跑出 400–2,200 tok/s，MiniMax M4 在昇腾 950DT 跑出 1,589 tok/s/芯。模型架构已开始直接围绕 HBM 带宽、专用 SRAM 解码芯片与 NVMe KV 分层进行正向设计。',
    call: 'Falsifiable Call: Prefill/decode hardware disaggregation (HBM prefill + SRAM/high-BW decode) will cut frontier interactive latency by >3× across major clouds in 2027.',
    callZh: '可证伪预测：2027 年主流云厂商将普遍采用“预填/解码异构分离”硬件部署，将前沿交互延迟再降 3 倍以上。'
  },
  {
    id: 't5', tag: 'TREND 05 · AGENT STACK',
    title: 'Planner–Executor Tiering & Real-Time Async Reasoning Replace Single-Model Prompts',
    titleZh: '规划/执行分层路由与实时异步思考取代单一模型调用',
    body: 'Every frontier lab now ships paired stacks: Opus 5.5 / Fable 5.2 + Haiku 5.5; GPT-6.2 Astra + Sol + Luna; Gemini 4 Carbon/Neon + Hydrogen + Live; Meta Wonder + Ember ($0.10/$0.50); Tencent Hy4 + Hy4 flash ($0.07/$0.28). Frontier deployments increasingly split high-stakes planning from $0.10-class sub-agent execution.',
    bodyZh: '几乎所有头部厂商均已成型“旗舰规划 + 极低价高频执行”双层矩阵（如 Wonder+Ember、Hy4+Hy4 flash、Astra+Sol+Luna），Gemini 4 Live 更将实时对话与后台异步思考合二为一。',
    call: 'Falsifiable Call: Multi-model planner+executor harnesses will beat single-flagship loops on cost-adjusted SWE and enterprise benchmarks by >40%.',
    callZh: '可证伪预测：在真实软件工程与企业自动化场景中，“旗舰规划 + 轻量执行”路由架构的性价比将领先单一旗舰循环 40% 以上。'
  },
  {
    id: 't6', tag: 'TREND 06 · RSI REALITY CHECK',
    title: 'Automated Model R&D Works Today; Unbounded Self-Training Remains Unproven',
    titleZh: '自动化研发闭环已落地，但“无界自我递归训练”仍未被证实',
    body: 'Evidence from Flint (39.8B/2.5B), 801-30B-A3B, CoworkOS, Frontis-MA1, and MiniMax M4 shows AI agents meaningfully accelerate data curation, kernel tuning, and post-training recipes. Yet Seed/TokenWave’s Aspire benchmark (only 1 of 30 runs retained held-out gains) and CogRSI prove self-grading correlates near zero with real progress unless anchored by immutable external verifiers.',
    bodyZh: 'Flint、801-30B、CoworkOS、Frontis-MA1 与 MiniMax M4 证明 AI 确实能显著加速数据筛选、算子优化与后训练实验；但 Aspire（30 组仅 1 组在留出集保留有效收益）与 CogRSI 警示：离开不可篡改的外部验证器，模型自评分提升与真实能力增长几乎无关。',
    call: 'Falsifiable Call: Credible 2027 RSI claims will be judged strictly by separated ablations: (same harness, new weights θ) vs (frozen weights θ, new harness H).',
    callZh: '可证伪预测：2027 年严肃的 RSI 论文必须强制拆分三组消融——固定框架换权重 θ、固定权重换框架 H、以及纯算力/搜索预算增益。'
  }
];

export const rsiData = {
  asOf: '2026-12-04',
  principles: [
    {
      en: 'Ask first: what actually updated? Model weights (θ), agent harness (H), data/reward/task distribution (D), or R&D workflow (R)? Longer thinking or more tool calls are NOT weight training.',
      zh: '先问“到底更新了什么”：模型权重 θ、Agent 框架 H、数据/奖励分布 D，还是研发流程 R？思考更久、工具更多都不等于权重训练。'
    },
    {
      en: 'Separate AI4AI models (trained to assist ML), R&D agents (helping train another model), and true recursive self-improvement. Bounded task gains never prove unbounded self-acceleration.',
      zh: '严格区分“辅助研发的 AI4AI 模型”“训练外部目标模型的 Agent”与“递归改进自身学习机制的系统”；有限任务收益不等于无界自我加速。'
    },
    {
      en: 'Minimum valid closed loop: Hypothesis → Sandbox execute/train → Immutable held-out evaluator → Cost/safety/regression gate → Retain or rollback → Next-round reuse.',
      zh: '最小可信闭环：提出假设 → 沙箱执行/训练 → 不可篡改的留出集验证器 → 成本/安全/回归门禁 → 保留或回滚 → 下轮复用。'
    },
    {
      en: 'Always ablate separately: weight gain under fixed harness, harness gain under fixed weights, and compute/search budget gain. Self-scores without external audit are invalid.',
      zh: '必须拆开报告：同框架换权重增益、同权重换框架增益、算力/搜索预算增益；缺乏外部审计的自评分不具说服力。'
    },
    {
      en: 'Never mix research prototypes, prompting loops, or vendor self-reported experiment scores into general LLM foundation leaderboards.',
      zh: '不得将研究原型、提示词框架或自报实验分塞入通用前沿大模型统一榜单。'
    }
  ],
  entries: [
    {
      id: 'frontis-ma1', date: '2026-07-31', route: 'weights',
      type: 'Weight Post-Training', typeZh: '权重后训练',
      name: 'Frontis-MA1 / OpenRSI / OpenMLE',
      weights: 'Yes: execution-feedback SFT + RL', weightsZh: '是：执行反馈 SFT + RL',
      base: '35B/A3B (Qwen3.6 base) + 30B variant', baseZh: '35B/A3B（Qwen3.6 底座）与 30B 版',
      method: 'Applies Draft / Improve / Debug / Crossover program-evolution operators in both training and inference search.',
      methodZh: '将 Draft / Improve / Debug / Crossover 四种程序进化操作同时用于训练和推理搜索。',
      evidence: 'MLE-Bench Lite Medal Avg 39.39% → 60.61% under fixed OpenMLE-Evo; Evo-Max 71.21% uses extra search.',
      evidenceZh: '相同 OpenMLE-Evo 下 Medal Average 39.39%→60.61%；Evo-Max 71.21% 含额外搜索配置。',
      limit: 'CC BY-NC-4.0; text/code-only evaluation.', limitZh: 'CC BY-NC-4.0 许可；仅验证文本/代码评测。',
      urls: ['https://arxiv.org/abs/2607.28568', 'https://github.com/FrontisAI/OpenRSI', 'https://huggingface.co/FrontisAI/Frontis-MA1-35B']
    },
    {
      id: 'seed-self-dev', date: '2026-09-01', route: 'harness',
      type: 'Evaluation Boundary', typeZh: '训练与评估边界',
      name: 'Seed / TokenWave: Aspire · S³Gym · HarnessDev',
      weights: 'Branch-dependent benchmark suite', weightsZh: '按实验分支（非单一模型）',
      base: 'Multi-backbone decision/execution suite', baseZh: '多底座决策与执行测试套件',
      method: 'Decomposes what to optimize, whether experience transfers into capability, and whether system edits persist.',
      methodZh: '分别测量目标选择、经验转化与系统改动持续迁移能力，清晰拆分权重、记忆与框架更新。',
      evidence: 'In Aspire, 28 of 30 config×goal cells produced evaluable checkpoints, but only 1 retained valid held-out gains; self-scoring correlation ≈ 0.',
      evidenceZh: 'Aspire 30 组实验中 28 组产出可评 checkpoint，仅 1 组在留出集保留收益；自评分与真实提升相关性近零。',
      limit: 'Demonstrates that training runs succeeding ≠ capability improving.', limitZh: '直接警示“训练跑通不等于能力提升”。',
      urls: ['https://self-developing-agents.github.io/', 'https://arxiv.org/abs/2608.31111', 'https://arxiv.org/abs/2609.01437']
    },
    {
      id: 'dream-rsi', date: '2026-09-14', route: 'harness',
      type: 'Frozen Base / Search Policy', typeZh: '固定底座 / 搜索策略',
      name: 'Dream-RSI',
      weights: 'No: underlying base agent stays frozen', weightsZh: '否：底层执行模型权重冻结',
      base: 'Lightweight orchestrator + frozen executor', baseZh: '轻量编排层 + 固定执行 Agent',
      method: 'Builds an offline replay simulator from historical discovery trees to optimize exploration policies off-policy.',
      methodZh: '用历史发现树构建离策略回放模拟器，低成本迭代探索策略并部署回在线循环。',
      evidence: 'Reported discovery efficiency gains across 9 tasks in 4 domains.',
      evidenceZh: '论文在 4 领域 9 项任务报告质量与发现效率提升。',
      limit: 'Iterates search/orchestration policy—not continuous LLM weight self-training.', limitZh: '属于探索策略迭代，不可表述为底层模型自我训练。',
      urls: ['https://arxiv.org/abs/2609.14858', 'https://github.com/zhengkid/Dream-RSI']
    },
    {
      id: 'sol-pi', date: '2026-09-17', route: 'harness',
      type: 'Frozen Base / Harness', typeZh: '固定底座 / 框架层',
      name: 'NVIDIA SoL-Pi',
      weights: 'No: harness layer only', weightsZh: '否：仅优化 harness 层',
      base: 'GPT-5.6 Sol / Claude Opus 5', baseZh: 'GPT-5.6 Sol / Opus 5 等',
      method: 'Auto-research discovers reusable context compression, observation handling, and delegated reading mechanics.',
      methodZh: '通过自动化研究搜索上下文压缩、观察处理与委派阅读等可复用框架机制。',
      evidence: 'Matches baseline on 51-task EdgeBench while cutting token traffic 44.7%–49.0% and API cost by ~1/3.',
      evidenceZh: '51-task EdgeBench 保持相近表现，token 流量降 44.7%–49.0%，API 成本降约三分之一。',
      limit: 'Workflow/harness efficiency under specific benchmarks, not weight capability gain.', limitZh: '属于特定评测下的框架效率提升，非权重能力跃迁。',
      urls: ['https://arxiv.org/abs/2609.20519', 'https://github.com/NVlabs/SoL-Pi']
    },
    {
      id: 'opd-rsi', date: '2026-09-25', route: 'weights',
      type: 'Weight Post-Training', typeZh: '权重后训练',
      name: 'DCE + SRCL: Recursive On-Policy Self-Distillation',
      weights: 'Yes: co-evolving student & privileged teacher', weightsZh: '是：学生与特权教师协同演进',
      base: 'Qwen3-8B and multiple scales', baseZh: 'Qwen3-8B 等多尺寸底座',
      method: 'DCE evolves a ground-truth-conditioned teacher with the student; SRCL trims verbosity via verified concise rewrites.',
      methodZh: 'DCE 让带真值的教师随学生同步演进，SRCL 以验证过的简短改写抑制冗长自检。',
      evidence: '65.97% Average@12 across 4 math competitions on Qwen3-8B (+35.62 pts vs OPSD).',
      evidenceZh: 'Qwen3-8B 四项竞赛数学 Average@12 达 65.97%（较 OPSD 高 35.62 个百分点）。',
      limit: 'Teacher relies on privileged ground truth; Average@12 ≠ pass@1.', limitZh: '依赖特权真值答案，非无监督闭环；Average@12 非单次 pass@1。',
      urls: ['https://arxiv.org/abs/2609.30652']
    },
    {
      id: 'evo2', date: '2026-10-09', route: 'weights',
      type: 'Weight × Harness Co-Evolution', typeZh: '权重 × 框架共进化',
      name: 'Evo² / EvoTIDE',
      weights: 'Yes: SFT + interleaved GRPO', weightsZh: '是：SFT + 交错 GRPO',
      base: 'Single policy acting as Proposer & Reflector', baseZh: '同一策略兼任 Proposer / Reflector',
      method: 'Proposer edits harness code; Reflector diagnoses outcomes; both trajectories feed back into interleaved RL.',
      methodZh: 'Proposer 改写框架，Reflector 诊断结果，双角色轨迹回流交错 GRPO 训练。',
      evidence: 'Reported Polyglot 82.1% and SWE-bench Verified 48.3%, plus cross-model harness transfer.',
      evidenceZh: '论文报告 Polyglot 82.1%、SWE-bench Verified 48.3% 并测试框架迁移。',
      limit: 'LLM Evo² (distinct from genomic Evo 2); proprietary-model runs only evolve harness.', limitZh: '非基因组 Evo 2；闭源模型实验仅演进框架。',
      urls: ['https://arxiv.org/abs/2610.13025']
    },
    {
      id: 'areal-rsi', date: '2026-10-13', route: 'harness',
      type: 'Frozen Base / Research Org', typeZh: '固定底座 / 研究组织',
      name: 'AReaL-RSI',
      weights: 'Explicitly frozen backbone LLM', weightsZh: '明确不更新主干 LLM 权重',
      base: 'Persistent agent research team + shared memory', baseZh: '持久研究团队、Leader 与共享记忆',
      method: 'Evidence-audited revision of research hypotheses, knowledge, and skills across multi-agent teams.',
      methodZh: '以证据复核持续修订研究方向、知识与技能，将多 Agent 算力沉淀为可保留成果。',
      evidence: 'Terminal Bench +2.2 pts; KernelBench mean speedup +32.2%–36.8%.',
      evidenceZh: 'Terminal Bench +2.2 个百分点，KernelBench 平均加速比提升 32.2%–36.8%。',
      limit: 'Do not mistake the AReaL name for RL weight updates; evaluate at full system compute.', limitZh: '不可因含 AReaL 字样误判为 RL 权重训练。',
      urls: ['https://arxiv.org/abs/2610.18083']
    },
    {
      id: 'swarm-rsi', date: '2026-10-14', route: 'harness',
      type: 'Frozen Base / Scientific Swarm', typeZh: '固定底座 / 科研群体',
      name: 'SwarmRSI',
      weights: 'No LLM weight updates claimed', weightsZh: '未声称更新 LLM 权重',
      base: 'Scientific research agent swarm', baseZh: '科学研究 Agent 群体',
      method: 'Feedback-guided hypothesis/code mutation with cross-agent recombination of complementary program components.',
      methodZh: '反馈引导假设与实现变异，跨 Agent 重组互补程序模块并复用失败经验。',
      evidence: 'Reported gains on OpenProblems, NatureBench, MLE-Bench Lite, and held-out tasks.',
      evidenceZh: '在 OpenProblems、NatureBench、MLE-Bench Lite 及留出任务报告提升。',
      limit: 'Evidence covers program/swarm evolution (v3 revised Nov 2).', limitZh: '证据落在科研程序与群体进化，11-02 为 v3 修订日。',
      urls: ['https://arxiv.org/abs/2610.20431']
    },
    {
      id: 'r2orch', date: '2026-10-15', route: 'weights',
      type: 'Skill Internalization', typeZh: '技能内化 / 权重训练',
      name: 'R²Orch',
      weights: 'Yes: external skills internalized into parameters', weightsZh: '是：技能逐步内化进模型参数',
      base: 'Proposer + orchestrator loop', baseZh: 'Proposer + 编排器闭环',
      method: 'Inner self-play selects learnable tasks; outer loop deliberately withdraws mastered skills to force internalization.',
      methodZh: '内层自博弈筛选可学习任务，外层受控撤除已掌握技能以倒逼参数内化。',
      evidence: 'Reported gains across 12 QA, math, coding, and interactive datasets.',
      evidenceZh: '在问答、数学、代码与交互等 12 个数据集报告提升。',
      limit: 'Reduces external skill dependency; does not prove general self-bootstrapping.', limitZh: '旨在降低外部技能依赖，不代表通用智能自举。',
      urls: ['https://arxiv.org/abs/2610.22740', 'https://github.com/beita6969/R2Orch']
    },
    {
      id: 'flint', date: '2026-10-18', route: 'auto-rd',
      type: 'Automated Model R&D', typeZh: '自动化模型研发',
      name: 'Recursive Flint / Eureka Machine',
      weights: 'Produces from-scratch model via human+agent R&D', weightsZh: '人机协作研发产出从头训练模型',
      base: '39.8B total / ~2.5B active MoE (Apache-2.0, 262K ctx)', baseZh: '39.8B 总 / ~2.5B 激活 MoE（Apache-2.0，262K）',
      method: 'Automated research contributed to architecture (35 SWA + 14 global), data, optimizer, recipe, and kernels.',
      methodZh: '自动研究参与架构（35 滑窗 + 14 全局）、数据、优化器、训练配方与推理算子设计。',
      evidence: 'Model card reports SWE-bench Verified 74.2% & Terminal-Bench 2.1 54.9% under vendor harness.',
      evidenceZh: '模型卡自报 SWE-bench Verified 74.2%、Terminal-Bench 2.1 54.9%（含自有框架与多采样）。',
      limit: 'Post date Oct 18 vs metadata Nov 6 noted; Flint does NOT rewrite its own weights online at inference.', limitZh: '保留 10-18/11-06 日期差异说明；自动化研发不等于推理期在线自改权重。',
      urls: ['https://recursive.com/updates/introducing-recursive-flint', 'https://huggingface.co/RecursiveSI/flint']
    },
    {
      id: 'rsihub', date: '2026-10-23', route: 'harness',
      type: 'Fixed-Evaluator Infrastructure', typeZh: '固定评估基础设施',
      name: 'RSIHub',
      weights: 'Framework (not a trained model)', weightsZh: '开源实验框架（非新模型）',
      base: 'Modular recipes / operators / mutable resources', baseZh: 'recipes / operators / 可变资源抽象',
      method: 'Keeps evaluators strictly outside the mutable surface while standardizing execution, recovery, and lineage.',
      methodZh: '强制将评估器隔离在可变表面之外，统一执行、容错与实验谱系协议。',
      evidence: 'Head-to-head comparison under fixed models/evaluators shows optimization-set gains often fail to transfer.',
      evidenceZh: '固定模型与评估器对比多种演进方法，证实优化集收益并非总能外推迁移。',
      limit: 'Evaluation protocol infrastructure, not a new frontier LLM.', limitZh: '适合做公平实验协议，不是“新发一款 RSI 模型”。',
      urls: ['https://arxiv.org/abs/2610.32253', 'https://github.com/simple-agent-lab/RSIHub']
    },
    {
      id: 'cogrsi', date: '2026-10-31', route: 'harness',
      type: 'Policy Evolution / Audit', typeZh: '策略进化与正确性审计',
      name: 'CogRSI',
      weights: 'Rewrites explicit reasoning principles (frozen base)', weightsZh: '改写显式推理原则（非权重训练）',
      base: 'Grounded reader + audited principle store', baseZh: '具身阅读器 + 书面原则库',
      method: 'Retains principles above calibration threshold and compiles them to code for ground-truth unit auditing.',
      methodZh: '仅保留超校准阈值原则并转译为代码，在已知真值小故事上做逻辑审计。',
      evidence: 'Boosts accuracy on unseen BigToM pairs, yet most learned principles still fail on cases they claim to cover.',
      evidenceZh: '虽能提升未见 BigToM 准确率，但多数习得原则在其宣称适用场景下仍会出错。',
      limit: 'Empirical score lift and rule correctness require independent verification.', limitZh: '实用分数提升与规则逻辑正确性是两件独立的事。',
      urls: ['https://arxiv.org/abs/2611.01113']
    },
    {
      id: 'coworkos', date: '2026-11-02', route: 'auto-rd',
      type: 'Automated Post-Training', typeZh: '自动后训练编排',
      name: 'CoworkOS',
      weights: 'Updates target model; controller agent stays unchanged', weightsZh: '更新受训目标模型；控制器本身不更新',
      base: 'GLM-5.3 controller → Qwen3.6-35B-A3B trainee', baseZh: 'GLM-5.3 控制 → Qwen3.6-35B-A3B 受训',
      method: 'Persistent runtime manages state/feedback while controller plans multi-round automated post-training.',
      methodZh: '持久运行时管理状态与反馈，控制模型负责策略、委派与验收，执行多轮自动后训练。',
      evidence: '5 automated rounds lifted 8-benchmark average from 33.19 → 42.95 (+9.76).',
      evidenceZh: '5 轮自动后训练将 8 项基准均分由 33.19 提升至 42.95（+9.76）。',
      limit: 'Single continuous case study; does not demonstrate controller self-modification.', limitZh: '属于单个持续后训练案例，未证明控制器自身权重递归升级。',
      urls: ['https://arxiv.org/abs/2611.03178']
    },
    {
      id: '801', date: '2026-11', route: 'auto-rd',
      type: 'Pretraining R&D Loop', typeZh: '预训练研发闭环',
      name: 'GAIR / SII / Xinxu: 801-30B-A3B',
      weights: 'Yes: from-scratch pretraining via agent-assisted R&D', weightsZh: '是：随机初始化预训练 + Agent 改进研发流程',
      base: '30B total / 3B active MoE · 11.8T tokens', baseZh: '30B 总 / 3B 激活 MoE · 11.8T 训练 token',
      method: 'Decomposes an unrepeatable full pretraining run into closed micro-loops for infra/data debugging and recipe headroom.',
      methodZh: '把不可重跑的完整预训练拆解为基础设施/数据排错、配方上限与经验转指标的可闭合微循环。',
      evidence: 'Under fixed 1T-token budget, 22-benchmark average rose 47.78 → 51.96 → 56.83.',
      evidenceZh: '同为 1T-token 预算，22 项基准均分由 47.78 → 51.96 → 56.83。',
      limit: 'Exact public date unconfirmed (report observed Nov 2026); human+agent org learning ≠ autonomous self-retraining.', limitZh: '未核到确切发布日（按月定位）；人机组织积累经验不等同单模型自主重训自身。',
      urls: ['https://github.com/GAIR-NLP/801-30B', 'https://github.com/GAIR-NLP/801-30B/blob/main/report.pdf']
    }
  ]
};

export const glossary = [
  ['MoE (Mixture-of-Experts)', '混合专家架构', 'Routes each token to a small subset of FFN experts (e.g., 4–16 of 256–896), decoupling total parameter capacity from per-token FLOPs.'],
  ['MLA (Multi-head Latent Attention)', '多头潜在注意力', 'DeepSeek-V2/V3 technique projecting keys and values into a low-rank latent vector to slash KV cache memory.'],
  ['DSA / CSA2 / MSA2', '可学习稀疏全局注意力', 'DeepSeek Sparse Attention (DSA), Compressed Sparse Attention v2 (CSA2), and MiniMax Sparse Attention 2 (MSA2) select top-k relevant blocks per query to keep 1M-context attention sub-quadratic.'],
  ['KDA / Gated DeltaNet', '线性递归状态注意力', 'Kimi Delta Attention (KDA) and Qwen’s Gated DeltaNet maintain fixed-size recurrent state matrices per layer, running O(1) memory per token across 70%–85% of layers.'],
  ['CED (Asymmetric Prefill/Decode)', '预填/解码非对称激活', 'DeepSeek-V4.1-Flash design activating fewer parameters during compute-bound prefill (8B) and more during memory-bound decode (16B).'],
  ['Loop Transformer (Recurrent Depth)', '循环深度 Transformer', 'Reuses the same layer block for multiple passes (e.g., GLM-5.4 loops 28 layers × 2 with per-token write gates), scaling effective depth without multiplying stored weights.'],
  ['Engram / N-gram Embedding', '参数化静态查表记忆', 'Large O(1) sparse embedding tables (DeepSeek 196B, Qwen4 328B, Hy4 flash 64B) offloading static lexical/factual recall from active FFN compute.'],
  ['MFlashKV', 'SSD 分层 KV 卸载', 'MiniMax M4’s system co-design offloading cold long-context KV cache blocks to NVMe SSD to break HBM capacity bottlenecks.'],
  ['LatentMoE', '潜在空间混合专家', 'Projects hidden states into a compact latent space before MoE routing (used in Kimi K3 and Tencent Hy4 flash) to cut router/all-to-all communication.'],
  ['AttnRes / mHC / iHC', '跨层残差连接改进', 'Attention Residuals (Kimi K3), Manifold-Constrained Hyper-Connections (DeepSeek V4 / GLM-5.3-Flash), and iHC (Tencent Hy4) stabilize very deep sparse training.'],
  ['IndexShare / IndexCache', '跨层/跨轮稀疏索引复用', 'Reuses top-k sparse attention block indices across adjacent layers (GLM-5.2, Hy4) or across loop passes (GLM-5.4) with zero extra indexing overhead.'],
  ['GRPO / CISPO / GRS-GAR', '无 Critic 组内强化学习', 'Group-relative RL algorithms (DeepSeek GRPO, MiniMax CISPO, Xiaomi GRS/GAR) that normalize advantages within sampled rollout groups without a separate critic network.'],
  ['MOPD / MOPD2', '多教师在线策略蒸馏', 'Multi-Teacher On-Policy Distillation consolidates dozens of domain-specialized RL experts (e.g., 28 domains in MiniMax M4, MiMo V2.6) into one unified student checkpoint.'],
  ['MTP / DSpark / DFly2', '多 Token 预测与投机草稿头', 'Lightweight built-in drafter layers predicting 3–7 tokens per forward pass for lossless speculative verification (2×–5× decode speedup).'],
  ['Trainium3SR / Disaggregated Decode', '预填/SRAM 解码硬件分离', 'Pairs high-compute prefill accelerators (Trainium3) with high-bandwidth SRAM decode chips (Trainium3SR) to reach 2,200 tok/s on Amazon Ergo.'],
  ['AA Intelligence Index v5.0.1', 'AA 智能指数 v5.0.1', 'Independent Artificial Analysis benchmark equally weighting Knowledge Work, Coding, Science, and General Knowledge (25% each). Not comparable to legacy v4.3.2.'],
  ['Cost per Task ($/Task)', '单任务总成本', 'Actual bill to solve a benchmark task = token rate × total input/cached/output tokens. Concise models often beat cheaper-per-token verbose models.'],
  ['Open Weights vs. OSI Open Source', '开放权重 vs OSI 开源', 'Downloadable weights may carry MaaS hosting restrictions (Mistral Large 4) or custom commercial terms (Kimi K3.1, Muse Spark Open); only MIT/Apache-2.0 are permissive.']
];
