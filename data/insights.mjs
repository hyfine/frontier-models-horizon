export const pulseWindow = { from: '2026-11-15', through: '2026-12-15' };

export const latestPulse = [
  {
    date: '2026-12-14', family: 'DeepSeek', badge: 'MIT · CUA · 950DT',
    title: 'DeepSeek-V4.1-Flash-1214: Parallel Tool Calling, OSWorld 83.3* & Ascend 950DT Co-Training',
    titleZh: 'DeepSeek-V4.1-Flash-1214：并行工具调用、OSWorld 83.3* 与昇腾 950DT 联合训练',
    detail: 'MIT 552B (+196B Engram) / 8B-16B CED update jointly trained on NVIDIA GPUs + Huawei Ascend 950DT. Cuts DeepSWE E2E wall-clock time 70%, jumps to 61.1 on Terminal-Bench 4.1 (+21.9), 46.5 on TB Science (+35.2), 13.1 on SWE-sweep, 83.3* on OSWorld V2.1, and 3.57× Ascend kernel speedup.',
    detailZh: 'MIT 开源 552B（+196B Engram）/ 8B-16B CED 重大升级，由英伟达 GPU 与华为昇腾 950DT 联合训练。并行工具调用将 DeepSWE 耗时直降 70%，Terminal-Bench 4.1 达 61.1（+21.9）、TB Science 46.5、SWE-sweep 13.1、OSWorld V2.1 83.3*，昇腾 950DT 算子加速比 3.57×。',
    urls: ['https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214', 'https://github.com/deepseek-ai/deepseek-recipe']
  },
  {
    date: '2026-12-11', family: 'OpenAI', badge: 'AA #2 · 64.0',
    title: 'GPT-6.3 Astra: Native Audio/Video, 24h Persistent Mode & AA 64.0',
    titleZh: 'GPT-6.3 Astra：原生音视频理解、24 小时持久模式与 AA 64.0 分',
    detail: 'Replaces GPT-6.2 Astra at the same $8/$40 rate while adding native audio+video input and 24-hour Persistent autonomous reasoning (78.5% on open math research). Hits 64.0 on AA v5.0.2 at $6.13/task & 12.5 min (4.3× cheaper per task than Fable 5.2).',
    detailZh: '保持 $8/$40 定价取代 GPT-6.2 Astra，首次在 Astra 线加入原生音视频与最长 24 小时 Persistent 持久自主模式（开放数学研究题解率 78.5%）。AA v5.0.2 达 64.0 分，单任务仅 $6.13 / 12.5 分钟（比 Fable 5.2 省 4.3 倍）。',
    urls: ['https://openai.com/index/introducing-gpt-6-3-astra/', 'https://developers.openai.com/api/docs/models/gpt-6.3-astra']
  },
  {
    date: '2026-12-05', family: 'Tencent Hy', badge: 'License Shift',
    title: 'Tencent Hy4 Final Weights Live on HF Under Tencent Hy License 1.0',
    titleZh: '腾讯 Hy4 最终开放权重上线 HF：许可切换为 Tencent Hy License 1.0',
    detail: 'Final Hy4, Hy4-FP8, and Hy4 base weights (770B/49B + 3.3B 5-layer DFly2, 1M ctx) are live on Hugging Face under Tencent Hy License 1.0—Apache-2.0 derived, but requiring a separate license for MaaS >$50M revenue or >100M MAU (internal use exempt).',
    detailZh: 'Hy4、Hy4-FP8 与基座最终权重（770B/49B + 3.3B DFly2）正式上线 Hugging Face，但许可由预览版 Apache-2.0 变更为 Tencent Hy License 1.0（商业 MaaS 营收超 5000 万美元或产品超 1 亿 MAU 需另行授权，内部自用免许可）。',
    urls: ['https://huggingface.co/tencent/Hy4', 'https://www.tencent.com/zh-hk/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/']
  },
  {
    date: '2026-12-04', family: 'Qwen', badge: 'Apache-2.0 <150B #1',
    title: 'Qwen4-35B-A3B: First Open-Weight Qwen4 with 3:1 DeltaNet/QSA & 20B PLE',
    titleZh: 'Qwen4-35B-A3B：首个 Apache-2.0 Qwen4 开放权重，150B 以下榜首',
    detail: '35B/3B active multimodal MoE (+20B Per-Layer N-gram Embedding + 2B MTP; 56.8B stored), 1M native context, 40 layers = 10×(3 Gated DeltaNet + 1 QSA). Scores 25.0 on AA v5 at $0.55/task (#1 open-weight <150B); API $0.06/$0.36.',
    detailZh: '35B/3B 激活原生文图视频 MoE（另含 20B 分层 n-gram 与 2B MTP，实存 56.8B）、1M 原生窗口、40 层采用 3:1 Gated DeltaNet/QSA。AA v5 达 25.0 分（$0.55/任务，150B 以下开放第一），API 仅 $0.06/$0.36。',
    urls: ['https://huggingface.co/Qwen/Qwen4-35B-A3B', 'https://huggingface.co/blog/qwen4']
  },
  {
    date: '2026-12-03', family: 'MiniMax', badge: 'AA 46.7 · $1.74',
    title: 'MiniMax M4: 2.74T Multimodal MoE Hits AA 46.7 at $1.74/Task',
    titleZh: 'MiniMax M4：2.74T 原生全模态 MoE 跑出 AA 46.7 分（仅 $1.74/任务）',
    detail: '2.74T/66B active MoE (68×384 + 631M ViT), 1M ctx, MSA2 + MFlashKV SSD offload, 28-domain RL→MOPD, 1,589 tok/s/chip on Ascend 950DT. Newly verified on AA v5.0.2 at 46.7 ($1.74/task, <1/2 Kimi K3.1 cost); weights still pending safety review.',
    detailZh: '2.74T/66B 激活全模态 MoE + MSA2 + MFlashKV SSD 卸载 + 28 领域 RL→MOPD，昇腾 950DT 单芯 1,589 tok/s。AA v5.0.2 新测 46.7 分且仅 $1.74/任务（中文阵营第一、不到 K3.1 一半开销）；权重仍待安全审核后发布。',
    urls: ['https://github.com/MiniMax-AI/MiniMax-M4', 'https://artificialanalysis.ai/models/minimax-m4/providers']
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
    detail: '1.1T total / 55B active MoE with 1M context and Hugging Face open weights. Hits AA v5.0.2 score 38.0 at $1.65/task (#1 US open-weight). Runs >400 tok/s on Trainium3 and 2,200 tok/s on disaggregated SRAM Trainium3SR.',
    detailZh: '1.1T/55B 稀疏 MoE、1M 窗口、HF 开放权重；AA v5.0.2 达 38.0 分（$1.65/任务，美国开放权重第一）。Trainium3 达 400+ tok/s，SRAM 解码加速芯片 Trainium3SR 达 2,200 tok/s。',
    urls: ['https://www.aboutamazon.com/amazon-ergo']
  },
  {
    date: '2026-11-30', family: 'StepFun ★', badge: '8.1 min/task',
    title: 'Step 5: 600B/27B Multimodal MoE Reaching 40.4 AA in 8.1 min/task',
    titleZh: '阶跃星辰 Step 5：600B/27B 多模态 MoE，8.1 分钟/任务跑出 AA 40.4 分',
    detail: '600B total / 27B active native image+video MoE at $1.00/$2.70 per 1M tokens. Scores 40.4 on AA v5.0.2 while running 4.3× faster per task than Kimi K3.1 Pro (109 tok/s). Open weights promised.',
    detailZh: '600B/27B 原生多图+视频 MoE，定价 $1.00/$2.70；AA v5.0.2 达 40.4 分且单任务仅 8.1 分钟（109 tok/s，比 K3.1 Pro 快 4.3 倍），官方承诺后续开源权重。',
    urls: ['https://www.openlux.ai/ai-news/397']
  },
  {
    date: '2026-11-23', family: 'GLM / Z.ai', badge: 'Loop · AA 41.7',
    title: 'GLM-5.4 Loop Flagship Jumps +9.7 pts on AA v5.0.2 (41.7, 11.9% Hallucination)',
    titleZh: 'GLM-5.4 Loop 旗舰实测 AA 41.7 分（暴涨 +9.7 分，幻觉率仅 11.9%）',
    detail: 'First production Loop Transformer flagship (28 layers × 2 passes + write gates + cross-loop KV, API GA Dec 2). Verified AA v5.0.2 score 41.7 ($5.08/task, 13.2 min) with 11.9% hallucination rate (#3 lowest on AA); weights planned.',
    detailZh: '首个量产级 Loop Transformer 旗舰（28 层循环 2 轮，12-02 开放 API）。AA v5.0.2 实测 41.7 分（较 5.3 跃升 +9.7 分，13.2 分钟，$5.08/任务），幻觉率仅 11.9%（全榜第三低）；权重待发。',
    urls: ['https://z.ai/blog/glm-5.4', 'https://artificialanalysis.ai/models/glm-5-4']
  },
  {
    date: '2026-11-20', family: 'Thinking Machines ★', badge: 'Apache-2.0 Loop',
    title: 'Inkling 2 Small (594B/17B) & Mini (26.4B 3-Pass Looped MoE) Open-Sourced',
    titleZh: 'Thinking Machines 开源 Inkling 2 Small 与三轮循环 MoE Mini（Apache-2.0）',
    detail: 'Following Nov 12 Apache-2.0 Inkling 2 Small (594B/17B, 1M ctx, AA 31.0 at $1.18/task, NVFP4 ~394GB), Thinking Machines shipped Inkling 2 Mini (26.4B/3.4B, middle 12 layers looped 3× → 48 passes in ~20GB, AA 20.0).',
    detailZh: '继 11-12 按 Apache-2.0 开源 Inkling 2 Small（594B/17B，AA 31.0 / $1.18）后，11-20 推出 20GB 单卡级 Inkling 2 Mini（26.4B/3.4B，中间 12 层循环 3 轮等效 48 层，AA 20.0）。',
    urls: ['https://huggingface.co/thinkingmachines/Inkling-2-Small', 'https://huggingface.co/thinkingmachines/Inkling-2-Mini']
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
    exemplars: 'GLM-5.4 (28L × 2 passes, AA 41.7) · Inkling 2 Mini (12L × 3 passes, 20GB Apache-2.0)',
    summary: 'Reuses the same weight block across multiple passes to trade compute for deeper reasoning without multiplying weight storage. Cross-loop sparse KV + sliding window bounds extra KV memory.',
    summaryZh: '沿深度复用同一组权重执行多轮计算，在不倍增显存参数的前提下换取等效 2T–3T 推理深度；跨轮稀疏 KV 复用与滑窗将额外缓存锁死在可控区间。',
    tradeoff: 'Increases per-token sequential latency unless paired with fused loop kernels and speculative decoding.',
    tradeoffZh: '会增加单 token 串行深度延迟，必须配合算子融合与投机解码维持吞吐。'
  },
  {
    code: 'M4', color: '#a855f7',
    title: 'Parametric N-gram / Engram & SSD KV Offload', titleZh: '参数化 N-gram / Engram 与 SSD KV 卸载',
    exemplars: 'Qwen4-Max (328B) · Qwen4-35B-A3B (20B PLE) · DeepSeek V4.1 (196B Engram) · Hy4 flash (64B) · MiniMax M4 (MFlashKV)',
    summary: 'Moves static lexical/factual recall out of expensive active FFN FLOPs into O(1) sparse embedding tables (Engram/PLE n-gram), while MFlashKV offloads cold 1M KV blocks to NVMe SSD.',
    summaryZh: '将静态词法与事实记忆从昂贵激活 FFN 迁至 O(1) 稀疏查表（Engram/PLE n-gram），并用 MFlashKV 将百万上下文冷 KV 块卸载至 SSD。',
    tradeoff: 'Parametric lookup tables inflate raw checkpoint bytes (e.g., Qwen4-35B-A3B stores 56.8B) and complicate parameter comparisons.',
    tradeoffZh: '静态查表会显著放大磁盘权重体积（如 Qwen4-35B-A3B 实存 56.8B），也使“总参数量”口径更易混淆。'
  },
  {
    code: 'M5', color: '#10b981',
    title: 'Multi-Domain Verifiable RL & MOPD Distillation', titleZh: '多领域可验证 RL 与多教师在线蒸馏（MOPD）',
    exemplars: 'MiniMax M4 (28 RL experts → MOPD) · MiMo V2.6 (MOPD2) · GPT-6.3 Astra (24h Persistent & concise RL)',
    summary: 'Labs train domain-specialized RL experts across coding, GUI, terminal, math, and science, then consolidate them via Multi-Teacher On-Policy Distillation while optimizing token conciseness and persistent multi-hour reasoning.',
    summaryZh: '先在代码、终端、GUI、科学等数十个可验证环境中并行训练专家 RL，再通过多教师在线策略蒸馏（MOPD）融合为单模型，并联合优化输出精炼度与跨小时持久推理。',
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
    id: 'glm-54', name: 'GLM-5.4', lab: 'Z.ai / GLM', license: 'Proprietary API (Weights Planned)',
    color: '#3c5e9c', scale: 'GLM-5 base (~750B/40B class) · 28 of 78 layers looped 2×',
    attention: 'DSA Sparse Attention + Cross-Loop KV Sharing + Local Sliding Window + Zero-Overhead Index Reuse',
    context: '1M tokens · Max output 128K · Text/Image/Video',
    serving: 'AA v5.0.2: 41.7 (+9.7 vs 5.3) · 13.2 min · 11.9% hallucination · $1.40/$4.40 API',
    takeaway: 'First flagship proving recurrent depth works at 1M context in production: +9.7 AA pts over GLM-5.3 with identical base parameters and the 3rd-lowest hallucination rate on AA.',
    takeawayZh: '首个在百万上下文量产落地的循环深度旗舰：底座参数不变却在 AA v5.0.2 暴涨 +9.7 分至 41.7，且幻觉率低至 11.9%（全榜第三低）。'
  },
  {
    id: 'kimi-k31', name: 'Kimi K3.1 Pro', lab: 'Moonshot AI', license: 'Kimi K3.1 Pro License (Open Weights)',
    color: '#2c4a82', scale: '2.8T total / 104B active · 896 experts (top-16) · LatentMoE',
    attention: '69 Kimi Delta Attention (KDA) linear layers + 24 Gated DSA layers + AttnRes',
    context: '1,048,576 tokens · Native Text + Image + Video',
    serving: 'Standard ($2/$10) and 2–3× Highspeed ($4/$20); #1 live open-weight on AA v5.0.2 (46.6)',
    takeaway: 'Demonstrates that scaling total MoE capacity to 2.8T with a 3:1 linear-to-sparse ratio closes much of the gap with proprietary US flagships.',
    takeawayZh: '验证了“2.8T 超大 MoE + 接近 3:1 线性/稀疏混合比例 + AttnRes”路线，以 46.6 分稳居全球已开放下载权重第一。'
  },
  {
    id: 'minimax-m4', name: 'MiniMax M4', lab: 'MiniMax', license: 'API Live; Open Weights Pending',
    color: '#d45b5f', scale: '2.74T total / 66B active · 68 MoE layers (384 routed top-4 + 1 shared) + 631M ViT',
    attention: 'MiniMax Sparse Attention 2 (MSA2) + MFlashKV SSD Offloading',
    context: '1,000,000 tokens · Native Text + Image + Video',
    serving: 'AA v5.0.2: 46.7 at $1.74/task (#1 Chinese model) · 1,589 tok/s Ascend 950DT ($0.80/$3.10)',
    takeaway: 'Pairs extreme active sparsity (2.4%) with 4 KiB SSD-aligned MFlashKV and 28-domain MOPD to beat Kimi K3.1 Pro on AA at less than half the cost per task ($1.74 vs $3.68).',
    takeawayZh: '以 2.4% 极低激活比、MFlashKV SSD 卸载与 28 领域并行 RL+MOPD，在 AA v5.0.2 跑出 46.7 分且每任务仅 $1.74（不到 K3.1 Pro 一半成本）。'
  }
];

