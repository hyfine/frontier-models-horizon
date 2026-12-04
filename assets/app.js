(() => {
  const DATA = window.HORIZON_DATA;
  if (!DATA) return;

  const I18N = {
    en: {
      brand_sub: `Bilingual Observatory · As of ${DATA.asOf}`,
      nav_catalog_md: 'Catalog MD',
      tab_overview: '01 Overview',
      tab_swimlanes: '02 Swimlanes & Replay',
      tab_tree: '03 Family Tree',
      tab_arch: '04 Architecture Lab',
      tab_bench: '05 Benchmarks & Pareto',
      tab_trends: '06 2026–2027 Trends',
      tab_rsi: '07 RSI Track',
      tab_catalog: '08 Master Catalog',
      hero_eyebrow: `EVIDENCE-GROUNDED FIELD ATLAS · 2018 — ${DATA.asOf}`,
      hero_title: 'Mapping the <span>Frontier Model</span> Horizon',
      hero_lead: 'From 117M dense pretraining to 2.8T sparse MoE, gated Loop Transformers, million-token hybrid attention, and hardware-codesigned serving. One verified bilingual observatory separating facts, licenses, and per-task economics.',
      cta_swimlanes: 'Replay 2018–2026 Timeline →',
      cta_pareto: 'Explore AA v5.0.1 Pareto',
      cta_arch: 'Inspect 2026 Blueprints',
      plate_hero_tag: 'FIG 01 · ANIMATED MECHANISMS',
      open_svg: 'Open SVG ↗',
      rec_eyebrow: 'DECISION COMPASS · DEC 2026',
      rec_title: 'What Are You Optimizing For?',
      pulse_eyebrow: 'FRONTIER PULSE · 2026-11-04 → 2026-12-04',
      pulse_title: 'What Changed in the Last 30 Days',
      pulse_note: 'Primary-source verified breakthroughs including GPT-6.2, Gemini 4 Neon & Live, GLM-5.4 Loop, MiniMax M4, Hy4 GA/flash, Amazon Ergo 1.0, and Step 5.',
      sw_eyebrow: '02 · SYNCHRONIZED SWIMLANES & TIMELINE REPLAY',
      sw_title: 'Cross-Family Release Trajectory (True Calendar Scale)',
      range_all: '2018–2026', range_main: '2023–2026', range_2026: '2026 Sprint',
      flt_all: 'All', flt_open: 'Open Weights', flt_closed: 'Proprietary', flt_1m: '1M+ Context', flt_moe: 'MoE / Hybrid / Loop',
      dl_svg: 'Static SVG ↗',
      ft_eyebrow: '03 · PHYLOGENY & LINEAGE DEEP DIVE',
      ft_title: 'Evolutionary Family Tree & 13+2 Lab Profiles',
      entrants_title: 'December 2026 Emerging Frontier Entrants',
      ar_eyebrow: '04 · ARCHITECTURE LAB & FLOWCHARTS',
      ar_title: 'Inside the 2026 Frontier Stack: Anatomy & End-to-End Flow',
      open_anatomy: 'Anatomy SVG ↗', open_flow: 'Flowchart SVG ↗',
      plate_anat_tag: 'FIG 04 · INTERNAL ARCHITECTURE BLUEPRINTS',
      plate_anat_sub: 'DeepSeek-V4.1-Flash vs GLM-5.4 Loop vs Kimi K3.1 Pro vs MiniMax M4',
      plate_flow_tag: 'FIG 05 · ANIMATED LIFECYCLE FLOWCHART',
      plate_flow_sub: 'Pretraining → 1M Mid-Training → Verifiable RL & MOPD → Disaggregated Serving → Verification Gate',
      bm_eyebrow: '05 · INDEPENDENT BENCHMARKS · AA INTELLIGENCE INDEX v5.0.1',
      bm_title: 'Intelligence, Cost per Task & Speed Pareto Frontier',
      axis_cost: 'X: $/Task (Log)', axis_time: 'X: Min/Task',
      bm_notice: 'Same $8/$40 list price ≠ same bill: on AA v5.0.1 (Dec 4, 2026), GPT-6.2 Astra scores 62.2 for $4.00/task (65.8M output tokens) while Claude Fable 5.2 scores 64.8 for $26.54/task (275M output tokens). Never compare v5.0.1 directly against legacy v4.3.2.',
      plate_traj_tag: 'FIG 06 · 2018–2026 SCALING TRAJECTORY & PARETO PLATE',
      th_lineage: 'Lineage', th_config: 'Evaluated Configuration', th_score: 'AA v5.0.1', th_cost: '$/Task',
      th_time: 'Min/Task ↓', th_rate: 'API $/1M', th_open: 'Open', th_notes: 'Key Note',
      tr_eyebrow: '06 · STRATEGIC OUTLOOK · 2026–2027',
      tr_title: 'Six Structural Frontier Trends & Falsifiable Calls',
      doc_trends_en: 'Trends Essay (EN)', doc_trends_zh: '趋势专论 (中文)',
      rsi_eyebrow: '07 · SPECIAL TRACK · RECURSIVE SELF-IMPROVEMENT',
      rsi_title: 'Tool Use Is Not Self-Training: 14 Audited RSI Systems',
      rsi_w: 'Weight θ (4)', rsi_r: 'Auto R&D (3)', rsi_h: 'Frozen Harness H (7)',
      plate_rsi_tag: 'FIG 07 · ANIMATED RSI VERIFICATION BOUNDARY',
      rsi_rules_title: 'Five Epistemic Rules for Auditing Self-Improvement Claims',
      cat_eyebrow: '08 · SEARCHABLE EVIDENCE LEDGER',
      cat_title: `Complete Master Catalog (${DATA.models.length} Verified Releases)`,
      th_date: 'Date', th_model: 'Model', th_params: 'Total / Active', th_arch: 'Architecture',
      th_ctx: 'Context', th_access: 'Access / License', th_feat: 'Key Feature & Evidence', th_src: 'Sources',
      gloss_title: 'Frontier Architecture & Benchmark Glossary (18 Core Terms)',
      method_title: 'Methodology, Inclusion Rules & Epistemic Boundaries',
      footer_note: 'Independent evidence-grounded synthesis by hyfine. Text & diagrams CC BY 4.0 · Code MIT · Linked model weights retain vendor licenses.'
    },
    zh: {
      brand_sub: `中英双语前沿模型观测站 · 截至 ${DATA.asOf}`,
      nav_catalog_md: '完整目录 MD',
      tab_overview: '01 全景概览',
      tab_swimlanes: '02 泳道与回放',
      tab_tree: '03 家族树',
      tab_arch: '04 架构实验室',
      tab_bench: '05 评测与帕累托',
      tab_trends: '06 2026–2027 趋势',
      tab_rsi: '07 RSI 训练专题',
      tab_catalog: '08 完整证据库',
      hero_eyebrow: `一手来源驱动的前沿大模型图谱 · 2018 — ${DATA.asOf}`,
      hero_title: '测绘<span>前沿大模型</span>演进视界',
      hero_lead: '从 117M 稠密预训练到 2.8T 稀疏 MoE、门控 Loop Transformer、百万窗口线性-稀疏混合注意力与软硬协同推理。一座把版本日期、许可证边界与单任务经济学彻底讲清的中英双语观测站。',
      cta_swimlanes: '回放 2018–2026 发版轨迹 →',
      cta_pareto: '查看 AA v5.0.1 帕累托前沿',
      cta_arch: '拆解 2026 核心架构蓝图',
      plate_hero_tag: '图 01 · 2026 六大前沿机制动态图',
      open_svg: '查看高清 SVG ↗',
      rec_eyebrow: '选型罗盘 · 2026 年 12 月',
      rec_title: '你的工程场景优先优化什么？',
      pulse_eyebrow: '前沿脉搏 · 2026-11-04 → 2026-12-04',
      pulse_title: '最近 30 天重磅发布与格局变化',
      pulse_note: '全部核验至一手公告与独立评测：涵盖 GPT-6.2、Gemini 4 Neon & Live、GLM-5.4 Loop、MiniMax M4、腾讯 Hy4 正式版/flash、Amazon Ergo 1.0 与阶跃 Step 5。',
      sw_eyebrow: '02 · 跨系列同步泳道图与时间回放',
      sw_title: '13 大系列真实时间轴发版泳道',
      range_all: '2018–2026 全史', range_main: '2023–2026 主线', range_2026: '2026 冲刺',
      flt_all: '全部', flt_open: '开放权重', flt_closed: '闭源 API', flt_1m: '1M+ 窗口', flt_moe: 'MoE / 混合 / Loop',
      dl_svg: '静态高清 SVG ↗',
      ft_eyebrow: '03 · 演化家族树与厂商档案',
      ft_title: '前沿大模型演化家族树（13 核心系列 + 2 新晋势力）',
      entrants_title: '2026 年 12 月新晋前沿势力专栏',
      ar_eyebrow: '04 · 架构对比图与端到端流程图',
      ar_title: '2026 前沿技术栈拆解：内部解剖与全链路闭环',
      open_anatomy: '架构解剖 SVG ↗', open_flow: '全链路流程图 SVG ↗',
      plate_anat_tag: '图 04 · 四大 2026 标志性架构内部对比',
      plate_anat_sub: 'DeepSeek-V4.1-Flash vs GLM-5.4 Loop vs Kimi K3.1 Pro vs MiniMax M4',
      plate_flow_tag: '图 05 · 动态全生命周期流程图',
      plate_flow_sub: '预训练 → 1M 中期扩展 → 多领域可验证 RL & MOPD → 异构分离服务 → 不可篡改验证门禁',
      bm_eyebrow: '05 · 独立评测快照 · AA INTELLIGENCE INDEX v5.0.1',
      bm_title: '智能度 × 单任务成本 × 耗时帕累托前沿',
      axis_cost: '横轴：美元/任务（对数）', axis_time: '横轴：分钟/任务',
      bm_notice: '同样 $8/$40 单价，账单相差 6.6 倍：在 2026-12-04 AA v5.0.1 中，GPT-6.2 Astra 拿到 62.2 分仅花 $4.00/任务（6580 万输出 token），Claude Fable 5.2 拿到 64.8 分花 $26.54/任务（2.75 亿输出 token）。严禁与旧版 v4.3.2 直接相减。',
      plate_traj_tag: '图 06 · 2018–2026 扩展轨迹与帕累托全景图',
      th_lineage: '系列', th_config: '评测配置', th_score: 'AA v5.0.1', th_cost: '美元/任务',
      th_time: '分钟/任务 ↓', th_rate: 'API 单价', th_open: '开放权重', th_notes: '关键说明',
      tr_eyebrow: '06 · 前沿趋势研判 · 2026–2027',
      tr_title: '六大结构性趋势与可证伪工程判断',
      doc_trends_en: '英文趋势专论', doc_trends_zh: '中文趋势专论',
      rsi_eyebrow: '07 · 专题审计 · 递归自我改进（RSI）',
      rsi_title: '模型会用工具，不等于模型会训练自己（14 项实证审计）',
      rsi_w: '权重训练 θ (4)', rsi_r: '自动化研发 (3)', rsi_h: '冻结底座框架 H (7)',
      plate_rsi_tag: '图 07 · 动态 RSI 三路线与验证门禁图',
      rsi_rules_title: '审视“自我改进”宣称的五条硬边界',
      cat_eyebrow: '08 · 可检索全量证据库',
      cat_title: `全量发版总表（${DATA.models.length} 个核验节点）`,
      th_date: '日期', th_lineage: '系列', th_model: '模型 / 版本', th_params: '总参 / 激活', th_arch: '架构',
      th_ctx: '窗口', th_access: '开放与许可', th_feat: '核心特征与证据说明', th_src: '来源',
      gloss_title: '前沿架构与评测术语词表（18 个高频核心词）',
      method_title: '口径说明、收录边界与证据规范',
      footer_note: 'hyfine 独立整理的证据驱动前沿图谱。正文与原创图表 CC BY 4.0 · 代码 MIT · 外链模型权重沿用原厂许可。'
    }
  };

  const RECOMMENDATIONS = [
    {
      id: 'max-iq',
      label: { en: 'Max Intelligence', zh: '极致能力上限' },
      pick: {
        en: 'Claude Fable 5.2 (AA 64.8) · GPT-6.2 Astra (AA 62.2) · Gemini 4 Neon (AA 61.5)',
        zh: 'Claude Fable 5.2（AA 64.8）· GPT-6.2 Astra（62.2）· Gemini 4 Neon（61.5）'
      },
      why: {
        en: 'Fable 5.2 sets the absolute reasoning & formal-verification ceiling with $0.20 cache reads and flat 1M pricing. GPT-6.2 Astra trails by 2.6 pts at 1/6th the per-task bill ($4.00 vs $26.54) and 3.5× faster task completion (11.5 min).',
        zh: 'Fable 5.2 稳居推理与长程重构天花板（缓存读 $0.20、1M 无阶梯加价）；GPT-6.2 Astra 仅差 2.6 分但单任务便宜逾 6 倍（$4.00 vs $26.54）且快 3.5 倍（11.5 分钟）。'
      },
      caution: {
        en: 'Do not judge cost by $/1M token rate alone—measure total solved-task cost under your actual agent harness and prompt cache hit rate.',
        zh: '切勿只看每百万 token 标价——务必在真实 Agent harness 与缓存命中率下实测“每通过任务美元成本”。'
      }
    },
    {
      id: 'best-value',
      label: { en: 'Best $/Task Coding', zh: '最高性价比编程' },
      pick: {
        en: 'GPT-6.2 Sol ($1.86/task, AA 57.3) · DeepSeek-V4.1-Flash ($0.60/task) · MiMo-V2.6-Pro ($0.26/task)',
        zh: 'GPT-6.2 Sol（$1.86/任务，57.3）· DeepSeek-V4.1-Flash（$0.60）· MiMo-V2.6-Pro（$0.26）'
      },
      why: {
        en: 'GPT-6.2 Sol delivers prior-flagship intelligence in 7.9 min/task. For ultra-high-volume open/low-cost loops, DeepSeek-V4.1-Flash (8B prefill / 16B decode) and MiMo-V2.6-Pro cut task bills by 10×–40×.',
        zh: 'GPT-6.2 Sol 以 7.9 分钟/任务追平上代旗舰；超大并发与开放低价链路中，DeepSeek V4.1-Flash（8B 预填/16B 解码）与 MiMo-V2.6-Pro 将单任务成本再压低 10–40 倍。'
      },
      caution: {
        en: 'Pair a flagship planner (Opus 5.5 / Astra / Neon) with a $0.10–$0.28 executor (Muse Ember / Hy4 flash / Haiku 5.5) for multi-step repos.',
        zh: '多步仓库任务强烈建议“旗舰规划 + 轻量高频执行（Muse Ember / Hy4 flash / Haiku 5.5）”分层路由。'
      }
    },
    {
      id: 'open-weights',
      label: { en: 'Self-Hosted Open Weights', zh: '私有化开放权重' },
      pick: {
        en: 'Kimi K3.1 Pro (AA 46.6, #1 Open) · Amazon Ergo 1.0 (AA 38, #1 US Open) · Tencent Hy4 / DeepSeek V4.1 / MiMo V2.6 (Apache-2.0 / MIT)',
        zh: 'Kimi K3.1 Pro（AA 46.6，全球开放第一）· Amazon Ergo 1.0（38，美国第一）· 腾讯 Hy4 / DeepSeek V4.1 / MiMo V2.6（MIT / Apache-2.0）'
      },
      why: {
        en: 'Kimi K3.1 Pro (2.8T/104B) leads global open intelligence; Amazon Ergo (1.1T/55B) leads US open weights. Need strict OSI-permissive terms? Choose MIT (DeepSeek V4.1, MiMo V2.6, GLM-5.3-Flash) or Apache-2.0 (Tencent Hy4, Gemma 4, Muse Glimmer).',
        zh: '追求最高能力选 Kimi K3.1 Pro（2.8T/104B）或 Amazon Ergo（1.1T/55B）；若法务要求纯宽松开源许可，优先选 MIT（DeepSeek V4.1、MiMo V2.6、GLM-5.3-Flash）或 Apache-2.0（腾讯 Hy4、Gemma 4）。'
      },
      caution: {
        en: 'Check license clauses before commercial hosting: Mistral Large 4 restricts MaaS, and MiniMax M4 / Step 5 weights are still pending release as of Dec 4, 2026.',
        zh: '商用托管务必核查许可：Mistral Large 4 限制商业 MaaS，MiniMax M4 与 Step 5 权重截至 2026-12-04 尚未公开下载。'
      }
    },
    {
      id: 'multimodal',
      label: { en: '1M Multimodal & Voice', zh: '百万全模态与实时语音' },
      pick: {
        en: 'Gemini 4 Neon & Live · MiniMax M4 · Step 5 · MiMo-V2.6 · Qwen4-Max',
        zh: 'Gemini 4 Neon & Live · MiniMax M4 · Step 5 · MiMo-V2.6 · Qwen4-Max'
      },
      why: {
        en: 'Gemini 4 Neon leads dense PDF/video/image analysis at $3/$15 with 95% cache discount, while Gemini 4 Live unifies sub-second voice and background thinking. Step 5 (8.1 min/task) and MiniMax M4 bring strong native image+video coding & 3D.',
        zh: 'Gemini 4 Neon 领跑高密度 PDF/图文/视频分析（95% 缓存折扣），Gemini 4 Live 实现实时语音+后台异步思考合一；Step 5（8.1 分钟）与 MiniMax M4 在多图/视频与 3D 编码表现突出。'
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
        en: 'Gemma 4 (26B/A4B & E4B) · Muse Glimmer 30B · Qwen3.8-27B · GLM-5.4 (Loop) · Hy4 flash (Engram)',
        zh: 'Gemma 4（26B/A4B 与 E4B）· Muse Glimmer 30B · Qwen3.8-27B · GLM-5.4（Loop 架构）· Hy4 flash（Engram）'
      },
      why: {
        en: 'For single-GPU local agents, Apache-2.0 Gemma 4, Muse Glimmer 30B, and Qwen3.8-27B provide strong tool use. For frontier systems research, study GLM-5.4 (2-pass Loop), DeepSeek V4.1 (CED+Engram), and Hy4 flash (6× KV reduction).',
        zh: '单卡本地部署首选 Apache-2.0 的 Gemma 4、Muse Glimmer 30B 与 Qwen3.8-27B；系统与架构前沿研究重点关注 GLM-5.4（2 轮 Loop）、DeepSeek V4.1（CED）与 Hy4 flash（6× KV 压缩）。'
      },
      caution: {
        en: 'Active parameter count alone does not predict single-card throughput—check total VRAM footprint including Engram/n-gram tables and KV precision.',
        zh: '激活参数少不代表单卡能装下——务必连同总权重、Engram 查表与 KV 量化显存一并核算。'
      }
    }
  ];

  const state = {
    lang: new URLSearchParams(location.search).get('lang') || localStorage.getItem('horizon_lang') || 'en',
    theme: localStorage.getItem('horizon_theme') || 'light',
    recId: 'max-iq',
    swRange: 2023,
    swFilter: 'all',
    replayPct: 100,
    replayTimer: null,
    selectedModelId: 'minimax-m4',
    selectedLineage: 'openai',
    paretoAxis: 'cost',
    paretoFilter: 'all',
    benchSort: { key: 'score', dir: 'desc' },
    rsiRoute: 'all',
    catQuery: '',
    catFamily: 'all',
    catArch: 'all',
    catAccess: 'all'
  };

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const famMap = new Map(DATA.families.map(f => [f.id, f]));
  const srcMap = new Map(DATA.sources.map(s => [s.id, s]));
  const isZh = () => state.lang === 'zh';

  function dateBounds(m) {
    if (m.datePrecision === 'day') return [Date.parse(m.date), Date.parse(m.date)];
    if (m.datePrecision === 'year') return [Date.parse(`${m.date}-01-01`), Date.parse(`${m.date}-12-31`)];
    const [y, mo] = m.date.split('-').map(Number);
    return [Date.UTC(y, mo - 1, 1), Date.UTC(y, mo, 0)];
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    localStorage.setItem('horizon_theme', state.theme);
  }

  function applyI18n() {
    document.documentElement.lang = isZh() ? 'zh-CN' : 'en';
    const dict = I18N[state.lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.getElementById('brand-sub').textContent = dict.brand_sub;
    document.getElementById('lang-toggle').textContent = isZh() ? 'EN' : '中文';
    document.getElementById('cat-search').placeholder = isZh()
      ? '搜索模型名、架构（KDA、Loop、Engram、MoE）、年份或特性…'
      : 'Search model, architecture (KDA, Loop, Engram, MoE), year, feature…';
    localStorage.setItem('horizon_lang', state.lang);
  }

  function renderKPIs() {
    const openCount = DATA.models.filter(m => m.isOpen).length;
    const ctx1mCount = DATA.models.filter(m => m.has1M).length;
    const items = isZh() ? [
      [`${DATA.families.length}+${DATA.entrants.length}`, '前沿模型系列'],
      [DATA.models.length, '核验发版节点'],
      [openCount, '开放权重节点'],
      [ctx1mCount, '1M+ 窗口节点']
    ] : [
      [`${DATA.families.length}+${DATA.entrants.length}`, 'Frontier Lineages'],
      [DATA.models.length, 'Verified Releases'],
      [openCount, 'Open-Weight Nodes'],
      [ctx1mCount, '1M+ Context Nodes']
    ];
    document.getElementById('hero-kpis').innerHTML = items.map(([n, l]) => `<div class="kpi"><strong>${n}</strong><span>${l}</span></div>`).join('');
  }

  function renderRecommender() {
    const tabs = document.getElementById('rec-tabs');
    tabs.innerHTML = RECOMMENDATIONS.map(r =>
      `<button type="button" class="chip ${r.id === state.recId ? 'active' : ''}" data-rec="${r.id}">${esc(r.label[state.lang])}</button>`
    ).join('');
    const cur = RECOMMENDATIONS.find(r => r.id === state.recId) || RECOMMENDATIONS[0];
    document.getElementById('rec-output').innerHTML = `
      <div class="rec-pick">
        <span class="badge">${esc(cur.label[state.lang])}</span>
        <strong>${esc(cur.pick[state.lang])}</strong>
        <p>${esc(cur.why[state.lang])}</p>
      </div>
      <div class="rec-caution">
        <strong>${isZh() ? '关键注意项' : 'Verification Caveat'}</strong>
        <p>${esc(cur.caution[state.lang])}</p>
      </div>
    `;
  }

  function renderPulse() {
    document.getElementById('pulse-grid').innerHTML = DATA.latestPulse.map(p => `
      <article class="card">
        <div class="card-top">
          <span class="mono muted" style="font-size:12px">${esc(p.date)} · ${esc(p.family)}</span>
          <span class="badge ${p.badge.includes('#1') || p.badge.includes('Loop') ? 'gold' : ''}">${esc(p.badge)}</span>
        </div>
        <h3>${esc(isZh() ? p.titleZh : p.title)}</h3>
        <p>${esc(isZh() ? p.detailZh : p.detail)}</p>
        <div class="card-links">
          ${p.urls.map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noreferrer">${isZh() ? `一手来源 ${i + 1}` : `Primary Source ${i + 1}`} ↗</a>`).join('')}
        </div>
      </article>
    `).join('');
  }

  function getCutoffTs() {
    const start = Date.UTC(state.swRange, 0, 1);
    const end = Date.parse(DATA.asOf);
    return start + (state.replayPct / 100) * (end - start);
  }

  function filterSwimlaneModel(m) {
    if (state.swFilter === 'open') return m.isOpen;
    if (state.swFilter === 'closed') return !m.isOpen;
    if (state.swFilter === '1m') return m.has1M;
    if (state.swFilter === 'moe') return ['MoE', 'Hybrid-MoE', 'Loop-MoE'].includes(m.archType);
    return true;
  }

  function renderSwimlanes() {
    const start = Date.UTC(state.swRange, 0, 1);
    const end = Date.parse(DATA.asOf);
    const cutoff = getCutoffTs();
    const cutoffDate = new Date(cutoff).toISOString().slice(0, 10);
    document.getElementById('replay-date').textContent = cutoffDate;

    const w = 1280, left = 166, right = 1040, top = 74, rowH = 44;
    const h = top + DATA.families.length * rowH + 34;
    const pos = t => left + ((t - start) / (end - start)) * (right - left);

    const visibleModels = DATA.models.filter(m => {
      const [a, b] = dateBounds(m);
      return b >= start && a <= cutoff && filterSwimlaneModel(m);
    });
    document.getElementById('replay-count').textContent = isZh()
      ? `${visibleModels.length} 个可见节点`
      : `${visibleModels.length} visible milestones`;

    const isDark = state.theme === 'dark';
    const bg = isDark ? '#0e1d2b' : '#ffffff';
    const stripe = isDark ? '#142636' : '#f4f8fb';
    const gridCol = isDark ? '#243c4f' : '#dde6ef';
    const textCol = isDark ? '#e6f1f8' : '#142536';
    const mutedCol = isDark ? '#8aa6b8' : '#63788b';

    let body = `<rect width="${w}" height="${h}" fill="${bg}"/>`;
    const stepMo = state.swRange === 2018 ? 12 : state.swRange === 2026 ? 1 : 3;
    for (let y = state.swRange; y <= 2026; y++) {
      for (let mo = 0; mo < 12; mo += stepMo) {
        const t = Date.UTC(y, mo, 1);
        if (t > end) continue;
        const x = pos(t);
        body += `<line x1="${x.toFixed(1)}" y1="${top - 10}" x2="${x.toFixed(1)}" y2="${h - 24}" stroke="${gridCol}" stroke-width="${mo === 0 ? 1.2 : 0.7}"/>`;
        const lbl = stepMo === 12 ? `${y}` : stepMo === 1 ? `${y}-${String(mo + 1).padStart(2, '0')}` : `Q${mo / 3 + 1}`;
        body += `<text x="${(x + 3).toFixed(1)}" y="${top - 16}" font-family="ui-monospace,monospace" font-size="10.5" fill="${mutedCol}">${lbl}</text>`;
      }
      if (stepMo === 3) {
        const xs = pos(Date.UTC(y, 0, 1)), xe = pos(Math.min(end, Date.UTC(y + 1, 0, 1)));
        body += `<text x="${((xs + xe) / 2).toFixed(1)}" y="34" font-size="13" font-weight="700" fill="${textCol}" text-anchor="middle">${y}</text>`;
      }
    }

    // Playhead cursor line
    const playX = pos(cutoff);
    body += `<line x1="${playX.toFixed(1)}" y1="${top - 14}" x2="${playX.toFixed(1)}" y2="${h - 20}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" opacity="0.85"/>`;

    DATA.families.forEach((f, idx) => {
      const y = top + idx * rowH;
      const cyBase = y + rowH / 2;
      if (idx % 2 === 0) body += `<rect x="12" y="${y}" width="${w - 24}" height="${rowH}" rx="6" fill="${stripe}"/>`;
      body += `<circle cx="28" cy="${cyBase}" r="4.5" fill="${f.color}"/>`;
      body += `<text x="40" y="${cyBase + 4.5}" font-size="13" font-weight="700" fill="${textCol}">${esc(isZh() ? f.nameZh : f.name)}</text>`;
      body += `<line x1="${left}" y1="${cyBase}" x2="${right}" y2="${cyBase}" stroke="${gridCol}" stroke-width="1"/>`;

      const entries = visibleModels.filter(m => m.family === f.id);
      const seen = new Map();
      entries.forEach(m => {
        const key = m.date.slice(0, 7);
        const bucket = entries.filter(x => x.date.slice(0, 7) === key);
        const k = seen.get(key) || 0;
        seen.set(key, k + 1);
        const offset = (k - (bucket.length - 1) / 2) * Math.min(6, 22 / bucket.length);
        const [a, b] = dateBounds(m);
        const cx = pos(Math.max(start, (a + Math.min(b, end)) / 2));
        const cy = cyBase + offset;
        const selected = m.id === state.selectedModelId;
        if (m.datePrecision !== 'day') {
          body += `<line x1="${pos(Math.max(start, a)).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${pos(Math.min(end, b)).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${f.color}" stroke-width="2.2" stroke-dasharray="3 2" opacity="0.7"/>`;
        }
        body += `<circle class="sw-dot" data-id="${m.id}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${selected ? 7 : 4.6}" fill="${m.datePrecision === 'day' ? f.color : bg}" stroke="${selected ? '#f59e0b' : f.color}" stroke-width="${selected ? 2.6 : 1.7}" style="cursor:pointer"/>`;
      });

      const latest = entries.at(-1);
      if (latest) {
        body += `<text x="1062" y="${cyBase + 4}" font-size="12" font-weight="650" fill="${textCol}">${esc(isZh() ? latest.nameZh : latest.name)}</text>`;
      }
    });

    document.getElementById('swimlane-canvas').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Interactive Swimlane Timeline">${body}</svg>`;
    renderInspector();
  }

  function renderInspector() {
    const m = DATA.models.find(x => x.id === state.selectedModelId) || DATA.models.at(-1);
    const f = famMap.get(m.family);
    const links = m.sources.map(id => {
      const s = srcMap.get(id);
      return `<a href="${esc(s.url)}" target="_blank" rel="noreferrer">${esc(s.code)}: ${esc(s.title)} ↗</a>`;
    }).join(' · ');
    document.getElementById('node-inspector').innerHTML = `
      <div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px">
          <span class="badge" style="background:${f.color}22;color:${f.color}">${esc(isZh() ? f.nameZh : f.name)}</span>
          <span class="mono muted" style="font-size:12.5px">${esc(m.date)} (${esc(m.datePrecision)})</span>
          <span class="badge ${m.isOpen ? '' : 'gold'}">${esc(isZh() ? m.accessZh : m.access)}</span>
        </div>
        <h4>${esc(isZh() ? m.nameZh : m.name)} — <span class="muted" style="font-weight:500">${esc(isZh() ? m.parametersZh : m.parameters)} · ${esc(isZh() ? m.architectureZh : m.architecture)} · ${esc(isZh() ? m.contextZh : m.context)}</span></h4>
        <p>${esc(isZh() ? m.featureZh : m.feature)}${m.evidenceNote ? ` <em>(${esc(isZh() ? m.evidenceNoteZh : m.evidenceNote)})</em>` : ''}</p>
      </div>
      <div style="font-size:12.5px">${links}</div>
    `;
  }

  function renderLineages() {
    document.getElementById('lineage-tabs').innerHTML = DATA.families.map(f =>
      `<button type="button" class="chip ${f.id === state.selectedLineage ? 'active' : ''}" data-lineage="${f.id}">${esc(isZh() ? f.nameZh : f.name)}</button>`
    ).join('');
    const f = famMap.get(state.selectedLineage) || DATA.families[0];
    const famModels = DATA.models.filter(m => m.family === f.id).slice().reverse();
    const evo = isZh() ? f.evolutionZh : f.evolution;
    const comp = isZh() ? f.comparisonZh : f.comparison;
    document.getElementById('lineage-detail').innerHTML = `
      <div class="lineage-meta">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">
          <span style="width:12px;height:12px;border-radius:50%;background:${f.color};display:inline-block"></span>
          <h3 style="margin:0">${esc(isZh() ? f.nameZh : f.name)} <span class="muted" style="font-weight:500;font-size:14px">(${esc(f.series)})</span></h3>
        </div>
        <p style="margin:0 0 10px"><strong>${isZh() ? '演进主线：' : 'Thesis:'}</strong> ${esc(isZh() ? f.thesisZh : f.thesis)}</p>
        <ul>${evo.map(e => `<li>${esc(e)}</li>`).join('')}</ul>
        <p style="margin:8px 0"><strong>${isZh() ? '优先适用：' : 'Best for:'}</strong> <span class="muted">${esc(isZh() ? f.useZh : f.use)}</span></p>
        <div class="call-box"><strong>${isZh() ? '关键边界：' : 'Caution:'}</strong> ${esc(isZh() ? f.cautionZh : f.caution)}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px;font-size:12.5px">
          ${comp.map((v, i) => `<div style="padding:8px;border:1px solid var(--line);border-radius:8px;background:var(--surface-alt)"><strong>${esc((isZh() ? ['开放策略', '模态边界', '核心取向', '易误读点'] : ['Access', 'Modality', 'Focus', 'Misread Risk'])[i])}</strong><br><span class="muted">${esc(v)}</span></div>`).join('')}
        </div>
      </div>
      <div>
        <div class="mono muted" style="font-size:12px;margin-bottom:8px">${isZh() ? `全部收录节点（最新在前，共 ${famModels.length} 条）` : `All verified milestones (newest first, ${famModels.length} total)`}</div>
        <div class="lineage-timeline">
          ${famModels.map(m => `
            <div class="mini-row">
              <div class="mono muted">${esc(m.date)}</div>
              <div>
                <strong>${esc(isZh() ? m.nameZh : m.name)}</strong>
                <span class="muted"> · ${esc(isZh() ? m.parametersZh : m.parameters)} · ${esc(isZh() ? m.contextZh : m.context)}</span>
                <div class="muted" style="font-size:12.5px;margin-top:2px">${esc(isZh() ? m.featureZh : m.feature)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('entrants-grid').innerHTML = DATA.entrants.map(e => `
      <article class="card">
        <div class="card-top">
          <span class="mono muted" style="font-size:12px">${esc(e.date)} · ${esc(isZh() ? e.vendorZh : e.vendor)}</span>
          <span class="badge gold">AA v5.0.1 · ${e.aaScore}</span>
        </div>
        <h3>${esc(isZh() ? e.nameZh : e.name)}</h3>
        <p><strong>${esc(isZh() ? e.parametersZh : e.parameters)}</strong> · ${esc(isZh() ? e.architectureZh : e.architecture)} · ${esc(isZh() ? e.contextZh : e.context)}</p>
        <p>${esc(isZh() ? e.highlightZh : e.highlight)}</p>
        <p class="mono" style="font-size:12px;color:var(--accent)">${esc(isZh() ? e.accessZh : e.access)} · $${e.aaCost.toFixed(2)}/task · ${e.aaTime} min/task</p>
      </article>
    `).join('');
  }

  function renderArchitectures() {
    document.getElementById('mechanisms-grid').innerHTML = DATA.mechanisms.map(m => `
      <article class="card">
        <div class="card-top">
          <span class="badge" style="background:${m.color}22;color:${m.color}">${esc(m.code)}</span>
          <span class="mono muted" style="font-size:11.5px">${isZh() ? '2026 核心机制' : '2026 Mechanism'}</span>
        </div>
        <h3>${esc(isZh() ? m.titleZh : m.title)}</h3>
        <p style="font-size:12.5px;color:var(--accent);font-weight:600">${esc(m.exemplars)}</p>
        <p>${esc(isZh() ? m.summaryZh : m.summary)}</p>
        <p style="font-size:12.5px;border-top:1px solid var(--line);padding-top:8px"><strong>${isZh() ? '工程权衡：' : 'Trade-off:'}</strong> ${esc(isZh() ? m.tradeoffZh : m.tradeoff)}</p>
      </article>
    `).join('');
  }

  function renderLivePareto() {
    const isCost = state.paretoAxis === 'cost';
    const rows = DATA.benchmarks.rows.filter(r => {
      if (state.paretoFilter === 'open' && !r.open) return false;
      if (state.paretoFilter === 'closed' && r.open) return false;
      return r.score !== null && (isCost ? r.cost !== null : r.timeMinutes !== null);
    });

    const w = 1100, h = 420, x0 = 76, x1 = 1045, y0 = 36, y1 = 364;
    const isDark = state.theme === 'dark';
    const bg = isDark ? '#0e1d2b' : '#ffffff';
    const grid = isDark ? '#243c4f' : '#e1e8f0';
    const text = isDark ? '#e6f1f8' : '#142536';
    const muted = isDark ? '#8aa6b8' : '#63788b';

    const xPos = r => isCost
      ? x0 + ((Math.log10(r.cost) - Math.log10(0.2)) / (Math.log10(35) - Math.log10(0.2))) * (x1 - x0)
      : x0 + ((r.timeMinutes - 4) / 42) * (x1 - x0);
    const yPos = s => y1 - ((s - 20) / 50) * (y1 - y0);

    let svg = `<rect width="${w}" height="${h}" fill="${bg}"/>`;
    for (const s of [25, 35, 45, 55, 65]) {
      const yy = yPos(s);
      svg += `<line x1="${x0}" y1="${yy.toFixed(1)}" x2="${x1}" y2="${yy.toFixed(1)}" stroke="${grid}" stroke-dasharray="3 3"/>`;
      svg += `<text x="${x0 - 10}" y="${(yy + 4).toFixed(1)}" font-family="ui-monospace,monospace" font-size="11.5" fill="${muted}" text-anchor="end">${s}</text>`;
    }
    const ticks = isCost ? [0.25, 0.5, 1, 2, 5, 10, 25] : [8, 12, 16, 20, 25, 30, 35, 40];
    for (const t of ticks) {
      const xx = isCost
        ? x0 + ((Math.log10(t) - Math.log10(0.2)) / (Math.log10(35) - Math.log10(0.2))) * (x1 - x0)
        : x0 + ((t - 4) / 42) * (x1 - x0);
      svg += `<line x1="${xx.toFixed(1)}" y1="${y0}" x2="${xx.toFixed(1)}" y2="${y1}" stroke="${grid}"/>`;
      svg += `<text x="${xx.toFixed(1)}" y="${y1 + 20}" font-family="ui-monospace,monospace" font-size="11.5" fill="${muted}" text-anchor="middle">${isCost ? `$${t}` : `${t}m`}</text>`;
    }

    // Pareto curve
    const sorted = [...rows].sort((a, b) => (isCost ? a.cost - b.cost : a.timeMinutes - b.timeMinutes));
    const pareto = [];
    let best = -1;
    for (const r of sorted) {
      if (r.score > best) { pareto.push(r); best = r.score; }
    }
    if (pareto.length > 1) {
      svg += `<polyline fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6 4" points="${pareto.map(r => `${xPos(r).toFixed(1)},${yPos(r.score).toFixed(1)}`).join(' ')}"/>`;
    }

    for (const r of rows) {
      const cx = xPos(r), cy = yPos(r.score);
      const fill = r.open ? '#14b8a6' : r.entrant ? '#f59e0b' : '#ec4899';
      const onPareto = pareto.includes(r);
      svg += `<circle class="pt-dot" data-model="${esc(r.model)}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${onPareto ? 7.5 : 5.8}" fill="${fill}" stroke="${bg}" stroke-width="2" style="cursor:pointer"/>`;
      const shortName = r.model.replace(/ \(.*\)/, '').replace('DeepSeek-V4.1-Flash-1017', 'DeepSeek V4.1');
      const dx = cx > x1 - 120 ? -8 : 10;
      const anchor = cx > x1 - 120 ? 'end' : 'start';
      svg += `<text x="${(cx + dx).toFixed(1)}" y="${(cy + 4).toFixed(1)}" font-size="11.5" font-weight="${onPareto ? 700 : 500}" fill="${text}" text-anchor="${anchor}">${esc(shortName)} (${r.score})</text>`;
    }

    svg += `<text x="${x0}" y="20" font-size="12" font-weight="700" fill="${muted}">${isZh() ? '纵轴：AA Intelligence Index v5.0.1（越高越强）' : 'Y: AA Intelligence Index v5.0.1 (Higher is better)'} · ${isCost ? (isZh() ? '横轴：每任务美元成本（越左越省）' : 'X: Cost per Task $, log (Left is cheaper)') : (isZh() ? '横轴：每任务耗时分钟（越左越快）' : 'X: Time per Task min (Left is faster)')}</text>`;
    document.getElementById('live-pareto').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Interactive AA v5.0.1 Pareto Plot">${svg}</svg>`;
  }

  function renderBenchTable() {
    const { key, dir } = state.benchSort;
    const rows = [...DATA.benchmarks.rows].sort((a, b) => {
      const va = a[key], vb = b[key];
      if (va === null) return 1;
      if (vb === null) return -1;
      if (typeof va === 'string') return dir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      return dir === 'asc' ? va - vb : vb - va;
    });
    document.getElementById('bench-tbody').innerHTML = rows.map(r => `
      <tr>
        <td><strong>${esc(r.label)}</strong></td>
        <td>${esc(r.model)}</td>
        <td class="num"><strong>${r.score !== null ? r.score.toFixed(1) : 'N/A'}</strong></td>
        <td class="num">${r.cost !== null ? `$${r.cost.toFixed(2)}` : 'N/A'}</td>
        <td class="num">${r.timeMinutes !== null ? `${r.timeMinutes.toFixed(1)}m` : 'N/A'}</td>
        <td class="mono" style="font-size:12px">${r.priceIn !== null ? `$${r.priceIn} / $${r.priceOut}` : '—'}</td>
        <td><span class="badge ${r.open ? '' : 'gold'}">${r.open ? (isZh() ? '开放' : 'Open') : (isZh() ? '闭源' : 'Closed')}</span></td>
        <td class="muted" style="font-size:12.5px">${esc(r.note)}</td>
      </tr>
    `).join('');
  }

  function renderTrends() {
    document.getElementById('trends-grid').innerHTML = DATA.trends.map(t => `
      <article class="card">
        <span class="badge">${esc(t.tag)}</span>
        <h3>${esc(isZh() ? t.titleZh : t.title)}</h3>
        <p>${esc(isZh() ? t.bodyZh : t.body)}</p>
        <div class="call-box">${esc(isZh() ? t.callZh : t.call)}</div>
      </article>
    `).join('');
  }

  function renderRSI() {
    document.getElementById('rsi-principles').innerHTML = DATA.rsiData.principles.map(p =>
      `<li>${esc(isZh() ? p.zh : p.en)}</li>`
    ).join('');
    const list = DATA.rsiData.entries.filter(e => state.rsiRoute === 'all' || e.route === state.rsiRoute);
    document.getElementById('rsi-grid').innerHTML = list.map(e => `
      <article class="card">
        <div class="card-top">
          <span class="mono muted" style="font-size:12px">${esc(e.date)}</span>
          <span class="badge ${e.route === 'weights' ? '' : 'gold'}">${esc(isZh() ? e.typeZh : e.type)}</span>
        </div>
        <h3>${esc(e.name)}</h3>
        <p><strong>${isZh() ? '更新权重：' : 'Weights:'}</strong> ${esc(isZh() ? e.weightsZh : e.weights)} · <strong>${isZh() ? '底座：' : 'Base:'}</strong> ${esc(isZh() ? e.baseZh : e.base)}</p>
        <p><strong>${isZh() ? '机制：' : 'Mechanism:'}</strong> ${esc(isZh() ? e.methodZh : e.method)}</p>
        <p><strong>${isZh() ? '证据：' : 'Evidence:'}</strong> ${esc(isZh() ? e.evidenceZh : e.evidence)}</p>
        <div class="call-box"><strong>${isZh() ? '不能由此推出：' : 'Limit:'}</strong> ${esc(isZh() ? e.limitZh : e.limit)}</div>
        <div class="card-links">${e.urls.map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noreferrer">[${i + 1}] ↗</a>`).join('')}</div>
      </article>
    `).join('');
  }

  function initCatalogFamilySelect() {
    const sel = document.getElementById('cat-family');
    const prev = state.catFamily;
    sel.innerHTML = `<option value="all">${isZh() ? '全部 13 个系列' : 'All 13 Lineages'}</option>` +
      DATA.families.map(f => `<option value="${f.id}">${esc(isZh() ? f.nameZh : f.name)}</option>`).join('');
    sel.value = prev;
  }

  function renderCatalog() {
    const q = state.catQuery.trim().toLowerCase();
    const list = DATA.models.filter(m => {
      if (state.catFamily !== 'all' && m.family !== state.catFamily) return false;
      if (state.catArch !== 'all' && m.archType !== state.catArch) return false;
      if (state.catAccess === 'open' && !m.isOpen) return false;
      if (state.catAccess === 'closed' && m.isOpen) return false;
      if (q) {
        const hay = [m.name, m.nameZh, m.date, m.parameters, m.architecture, m.context, m.access, m.feature, m.featureZh, m.family].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).slice().reverse();

    document.getElementById('cat-count').textContent = isZh() ? `${list.length} / ${DATA.models.length} 条` : `${list.length} / ${DATA.models.length} rows`;
    document.getElementById('cat-tbody').innerHTML = list.map(m => {
      const f = famMap.get(m.family);
      const links = m.sources.map(id => {
        const s = srcMap.get(id);
        return `<a href="${esc(s.url)}" target="_blank" rel="noreferrer" title="${esc(s.title)}">${esc(s.code)}</a>`;
      }).join(' ');
      return `<tr>
        <td class="mono" style="white-space:nowrap">${esc(m.date)}</td>
        <td><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${f.color};margin-right:6px"></span>${esc(isZh() ? f.nameZh : f.name)}</td>
        <td><strong>${esc(isZh() ? m.nameZh : m.name)}</strong></td>
        <td>${esc(isZh() ? m.parametersZh : m.parameters)}</td>
        <td>${esc(isZh() ? m.architectureZh : m.architecture)}</td>
        <td>${esc(isZh() ? m.contextZh : m.context)}</td>
        <td>${esc(isZh() ? m.accessZh : m.access)}</td>
        <td>${esc(isZh() ? m.featureZh : m.feature)}${m.evidenceNote ? `<div class="muted" style="font-size:12px;margin-top:3px">${esc(isZh() ? m.evidenceNoteZh : m.evidenceNote)}</div>` : ''}</td>
        <td class="mono" style="font-size:12px;white-space:nowrap">${links}</td>
      </tr>`;
    }).join('');
  }

  function renderGlossaryAndMethod() {
    document.getElementById('glossary-grid').innerHTML = DATA.glossary.map(([en, zh, desc]) => `
      <div class="gloss-item">
        <strong>${esc(en)}</strong>
        <small>${esc(zh)}</small>
        <p>${esc(desc)}</p>
      </div>
    `).join('');
    document.getElementById('method-list').innerHTML = (isZh() ? DATA.methodology.zh : DATA.methodology.en)
      .map(s => `<li>${esc(s)}</li>`).join('');
  }

  function renderAll() {
    applyTheme();
    applyI18n();
    renderKPIs();
    renderRecommender();
    renderPulse();
    renderSwimlanes();
    renderLineages();
    renderArchitectures();
    renderLivePareto();
    renderBenchTable();
    renderTrends();
    renderRSI();
    initCatalogFamilySelect();
    renderCatalog();
    renderGlossaryAndMethod();
  }

  // Event bindings
  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.lang = isZh() ? 'en' : 'zh';
    renderAll();
  });
  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    renderSwimlanes();
    renderLivePareto();
  });

  document.getElementById('rec-tabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-rec]');
    if (!btn) return;
    state.recId = btn.dataset.rec;
    renderRecommender();
  });

  document.getElementById('sw-range').addEventListener('click', e => {
    const btn = e.target.closest('[data-range]');
    if (!btn) return;
    state.swRange = Number(btn.dataset.range);
    state.replayPct = 100;
    document.getElementById('replay-slider').value = 100;
    e.currentTarget.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
    renderSwimlanes();
  });

  document.getElementById('sw-filter').addEventListener('click', e => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.swFilter = btn.dataset.filter;
    e.currentTarget.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
    renderSwimlanes();
  });

  document.getElementById('replay-slider').addEventListener('input', e => {
    state.replayPct = Number(e.target.value);
    renderSwimlanes();
  });

  document.getElementById('replay-btn').addEventListener('click', e => {
    const btn = e.currentTarget;
    if (state.replayTimer) {
      clearInterval(state.replayTimer);
      state.replayTimer = null;
      btn.textContent = isZh() ? '▶ 回放' : '▶ Replay';
      return;
    }
    if (state.replayPct >= 100) state.replayPct = 4;
    btn.textContent = isZh() ? '⏸ 暂停' : '⏸ Pause';
    state.replayTimer = setInterval(() => {
      state.replayPct = Math.min(100, state.replayPct + 1.5);
      document.getElementById('replay-slider').value = state.replayPct;
      renderSwimlanes();
      if (state.replayPct >= 100) {
        clearInterval(state.replayTimer);
        state.replayTimer = null;
        btn.textContent = isZh() ? '▶ 回放' : '▶ Replay';
      }
    }, 65);
  });

  // Hover & click on SVG dots
  const tip = document.getElementById('tooltip');
  document.getElementById('swimlane-canvas').addEventListener('click', e => {
    const dot = e.target.closest('.sw-dot');
    if (!dot) return;
    state.selectedModelId = dot.dataset.id;
    renderSwimlanes();
  });
  document.getElementById('swimlane-canvas').addEventListener('mousemove', e => {
    const dot = e.target.closest('.sw-dot');
    if (!dot) { tip.hidden = true; return; }
    const m = DATA.models.find(x => x.id === dot.dataset.id);
    if (!m) return;
    tip.innerHTML = `<strong>${esc(isZh() ? m.nameZh : m.name)}</strong><div>${esc(m.date)} · ${esc(isZh() ? m.parametersZh : m.parameters)} · ${esc(isZh() ? m.contextZh : m.context)}</div><div style="opacity:.85;margin-top:3px">${esc(isZh() ? m.featureZh : m.feature)}</div>`;
    tip.style.left = `${Math.min(window.innerWidth - 356, e.clientX + 14)}px`;
    tip.style.top = `${Math.min(window.innerHeight - 130, e.clientY + 14)}px`;
    tip.hidden = false;
  });
  document.getElementById('swimlane-canvas').addEventListener('mouseleave', () => { tip.hidden = true; });

  document.getElementById('live-pareto').addEventListener('mousemove', e => {
    const dot = e.target.closest('.pt-dot');
    if (!dot) { tip.hidden = true; return; }
    const r = DATA.benchmarks.rows.find(x => x.model === dot.dataset.model);
    if (!r) return;
    tip.innerHTML = `<strong>${esc(r.model)}</strong><div>AA v5.0.1: <b>${r.score}</b> · Cost: <b>$${r.cost.toFixed(2)}/task</b> · Time: <b>${r.timeMinutes} min</b></div><div style="opacity:.85;margin-top:3px">${esc(r.note)}</div>`;
    tip.style.left = `${Math.min(window.innerWidth - 356, e.clientX + 14)}px`;
    tip.style.top = `${Math.min(window.innerHeight - 130, e.clientY + 14)}px`;
    tip.hidden = false;
  });
  document.getElementById('live-pareto').addEventListener('mouseleave', () => { tip.hidden = true; });

  document.getElementById('lineage-tabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-lineage]');
    if (!btn) return;
    state.selectedLineage = btn.dataset.lineage;
    renderLineages();
  });

  document.getElementById('pareto-axis').addEventListener('click', e => {
    const btn = e.target.closest('[data-axis]');
    if (!btn) return;
    state.paretoAxis = btn.dataset.axis;
    e.currentTarget.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
    renderLivePareto();
  });

  document.getElementById('pareto-filter').addEventListener('click', e => {
    const btn = e.target.closest('[data-pf]');
    if (!btn) return;
    state.paretoFilter = btn.dataset.pf;
    e.currentTarget.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
    renderLivePareto();
  });

  document.getElementById('bench-table').querySelector('thead').addEventListener('click', e => {
    const th = e.target.closest('[data-sort]');
    if (!th) return;
    const key = th.dataset.sort;
    state.benchSort = { key, dir: state.benchSort.key === key && state.benchSort.dir === 'desc' ? 'asc' : 'desc' };
    renderBenchTable();
  });

  document.getElementById('rsi-filter').addEventListener('click', e => {
    const btn = e.target.closest('[data-route]');
    if (!btn) return;
    state.rsiRoute = btn.dataset.route;
    e.currentTarget.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
    renderRSI();
  });

  document.getElementById('cat-search').addEventListener('input', e => { state.catQuery = e.target.value; renderCatalog(); });
  document.getElementById('cat-family').addEventListener('change', e => { state.catFamily = e.target.value; renderCatalog(); });
  document.getElementById('cat-arch').addEventListener('change', e => { state.catArch = e.target.value; renderCatalog(); });
  document.getElementById('cat-access').addEventListener('change', e => { state.catAccess = e.target.value; renderCatalog(); });

  // Active nav highlight on scroll
  const navLinks = [...document.querySelectorAll('#main-nav a')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle('active', a.dataset.section === entry.target.id));
      }
    }
  }, { rootMargin: '-25% 0px -65% 0px' });
  document.querySelectorAll('main > section[id]').forEach(s => observer.observe(s));

  renderAll();
})();
