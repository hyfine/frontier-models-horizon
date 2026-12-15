import { writeFile, mkdir } from 'node:fs/promises';
import { asOf, families, models, entrants, benchmarks } from '../data/catalog.mjs';
import { rsiData } from '../data/insights.mjs';

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function dateBounds(m) {
  if (m.datePrecision === 'day') return [Date.parse(m.date), Date.parse(m.date)];
  if (m.datePrecision === 'year') return [Date.parse(`${m.date}-01-01`), Date.parse(`${m.date}-12-31`)];
  const [y, mo] = m.date.split('-').map(Number);
  return [Date.UTC(y, mo - 1, 1), Date.UTC(y, mo, 0)];
}

export function renderMarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80" role="img" aria-label="Frontier Models Horizon mark">
  <defs>
    <linearGradient id="h-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b2030"/>
      <stop offset="100%" stop-color="#132f3d"/>
    </linearGradient>
    <linearGradient id="h-arc" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#2dd4bf"/>
      <stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>
  <rect width="80" height="80" rx="18" fill="url(#h-bg)" stroke="#2b5568" stroke-width="1.5"/>
  <circle cx="40" cy="44" r="24" fill="none" stroke="#244a5c" stroke-width="1.2" stroke-dasharray="3 3"/>
  <path d="M12 52 Q40 24 68 52" fill="none" stroke="url(#h-arc)" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="12" y1="54" x2="68" y2="54" stroke="#537c8d" stroke-width="1.5"/>
  <circle cx="40" cy="30" r="6" fill="#fbbf24"/>
  <circle cx="40" cy="30" r="10" fill="none" stroke="#fbbf24" stroke-width="1.2" opacity="0.5"/>
  <circle cx="22" cy="45" r="3" fill="#38bdf8"/>
  <circle cx="58" cy="45" r="3" fill="#2dd4bf"/>