export const trends = [
  {
    id: 't1', tag: 'TREND 01 · ECONOMICS',
    title: 'Cost-per-Task Replaces Price-per-Token as the True Frontier Metric',
    titleZh: '单任务成本（$/Task）取代 Token 单价成为真正的前沿分水岭',
    body: 'Claude Fable 5.2, GPT-6.3 Astra, and GPT-6.2 Astra share the exact same $8/$40 API list price—yet on AA v5.0.2, GPT-6.3 Astra scores 64.0 for $6.13/task (44.6k out/task) and GPT-6.2 Astra scores 62.2 for $4.00/task, versus Fable 5.2’s $26.54/task (275M total output). Similarly, MiniMax M4 hits 46.7 for $1.74/task vs Kimi K3.1 Pro’s $3.68/task. Output conciseness and cache-read rates now dominate agent bills.',
    bodyZh: 'Claude Fable 5.2、GPT-6.3 Astra 与 GPT-6.2 Astra 标价同为 $8/$40，但在 AA v5.0.2 中 GPT-6.3 Astra 达 64.0 分仅花 $6.13/任务（6.2 为 $4.00），而 Fable 5.2 高达 $26.54/任务；MiniMax M4 也以 $1.74/任务跑出 46.7 分（不到 K3.1 Pro 一半）。输出精炼度与缓存读单价已成决定 Agent 账单的核心变量。',
    call: 'Falsifiable Call: By Q2 2027, top benchmarks will report Pareto frontiers over ($/solved task, wall-clock minutes) rather than raw accuracy alone.',
    callZh: '可证伪预测：到 2027 Q2，主流榜单将以“每通过任务美元成本 × 墙钟耗时”帕累托前沿取代单一准确率排名。'
  },
  {
    id: 't2', tag: 'TREND 02 · ARCHITECTURE',
    title: 'Three-Way Architectural Convergence: 2.5T+ MoE, Hybrid Attention, and Loop Depth',
    titleZh: '架构三路合流：2.5T+ 稀疏 MoE、线性-稀疏混合注意力与循环深度',
    body: 'Late 2026 marks the end of monolithic dense Transformers at the frontier. Open flagships converge on 1T–2.8T MoE (2%–5% active), 70%–85% linear/SWA layers paired with learned sparse global layers (KDA+DSA, DeltaNet+QSA, MSA2), parametric PLE/Engram tables, and production Loop Transformers—validated at both flagship scale (GLM-5.4: +9.7 AA pts) and edge scale (Inkling 2 Mini: 26.4B 3-pass Looped MoE).',
    bodyZh: '2026 年底宣告前沿稠密巨模型时代终结：开放旗舰在“1T–2.8T 极稀疏 MoE + 线性/稀疏混合注意力 + PLE/Engram 查表”上高度收敛，而循环深度（Loop Transformer）已在旗舰级（GLM-5.4 实测暴涨 +9.7 分）与端侧（Inkling 2 Mini 三轮循环 20GB）双双落地。',
    call: 'Falsifiable Call: At least two additional >500B frontier releases in 2027 will adopt recurrent depth looping or cross-loop KV reuse.',
    callZh: '可证伪预测：2027 年内至少将有两家以上 500B+ 前沿模型采用循环深度或跨轮 KV 复用机制。'
  },
  {
    id: 't3', tag: 'TREND 03 · OPEN vs CLOSED',
    title: 'The Open-Weight Gap Narrows on Intelligence—and Fractures on Licensing',
    titleZh: '开放权重能力逼近闭源，但许可证谱系加速分化',
    body: 'Kimi K3.1 Pro (46.6), Amazon Ergo 1.0 (38.0), Tencent Hy4 (34.6), Inkling 2 Small (31.0, Apache-2.0), and Qwen4-35B-A3B (25.0, Apache-2.0 #1 <150B) prove open weights cover every cluster and workstation tier. Yet licensing is fracturing fast: final Tencent Hy4 weights moved from Apache-2.0 (preview) to Tencent Hy License 1.0 (MaaS >$50M / >100M MAU cap), joining Mistral Large 4, Kimi K3.1, and delayed "weights to follow" launches (MiniMax M4, GLM-5.4, Step 5).',
    bodyZh: 'Kimi K3.1 Pro（46.6）、Amazon Ergo 1.0（38.0）、Inkling 2 Small（31.0，Apache-2.0）与 Qwen4-35B-A3B（25.0，Apache-2.0）证明开放权重已覆盖全规模档位；但许可正在急剧分化——腾讯 Hy4 最终权重改用 Tencent Hy License 1.0，与 Mistral Large 4、Kimi K3.1 及“权重待发”模式（MiniMax M4、GLM-5.4、Step 5）共同要求严格的合规审计。',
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
    title: 'Planner–Executor Tiering & 24h Persistent / Real-Time Async Modes Replace Single Prompts',
    titleZh: '规划/执行分层路由与 24h 持久/实时异步思考取代单一模型调用',
    body: 'Every frontier lab now ships paired stacks: Fable 5.2 / Opus 5.5 + Haiku 5.5; GPT-6.3 Astra (24h Persistent) + GPT-6.2 Sol + Luna; Gemini 4 Neon + Hydrogen + Live; Meta Wonder + Ember ($0.10/$0.50); Tencent Hy4 + Hy4 flash ($0.07/$0.28). Workloads split into sub-second voice/tool loops and multi-hour persistent research.',
    bodyZh: '头部厂商均已成型“旗舰规划 + 极低价高频执行”双层矩阵（如 GPT-6.3 Astra 24h 持久模式 + Sol、Wonder + Ember、Hy4 + Hy4 flash），并与 Gemini 4 Live 实时异步语音思考形成全时域覆盖。',
    call: 'Falsifiable Call: Multi-model planner+executor harnesses will beat single-flagship loops on cost-adjusted SWE and enterprise benchmarks by >40%.',
    callZh: '可证伪预测：在真实软件工程与企业自动化场景中，“旗舰规划 + 轻量执行”路由架构的性价比将领先单一旗舰循环 40% 以上。'
  },
  {
    id: 't6', tag: 'TREND 06 · RSI REALITY CHECK',
    title: 'Automated Model R&D Works Today; Unbounded Self-Training Remains Unproven',
    titleZh: '自动化研发闭环已落地，但“无界自我递归训练”仍未被证实',
    body: 'Evidence from Flint, 801-30B-A3B, CoworkOS, RSI-Dojo, InfraRSI (1.83× training speedup), and RSI-Env (H0/M0 → H1/M1) shows AI agents measurably accelerate infra, post-training, and bounded self-iteration. Yet Aspire (1/30 retained), CogRSI, and Causality-Driven RSI (11% false positives from naive reward reuse) prove rigorous statistical & immutable external verifiers remain non-negotiable.',
    bodyZh: 'Flint、801-30B、CoworkOS、RSI-Dojo、InfraRSI（训练加速 1.83×）与 RSI-Env（H0/M0→H1/M1）证实 AI 已能切实加速底层训练设施与有界迭代；但 Aspire（30 组仅 1 组留出有效）、CogRSI 与因果探索 RSI 警示：缺乏不可篡改外部验证与统计纠偏的自我改进极易虚高。',
    call: 'Falsifiable Call: Credible 2027 RSI claims will be judged strictly by separated ablations: (same harness, new weights θ) vs (frozen weights θ, new harness H).',
    callZh: '可证伪预测：2027 年严肃的 RSI 论文必须强制拆分三组消融——固定框架换权重 θ、固定权重换框架 H、以及纯算力/搜索预算增益。'
  }
];