</svg>`;
}

export function renderHeroMechanismsSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 676" width="1040" height="676" role="img" aria-labelledby="hm-t hm-d">
  <title id="hm-t">Six Architectural Pillars of the 2026 Frontier</title>
  <desc id="hm-d">Animated technical diagram showing six core frontier LLM mechanisms in late 2026: asymmetric MoE prefill/decode split, hybrid linear and sparse attention, gated recurrent loop depth, parametric Engram and SSD KV offload, multi-domain verifiable RL with MOPD distillation, and disaggregated silicon with speculative decoding.</desc>
  <defs>
    <linearGradient id="hm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d1e2b"/>
      <stop offset="100%" stop-color="#111927"/>
    </linearGradient>
    <pattern id="hm-dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1" fill="#2a4658" opacity="0.7"/>
    </pattern>
    <marker id="hm-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0 0 6 3 0 6Z" fill="#9cc2cf"/>
    </marker>
    <rect id="hm-card" class="card" width="484" height="168" rx="13"/>
  </defs>
  <style>
    text{font-family:Inter,system-ui,-apple-system,"Segoe UI","PingFang SC",sans-serif;fill:#edf5f8}
    .card{fill:#132330;stroke:#2d4a5d;stroke-width:1.2}
    .eyebrow,.code,.micro{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
    .eyebrow{fill:#7ec4cf;font-size:13px;letter-spacing:2px;font-weight:600}
    .code{fill:var(--c);font-size:21px;font-weight:700}
    .hd{font-size:19px;font-weight:700}
    .micro{fill:#9fb8c5;font-size:11.5px}
    .cap{fill:#9fb8c5;font-size:11.8px;font-family:Inter,system-ui,-apple-system,sans-serif}
    .box{fill:#182f3f;stroke:var(--c);stroke-width:1.4}
    .box2{fill:#1a2938;stroke:#4f7083;stroke-width:1.1}
    .lbl{font-size:13.5px;text-anchor:middle;font-weight:600}
    .wire,.pulse{fill:none;stroke-linecap:round;stroke-linejoin:round}
    .wire{stroke:#7aa3b4;stroke-width:1.8;marker-end:url(#hm-arr)}
    .pulse{stroke:var(--c);stroke-width:3.6;stroke-dasharray:10 110;animation:flow 3.4s linear infinite;animation-delay:var(--d,0s)}
    @keyframes flow{from{stroke-dashoffset:10}to{stroke-dashoffset:-110}}
    @media(prefers-reduced-motion:reduce){.pulse{display:none}}
  </style>
  <rect width="1040" height="676" rx="18" fill="url(#hm-bg)"/>
  <rect width="1040" height="676" rx="18" fill="url(#hm-dots)"/>
  <text class="eyebrow" x="28" y="34">FRONTIER MODELS HORIZON  /  2026 ARCHITECTURAL CONVERGENCE</text>
  <text x="28" y="72" font-size="31" font-weight="750">Six Mechanisms Redefining Frontier LLMs</text>
  <text class="micro" x="28" y="96">Animated signal paths show active dataflow; static labels remain readable with reduced motion · As of ${asOf}</text>

  <!-- Card A -->
  <g transform="translate(28 114)" style="--c:#2dd4bf;--d:0s">
    <use href="#hm-card"/>
    <text class="code" x="18" y="33">M1</text><text class="hd" x="58" y="33">Asymmetric Sparse MoE &amp; CED</text>
    <text class="micro" x="18" y="55">DeepSeek-V4.1-Flash · 552B backbone · 1.5%–3% active</text>
    <rect class="box2" x="18" y="74" width="76" height="36" rx="7"/><text class="lbl" x="56" y="97">1M Input</text>
    <path class="wire" d="M95 92H132"/>
    <rect class="box" x="136" y="72" width="112" height="40" rx="7"/><text class="lbl" x="192" y="90">Prefill Route</text><text class="micro" x="192" y="106" text-anchor="middle">8B active / tok</text>
    <path class="wire" d="M249 92H286"/>
    <rect class="box" x="290" y="72" width="112" height="40" rx="7"/><text class="lbl" x="346" y="90">Decode Route</text><text class="micro" x="346" y="106" text-anchor="middle">16B active / tok</text>
    <path class="wire" d="M403 92H432"/>
    <text class="lbl" x="456" y="97" fill="#2dd4bf">yₜ</text>
    <path class="pulse" d="M95 92H132 M249 92H286 M403 92H432" pathLength="100"/>
    <text class="cap" x="18" y="146">Phase-aware sparsity halves prefill FLOPs while preserving decode capacity</text>
  </g>

  <!-- Card B -->
  <g transform="translate(528 114)" style="--c:#38bdf8;--d:-.55s">
    <use href="#hm-card"/>
    <text class="code" x="18" y="33">M2</text><text class="hd" x="58" y="33">Hybrid Linear + Sparse Global</text>
    <text class="micro" x="18" y="55">Kimi K3.1 (69 KDA + 24 DSA) · Qwen4 · MiniMax M4</text>
    <g transform="translate(20 75)">
      <rect class="box" x="0" y="0" width="54" height="34" rx="6"/><text class="lbl" x="27" y="22">KDA</text>
      <rect class="box" x="66" y="0" width="54" height="34" rx="6"/><text class="lbl" x="93" y="22">KDA</text>
      <rect class="box" x="132" y="0" width="54" height="34" rx="6"/><text class="lbl" x="159" y="22">KDA</text>
      <rect x="200" y="-2" width="84" height="38" rx="7" fill="#243a4d" stroke="#fbbf24" stroke-width="1.6"/><text class="lbl" x="242" y="22" fill="#fde68a">Gated DSA</text>
      <rect class="box" x="298" y="0" width="54" height="34" rx="6"/><text class="lbl" x="325" y="22">KDA</text>
      <rect x="366" y="-2" width="76" height="38" rx="7" fill="#1b3c4b" stroke="#38bdf8" stroke-width="1.4"/><text class="lbl" x="404" y="22">AttnRes</text>
      <path class="wire" d="M54 17H65 M120 17H131 M186 17H199 M284 17H297 M352 17H365"/>
      <path class="pulse" d="M0 17H442" pathLength="100"/>
    </g>
    <text class="cap" x="18" y="146">~75% O(1)-state linear layers + ~25% learned top-k sparse global retrieval</text>
  </g>

  <!-- Card C -->
  <g transform="translate(28 298)" style="--c:#fbbf24;--d:-1.1s">
    <use href="#hm-card"/>
    <text class="code" x="18" y="33">M3</text><text class="hd" x="58" y="33">Gated Loop Transformer Depth</text>
    <text class="micro" x="18" y="55">GLM-5.4 (28L×2, AA 41.7) · Inkling 2 Mini (12L×3, 20GB)</text>
    <text class="lbl" x="42" y="98">Prefix</text>
    <path class="wire" d="M68 93H104"/>
    <rect class="box" x="108" y="74" width="114" height="38" rx="7"/><text class="lbl" x="165" y="98">Shared Block</text>
    <path class="wire" d="M223 93H258"/>
    <rect class="box" x="262" y="74" width="90" height="38" rx="7"/><text class="lbl" x="307" y="98">+ Gate βΔ</text>
    <path class="wire" d="M353 93H392"/>
    <text class="lbl" x="424" y="98">Suffix</text>
    <path id="loop-back" class="wire" d="M307 113v18H165v-16"/>
    <path class="pulse" d="M307 113v18H165v-16" pathLength="100"/>
    <text class="cap" x="18" y="152">Recurrent depth adds +9.7 AA pts without doubling stored weights</text>
  </g>

  <!-- Card D -->
  <g transform="translate(528 298)" style="--c:#c084fc;--d:-1.65s">
    <use href="#hm-card"/>
    <text class="code" x="18" y="33">M4</text><text class="hd" x="58" y="33">Engram / PLE &amp; MFlashKV Offload</text>
    <text class="micro" x="18" y="55">Qwen4 328B/20B PLE · DeepSeek 196B · Hy4 64B · M4 SSD</text>
    <rect class="box" x="18" y="72" width="132" height="44" rx="7"/><text class="lbl" x="84" y="91">O(1) Engram</text><text class="cap" x="84" y="107" text-anchor="middle">Static lexical lookup</text>
    <path class="wire" d="M151 94H188"/>
    <rect class="box2" x="192" y="72" width="112" height="44" rx="7"/><text class="lbl" x="248" y="91">Active HBM</text><text class="cap" x="248" y="107" text-anchor="middle">Hot sparse KV</text>
    <path class="wire" d="M305 94H342"/>
    <rect class="box" x="346" y="72" width="118" height="44" rx="7"/><text class="lbl" x="405" y="91">MFlashKV</text><text class="cap" x="405" y="107" text-anchor="middle">Cold NVMe SSD</text>
    <path class="pulse" d="M151 94H188 M305 94H342" pathLength="100"/>
    <text class="cap" x="18" y="146">Decouples static factual recall &amp; cold 1M KV from scarce GPU HBM</text>
  </g>

  <!-- Card E -->
  <g transform="translate(28 482)" style="--c:#34d399;--d:-2.2s">
    <use href="#hm-card"/>
    <text class="code" x="18" y="33">M5</text><text class="hd" x="58" y="33">Verifiable RL → MOPD &amp; Persistent</text>
    <text class="micro" x="18" y="55">MiniMax M4 (28 experts) · MiMo MOPD2 · GPT-6.3 24h Mode</text>
    <g transform="translate(18 68)">
      <rect class="box2" x="0" y="0" width="94" height="22" rx="5"/><text class="cap" x="47" y="15" text-anchor="middle">Code / SWE RL</text>
      <rect class="box2" x="0" y="27" width="94" height="22" rx="5"/><text class="cap" x="47" y="42" text-anchor="middle">GUI / 3D RL</text>
      <rect class="box2" x="0" y="54" width="94" height="22" rx="5"/><text class="cap" x="47" y="69" text-anchor="middle">Science / Math</text>
      <path class="wire" d="M95 11H138L165 38 M95 38H165 M95 65H138L165 38"/>
      <rect class="box" x="169" y="16" width="122" height="44" rx="7"/><text class="lbl" x="230" y="35">MOPD Distill</text><text class="cap" x="230" y="51" text-anchor="middle">On-policy merge</text>
      <path class="wire" d="M292 38H332"/>
      <rect class="box" x="336" y="16" width="112" height="44" rx="7"/><text class="lbl" x="392" y="35">Unified Model</text><text class="cap" x="392" y="51" text-anchor="middle">Concise CoT</text>
      <path class="pulse" d="M95 38H165 M292 38H332" pathLength="100"/>
    </g>
    <text class="cap" x="18" y="156">Parallel verifiable RL specialists fused into one token-concise model</text>
  </g>

  <!-- Card F -->
  <g transform="translate(528 482)" style="--c:#fb7185;--d:-2.75s">
    <use href="#hm-card"/>
    <text class="code" x="18" y="33">M6</text><text class="hd" x="58" y="33">Disaggregated Silicon &amp; Drafters</text>
    <text class="micro" x="18" y="55">Ergo (Trainium3SR 2,200 tok/s) · M4 (Ascend 950DT)</text>
    <rect class="box2" x="18" y="74" width="116" height="42" rx="7"/><text class="lbl" x="76" y="92">HBM Prefill</text><text class="cap" x="76" y="108" text-anchor="middle">Trainium3 / GPU</text>
    <path class="wire" d="M135 95H174"/>
    <rect class="box" x="178" y="74" width="132" height="42" rx="7"/><text class="lbl" x="244" y="92">SRAM / Fast Dec</text><text class="cap" x="244" y="108" text-anchor="middle">Trainium3SR / 950DT</text>
    <path class="wire" d="M311 95H346"/>
    <rect class="box" x="350" y="74" width="114" height="42" rx="7"/><text class="lbl" x="407" y="92">DFly2 / DSpark</text><text class="cap" x="407" y="108" text-anchor="middle">3–7 tok/pass</text>
    <path class="pulse" d="M135 95H174 M311 95H346" pathLength="100"/>
    <text class="cap" x="18" y="146">Built-in drafters + SRAM decode hardware unlock 400–2,200 tok/s</text>
  </g>
</svg>`;
}

export function renderInferenceFlowSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 420" width="1120" height="420" role="img" aria-labelledby="if-t if-d">
  <title id="if-t">2026 Frontier Model Training, Serving, and Agentic Feedback Flowchart</title>
  <desc id="if-d">Animated five-stage flowchart from pretraining and 1M mid-training through multi-domain verifiable RL, disaggregated serving, and agentic execution with an immutable verification gate.</desc>
  <defs>
    <linearGradient id="if-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0e202c"/>
      <stop offset="100%" stop-color="#131c2b"/>
    </linearGradient>
    <marker id="if-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0 0 7 3.5 0 7Z" fill="#9bc2d0"/>
    </marker>
    <marker id="if-arr-gold" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0 0 7 3.5 0 7Z" fill="#fbbf24"/>
    </marker>
  </defs>
  <style>
    text{font-family:Inter,system-ui,-apple-system,"Segoe UI","PingFang SC",sans-serif;fill:#edf5f8}
    .mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
    .sub{fill:#9bb4c2;font-size:12.5px}
    .st{fill:#162938;stroke:#35566a;stroke-width:1.4}
    .hd{font-size:16px;font-weight:700}
    .wire{fill:none;stroke:#7aa4b5;stroke-width:2;marker-end:url(#if-arr)}
    .fb{fill:none;stroke:#fbbf24;stroke-width:2;stroke-dasharray:6 5;marker-end:url(#if-arr-gold)}
    .pulse{fill:none;stroke:#2dd4bf;stroke-width:3.8;stroke-dasharray:12 120;stroke-linecap:round;animation:iflow 4s linear infinite}
    .pulse-fb{fill:none;stroke:#fbbf24;stroke-width:3.5;stroke-dasharray:10 130;stroke-linecap:round;animation:iflow 4.5s linear infinite;animation-delay:-1.5s}
    @keyframes iflow{from{stroke-dashoffset:12}to{stroke-dashoffset:-120}}
    @media(prefers-reduced-motion:reduce){.pulse,.pulse-fb{display:none}}
  </style>
  <rect width="1120" height="420" rx="18" fill="url(#if-bg)"/>
  <text class="mono" x="30" y="34" font-size="13" fill="#7ec4cf" letter-spacing="2">END-TO-END LIFECYCLE FLOWCHART  /  PRETRAIN → RL → SERVE → VERIFY</text>
  <text x="30" y="68" font-size="27" font-weight="750">How a 2026 Frontier Model Is Built, Served, and Verified</text>

  <!-- 5 pipeline boxes -->
  <g transform="translate(30 105)">
    <rect class="st" x="0" y="0" width="186" height="156" rx="12"/><rect x="0" y="0" width="186" height="5" rx="2" fill="#38bdf8"/>
    <text class="mono" x="14" y="27" font-size="12" fill="#38bdf8">01 · PRETRAIN</text>
    <text class="hd" x="14" y="50">Sparse Foundation</text>
    <text class="sub" x="14" y="76">• 0.5T–2.8T MoE + ViT</text>
    <text class="sub" x="14" y="96">• FP8 / Muon optimizer</text>
    <text class="sub" x="14" y="116">• Hybrid KDA/DSA/mHC</text>
    <text class="sub" x="14" y="136">• Engram / n-gram table</text>

    <path class="wire" d="M187 78H215"/>

    <rect class="st" x="219" y="0" width="186" height="156" rx="12"/><rect x="219" y="0" width="186" height="5" rx="2" fill="#2dd4bf"/>
    <text class="mono" x="233" y="27" font-size="12" fill="#2dd4bf">02 · MID-TRAIN</text>
    <text class="hd" x="233" y="50">1M Context &amp; Loop</text>
    <text class="sub" x="233" y="76">• 24K → 192K → 1M ctx</text>
    <text class="sub" x="233" y="96">• Repo/PDF/video data</text>
    <text class="sub" x="233" y="116">• Optional 2× Loop gate</text>
    <text class="sub" x="233" y="136">• Trajectory SFT warmup</text>

    <path class="wire" d="M406 78H434"/>

    <rect class="st" x="438" y="0" width="186" height="156" rx="12"/><rect x="438" y="0" width="186" height="5" rx="2" fill="#34d399"/>
    <text class="mono" x="452" y="27" font-size="12" fill="#34d399">03 · POST-TRAIN</text>
    <text class="hd" x="452" y="50">Verifiable RL+MOPD</text>
    <text class="sub" x="452" y="76">• Async GRPO / CISPO</text>
    <text class="sub" x="452" y="96">• 28+ domain sandboxes</text>
    <text class="sub" x="452" y="116">• Multi-teacher MOPD</text>
    <text class="sub" x="452" y="136">• Token-concise rewards</text>

    <path class="wire" d="M625 78H653"/>

    <rect class="st" x="657" y="0" width="186" height="156" rx="12"/><rect x="657" y="0" width="186" height="5" rx="2" fill="#c084fc"/>
    <text class="mono" x="671" y="27" font-size="12" fill="#c084fc">04 · SERVING</text>
    <text class="hd" x="671" y="50">Disaggregated Run</text>
    <text class="sub" x="671" y="76">• Prefill / Decode split</text>
    <text class="sub" x="671" y="96">• FP4 KV + MFlashKV</text>
    <text class="sub" x="671" y="116">• DFly2/DSpark drafter</text>
    <text class="sub" x="671" y="136">• Prompt cache (90%+)</text>

    <path class="wire" d="M844 78H872"/>

    <rect class="st" x="876" y="0" width="184" height="156" rx="12"/><rect x="876" y="0" width="184" height="5" rx="2" fill="#fbbf24"/>
    <text class="mono" x="890" y="27" font-size="12" fill="#fbbf24">05 · AGENT LOOP</text>
    <text class="hd" x="890" y="50">Planner + Executor</text>
    <text class="sub" x="890" y="76">• Flagship plans steps</text>
    <text class="sub" x="890" y="96">• $0.10 tier runs tools</text>
    <text class="sub" x="890" y="116">• Sandboxed CLI / GUI</text>
    <text class="sub" x="890" y="136">• Cost &amp; latency cap</text>

    <!-- Animated forward signal -->
    <path class="pulse" d="M187 78H215 M406 78H434 M625 78H653 M844 78H872" pathLength="100"/>

    <!-- Immutable verification feedback loop -->
    <rect x="275" y="196" width="510" height="72" rx="12" fill="#1a2634" stroke="#fbbf24" stroke-width="1.4"/>
    <text class="mono" x="295" y="220" font-size="12" fill="#fbbf24">IMMUTABLE HELD-OUT VERIFICATION GATE (SEPARATES θ, H, AND COMPUTE)</text>
    <text class="sub" x="295" y="242">Verified trajectories feed Stage 03 RL only after passing held-out evals, cost/task checks, and regression gates.</text>
    <text class="sub" x="295" y="259">Unverified self-grades or harness-only edits do NOT update model weights θ.</text>

    <path class="fb" d="M968 157V232H789"/>
    <path class="fb" d="M275 232H115V161"/>
    <path class="pulse-fb" d="M968 157V232H789 M275 232H115V161" pathLength="100"/>
  </g>
</svg>`;
}

export function renderArchitectureAnatomySVG() {
  const cols = [
    {
      x: 28, color: '#4c59cf', badge: 'MIT OPEN WEIGHTS', name: 'DeepSeek-V4.1-Flash',
      scale: '552B + 196B Engram · 8B / 16B CED',
      blocks: [
        ['Input Layer', 'Native Text + Vision · 1M Context'],
        ['Static Memory', '196B Engram O(1) Lookup Table'],
        ['Attention', 'CSA2 Sparse Attn + FP4 KV Cache'],
        ['Asymmetric MoE', 'CED: 8B Prefill / 16B Decode Active'],
        ['Residuals & Draft', 'mHC Hyper-Connections + DSpark'],
        ['Serving Profile', 'AA 33 · $0.60/task · 13.0 min']
      ]
    },
    {
      x: 318, color: '#3c5e9c', badge: 'FIRST LOOP FLAGSHIP (AA 41.7)', name: 'GLM-5.4',
      scale: 'GLM-5 Base · 28 of 78 Layers × 2',
      blocks: [
        ['Input & Prefix', '1M Context · 128K Out · Multimodal'],
        ['Pass 1 (Global)', '28 MoE Layers · Conservative Write'],
        ['Pass 2 (Refine)', 'Same 28 Layers · Dynamic Gate βΔ'],
        ['Cross-Loop KV', 'Reuse Pass-1 Sparse KV + Local SWA'],
        ['Zero-Cost Index', 'DSA Indexer Reused Across Loops'],
        ['Serving Profile', 'AA 41.7 (+9.7) · 11.9% hall. · 13.2m']
      ]
    },
    {
      x: 608, color: '#2c4a82', badge: '#1 LIVE OPEN WEIGHTS (46.6)', name: 'Kimi K3.1 Pro',
      scale: '2.8T Total / 104B Active · 896 Experts',
      blocks: [
        ['Input Layer', 'Native Text + Image + Video · 1M'],
        ['Linear Stack', '69 Kimi Delta Attention (KDA) Layers'],
        ['Global Sparse', '24 Gated DSA Layers (≈3:1 Ratio)'],
        ['Sparse FFN', 'LatentMoE · Top-16 of 896 Experts'],
        ['Residuals', 'AttnRes Cross-Layer Attention'],
        ['Serving Profile', 'AA 46.6 · $3.68/task · Highspeed 3×']
      ]
    },
    {
      x: 898, color: '#d45b5f', badge: 'AA 46.7 · $1.74/TASK', name: 'MiniMax M4',
      scale: '2.74T Total / 66B Active · 68 Layers',
      blocks: [
        ['Input Layer', '631M ViT + Text/Image/Video · 1M'],
        ['Attention', 'MiniMax Sparse Attention 2 (MSA2)'],
        ['KV Memory Tier', 'MFlashKV · Cold Blocks → NVMe SSD'],
        ['Extreme Sparsity', '68 × 384 Experts (Top-4 + 1 Shared)'],
        ['Post-Training', '28 Domain RL Experts → MOPD Merge'],
        ['Serving Profile', 'AA 46.7 · $1.74/task · Ascend 950DT']
      ]
    }
  ];

  const body = cols.map(c => `
    <g transform="translate(${c.x} 106)">
      <rect width="272" height="504" rx="14" fill="#132331" stroke="#2d4a5e" stroke-width="1.3"/>
      <rect width="272" height="6" rx="3" fill="${c.color}"/>
      <rect x="14" y="18" width="244" height="22" rx="6" fill="#1a3142"/>
      <text x="136" y="33" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="#9fdbe4" text-anchor="middle">${esc(c.badge)}</text>
      <text x="14" y="68" font-size="20" font-weight="750" fill="#f1f7fa">${esc(c.name)}</text>
      <text x="14" y="89" font-size="12" fill="#9cb6c5">${esc(c.scale)}</text>
      ${c.blocks.map(([k, v], i) => `
        <g transform="translate(14 ${106 + i * 64})">
          <rect width="244" height="54" rx="8" fill="${i === 5 ? '#19323c' : '#182b3a'}" stroke="${i === 5 ? c.color : '#2e4c60'}" stroke-width="${i === 5 ? '1.5' : '1'}"/>
          <text x="12" y="21" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="${i === 5 ? '#fde68a' : '#7cc7d4'}">${esc(k.toUpperCase())}</text>
          <text x="12" y="41" font-size="12.5" fill="#e8f1f5">${esc(v)}</text>
        </g>
      `).join('')}
    </g>
  `).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1198 638" width="1198" height="638" role="img" aria-labelledby="aa-t aa-d">
  <title id="aa-t">Architectural Blueprints of Four Landmark 2026 Frontier Models</title>
  <desc id="aa-d">Side-by-side internal anatomy of DeepSeek-V4.1-Flash, GLM-5.4 Loop Transformer, Kimi K3.1 Pro, and MiniMax M4.</desc>
  <defs>
    <linearGradient id="aa-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d1e2b"/><stop offset="100%" stop-color="#111927"/></linearGradient>
  </defs>
  <style>text{font-family:Inter,system-ui,-apple-system,"Segoe UI","PingFang SC",sans-serif}</style>
  <rect width="1198" height="638" rx="18" fill="url(#aa-bg)"/>
  <text x="28" y="34" font-family="ui-monospace,monospace" font-size="13" fill="#7ec4cf" letter-spacing="2">INTERNAL ARCHITECTURE ANATOMY  /  FOUR LANDMARK 2026 DESIGNS</text>
  <text x="28" y="70" font-size="29" font-weight="750" fill="#edf5f8">Inside the Frontier: Four Distinct Solutions to the 1M-Context Cost Wall</text>
  <text x="28" y="92" font-size="13" fill="#99b3c2">Compare how asymmetric MoE, recurrent depth looping, 3:1 linear-sparse hybrids, and SSD KV offloading attack memory &amp; FLOPs</text>
  ${body}
</svg>`;
}

export function renderFamilyTreeSVG() {
  const branches = [
    {
      y: 120, color: '#0e8590', title: 'BRANCH I · PROPRIETARY REASONING & CONCISE DELIVERY',
      nodes: [
        { lab: 'OpenAI', col: '#0e8590', path: 'GPT-1/3 → GPT-4/4o → o1/o3 → GPT-5 → GPT-6.2 → GPT-6.3 Astra (AA 64.0 · 24h Persistent)' },
        { lab: 'Anthropic', col: '#c4683f', path: 'Claude 1/2 → 3.5 Sonnet → 3.7 Hybrid → 4–5.5 → Fable 5.2 / Mythos 5.2 (AA #1 · 64.8)' },
        { lab: 'xAI / Grok', col: '#7d8499', path: 'Grok-1 (314B Open) → Grok 2/3 → Grok 4/4.20 → Grok 4.7 (500K RL · AA 35)' }
      ]
    },
    {
      y: 268, color: '#2d8a4e', title: 'BRANCH II · NATIVE OMNI-MODALITY & DUAL-TRACK ECOSYSTEMS',
      nodes: [
        { lab: 'Google', col: '#2d8a4e', path: 'PaLM → Gemini 1.0/1.5 (1M) → 2.5/3.8 → Gemini 4 Carbon / Neon (61.5) / Hydrogen / Live + Gemma 4' },
        { lab: 'Meta', col: '#3b82f6', path: 'LLaMA 1 → Llama 2/3.1 (405B) → Llama 4 MoE (10M) ⑂ Muse Spark Open (816B) / Wonder (50) / Ember' }
      ]
    },
    {
      y: 382, color: '#6366f1', title: 'BRANCH III · SYSTEMS-FIRST OPEN MoE & LINEAR-SPARSE HYBRIDS',
      nodes: [
        { lab: 'DeepSeek', col: '#6366f1', path: 'LLM/MoE/Math(GRPO) → V2(MLA) → V3/R1(MIT) → V4(CSA/mHC) → V4.1-Flash (8B/16B CED · $0.60)' },
        { lab: 'Qwen', col: '#a855f7', path: 'Qwen 1–2.5/QwQ → Qwen3/Next → Qwen3.8 → Qwen4-Max (AA 43) & Qwen4-35B-A3B (Apache-2.0 #1 <150B)' },
        { lab: 'Kimi', col: '#3b6cb7', path: 'Kimi 200K → k1.5/Moonlight → K2 (1T) / Linear(KDA) → K3 → K3.1 Pro (2.8T/104B · Open #1 · 46.6)' },
        { lab: 'MiniMax', col: '#e06368', path: 'abab → Text-01 (Lightning) / M1 → M2 (230B/10B) → M3/M3.1(MSA) → M4 (2.74T · AA 46.7 · $1.74)' }
      ]
    },
    {
      y: 558, color: '#f59e0b', title: 'BRANCH IV · LOOP DEPTH, ENTERPRISE AGENTS & LATE-2026 ENTRANTS',
      nodes: [
        { lab: 'GLM / Z.ai', col: '#4a76bd', path: 'GLM-130B → ChatGLM → GLM-4.5/5 (DSA) → 5.3-Flash → GLM-5.4 (Loop Flagship · AA 41.7 · +9.7)' },
        { lab: 'Tencent Hy', col: '#14b8a6', path: 'Hunyuan → Large(389B) → A13B → Hy3 → Hy4 (770B Tencent Hy Lic.) & Hy4 flash (LatentMoE+Engram)' },
        { lab: 'Xiaomi MiMo', col: '#ea8635', path: 'MiMo-7B/VL (MIT) → V2-Flash (5:1 SWA) → V2.5 → V2.6 Pro/Flash (1.02T MIT · $0.26/task)' },
        { lab: 'Mistral AI', col: '#c78a47', path: 'Mistral 7B → Mixtral 8x7B → Large 2/3 → Devstral/Small 4 → Large 4 (1T/52B Open Weights)' },
        { lab: 'Entrants ★', col: '#fbbf24', path: 'Amazon Ergo 1.0 (38, US Open #1) · Step 5 (40.4, 8.1m) · Thinking Machines Inkling 2 (Apache-2.0)' }
      ]
    }
  ];

  let body = '';
  // Root trunk on left
  body += `<rect x="28" y="310" width="136" height="170" rx="14" fill="#182e3d" stroke="#2dd4bf" stroke-width="1.8"/>`;
  body += `<text x="96" y="346" font-family="ui-monospace,monospace" font-size="11.5" fill="#2dd4bf" text-anchor="middle" font-weight="700">2018 — 2022</text>`;
  body += `<text x="96" y="374" font-size="17" font-weight="750" fill="#f1f7fa" text-anchor="middle">Dense Root</text>`;
  body += `<text x="96" y="399" font-size="12" fill="#9fb8c5" text-anchor="middle">Transformer Decoder</text>`;
  body += `<text x="96" y="419" font-size="12" fill="#9fb8c5" text-anchor="middle">GPT-1/2/3 · PaLM</text>`;
  body += `<text x="96" y="439" font-size="12" fill="#9fb8c5" text-anchor="middle">GLM-130B · RLHF</text>`;
  body += `<text x="96" y="463" font-family="ui-monospace,monospace" font-size="11" fill="#fbbf24" text-anchor="middle">100% Active Dense</text>`;

  for (const b of branches) {
    const h = 34 + b.nodes.length * 32;
    const midY = b.y + h / 2;
    body += `<path d="M164 395 C 204 395, 198 ${midY}, 236 ${midY}" fill="none" stroke="${b.color}" stroke-width="2.6" opacity="0.85"/>`;
    body += `<circle cx="236" cy="${midY}" r="5" fill="${b.color}"/>`;
    body += `<rect x="242" y="${b.y}" width="972" height="${h}" rx="12" fill="#132230" stroke="#2a4658" stroke-width="1.2"/>`;
    body += `<rect x="242" y="${b.y}" width="5" height="${h}" rx="2" fill="${b.color}"/>`;
    body += `<text x="260" y="${b.y + 22}" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="${b.color}" letter-spacing="1">${esc(b.title)}</text>`;
    b.nodes.forEach((n, i) => {
      const ny = b.y + 46 + i * 32;
      body += `<rect x="260" y="${ny - 15}" width="104" height="23" rx="6" fill="#1b3040" stroke="${n.col}" stroke-width="1.2"/>`;
      body += `<text x="312" y="${ny}" font-size="12" font-weight="700" fill="#eef6f9" text-anchor="middle">${esc(n.lab)}</text>`;
      body += `<line x1="364" y1="${ny - 4}" x2="380" y2="${ny - 4}" stroke="${n.col}" stroke-width="1.5"/>`;
      body += `<text x="386" y="${ny}" font-size="12.8" fill="#dbe9f0">${esc(n.path)}</text>`;
    });
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1242 782" width="1242" height="782" role="img" aria-labelledby="ft-t ft-d">
  <title id="ft-t">Frontier LLM Evolutionary Family Tree (2018–2026)</title>
  <desc id="ft-d">Phylogenetic map branching from 2018-2022 dense foundations into four 2026 strategic lineages covering 13 core families plus Dec 2026 entrants Amazon Ergo 1.0 and StepFun Step 5.</desc>
  <defs>
    <linearGradient id="ft-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c1c29"/><stop offset="100%" stop-color="#111927"/></linearGradient>
  </defs>
  <style>text{font-family:Inter,system-ui,-apple-system,"Segoe UI","PingFang SC",sans-serif}</style>
  <rect width="1242" height="782" rx="18" fill="url(#ft-bg)"/>
  <text x="28" y="34" font-family="ui-monospace,monospace" font-size="13" fill="#7ec4cf" letter-spacing="2">FRONTIER PHYLOGENY  /  ${families.length} CORE LINEAGES + ${entrants.length} LATE-2026 ENTRANTS</text>
  <text x="28" y="70" font-size="30" font-weight="750" fill="#eef6f9">Evolutionary Family Tree of Frontier LLMs (2018–2026)</text>
  <text x="28" y="94" font-size="13" fill="#9ab3c2">Grouped by architectural &amp; ecosystem trajectory rather than hype · Edges show lineage progression, not weight inheritance across vendors</text>
  ${body}
</svg>`;
}

export function renderSwimlanesSVG(startYear = 2023) {
  const rowH = 56;
  const w = 1480, left = 178, right = 1160, top = 142;
  const h = top + families.length * rowH + 74;
  const start = Date.UTC(startYear, 0, 1);
  const end = Date.parse(asOf);
  const pos = t => left + (t - start) / (end - start) * (right - left);

  const callouts = {
    'gpt-4': 'GPT-4', 'gpt-4o': '4o', 'gpt-5': 'GPT-5', 'gpt-6-3-astra': '6.3 Astra',
    'claude-2': 'C2', 'claude-3-5-sonnet': '3.5S', 'claude-4': 'C4', 'claude-fable-5-2': 'Fable 5.2',
    'gemini-1': '1.0', 'gemini-1-5-pro': '1.5', 'gemini-2-5-ga': '2.5', 'gemini-4-neon': '4 Neon',
    'llama-2': 'L2', 'llama-3-1': '3.1', 'llama-4-maverick': 'L4', 'muse-wonder': 'Wonder',
    'deepseek-v2': 'V2', 'deepseek-r1': 'R1', 'deepseek-v4': 'V4', 'deepseek-v4-1-flash-1214': 'V4.1-1214',
    'qwen2': 'Q2', 'qwen3': 'Q3', 'qwen3-8-max': '3.8', 'qwen4-max': 'Q4-Max', 'qwen4-35b-a3b': '35B-A3B',
    'glm4-9b': 'G4', 'glm4-5': '4.5', 'glm5': 'G5', 'glm-5-4': '5.4 Loop',
    'minimax-text01': 'T01', 'minimax-m2': 'M2', 'minimax-m3': 'M3', 'minimax-m4': 'M4',
    'mimo7b': '7B', 'mimo-v2-flash': 'V2F', 'mimo-v2-6-pro': 'V2.6',
    'hunyuan-large': 'Large', 'hy3': 'Hy3', 'hy4': 'Hy4',
    'kimi-k2': 'K2', 'kimi-k3': 'K3', 'kimi-k3-1-pro': 'K3.1',
    'mistral7b': '7B', 'mistral-large2': 'L2', 'mistral-large3': 'L3', 'mistral-large-4-open': 'L4',
    'grok1': 'G1', 'grok3': 'G3', 'grok4': 'G4', 'grok-4-7': '4.7'
  };

  let body = '';
  // Gridlines
  for (let y = startYear; y <= 2026; y++) {
    for (let mo = 0; mo < 12; mo += 3) {
      const t = Date.UTC(y, mo, 1);
      if (t > end) continue;
      const x = pos(t);
      body += `<line x1="${x.toFixed(1)}" y1="${top - 16}" x2="${x.toFixed(1)}" y2="${top + families.length * rowH - 12}" stroke="#233a4b" stroke-width="${mo === 0 ? 1.3 : 0.7}"/>`;
      body += `<text x="${(x + 4).toFixed(1)}" y="${top - 22}" font-family="ui-monospace,monospace" font-size="11" fill="#7c98a8">Q${mo / 3 + 1}</text>`;
    }
    const yStart = pos(Date.UTC(y, 0, 1));
    const yEnd = pos(Math.min(end, Date.UTC(y + 1, 0, 1)));
    body += `<text x="${((yStart + yEnd) / 2).toFixed(1)}" y="${top - 42}" font-size="14" font-weight="700" fill="#dbe9f0" text-anchor="middle">${y}</text>`;
  }
  body += `<text x="1194" y="${top - 22}" font-family="ui-monospace,monospace" font-size="11.5" fill="#7ec4cf">LATEST FLAGSHIP (${asOf})</text>`;

  families.forEach((f, idx) => {
    const y = top + idx * rowH;
    const cyBase = y + 20;
    if (idx % 2 === 0) body += `<rect x="20" y="${y - 4}" width="${w - 40}" height="${rowH}" rx="8" fill="#132330"/>`;
    body += `<circle cx="38" cy="${cyBase}" r="5" fill="${f.color}"/>`;
    body += `<text x="52" y="${cyBase + 5}" font-size="14.5" font-weight="700" fill="#edf5f8">${esc(f.name)}</text>`;
    body += `<line x1="${left}" y1="${cyBase}" x2="${right}" y2="${cyBase}" stroke="#2b4557" stroke-width="1.2"/>`;

    const entries = models.filter(m => m.family === f.id && dateBounds(m)[1] >= start);
    const seen = new Map();
    const placedLabels = [];
    entries.forEach(m => {
      const key = m.date.slice(0, 7);
      const bucket = entries.filter(x => x.date.slice(0, 7) === key);
      const k = seen.get(key) || 0;
      seen.set(key, k + 1);
      const offset = (k - (bucket.length - 1) / 2) * Math.min(7, 24 / bucket.length);
      const [a, b] = dateBounds(m);
      const cx = pos(Math.max(start, (a + Math.min(b, end)) / 2));
      const cy = cyBase + offset;

      if (m.datePrecision !== 'day') {
        body += `<line x1="${pos(Math.max(start, a)).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${pos(Math.min(end, b)).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${f.color}" stroke-width="2.5" stroke-dasharray="3 2.5" opacity="0.8"/>`;
      }
      body += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${callouts[m.id] ? 5.2 : 3.8}" fill="${m.datePrecision === 'day' ? f.color : '#0e1d29'}" stroke="${f.color}" stroke-width="1.8"><title>${esc(m.date + ' · ' + m.name)}</title></circle>`;
      if (callouts[m.id]) {
        const lbl = callouts[m.id];
        const estW = lbl.length * 6.5 + 8;
        let lx = Math.max(left + 4, Math.min(cx - estW / 2, right - estW - 4));
        const collides = placedLabels.some(([pa, pb]) => !(lx + estW < pa || lx > pb));
        if (!collides) {
          placedLabels.push([lx, lx + estW]);
          body += `<text x="${(lx + estW / 2).toFixed(1)}" y="${(cyBase + 25).toFixed(1)}" font-family="ui-monospace,monospace" font-size="10.5" font-weight="600" fill="#cfe2ec" text-anchor="middle">${esc(lbl)}</text>`;
        }
      }
    });

    const latest = models.filter(m => m.family === f.id).find(m => m.id === f.compare) || entries.at(-1);
    body += `<text x="1194" y="${cyBase + 1}" font-size="13.5" font-weight="700" fill="#f1f7fa">${esc(latest.name)}</text>`;
    body += `<text x="1194" y="${cyBase + 18}" font-family="ui-monospace,monospace" font-size="11" fill="#89a8b8">${esc(latest.date)} · ${entries.length} nodes</text>`;
  });

  body += `<text x="28" y="${h - 24}" font-size="12.5" fill="#8ea8b8">Reading key: Solid dot = verified day-level release · Hollow dot + dashed bar = month/year precision · Slight vertical jitter avoids overlap (not score).</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="sw-t sw-d">
  <title id="sw-t">Cross-Family Synchronized Release Swimlanes (${startYear}–${asOf})</title>
  <desc id="sw-d">True calendar-scaled swimlane timeline comparing ${models.length} verified releases across 13 frontier model families through ${asOf}.</desc>
  <defs><linearGradient id="sw-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c1c29"/><stop offset="100%" stop-color="#111927"/></linearGradient></defs>
  <style>text{font-family:Inter,system-ui,-apple-system,"Segoe UI","PingFang SC",sans-serif}</style>
  <rect width="${w}" height="${h}" rx="18" fill="url(#sw-bg)"/>
  <text x="28" y="34" font-family="ui-monospace,monospace" font-size="13" fill="#7ec4cf" letter-spacing="2">SYNCHRONIZED RELEASE SWIMLANES  /  ${startYear} — ${asOf}  /  ${models.length} VERIFIED MILESTONES</text>
  <text x="28" y="70" font-size="29" font-weight="750" fill="#eef6f9">Cross-Family Frontier Release Cadence (True Calendar Scale)</text>
  ${body}
</svg>`;
}

export function renderTrajectoryParetoSVG() {
  // Dual panel: Left = 2018-2026 Context & Active Sparsity Trajectory; Right = Dec 2026 AA v5.0.1 Intelligence vs Cost/Task Pareto
  const w = 1240, h = 580;

  // Left panel: Context & Total Parameter trajectory milestones
  const milestones = [
    { y: 2018.4, ctx: 512, label: 'GPT-1 (512)', activePct: 100, c: '#0e8590', dx: 8, dy: -8 },
    { y: 2020.4, ctx: 2048, label: 'GPT-3 (2K)', activePct: 100, c: '#0e8590', dx: 6, dy: -10 },
    { y: 2023.4, ctx: 100000, label: 'Claude 100K', activePct: 100, c: '#c4683f', dx: -4, dy: -12 },
    { y: 2024.1, ctx: 1000000, label: 'Gemini 1.5 (1M)', activePct: 25, c: '#2d8a4e', dx: -102, dy: -6 },
    { y: 2024.98, ctx: 128000, label: 'DeepSeek-V3 (671B/37B)', activePct: 5.5, c: '#6366f1', dx: -68, dy: 20 },
    { y: 2025.26, ctx: 10000000, label: 'Llama 4 Scout (10M)', activePct: 15.6, c: '#3b82f6', dx: -95, dy: 20 },
    { y: 2026.55, ctx: 1048576, label: 'Kimi K3.1 (2.8T/104B)', activePct: 3.7, c: '#38bdf8', dx: -106, dy: -16 },
    { y: 2026.7, ctx: 1048576, label: 'DeepSeek V4.1 (8B/16B)', activePct: 2.2, c: '#818cf8', dx: -115, dy: 20 },
    { y: 2026.92, ctx: 1000000, label: 'MiniMax M4 (2.74T/66B)', activePct: 2.4, c: '#fb7185', dx: -126, dy: 38 }
  ];

  const lx0 = 76, lx1 = 568, ly0 = 150, ly1 = 486;
  const xYear = yr => lx0 + ((yr - 2018) / 9.1) * (lx1 - lx0);
  const yCtx = ctx => ly1 - ((Math.log10(ctx) - 2.5) / 4.8) * (ly1 - ly0);

  let leftSvg = `<rect x="28" y="106" width="576" height="444" rx="14" fill="#132330" stroke="#2c485b"/>`;
  leftSvg += `<text x="48" y="136" font-size="16" font-weight="700" fill="#eef6f9">A. Context Horizon Trajectory (2018–2026, Log Scale)</text>`;
  for (const [val, lbl] of [[1000, '1K'], [10000, '10K'], [100000, '100K'], [1000000, '1M'], [10000000, '10M']]) {
    const yy = yCtx(val);
    leftSvg += `<line x1="${lx0}" y1="${yy.toFixed(1)}" x2="${lx1}" y2="${yy.toFixed(1)}" stroke="#233b4c" stroke-dasharray="3 3"/>`;
    leftSvg += `<text x="${lx0 - 8}" y="${(yy + 4).toFixed(1)}" font-family="ui-monospace,monospace" font-size="11" fill="#84a2b3" text-anchor="end">${lbl}</text>`;
  }
  for (let yr = 2018; yr <= 2026; yr += 2) {
    const xx = xYear(yr);
    leftSvg += `<line x1="${xx.toFixed(1)}" y1="${ly0}" x2="${xx.toFixed(1)}" y2="${ly1}" stroke="#1f3545"/>`;
    leftSvg += `<text x="${xx.toFixed(1)}" y="${ly1 + 18}" font-family="ui-monospace,monospace" font-size="11" fill="#84a2b3" text-anchor="middle">${yr}</text>`;
  }
  // Frontier envelope curve
  const envPts = [[2018.4, 512], [2020.4, 2048], [2023.4, 100000], [2024.1, 1000000], [2025.26, 10000000], [2026.92, 10000000]];
  leftSvg += `<polyline fill="none" stroke="#2dd4bf" stroke-width="2" stroke-dasharray="5 4" opacity="0.55" points="${envPts.map(([y, c]) => `${xYear(y).toFixed(1)},${yCtx(c).toFixed(1)}`).join(' ')}"/>`;
  // Mainstream 1M plateau band
  leftSvg += `<rect x="${xYear(2025.8).toFixed(1)}" y="${(yCtx(1048576) - 10).toFixed(1)}" width="${(lx1 - xYear(2025.8)).toFixed(1)}" height="20" rx="6" fill="#2dd4bf" opacity="0.14"/>`;
  for (const m of milestones) {
    const cx = xYear(m.y), cy = yCtx(m.ctx);
    leftSvg += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.5" fill="${m.c}" stroke="#0d1e2b" stroke-width="1.5"/>`;
    leftSvg += `<text x="${(cx + m.dx).toFixed(1)}" y="${(cy + m.dy).toFixed(1)}" font-size="11" font-weight="600" fill="#dbe9f0">${esc(m.label)}</text>`;
  }
  leftSvg += `<text x="48" y="532" font-size="11.5" fill="#8aa7b8">Mainstream 2026 frontier converged at 1M unified context while active ratio fell from 100% → 2%–5%.</text>`;

  // Right panel: AA v5.0.1 Pareto (Cost per Task log vs Score)
  const rx0 = 678, rx1 = 1188, ry0 = 156, ry1 = 486;
  const xCost = cost => rx0 + ((Math.log10(cost) - Math.log10(0.2)) / (Math.log10(35) - Math.log10(0.2))) * (rx1 - rx0);
  const yScore = s => ry1 - ((s - 20) / 50) * (ry1 - ry0);

  let rightSvg = `<rect x="626" y="106" width="586" height="444" rx="14" fill="#132330" stroke="#2c485b"/>`;
  rightSvg += `<text x="646" y="136" font-size="16" font-weight="700" fill="#eef6f9">B. AA v${benchmarks.version} Pareto Frontier: Intelligence vs. $/Task (Dec 2026)</text>`;
  for (const s of [25, 35, 45, 55, 65]) {
    const yy = yScore(s);
    rightSvg += `<line x1="${rx0}" y1="${yy.toFixed(1)}" x2="${rx1}" y2="${yy.toFixed(1)}" stroke="#233b4c" stroke-dasharray="3 3"/>`;
    rightSvg += `<text x="${rx0 - 8}" y="${(yy + 4).toFixed(1)}" font-family="ui-monospace,monospace" font-size="11" fill="#84a2b3" text-anchor="end">${s}</text>`;
  }
  for (const c of [0.25, 0.5, 1, 2, 5, 10, 25]) {
    const xx = xCost(c);
    rightSvg += `<line x1="${xx.toFixed(1)}" y1="${ry0}" x2="${xx.toFixed(1)}" y2="${ry1}" stroke="#1f3545"/>`;
    rightSvg += `<text x="${xx.toFixed(1)}" y="${ry1 + 18}" font-family="ui-monospace,monospace" font-size="11" fill="#84a2b3" text-anchor="middle">$${c}</text>`;
  }

  const pts = benchmarks.rows.filter(r => r.cost !== null && r.score !== null && !r.model.includes('Carbon'));
  // Pareto frontier polyline (sorted by cost ascending, keeping strictly rising max score)
  const sorted = [...pts].sort((a, b) => a.cost - b.cost);
  const pareto = [];
  let best = -1;
  for (const r of sorted) {
    if (r.score > best) { pareto.push(r); best = r.score; }
  }
  rightSvg += `<polyline fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="6 4" opacity="0.85" points="${pareto.map(r => `${xCost(r.cost).toFixed(1)},${yScore(r.score).toFixed(1)}`).join(' ')}"/>`;

  const labelOffsets = {
    'Claude Fable 5.2 (Max, Default Fallback)': [-126, -10, 'Fable 5.2 (64.8)'],
    'GPT-6.3 Astra (Max)': [-12, -13, 'GPT-6.3 Astra (64.0 · $6.13)'],
    'GPT-6.2 Astra (Max)': [-128, -8, '6.2 Astra (62.2 · $4)'],
    'Gemini 4 Neon (Xhigh)': [10, 14, 'Gemini 4 Neon (61.5)'],
    'GPT-6.2 Sol (Max)': [-68, -12, 'GPT-6.2 Sol (57.3)'],
    'MiniMax M4 (Max)': [-116, -10, 'MiniMax M4 (46.7 · $1.74)'],
    'Kimi K3.1 Pro': [10, -4, 'Kimi K3.1 (46.6 · Open #1)'],
    'Qwen4-Max': [10, 12, 'Qwen4-Max (43)'],
    'GLM-5.4 (Max)': [10, 4, 'GLM-5.4 Loop (41.7)'],
    'Step 5 (Dec 1)': [-66, 15, 'Step 5 ★ (40.4)'],
    'Amazon Ergo 1.0 (Dec 1)': [-92, 16, 'Ergo 1.0 ★ (38)'],
    'Grok 4.7 (Xhigh)': [10, 4, 'Grok 4.7 (35)'],
    'Tencent Hy4': [-62, -11, 'Hy4 (34.6)'],
    'DeepSeek-V4.1-Flash-1017 (Max)': [-84, -12, 'DeepSeek V4.1 ($0.60)'],
    'Inkling 2 Small': [10, 4, 'Inkling 2 ★ (31)'],
    'MiMo-V2.6-Pro': [10, 4, 'MiMo V2.6 ($0.26)'],
    'Mistral Large 4 (High)': [10, 5, 'Large 4 (26)'],
    'Qwen4-35B-A3B (Xhigh)': [10, 12, 'Qwen4-35B (25)']
  };

  for (const r of pts) {
    const cx = xCost(r.cost), cy = yScore(r.score);
    const fill = r.open ? '#2dd4bf' : r.entrant ? '#fbbf24' : '#f472b6';
    rightSvg += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${pareto.includes(r) ? 6.5 : 5}" fill="${fill}" stroke="#0d1e2b" stroke-width="1.6"/>`;
    const off = labelOffsets[r.model];
    if (off) {
      rightSvg += `<text x="${(cx + off[0]).toFixed(1)}" y="${(cy + off[1]).toFixed(1)}" font-size="10.4" font-weight="${pareto.includes(r) ? 700 : 500}" fill="${pareto.includes(r) ? '#fff6d6' : '#c7dce6'}">${esc(off[2])}</text>`;
    }
  }
  rightSvg += `<circle cx="654" cy="528" r="5" fill="#f472b6"/><text x="665" y="532" font-size="11.5" fill="#9fb8c5">Proprietary API</text>`;
  rightSvg += `<circle cx="778" cy="528" r="5" fill="#2dd4bf"/><text x="789" y="532" font-size="11.5" fill="#9fb8c5">Open Weights</text>`;
  rightSvg += `<line x1="896" y1="528" x2="926" y2="528" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="5 3"/><text x="934" y="532" font-size="11.5" fill="#fde68a">Cost-Intelligence Pareto Curve</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="tp-t tp-d">
  <title id="tp-t">Frontier Scaling Trajectory &amp; Dec 2026 Pareto Map</title>
  <desc id="tp-d">Dual-panel figure showing 2018-2026 context window scaling and the December 2026 Artificial Analysis Intelligence Index v${benchmarks.version} Intelligence versus Cost per Task Pareto frontier.</desc>
  <defs><linearGradient id="tp-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c1c29"/><stop offset="100%" stop-color="#111927"/></linearGradient></defs>
  <style>text{font-family:Inter,system-ui,-apple-system,"Segoe UI","PingFang SC",sans-serif}</style>
  <rect width="${w}" height="${h}" rx="18" fill="url(#tp-bg)"/>
  <text x="28" y="34" font-family="ui-monospace,monospace" font-size="13" fill="#7ec4cf" letter-spacing="2">TIME TRAJECTORY &amp; PARETO FRONTIER  /  AA INTELLIGENCE INDEX v${benchmarks.version} (${asOf})</text>
  <text x="28" y="70" font-size="29" font-weight="750" fill="#eef6f9">Eight Years of Context Scaling &amp; the New Cost-per-Task Frontier</text>
  <text x="28" y="92" font-size="13" fill="#99b3c2">Same $8/$40 list price yields $6.13/task (GPT-6.3 Astra, 64.0) vs $26.54/task (Fable 5.2, 64.8) — conciseness decides economics</text>
  ${leftSvg}${rightSvg}
</svg>`;
}

export function renderRSITriadSVG() {
  const routes = [
    { x: 28, c: '#2dd4bf', num: '01', title: 'Weight Post-Training (θ)', sub: 'Updates model parameters via verified RL / distillation', items: ['Frontis-MA1 (OpenRSI / OpenMLE)', 'RSI-Env (H0/M0 → H1/M1 Self-Loop)', 'Evo² / EvoTIDE · DCE + SRCL', 'R²Orch (Skill Internalization)'] },
    { x: 396, c: '#fbbf24', num: '02', title: 'Automated Model R&D (R)', sub: 'Agents accelerate data, recipes & training of target models', items: ['Recursive Flint (39.8B/2.5B MoE)', 'GAIR 801-30B-A3B (Pretrain Loop)', 'CoworkOS (GLM-5.3 → Qwen3.6)', 'RSI-Dojo (+16.9 PostTrainBench)'] },
    { x: 764, c: '#a78bfa', num: '03', title: 'Frozen-Base Evolution (H)', sub: 'Base LLM stays frozen; harness, infra or search evolves', items: ['InfraRSI (1.83× Training MFU)', 'NVIDIA SoL-Pi (−49% Token Traffic)', 'Dream-RSI · AReaL-RSI · SwarmRSI', 'Aspire · CogRSI · Causal-RSI · RSIHub'] }
  ];

  const steps = ['1. Hypothesize', '2. Sandbox Run', '3. Immutable Eval', '4. Retain / Rollback', '5. Reuse Memory'];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1132 540" width="1132" height="540" role="img" aria-labelledby="rsi-t rsi-d">
  <title id="rsi-t">RSI Taxonomy: What Actually Updates?</title>
  <desc id="rsi-d">Animated diagram separating Recursive Self-Improvement into Weight Post-Training, Automated Model R&amp;D, and Frozen-Base Harness Evolution above an immutable five-stage verification gate.</desc>
  <defs>
    <linearGradient id="rsi-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d1e2b"/><stop offset="100%" stop-color="#111927"/></linearGradient>
    <marker id="rsi-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6Z" fill="#9ac1cf"/></marker>
  </defs>
  <style>
    text{font-family:Inter,system-ui,-apple-system,"Segoe UI","PingFang SC",sans-serif;fill:#eef6f9}
    .mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
    .muted{fill:#9bb4c2}
    .wire{fill:none;stroke:#7aa4b5;stroke-width:2;marker-end:url(#rsi-arr)}
    .pulse{fill:none;stroke:#2dd4bf;stroke-width:3.6;stroke-dasharray:10 115;stroke-linecap:round;animation:rflow 3.8s linear infinite}
    @keyframes rflow{from{stroke-dashoffset:10}to{stroke-dashoffset:-115}}
    @media(prefers-reduced-motion:reduce){.pulse{display:none}}
  </style>
  <rect width="1132" height="540" rx="18" fill="url(#rsi-bg)"/>
  <text class="mono" x="28" y="34" font-size="13" fill="#7ec4cf" letter-spacing="2">RSI VERIFICATION BOUNDARY  /  ${rsiData.entries.length} AUDITED SYSTEMS (${asOf})</text>
  <text x="28" y="70" font-size="28" font-weight="750">Tool Use Is Not Self-Training: Separate θ, R, and H</text>
  <text class="muted" x="28" y="94" font-size="13">Self-grading alone correlates near zero with held-out gains (Aspire: 1/30 retained). Every claim must name what updated.</text>

  ${routes.map(r => `
    <g transform="translate(${r.x} 116)">
      <rect width="340" height="222" rx="13" fill="#132330" stroke="#2c485b" stroke-width="1.3"/>
      <rect width="340" height="5" rx="2" fill="${r.c}"/>
      <text class="mono" x="18" y="34" font-size="13" font-weight="700" fill="${r.c}">ROUTE ${r.num}</text>
      <text x="18" y="60" font-size="19" font-weight="750">${esc(r.title)}</text>
      <text class="muted" x="18" y="82" font-size="12">${esc(r.sub)}</text>
      ${r.items.map((it, i) => `<rect x="18" y="${98 + i * 28}" width="304" height="22" rx="5" fill="#192e3d"/><text x="28" y="${113 + i * 28}" font-size="12.5" fill="#deedf3">${esc(it)}</text>`).join('')}
    </g>
  `).join('')}

  <text class="mono" x="28" y="376" font-size="12.5" fill="#fbbf24" letter-spacing="1.5">MANDATORY CLOSED-LOOP GATE (EVALUATOR MUST REMAIN OUTSIDE THE MUTABLE SURFACE)</text>
  ${steps.map((s, i) => `
    <rect x="${28 + i * 220}" y="394" width="196" height="54" rx="10" fill="#162938" stroke="${i === 2 ? '#fbbf24' : '#35566a'}" stroke-width="${i === 2 ? 1.8 : 1.3}"/>
    <text x="${126 + i * 220}" y="426" font-size="14.5" font-weight="700" text-anchor="middle" fill="${i === 2 ? '#fde68a' : '#eef6f9'}">${esc(s)}</text>
    ${i < 4 ? `<path class="wire" d="M${225 + i * 220} 421H${245 + i * 220}"/>` : ''}
  `).join('')}
  <path class="wire" d="M1006 449V484H126V452"/>
  <path class="pulse" d="M225 421H245 M445 421H465 M665 421H685 M885 421H905 M1006 449V484H126V452" pathLength="100"/>
  <text class="muted" x="28" y="514" font-size="12.5">Epistemic rule: Higher self-score ≠ true gain · More search budget ≠ learned weights · Harness edit ≠ weight training · Bounded gain ≠ unbounded RSI.</text>
</svg>`;
}

export function buildAllSVGs() {
  return [
    ['mark.svg', renderMarkSVG()],
    ['hero-frontier-flow.svg', renderHeroMechanismsSVG()],
    ['inference-flow.svg', renderInferenceFlowSVG()],
    ['architecture-anatomy.svg', renderArchitectureAnatomySVG()],
    ['family-tree.svg', renderFamilyTreeSVG()],
    ['swimlanes-2023-2026.svg', renderSwimlanesSVG(2023)],
    ['trajectory-frontier.svg', renderTrajectoryParetoSVG()],
    ['rsi-triad.svg', renderRSITriadSVG()]
  ];
}

export async function generateAllSVGs(outDir) {
  await mkdir(outDir, { recursive: true });
  const outputs = buildAllSVGs();
  for (const [name, content] of outputs) {
    await writeFile(new URL(name, outDir), content);
  }
  return outputs.map(([name]) => name);
}