export const rsiData = {
  asOf: '2026-12-15',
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
    },
    {
      id: 'rsi-env', date: '2026-11-05', route: 'weights',
      type: 'Weight × Harness Self-Loop', typeZh: '权重 × 框架递归闭环',
      name: 'RSI-Env: Open-Ended Environment for Agent RSI',
      weights: 'Yes: updated model+harness takes over next iteration', weightsZh: '是：更新后的模型与框架接管下一轮改进',
      base: 'Shared workspace with model training + harness editing', baseZh: '共享模型训练与框架编辑的版本化沙箱',
      method: 'Versioned workspace where accepted model/harness updates become the Improver for subsequent rounds across Open-General, Capability-Directed, and Benchmark-Guided modes.',
      methodZh: '在版本化共享空间内，每次验收通过的新模型+新框架自动成为下一轮改进者，验证无基准反馈与定向目标下的连续递归。',
      evidence: 'Open-General Self raised GPQA Diamond 65.2% → 73.2% and AIME 2026 53.3% → 56.7%; SimpleQA showed recursive continuation H0/M0 (82%) → H1/M0 (85%) → H1/M1 (88%).',
      evidenceZh: '无基准反馈下 GPQA Diamond 由 65.2% 升至 73.2%；SimpleQA 呈现 H0/M0(82%)→H1/M0(85%)→H1/M1(88%) 连续递归增益。',
      limit: 'Bounded short-horizon iterations (1–2 weight cycles) and benchmark-guided mode hurt SimpleQA (65.6%) via narrow overfitting.', limitZh: '仍为有限轮次验证，且基准引导模式在 SimpleQA 上出现过拟合回退（降至 65.6%）。',
      urls: ['https://arxiv.org/abs/2611.01736']
    },
    {
      id: 'infrarsi', date: '2026-11-10', route: 'harness',
      type: 'Training Infra Harness', typeZh: '训练基础设施框架优化',
      name: 'InfraRSI: RSI for Distributed Training Infrastructure',
      weights: 'No: frozen LLM optimizes training scripts, kernels & knobs', weightsZh: '否：冻结模型，优化分布式训练源码与超参',
      base: 'Five-stage contract-verified infra optimization harness', baseZh: '五阶段契约验证的分布式训练调优框架',
      method: 'Combines contract verification, history-aware compositional search over launch knobs + source patches, and cross-GPU-SKU experience transfer.',
      methodZh: '结合五阶段防作弊契约验证、历史感知的启动参数与源码补丁组合搜索，以及跨卡型（SKU）经验迁移。',
      evidence: '1.83× geometric-mean speedup across 4 dense/MoE workloads (up to 2.75× on Gemma-4-26B-A4B MoE); mean MFU lifted 17.4% → 30.0%.',
      evidenceZh: '4 项稠密/MoE 训练负载平均提速 1.83×（Gemma-4-26B-A4B MoE 达 2.75×），平均 MFU 从 17.4% 升至 30.0%。',
      limit: 'Improves training throughput/MFU via code & config patches, not autonomous LLM weight intelligence recursion.', limitZh: '提升的是训练吞吐与算力利用率，不改变编排模型自身参数。',
      urls: ['https://arxiv.org/abs/2611.11558']
    },
    {
      id: 'rsi-dojo', date: '2026-11-11', route: 'auto-rd',
      type: 'Automated Post-Training Agent', typeZh: '自动后训练 Agent 培养',
      name: 'RSI-Dojo: Training Agents to Automate LLM Post-Training',
      weights: 'Trains agent weights to post-train smaller target models', weightsZh: '训练 Agent 权重，用于自动后训练更小的目标模型',
      base: 'RSI-Dojo-9B & RSI-Dojo-35B-A3B', baseZh: 'RSI-Dojo-9B 与 RSI-Dojo-35B-A3B',
      method: 'Collects and quality-filters post-training agent trajectories inside RSI-Dojo to internalize RL/SFT engineering skills into 9B/35B-A3B agents.',
      methodZh: '在 RSI-Dojo 环境收集并过滤高质量后训练轨迹，将 SFT/RL 调优能力内化进 9B 与 35B-A3B 模型。',
      evidence: 'RSI-Dojo-35B-A3B jumps +16.87 pts on PostTrainBench (13.08 → 29.95) and 5.80 → 53.29 on PostTrainBench-Lite, matching GLM-5.2 / GPT-5.5.',
      evidenceZh: 'RSI-Dojo-35B-A3B 在 PostTrainBench 提升 +16.87 分（达 29.95），Lite 版达 53.29，追平 GLM-5.2 / GPT-5.5。',
      limit: 'Authors explicitly note they did NOT yet close the self-successor loop (training an improved version of RSI-Dojo itself).', limitZh: '论文明确指出尚未闭合“用训练出的 Agent 改进自身后继模型”的强递归闭环。',
      urls: ['https://arxiv.org/abs/2611.03698']
    },
    {
      id: 'causal-rsi', date: '2026-11-28', route: 'harness',
      type: 'Statistical Verification Audit', typeZh: '统计验证与因果探索',
      name: 'Causality-Driven Exploration for RSI Agents',
      weights: 'No: frozen LLMs with causal-reward program search', weightsZh: '否：冻结模型，聚焦因果奖励程序搜索与置信度纠偏',
      base: 'LBR-based causal reward + 12 evaluated LLMs', baseZh: '基于 LBR 的因果奖励机制（横跨 12 款 LLM）',
      method: 'Exposes how repeatedly querying verification rewards in randomized experiments invalidates confidence intervals, then applies causal reward search.',
      methodZh: '揭示反复查询同一验证奖励会导致随机实验置信区间失效，提出因果驱动探索以在利用全部样本时保持统计有效。',
      evidence: 'Shows naive reward reuse inflates false positives to 11% (vs 5% nominal), while LBR causal search preserves valid coverage and cuts CI width up to 44% across 10 real DB experiments.',
      evidenceZh: '实证朴素复用奖励会使假阳性率翻倍至 11%（标称 5%），新方法在 10 项真实数据库实验中保持有效覆盖并将置信区间收窄至多 44%。',
      limit: 'Statistical inference & adaptive-search methodology for evaluators, not an autonomous self-training LLM.', limitZh: '属于评估与探索的统计学方法论保障，非模型权重自训练系统。',
      urls: ['https://arxiv.org/abs/2611.39123']
    }
  ]
};

export const recommendations = [
  {
    id: 'max-iq',
    label: { en: 'Max Intelligence', zh: '极致能力上限' },
    pick: {
      en: 'Claude Fable 5.2 (AA 64.8) · GPT-6.3 Astra (AA 64.0) · Gemini 4 Neon (AA 61.5)',
      zh: 'Claude Fable 5.2（AA 64.8）· GPT-6.3 Astra（64.0）· Gemini 4 Neon（61.5）'
    },
    why: {
      en: 'Fable 5.2 holds #1 (64.8, flat 1M, $0.20 cache). GPT-6.3 Astra (Dec 11) closes within 0.8 pts at 4.3× lower $/task ($6.13 vs $26.54), 3.3× faster task time (12.5 min), plus native audio/video and 24-hour Persistent mode.',
      zh: 'Fable 5.2 仍居榜首（64.8，1M 无阶梯，$0.20 缓存）；GPT-6.3 Astra（12-11）仅差 0.8 分但单任务省 4.3 倍（$6.13 vs $26.54）、快 3.3 倍（12.5 分钟），且新增原生音视频与 24h 持久模式。'
    },
    caution: {
      en: 'Do not judge cost by $/1M token rate alone—measure total solved-task cost under your actual agent harness, prompt cache hit rate, and >272K long-context tiers.',
      zh: '切勿只看每百万 token 标价——务必在真实 Agent harness、缓存命中率及 >272K 长上下文阶梯价下实测“每通过任务美元成本”。'
    }
  },
  {
    id: 'best-value',
    label: { en: 'Best $/Task Coding', zh: '最高性价比编程' },
    pick: {
      en: 'GPT-6.2 Sol ($1.86/task, AA 57.3) · MiniMax M4 ($1.74/task, AA 46.7) · DeepSeek-V4.1-Flash ($0.60) · MiMo-V2.6-Pro ($0.26)',
      zh: 'GPT-6.2 Sol（$1.86，57.3）· MiniMax M4（$1.74，46.7）· DeepSeek-V4.1-Flash（$0.60）· MiMo-V2.6-Pro（$0.26）'
    },
    why: {
      en: 'GPT-6.2 Sol delivers 57.3 AA in 7.9 min/task; MiniMax M4 reaches 46.7 for $1.74/task (<1/2 Kimi K3.1 cost). For ultra-high-volume MIT loops, DeepSeek-V4.1-Flash and MiMo-V2.6-Pro cut task bills by 10×–40×.',
      zh: 'GPT-6.2 Sol 以 7.9 分钟/任务达 57.3 分；MiniMax M4 以 $1.74/任务达 46.7 分（不到 K3.1 一半开销）；高并发 MIT 场景选 DeepSeek V4.1-Flash 与 MiMo-V2.6-Pro 可再省 10–40 倍。'
    },
    caution: {
      en: 'Pair a flagship planner (GPT-6.3 Astra / Opus 5.5 / Neon) with a $0.06–$0.28 executor (Qwen4-35B-A3B / Hy4 flash / Muse Ember / Haiku 5.5) for multi-step repos.',
      zh: '多步仓库任务强烈建议“旗舰规划 + 轻量高频执行（Qwen4-35B-A3B / Hy4 flash / Muse Ember / Haiku 5.5）”分层路由。'
    }
  },
  {
    id: 'open-weights',
    label: { en: 'Self-Hosted Open Weights', zh: '私有化开放权重' },
    pick: {
      en: 'Kimi K3.1 Pro (AA 46.6, #1 Open) · Amazon Ergo 1.0 (38.0, #1 US Open) · Inkling 2 Small / DeepSeek V4.1 / MiMo V2.6 / Qwen4-35B-A3B (Apache-2.0 / MIT)',
      zh: 'Kimi K3.1 Pro（46.6，全球开放第一）· Amazon Ergo 1.0（38.0，美国第一）· Inkling 2 Small / DeepSeek V4.1 / MiMo V2.6 / Qwen4-35B-A3B（Apache-2.0 / MIT）'
    },
    why: {
      en: 'Kimi K3.1 Pro (2.8T/104B) leads live global open weights; Amazon Ergo (1.1T/55B) leads US open weights. Need strict OSI-permissive terms? Choose MIT (DeepSeek V4.1, MiMo V2.6, GLM-5.3-Flash) or Apache-2.0 (Inkling 2 Small/Mini, Qwen4-35B-A3B, Gemma 4).',
      zh: '追求最高能力选 Kimi K3.1 Pro 或 Amazon Ergo；若法务要求纯宽松开源协议，优先选 MIT（DeepSeek V4.1、MiMo V2.6、GLM-5.3-Flash）或 Apache-2.0（Inkling 2、Qwen4-35B-A3B、Gemma 4）。'
    },
    caution: {
      en: 'Audit licenses carefully: final Tencent Hy4 weights use Tencent Hy License 1.0 (MaaS >$50M / >100M MAU cap), Mistral Large 4 restricts MaaS, and MiniMax M4 / GLM-5.4 / Step 5 weights are still pending as of Dec 14, 2026.',
      zh: '商用托管务必核查许可：腾讯 Hy4 最终权重改用 Tencent Hy License 1.0、Mistral Large 4 限制商业 MaaS；MiniMax M4、GLM-5.4 与 Step 5 权重截至 2026-12-14 尚未公开下载。'
    }
  },
  {
    id: 'multimodal',
    label: { en: '1M Multimodal & Voice', zh: '百万全模态与实时语音' },
    pick: {
      en: 'GPT-6.3 Astra (Audio+Video) · Gemini 4 Neon & Live · MiniMax M4 · Step 5 · MiMo-V2.6 · Qwen4',
      zh: 'GPT-6.3 Astra（音视频）· Gemini 4 Neon & Live · MiniMax M4 · Step 5 · MiMo-V2.6 · Qwen4'
    },
    why: {
      en: 'GPT-6.3 Astra adds native audio+video to OpenAI’s flagship line; Gemini 4 Neon leads dense PDF/video at $3/$15 (95% cache discount) and Gemini 4 Live unifies sub-second voice + async thinking. Step 5 (8.1 min) and MiniMax M4 excel on multimodal coding.',
      zh: 'GPT-6.3 Astra 补齐原生音视频理解；Gemini 4 Neon 领跑高密度 PDF/视频（95% 缓存折扣），Gemini 4 Live 实现实时语音+后台异步思考合一；Step 5（8.1 分钟）与 MiniMax M4 擅长多模态编码。'
    },
    caution: {
      en: 'Gemini 4 shares one 1,048,576 window across input and output; verify video frame-rate sampling and max output caps per endpoint.',
      zh: 'Gemini 4 输入输出共享 1M 总窗口；视频抽帧率与单次输出上限需按实际端点核验。'
    }
  },
  {
    id: 'edge-loop',
    label: { en: 'Edge & Arch Research', zh: '端侧本地与架构研究' },
    pick: {
      en: 'Qwen4-35B-A3B (AA 25, Apache-2.0) · Inkling 2 Mini (20GB 3× Loop) · Gemma 4 · Muse Glimmer 30B · GLM-5.4 (Loop)',
      zh: 'Qwen4-35B-A3B（AA 25，Apache-2.0）· Inkling 2 Mini（20GB 三轮 Loop）· Gemma 4 · Muse Glimmer 30B · GLM-5.4'
    },
    why: {
      en: 'Qwen4-35B-A3B (1M ctx, AA 25) now leads open models <150B, while Inkling 2 Mini puts a 3-pass Looped MoE into a single ~20GB Apache-2.0 checkpoint. For frontier architecture research, study GLM-5.4 (AA +9.7 pts from looping), DeepSeek V4.1 (CED), and Hy4 flash.',
      zh: 'Qwen4-35B-A3B 登顶 150B 以下开放权重，Inkling 2 Mini 将三轮 Looped MoE 装进约 20GB 单卡权重；前沿架构研究重点关注 GLM-5.4（循环带来 +9.7 分跃升）、DeepSeek V4.1（CED）与 Hy4 flash。'
    },
    caution: {
      en: 'Active parameter count alone does not predict single-card VRAM—check total stored weights (e.g., Qwen4-35B-A3B stores 56.8B with its 20B PLE table) and KV precision.',
      zh: '激活参数少不代表单卡能装下——务必按完整存储权重（如 Qwen4-35B-A3B 含 20B PLE 查表共 56.8B）与 KV 量化显存核算。'
    }
  }
];

export const glossary = [
  ['MoE (Mixture-of-Experts)', '混合专家架构', 'Routes each token to a small subset of FFN experts (e.g., 4–16 of 256–896), decoupling total parameter capacity from per-token FLOPs.', '每个 token 仅路由激活少数 FFN 专家（如 256–896 选 4–16），将总参数容量与单步算力解耦。'],
  ['MLA (Multi-head Latent Attention)', '多头潜在注意力', 'DeepSeek-V2/V3 technique projecting keys and values into a low-rank latent vector to slash KV cache memory.', 'DeepSeek-V2/V3 提出的低秩潜在投影技术，将 KV 压缩至低维潜向量以大幅削减显存占用。'],
  ['DSA / CSA2 / MSA2 / QSA', '可学习稀疏全局注意力', 'DeepSeek Sparse Attention (DSA), CSA2, MiniMax MSA2, and Qwen QSA select top-k relevant blocks per query to keep 1M-context attention sub-quadratic.', '可学习分块稀疏注意力家族，为每个查询动态选取 top-k 关键上下文块，打破百万窗口二次复杂度。'],
  ['KDA / Gated DeltaNet', '线性递归状态注意力', 'Kimi Delta Attention (KDA) and Qwen’s Gated DeltaNet maintain fixed-size recurrent state matrices per layer, running O(1) memory per token across 70%–85% of layers.', '固定尺寸递归状态矩阵线性注意力，在 70%–85% 的层内实现每 token O(1) 内存占用。'],
  ['CED (Asymmetric Prefill/Decode)', '预填/解码非对称激活', 'DeepSeek-V4.1-Flash design activating fewer parameters during compute-bound prefill (8B) and more during memory-bound decode (16B).', 'DeepSeek-V4.1-Flash 首创的分阶段稀疏激活：算力受限预填激活 8B，访存受限解码激活 16B。'],
  ['Loop Transformer (Recurrent Depth)', '循环深度 Transformer', 'Reuses a shared layer block across depth passes (GLM-5.4 loops 28L × 2; Inkling 2 Mini loops 12L × 3), scaling reasoning depth without multiplying stored weights.', '沿网络深度多轮复用同一权重块（如 GLM-5.4 28 层×2 轮、Inkling 2 Mini 12 层×3 轮），在不倍增显存的前提下提升有效深度。'],
  ['Engram / PLE N-gram Embedding', '参数化静态查表记忆', 'Large O(1) sparse embedding tables (Qwen4-Max 328B, Qwen4-35B 20B PLE, DeepSeek 196B, Hy4 flash 64B) offloading static lexical/factual recall from active FFN compute.', 'O(1) 稀疏静态词法/事实查表层，将记忆负载迁出昂贵激活 FFN，但会增大磁盘/存储总权重体积。'],
  ['MFlashKV', 'SSD 分层 KV 卸载', 'MiniMax M4’s 4 KiB-aligned KV system offloading cold 1M-context blocks to NVMe SSD to break HBM capacity bottlenecks.', 'MiniMax M4 的 4 KiB 对齐 SSD KV 分层卸载方案，将百万上下文冷 KV 块迁至 NVMe 以突破 HBM 容量瓶颈。'],
  ['LatentMoE', '潜在空间混合专家', 'Projects hidden states into a compact latent space before MoE routing (Kimi K3, Tencent Hy4 flash) to cut router/all-to-all communication.', '在 MoE 路由前将隐藏状态投影至紧凑潜在空间，显著降低跨卡 Expert Parallelism 通信开销。'],
  ['AttnRes / mHC / iHC', '跨层残差连接改进', 'Attention Residuals (Kimi K3), Manifold-Constrained Hyper-Connections (DeepSeek V4 / GLM-5.3-Flash), and iHC (Tencent Hy4) stabilize very deep sparse training.', '改进跨层残差聚合的机制（AttnRes/mHC/iHC），用于稳定超深稀疏 MoE 大规模训练收敛。'],
  ['IndexShare / IndexCache', '跨层/跨轮稀疏索引复用', 'Reuses top-k sparse attention block indices across adjacent layers (GLM-5.2, Hy4) or across loop passes (GLM-5.4) with zero extra indexing overhead.', '在相邻层或相邻循环轮次间共享 top-k 稀疏块索引，消除重复检索计算开销。'],
  ['GRPO / CISPO / GRS-GAR', '无 Critic 组内强化学习', 'Group-relative RL algorithms (DeepSeek GRPO, MiniMax CISPO, Xiaomi GRS/GAR) that normalize advantages within sampled rollout groups without a separate critic network.', '无需独立 Critic 网络的组内相对优势 RL 算法家族，大幅降低大规模可验证 RL 显存与算力开销。'],
  ['MOPD / MOPD2', '多教师在线策略蒸馏', 'Multi-Teacher On-Policy Distillation consolidates dozens of domain-specialized RL experts (e.g., 28 domains in MiniMax M4, MiMo V2.6) into one unified student checkpoint.', '先在数十个可验证细分领域并行训出专家教师，再通过在线策略蒸馏合并为单一全能旗舰模型。'],
  ['MTP / DSpark / DFly2', '多 Token 预测与投机草稿头', 'Lightweight built-in drafter layers predicting 3–7 tokens per forward pass for lossless speculative verification (2×–5× decode speedup).', '内置轻量级多 token 预测草稿头，单步前向预测 3–7 个候选 token 并无损校验，实现 2×–5× 解码提速。'],
  ['Persistent Mode (24h Reasoning)', '持久自主推理模式', 'Extended autonomous execution tier (introduced in GPT-6.3 Astra) allowing a model to reason, verify, and iterate across tool calls for up to 24 hours on one task.', 'GPT-6.3 Astra 引入的长时自主推理档位，允许模型围绕单个高难目标持续思考、调用工具并自我校验最长 24 小时。'],
  ['Trainium3SR / Disaggregated Decode', '预填/SRAM 解码硬件分离', 'Pairs high-compute prefill accelerators (Trainium3) with high-bandwidth SRAM decode chips (Trainium3SR) to reach 2,200 tok/s on Amazon Ergo.', '将算力密集的预填与高带宽 SRAM 解码拆分至异构芯片，助力 Amazon Ergo 跑出 2,200 tok/s。'],
  ['AA Intelligence Index v5.0.2', 'AA 智能指数 v5.0.2', 'Independent Artificial Analysis composite equally weighting Knowledge Work, Coding, Science, and General Knowledge (25% each across 9 evals). Not comparable to legacy v4.3.2.', 'Artificial Analysis 独立综合评测，9 项基准等权覆盖知识工作、代码、科学与通用（各 25%），不可与旧版 v4.3.2 相减。'],
  ['Cost per Task ($/Task)', '单任务总成本', 'Actual bill to solve a benchmark task = token rate × total input/cached/output tokens. Concise models beat verbose models by 4×–6× at identical token rates.', '完成单道评测题的实际总账单（单价 × 输入/缓存/输出总量）；同等单价下精炼模型可省 4–6 倍。'],
  ['Open Weights vs. OSI Open Source', '开放权重 vs OSI 开源', 'Downloadable weights may carry MaaS/MAU caps (Tencent Hy License 1.0, Mistral Large 4) or custom terms (Kimi K3.1, Muse); only MIT/Apache-2.0 are OSI-permissive.', '可下载权重不等于宽松开源：须严格区分 MIT/Apache-2.0 与含 MaaS/MAU 商用限制的自定义许可。'],
  ['Immutable Verification Gate (RSI)', '不可篡改验证门禁', 'Evaluation harness strictly isolated outside an RSI agent’s mutable surface so self-grading or reward reuse cannot inflate held-out capability claims.', '在 RSI 闭环中将留出集评估器彻底隔离在 Agent 可修改范围之外，防止自评分虚高与奖励过拟合。']
];
