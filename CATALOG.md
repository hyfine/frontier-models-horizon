# Frontier Models Horizon — Complete Master Catalog

> **Snapshot date:** `2026-12-15` · **13 Core Lineages** · **288 Verified Release Milestones** · **3 Late-2026 Frontier Entrants** · **18 Audited RSI Systems**
>
> Generated automatically from [`data/catalog.mjs`](data/catalog.mjs) and [`data/models-seed.json`](data/models-seed.json). Open the [Interactive Observatory](https://hyfine.github.io/frontier-models-horizon/) for live filtering, timeline replay, and bilingual EN/中文 switching.

## 1. AA Intelligence Index v5.0.2 Snapshot (2026-12-15)

| Lineage | Evaluated Configuration | AA v5.0.2 | $/Task | Min/Task ↓ | API $/1M (In/Out) | Open Weights | Notes |
|---|---|---:|---:|---:|---|---|---|
| Anthropic | Claude Fable 5.2 (Max, Default Fallback) | 64.8 | $26.54 | 40.9 | $8/$40 | No | #1 overall; 275M output tokens across suite; $0.20 cache reads |
| OpenAI | GPT-6.3 Astra (Max) | 64.0 | $6.13 | 12.5 | $8/$40 | No | Dec 11 flagship: native audio+video & 24h Persistent mode; 4.3× cheaper/task than Fable 5.2 at same $8/$40 rate |
| OpenAI (Ref) | GPT-6.2 Astra (Max) | 62.2 | $4.00 | 11.5 | $8/$40 | No | Prior Nov 17 flagship kept for 6.2 vs 6.3 cost/conciseness comparison ($4.00/task) |
| Google | Gemini 4 Neon (Xhigh) | 61.5 | $6.44 | 13.9 | $3/$15 | No | Outscores Carbon (60.1) at faster task time; 95% cache discount ($0.15) |
| Google (Ref) | Gemini 4 Carbon (High) | 60.1 | $5.48 | 31.8 | $4/$20 | No | Earlier Nov 10 GA flagship kept for Carbon vs Neon comparison |
| OpenAI (Ref) | GPT-6.2 Sol (Max) | 57.3 | $1.86 | 7.9 | $2/$10 | No | Matches prior GPT-6 Astra (57) at $1.86/task and 7.9 min/task |
| Meta | Muse Wonder Full (Max) | 50.0 | N/A | N/A | N/A | No | Subscription / preview tier; API cost & task time unmeasured on AA |
| MiniMax | MiniMax M4 (Max) | 46.7 | $1.74 | 31.9 | $0.8/$3.1 | No | #1 Chinese model on AA v5.0.2 at <1/2 Kimi K3.1 cost ($1.74/task); weights still pending |
| Moonshot / Kimi | Kimi K3.1 Pro | 46.6 | $3.68 | 34.6 | $2/$10 | Yes | #1 live open-weight model globally (2.8T/104B, 69 KDA + 24 Gated DSA; custom license) |
| Qwen | Qwen4-Max | 43.0 | $3.27 | 32.1 | $1.5/$4.5 | No | 2.4T/71B + 328B n-gram cloud flagship; Apache-2.0 Qwen4-35B-A3B open weights live |
| GLM / Z.ai | GLM-5.4 (Max) | 41.7 | $5.08 | 13.2 | $1.4/$4.4 | No | First Loop Transformer flagship: +9.7 pts vs GLM-5.3 (32.0), 11.9% hallucination rate; weights planned |
| StepFun ★ | Step 5 (Dec 1) | 40.4 | $2.53 | 8.1 | $1/$2.7 | No | Late-2026 entrant: 600B/27B multimodal MoE, 8.1 min/task (109 tok/s); weights promised |
| Amazon ★ | Amazon Ergo 1.0 (Dec 1) | 38.0 | $1.65 | 14.2 | $1/$3 | Yes | #1 US open-weight (1.1T/55B), >400 tok/s Trainium3 / 2,200 tok/s Trainium3SR |
| xAI / Grok | Grok 4.7 (Xhigh) | 35.0 | $7.77 | 24.8 | N/A | No | 500K coding & knowledge work flagship |
| Tencent Hunyuan | Tencent Hy4 | 34.6 | $1.03 | 13.6 | $0.9/$2.7 | Yes | 770B/49B multimodal MoE + CLI/GUI; final HF weights use Tencent Hy License 1.0 (MaaS cap) |
| DeepSeek | DeepSeek-V4.1-Flash-1017 (Max) | 33.0 | $0.60 | 13.0 | $0.15/$0.6 | Yes | MIT 552B MoE (8B/16B CED); Dec 14 V4.1-Flash-1214 AA v5.0.2 run pending |
| Thinking Machines ★ | Inkling 2 Small | 31.0 | $1.18 | 19.3 | $0.3/$1 | Yes | Apache-2.0 594B/17B multimodal MoE (NVFP4 ~394GB); sibling Inkling 2 Mini is 26.4B Looped MoE |
| Xiaomi MiMo | MiMo-V2.6-Pro | 30.0 | $0.26 | 37.8 | $0.435/$0.87 | Yes | Lowest $/task ($0.26) in snapshot; MIT 1.02T/42B natively omnimodal |
| Mistral AI | Mistral Large 4 (High) | 26.0 | $2.06 | 18.0 | $0.7/$2.1 | Yes | 1T/52B 1M-ctx open weights (Mistral Ecosystem MaaS-restricted license) |
| Qwen (Ref) | Qwen4-35B-A3B (Xhigh) | 25.0 | $0.55 | N/A | $0.06/$0.36 | Yes | Dec 4 Apache-2.0 #1 open-weight <150B (35B/3B + 20B PLE n-gram; 1M native ctx) |

## 2. Emerging Late-2026 Frontier Entrants

| Date | Vendor | Model | Parameters | Architecture | Context | Access | AA v5.0.2 | Highlight |
|---|---|---|---|---|---|---|---:|---|
| 2026-12-01 | Amazon (AWS) | **Amazon Ergo 1.0** | 1.1T / 55B active | Sparse MoE (Hardware Co-designed) | 1M; max out 131K | Open weights (Hugging Face) + Bedrock ($1/$3) | 38 | Amazon’s first open-weight frontier model & #1 US open-weight on AA v5.0.1 (38 at $1.65/task). Runs >400 tok/s on Trainium3 and 2,200 tok/s on disaggregated SRAM Trainium3SR. |
| 2026-11-30 | StepFun | **Step 5** | 600B / 27B active | Multimodal Sparse MoE | 1M-class; max out 64K (up to 60 images + video URL) | Proprietary API ($1.00/$2.70; open weights promised) | 40.4 | Fastest high-intelligence frontier model in its tier: AA v5.0.2 score 40.4 in just 8.1 min/task (109 tok/s, 4.3× faster per task than Kimi K3.1 Pro) with native image+video input. |
| 2026-11-12 | Thinking Machines Lab | **Inkling 2 (Small & Mini)** | Small: 594B / 17B active · Mini: 26.4B / 3.4B active (Looped 3×) | Small: 48L Local/Global MoE · Mini: 24L Looped MoE (48 eff. passes) | 1M native (Text + Image) | Open weights (Apache-2.0 on HF) + Tinker ($0.30/$1.00) | 31 | Apache-2.0 open-weight multimodal MoE line: Inkling 2 Small (594B/17B, NVFP4 ~394GB, AA 31.0 at $1.18/task) + Nov 20 Inkling 2 Mini (26.4B/3.4B 3-pass Looped MoE in ~20GB, AA 20.0). |

## 3. All 13 Core Lineages (288 Verified Milestones)

### OpenAI — `GPT · o-series · gpt-oss` (42 milestones)

- **Thesis:** From decoder-only pretraining and RLHF to test-time reasoning, concise GPT-6.2 economics, and native audio/video + 24-hour Persistent GPT-6.3 Astra.
- **Best evaluated for:** Complex coding, native audio/video analysis, long-horizon persistent research (GPT-6.3 Astra), and high-value agents (GPT-6.2 Sol).
- **Key caution:** Proprietary backbone parameter counts and Dense/MoE architecture remain undisclosed since GPT-4. GPT-6.3 Astra triggers $16/$60 rates above 272K input and does not support Ultrafast mode.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2018-06-11 | **GPT-1** | 117M / 117M | Dense | 512 | Paper / research code | Generative pretraining + task fine-tuning; decoder-only Transformer origin. | [S001](https://openai.com/index/improving-language-understanding-with-unsupervised-learning/) |
| 2019-02-14 | **GPT-2** | Up to 1.5B / 1.5B | Dense | 1,024 | Staged open weights | Zero-shot task transfer; largest 1.5B weights released staged through Nov 2019. | [S002](https://openai.com/index/better-language-models/) |
| 2020-05-28 | **GPT-3** | Up to 175B / 175B | Dense | 2,048 | Paper; API later | 175B dense foundation establishing few-shot / in-context learning (paper date, before API). | [S003](https://arxiv.org/abs/2005.14165) |
| 2022-01-27 | **InstructGPT** | 1.3B / 6B / 175B | Dense | 2,048 | Paper / API | SFT + reward modeling + RLHF alignment for instruction following. | [S004](https://openai.com/index/instruction-following/) [S005](https://arxiv.org/abs/2203.02155) |
| 2022-11-30 | **ChatGPT / GPT-3.5** | Undisclosed | Undisclosed | Early ~4K | Product preview | Mass-market conversational instruction model; ChatGPT is a product, not a single checkpoint. | [S009](https://openai.com/index/chatgpt/) |
| 2023-03-14 | **GPT-4** | Undisclosed | Undisclosed | 8K / 32K | API / product staged rollout | Major leap in complex reasoning and multimodal research; vision rolled out later. | [S015](https://openai.com/index/gpt-4-research/) |
| 2023-06-13 | **GPT-3.5 Turbo 16K / Function Calling Update** | Undisclosed | Undisclosed | 16K | API | Expanded 16K context window and introduced structured function calling. | [S018](https://openai.com/index/function-calling-and-other-api-updates/) |
| 2023-11-06 | **GPT-4 Turbo** | Undisclosed | Undisclosed | 128K | Proprietary API (preview) | 128K context window, fresher knowledge cutoff, and native JSON mode. | [S036](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) |
| 2024-04-09 | **GPT-4 Turbo with Vision** | Undisclosed | Undisclosed | 128K | Proprietary API (GA) | GA endpoint consolidating vision, tool use, and JSON mode. | [S063](https://developers.openai.com/api/docs/changelog) |
| 2024-05-13 | **GPT-4o** | Undisclosed | Undisclosed | 128K API | API / product staged rollout | Natively multimodal omni architecture; real-time audio rolled out progressively after launch. | [S071](https://openai.com/index/hello-gpt-4o/) |
| 2024-07-18 | **GPT-4o mini** | Undisclosed | Undisclosed | 128K API | API | Compact, high-value multimodal API tier. | [S082](https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/) |
| 2024-09-12 | **o1-preview / o1-mini** | Undisclosed | Undisclosed | 128K API | Preview | Introduced test-time reasoning compute for hard math, science, and code. | [S094](https://openai.com/index/introducing-openai-o1-preview/) |
| 2024-12-05 | **o1 GA** | Undisclosed | Undisclosed | 200K API | Product launch; API Dec 17 | GA reasoning model with vision; developer API features followed Dec 17. | [S109](https://openai.com/index/introducing-chatgpt-pro/) [S063](https://developers.openai.com/api/docs/changelog) |
| 2025-01-31 | **o3-mini** | Undisclosed | Undisclosed | 200K | API / product | Low-cost reasoning model with configurable reasoning effort tiers. | [S124](https://openai.com/index/openai-o3-mini/) |
| 2025-02-27 | **GPT-4.5** | Undisclosed | Undisclosed | 128K | Research preview | Scaled unsupervised pretraining for broader knowledge and natural writing (non-reasoning). | [S130](https://openai.com/index/introducing-gpt-4-5/) |
| 2025-04-14 | **GPT-4.1 / mini / nano** | Undisclosed | Undisclosed | 1,047,576 API | API | 1M-context API family (4.1 / mini / nano) tuned for coding and instruction following. | [S145](https://openai.com/index/gpt-4-1/) |
| 2025-04-16 | **o3 / o4-mini** | Undisclosed | Undisclosed | 200K | API / product | Deep reasoning integrated with visual thinking and autonomous tool use. | [S146](https://openai.com/index/introducing-o3-and-o4-mini/) |
| 2025-06-10 | **o3-pro** | Undisclosed | Undisclosed | 200K | API / product | Higher test-time compute allocation for maximum reliability on hard tasks. | [S063](https://developers.openai.com/api/docs/changelog) [S161](https://developers.openai.com/api/docs/models/o3-pro) |
| 2025-08-05 | **gpt-oss-20b / 120b** | 21B/3.6B; 117B/5.1B | MoE | 131,072 | Open weights (Apache-2.0) | Open-weight Apache-2.0 MoE reasoning models (20B/120B); distinct from closed GPT backbone. | [S181](https://openai.com/index/introducing-gpt-oss/) [S182](https://huggingface.co/openai/gpt-oss-120b) |
| 2025-08-07 | **GPT-5 / mini / nano** | Undisclosed | Undisclosed | 400K API | API / product | Unified general work, coding, and reasoning family (mini/nano tiers); ChatGPT routing separate. | [S183](https://openai.com/index/introducing-gpt-5/) [S184](https://developers.openai.com/api/docs/models/gpt-5) |
| 2025-09-15 | **GPT-5-Codex** | Undisclosed | Undisclosed | 400K API | Codex; API later | Specialized for long-horizon software engineering and autonomous coding agents. | [S190](https://openai.com/index/introducing-upgrades-to-codex/) [S191](https://developers.openai.com/api/docs/models/gpt-5-codex) |
| 2025-11-12 | **GPT-5.1 Instant / Thinking** | Undisclosed | Undisclosed | 400K API | Product launch; API Nov 13 | Adaptive thinking, sharper instruction following, and Instant/Thinking split. | [S208](https://openai.com/index/gpt-5-1/) [S063](https://developers.openai.com/api/docs/changelog) |
| 2025-11-19 | **GPT-5.1-Codex-Max** | Undisclosed | Undisclosed | 400K (compaction-extended) | Codex; API Dec 4 | Context compaction for multi-hour repository-scale engineering. | [S210](https://openai.com/index/gpt-5-1-codex-max/) [S063](https://developers.openai.com/api/docs/changelog) |
| 2025-12-11 | **GPT-5.2 / Pro** | Undisclosed | Undisclosed | 400K API | API / product | Upgraded knowledge work, spreadsheets, vision, and long-horizon coding. | [S063](https://developers.openai.com/api/docs/changelog) [S221](https://developers.openai.com/api/docs/models/gpt-5.2) |
| 2025-12-18 | **GPT-5.2-Codex** | Undisclosed | Undisclosed | 400K API | Codex; API Jan 14, 2026 | Repository-scale edits and extended agentic coding workflows. | [S224](https://openai.com/index/introducing-gpt-5-2-codex/) [S063](https://developers.openai.com/api/docs/changelog) |
| 2026-02-05 | **GPT-5.3-Codex** | Undisclosed | Undisclosed | 400K API | Codex; API Feb 24 | Interactive mid-run steering for coding and computer-use tasks. | [S239](https://openai.com/index/introducing-gpt-5-3-codex/) [S063](https://developers.openai.com/api/docs/changelog) |
| 2026-02-12 | **GPT-5.3-Codex-Spark** | Undisclosed | Undisclosed | 128K | Research preview | Ultra-low-latency real-time coding preview; distinct from full Codex. | [S243](https://openai.com/index/introducing-gpt-5-3-codex-spark/) |
| 2026-03-03 | **GPT-5.3 Instant** | Undisclosed | Undisclosed | 128K API | API / product | Fast everyday conversational tier; distinct from GPT-5.3-Codex. | [S063](https://developers.openai.com/api/docs/changelog) [S250](https://developers.openai.com/api/docs/models/gpt-5.3-chat-latest) |
| 2026-03-05 | **GPT-5.4 / Pro** | Undisclosed | Undisclosed | ~1M API | API / product | 1M-context professional knowledge work and native computer use. | [S063](https://developers.openai.com/api/docs/changelog) [S251](https://developers.openai.com/api/docs/models/gpt-5.4) |
| 2026-03-17 | **GPT-5.4 mini / nano** | Undisclosed | Undisclosed | 400K API | API | Low-cost mini/nano tiers for sub-agents, extraction, and classification. | [S063](https://developers.openai.com/api/docs/changelog) [S254](https://developers.openai.com/api/docs/models/gpt-5.4-mini) |
| 2026-04-23 | **GPT-5.5 / Pro** | Undisclosed | Undisclosed | ~1M API | Product; API Apr 24 | Complex professional work upgrade; product launched Apr 23, API Apr 24. | [S270](https://openai.com/index/introducing-gpt-5-5/) [S063](https://developers.openai.com/api/docs/changelog) |
| 2026-07-09 | **GPT-5.6 Sol / Terra / Luna** | Undisclosed | Undisclosed | ~1M API | Proprietary API (GA) | Tiered 1M-context API family: Sol (capability), Terra (balanced), Luna (efficiency). | [S063](https://developers.openai.com/api/docs/changelog) [S286](https://developers.openai.com/api/docs/models/gpt-5.6-sol) |
| 2026-09-03 | **GPT-6 Astra** | Undisclosed | Undisclosed | ~1M API | API / product | End-to-end frontier delivery for complex reasoning, coding, and Responses API tools. | [S063](https://developers.openai.com/api/docs/changelog) [S311](https://developers.openai.com/api/docs/models/gpt-6-astra) |
| 2026-09-22 | **GPT-6 Sol / Luna** | Undisclosed | Undisclosed | ~1M API | API | Mid-high (Sol) and ultra-low-cost (Luna) reasoning tiers with vision input. | [S063](https://developers.openai.com/api/docs/changelog) [S318](https://developers.openai.com/api/docs/models/gpt-6-sol) |
| 2026-09-29 | **GPT-6.1 Sol** | Undisclosed | Undisclosed | ~1M API | API | Lower-cost complex coding & professional work with multi-agent support. | [S063](https://developers.openai.com/api/docs/changelog) [S320](https://developers.openai.com/api/docs/models/gpt-6.1-sol) |
| 2026-10-26 | **GPT-6.1 Terra** | Undisclosed | Undisclosed | 1,050,000 total; max in 922K | API | Visual reasoning, precise computer use, and natural writing (1.05M total / 128K out). | [S063](https://developers.openai.com/api/docs/changelog) [S330](https://developers.openai.com/api/docs/models/gpt-6.1-terra) |
| 2026-10-30 | **GPT-6 Rosalind** | Undisclosed | Undisclosed | Unverified | Controlled research API | Trusted-access biological reasoning & scientific tools; not a general GPT generation. *(Note: Requires trusted-access approval; not generally available.)* | [S063](https://developers.openai.com/api/docs/changelog) |
| 2026-11-05 | **GPT-6 Cyber** | Undisclosed | Undisclosed | 1,050,000 total; max in 922K | Approved-org API | Daybreak Red approved cybersecurity defense & patch verification model. *(Note: Requires Daybreak Red approval.)* | [S063](https://developers.openai.com/api/docs/changelog) [S336](https://developers.openai.com/api/docs/models/gpt-6-cyber) |
| 2026-11-17 | **GPT-6.2 Astra** | Undisclosed | Undisclosed | 1,050,000 total; max out 128K | Proprietary API (GA) + ChatGPT Work/Codex | Frontier reasoning & coding flagship cutting output tokens drastically: AA v5 score 62.2 at $4.00/task (11.5 min); $8/$40 API ($0.40 cached). *(Note: 20% lower token rate than GPT-6 Astra and ~4x fewer output tokens than Fable 5.2 on AA suite; Ultrafast mode available at launch.)* | [S346](https://openai.com/index/introducing-gpt-6-2-astra-sol/) [S063](https://developers.openai.com/api/docs/changelog) |
| 2026-11-17 | **GPT-6.2 Sol** | Undisclosed | Undisclosed | 1,050,000 total; max out 128K | Proprietary API (GA) + ChatGPT Work/Codex | Fast cost-efficient multistep coding & agent workhorse: AA v5.0.2 score 57.3 ($1.86/task, 7.9 min/task), keeping $2/$10 API rates ($0.10 cached). *(Note: Matches prior GPT-6 Astra intelligence at roughly 15% of per-task cost.)* | [S346](https://openai.com/index/introducing-gpt-6-2-astra-sol/) [S063](https://developers.openai.com/api/docs/changelog) |
| 2026-11-24 | **GPT-6.2 Astra / Sol Healthcare** | Undisclosed | Undisclosed | 1,050,000 total | Specialized healthcare API endpoints | Healthcare-specialized endpoints for GPT-6.2 Astra/Sol and GPT-6 Astra / 6.1 Sol in the OpenAI API. *(Note: Domain-specific API deployment tier; not a new general foundation generation.)* | [S063](https://developers.openai.com/api/docs/changelog) |
| 2026-12-11 | **GPT-6.3 Astra** | Undisclosed | Undisclosed | 1,050,000 total (922K in / 128K max out) | Proprietary API (GA, $8/$40) + ChatGPT / Codex | Flagship upgrade adding native audio & video understanding and 24-hour Persistent mode; AA v5.0.2 score 64.0 at $6.13/task (12.5 min), replacing GPT-6.2 Astra at the same $8/$40 rate. *(Note: May 18, 2026 knowledge cutoff; >272K input triggers $16/$60 long-context tier; supports Fast mode (no Ultrafast). Persistent mode lifts open math research 67.3% → 78.5%.)* | [S356](https://openai.com/index/introducing-gpt-6-3-astra/) [S357](https://developers.openai.com/api/docs/models/gpt-6.3-astra) [S063](https://developers.openai.com/api/docs/changelog) [S358](https://artificialanalysis.ai/models/gpt-6-3-astra) |

### Anthropic — `Claude · Fable · Mythos` (30 milestones)

- **Thesis:** Long-horizon software engineering, Constitutional AI, adaptive thinking, and dual-safeguard frontier tiers (Fable / Mythos).
- **Best evaluated for:** Hardest multi-hour software refactors, formal verification, and high-stakes research (Fable 5.2); Opus 5.5 for daily flagship work.
- **Key caution:** Parameters and architecture are undisclosed. Default Fallback endpoints can route across models; Mythos 5.2 requires institutional vetting.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023-03-14 | **Claude / Claude Instant** | Undisclosed | Undisclosed | 9K initial; later 100K | API / partners | Constitutional AI conversational assistant (initial 9K, later 100K). | [S013](https://www.anthropic.com/news/introducing-claude) |
| 2023-05-11 | **Claude 100K Context Window Update** | Undisclosed | Undisclosed | 100K | Proprietary API update | Landmark 100K-token context expansion for long-document analysis. | [S017](https://www.anthropic.com/news/100k-context-windows) |
| 2023-07-11 | **Claude 2** | Undisclosed | Undisclosed | 100K | API / product | Upgraded coding, reasoning, and safety over 100K context. | [S020](https://www.anthropic.com/news/claude-2) |
| 2023-08-09 | **Claude Instant 1.2** | Undisclosed | Undisclosed | 100K | API | Lightweight low-latency instruction tier. | [S024](https://www.anthropic.com/news/releasing-claude-instant-1-2) |
| 2023-11-21 | **Claude 2.1** | Undisclosed | Undisclosed | 200K | API / product | 200K context window, reduced hallucination, and tool-use beta. | [S037](https://www.anthropic.com/news/claude-2-1) |
| 2024-03-04 | **Claude 3 Opus / Sonnet** | Undisclosed | Undisclosed | 200K | API / product | Three-tier multimodal family (Opus/Sonnet; Haiku followed Mar 13). | [S056](https://www.anthropic.com/news/claude-3-family) |
| 2024-03-13 | **Claude 3 Haiku** | Undisclosed | Undisclosed | 200K | API | Fast, cost-efficient multimodal tier. | [S057](https://www.anthropic.com/news/claude-3-haiku) |
| 2024-06-21 | **Claude 3.5 Sonnet** | Undisclosed | Undisclosed | 200K | API / product | Breakthrough coding, vision, and Artifacts interactive workflow. *(Note: Official announcement displays Jun 21; widely reported Jun 20 across timezones.)* | [S079](https://www.anthropic.com/news/claude-3-5-sonnet) |
| 2024-10-22 | **Claude 3.5 Sonnet Update / Haiku Announced** | Undisclosed | Undisclosed | 200K | Sonnet API; Haiku announced | Upgraded 3.5 Sonnet with computer use beta; 3.5 Haiku announced (API Nov 4). | [S098](https://www.anthropic.com/news/3-5-models-and-computer-use) |
| 2024-11-04 | **Claude 3.5 Haiku Available** | Undisclosed | Undisclosed | 200K | API | Low-cost coding and tool-use API tier. *(Note: API availability date (distinct from Oct 22 announcement).)* | [S099](https://www.anthropic.com/system-cards) [S100](https://platform.claude.com/docs/en/models/overview) |
| 2025-02-24 | **Claude 3.7 Sonnet** | Undisclosed | Undisclosed | 200K | API / product | Hybrid reasoning model uniting instant replies and extended thinking. | [S127](https://www.anthropic.com/news/claude-3-7-sonnet) |
| 2025-05-22 | **Claude Opus 4 / Sonnet 4** | Undisclosed | Undisclosed | 200K | API / product | Long-horizon coding and interleaved thinking with tool calls. | [S155](https://www.anthropic.com/news/claude-4) |
| 2025-08-05 | **Claude Opus 4.1** | Undisclosed | Undisclosed | 200K | API / product | Iterative software engineering and agent reliability upgrade. | [S180](https://www.anthropic.com/news/claude-opus-4-1) |
| 2025-09-29 | **Claude Sonnet 4.5** | Undisclosed | Undisclosed | 200K; 1M conditional/beta | API / product | Extended autonomous coding and computer use (1M beta). | [S199](https://www.anthropic.com/news/claude-sonnet-4-5) |
| 2025-10-15 | **Claude Haiku 4.5** | Undisclosed | Undisclosed | 200K | API / product | High-speed sub-agent and real-time serving tier. | [S203](https://www.anthropic.com/news/claude-haiku-4-5) |
| 2025-11-24 | **Claude Opus 4.5** | Undisclosed | Undisclosed | 200K | API / product | Stronger software engineering with configurable reasoning effort. | [S212](https://www.anthropic.com/news/claude-opus-4-5) |
| 2026-02-05 | **Claude Opus 4.6** | Undisclosed | Undisclosed | 200K; 1M beta launch | API / product | Long-horizon planning, code review, and adaptive thinking. | [S238](https://www.anthropic.com/news/claude-opus-4-6) |
| 2026-02-17 | **Claude Sonnet 4.6** | Undisclosed | Undisclosed | 1M beta launch | API / product | Computer use, 1M beta context, and coding efficiency upgrade. | [S246](https://www.anthropic.com/news/claude-sonnet-4-6) |
| 2026-04 (mo) | **Claude Mythos Preview** | Undisclosed | Undisclosed | Unverified | Restricted preview | Restricted-access frontier capability preview (system-card month only). *(Note: Month-level from system card; exact public date unconfirmed.)* | [S099](https://www.anthropic.com/system-cards) |
| 2026-04-16 | **Claude Opus 4.7** | Undisclosed | Undisclosed | 1M | API / product | Complex engineering tasks and high-resolution visual understanding. | [S267](https://www.anthropic.com/news/claude-opus-4-7) |
| 2026-05-28 | **Claude Opus 4.8** | Undisclosed | Undisclosed | 1M | API / product | Long-horizon coding, knowledge work, and efficiency upgrade. | [S275](https://www.anthropic.com/news/claude-opus-4-8) |
| 2026-06-09 | **Claude Fable 5 / Mythos 5** | Undisclosed | Undisclosed | 1M (Mythos access restricted) | Public (Fable) / restricted (Mythos) | Dual-safeguard frontier pair (public Fable / restricted Mythos); paused Jun 12, restored later. | [S278](https://www.anthropic.com/news/redeploying-fable-5) [S099](https://www.anthropic.com/system-cards) |
| 2026-06-30 | **Claude Sonnet 5** | Undisclosed | Undisclosed | 1M | API / product | Improved agentic reasoning and coding cost efficiency at 1M context. | [S283](https://www.anthropic.com/news/claude-sonnet-5) |
| 2026-07-01 | **Claude Fable 5 Global Access Restored** | Undisclosed | Undisclosed | 1M | Access restored (not new weights) | Global access restoration event for Fable 5 (not a new weight generation). | [S278](https://www.anthropic.com/news/redeploying-fable-5) |
| 2026-07-24 | **Claude Opus 5** | Undisclosed | Undisclosed | 1M | API / product | Stronger self-verification and end-to-end delivery for coding & knowledge work. | [S290](https://www.anthropic.com/news/claude-opus-5) |
| 2026-09 (mo) | **Claude Fable 5.1 / Mythos 5.1** | Undisclosed | Undisclosed | 1M (Mythos access restricted) | Public (Fable) / restricted (Mythos) | Hard reasoning and long-horizon work across Fable/Mythos safeguard tiers. *(Note: Month-level from system card.)* | [S099](https://www.anthropic.com/system-cards) [S100](https://platform.claude.com/docs/en/models/overview) |
| 2026-09-22 | **Claude Opus 5.5** | Undisclosed | Undisclosed | 1M | API / product | Token-efficient long-horizon engineering; Anthropic recommended everyday flagship. | [S314](https://www.anthropic.com/news/claude-opus-5-5) [S100](https://platform.claude.com/docs/en/models/overview) |
| 2026-09-28 | **Claude Sonnet 5.5** | Undisclosed | Undisclosed | 1M | API / product | Faster collaborative coding with lower per-task token spend. | [S319](https://www.anthropic.com/news/claude-sonnet-5-5) [S100](https://platform.claude.com/docs/en/models/overview) |
| 2026-10-07 | **Claude Haiku 5.5** | Undisclosed | Undisclosed | 1M | API / product | High-frequency classification, extraction, compaction, and sub-agent tier. | [S322](https://www.anthropic.com/news/claude-haiku-5-5) [S100](https://platform.claude.com/docs/en/models/overview) |
| 2026-11-09 | **Claude Fable 5.2 / Mythos 5.2** | Undisclosed | Undisclosed | 1M; max out 128K | Fable GA; Mythos vetted orgs | Same frontier base across Fable (public, $8/$40, $0.20 cached) & Mythos (vetted orgs); #1 AA v5.0.2 (64.8). | [S337](https://www.anthropic.com/claude-fable-and-mythos-5-2) [S100](https://platform.claude.com/docs/en/models/overview) |

### Google — `PaLM · Gemini · Gemma` (33 milestones)

- **Thesis:** Native omni-modality, unified 1M-token windows, rapid execution tiers (Carbon / Neon / Hydrogen / Live), and Apache-2.0 Gemma 4.
- **Best evaluated for:** Dense multimodal files (PDFs, video, audio), real-time voice agents (Live), and Pareto-efficient coding (Neon / Hydrogen).
- **Key caution:** Gemini 4 uses a unified 1,048,576 input+output token window—long outputs consume the same budget. Gemma 4 switched to Apache-2.0 (unlike earlier Gemma licenses).

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2022-04-04 | **PaLM** | 8B / 62B / 540B; all active | Dense | 2,048 | Paper / research | 540B Pathways dense foundation; direct precursor to Google Gemini. | [S006](https://arxiv.org/abs/2204.02311) |
| 2023-05-10 | **PaLM 2** | Undisclosed | Undisclosed | Varies by product (unverified) | Product / API | Multilingual, coding, and reasoning upgrade powering early Google AI products. | [S016](https://blog.google/technology/ai/google-palm-2-ai-large-language-model/) |
| 2023-12-06 | **Gemini 1.0 Pro / Nano / Ultra Announced** | Nano 1.8B/3.25B; others Undisclosed | Partially disclosed | Pro ~32K | Product / API staged | Natively multimodal foundation across Nano/Pro/Ultra tiers (staged availability). | [S039](https://blog.google/technology/ai/google-gemini-ai/) [S040](https://arxiv.org/abs/2312.11805) |
| 2024-02-08 | **Gemini 1.0 Ultra Available** | Undisclosed | Undisclosed | ~32K (product tier) | Gemini Advanced | Consumer rollout of Gemini 1.0 Ultra via Gemini Advanced. | [S050](https://blog.google/products/gemini/bard-gemini-advanced-app/) |
| 2024-02-15 | **Gemini 1.5 Pro** | Undisclosed | MoE | 1M Preview; later 2M | Preview | Sparse MoE architecture introducing 1M (later 2M) long-context multimodal reasoning. | [S051](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/) [S052](https://arxiv.org/abs/2403.05530) |
| 2024-02-21 | **Gemma** | 2B / 7B; all active | Dense | 8K | Open weights (Gemma license) | Lightweight open-weight family (2B/7B) separate from closed Gemini. | [S053](https://blog.google/technology/developers/gemma-open-models/) [S054](https://huggingface.co/google/gemma-7b-it) |
| 2024-05-14 | **Gemini 1.5 Flash / Pro 2M Announced** | Undisclosed | Undisclosed | Flash 1M; Pro 2M waitlist preview | Proprietary API (preview) | High-throughput, low-latency 1M-context multimodal API tier. | [S072](https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/) [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2024-06-27 | **Gemma 2** | 9B / 27B; later 2B | Dense | 8K | Open weights (Gemma license) | Knowledge distillation with alternating local/global attention (2B/9B/27B). | [S080](https://blog.google/technology/developers/google-gemma-2/) [S081](https://huggingface.co/google/gemma-2-27b-it) |
| 2024-09-24 | **Gemini 1.5 Pro/Flash 002** | Undisclosed | Pro: MoE; Flash: undisclosed | Pro 2M; Flash 1M | Proprietary API update | Production snapshots improving cost efficiency and quality. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2024-12-11 | **Gemini 2.0 Flash Experimental** | Undisclosed | Undisclosed | 1M | Experimental preview | Agent-oriented multimodal preview with native tool use. | [S111](https://blog.google/technology/google-deepmind/google-gemini-ai-update-december-2024/) [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2025-02-05 | **Gemini 2.0 Flash / Flash-Lite Preview** | Undisclosed | Undisclosed | 1M | Flash GA; Lite preview | GA 2.0 Flash plus low-cost Flash-Lite preview. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2025-03-12 | **Gemma 3** | 1B / 4B / 12B / 27B | Dense | 1B: 32K; 4B+: 128K | Open weights (Gemma license) | Single-GPU multimodal & multilingual open family (1B text; 4B/12B/27B vision). | [S133](https://blog.google/technology/developers/gemma-3/) [S134](https://huggingface.co/google/gemma-3-27b-it) |
| 2025-03-25 | **Gemini 2.5 Pro Experimental** | Undisclosed | MoE | 1M | Experimental preview | Thinking MoE model pushing math, coding, and 1M-context reasoning. | [S138](https://blog.google/technology/google-deepmind/gemini-model-thinking-updates-march-2025/) [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2025-04-17 | **Gemini 2.5 Flash Preview** | Undisclosed | Undisclosed | 1M | Proprietary API (preview) | Configurable thinking budget balancing latency and reasoning depth. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2025-05-20 | **Gemma 3n E2B / E4B** | effective active~2B/4B; total~5B/8B | Dense / selective activation | 32K | Preview; weights Jun 26 | On-device multimodal architecture with selective parameter activation (E2B/E4B). | [S073](https://aistudio.google.com/docs/changelog?hl=en) [S152](https://huggingface.co/google/gemma-3n-E4B-it) |
| 2025-06-17 | **Gemini 2.5 Pro / Flash GA** | Undisclosed | Pro: MoE; Flash: undisclosed | 1M | API GA | Stable production endpoints for 2.5 Pro and Flash. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2025-07-22 | **Gemini 2.5 Flash-Lite** | Undisclosed | Undisclosed | 1M | API GA | High-throughput, ultra-low-cost batch and classification tier. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2025-08-01 | **Gemini 2.5 Deep Think** | Undisclosed | Undisclosed | Varies by product (unverified) | Ultra subscription | Multi-path parallel thinking research capability in Gemini Ultra. | [S179](https://blog.google/products/gemini/gemini-2-5-deep-think/) |
| 2025-11-18 | **Gemini 3 Pro Preview** | Undisclosed | Undisclosed | 1M | API / product preview | Multimodal reasoning and agentic workflow upgrade. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2025-12-17 | **Gemini 3 Flash Preview** | Undisclosed | Undisclosed | 1M | API / product preview | Higher-capability low-latency workhorse preview. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2026-02-19 | **Gemini 3.1 Pro Preview** | Undisclosed | Undisclosed | 1M | Proprietary API (preview) | Upgraded scientific reasoning and complex engineering preview. | [S073](https://aistudio.google.com/docs/changelog?hl=en) [S247](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/) |
| 2026-03-03 | **Gemini 3.1 Flash-Lite Preview** | Undisclosed | Undisclosed | 1M | Preview; GA May 7 | Low-cost multimodal batch processing tier (GA May 7). | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2026-04-02 | **Gemma 4** | 31B Dense; 26B/A4B; Edge E2B/E4B | Dense + MoE family | Small: 128K; Medium: 256K | Open weights (Apache-2.0) | First Gemma generation adding sparse MoE (26B/A4B) alongside 31B Dense under Apache-2.0. | [S073](https://aistudio.google.com/docs/changelog?hl=en) [S262](https://huggingface.co/google/gemma-4-31B-it) |
| 2026-05-19 | **Gemini 3.5 Flash** | Undisclosed | Undisclosed | ~1M | API GA | Long-horizon agentic coding workhorse (API GA). | [S073](https://aistudio.google.com/docs/changelog?hl=en) [S271](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/) |
| 2026-07-21 | **Gemini 3.6 Flash / 3.5 Flash-Lite** | Undisclosed | Undisclosed | ~1M | API GA | Improved token efficiency and sub-agent Flash-Lite update. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2026-08-13 | **Gemini 3.7 Flash** | Undisclosed | Undisclosed | ~1M | API GA | Agentic coding upgrade (later superseded by 3.8 Flash). | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2026-09-02 | **Gemini 3.8 Flash** | Undisclosed | Undisclosed | ~1M | API GA | Enterprise workflow and long-horizon engineering workhorse. | [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2026-10-13 | **Gemini 4 Argon** | Undisclosed | Undisclosed | 1,048,576 unified in+out | API GA | Unified 1M input+output window for complex code, science, and math. | [S073](https://aistudio.google.com/docs/changelog?hl=en) [S324](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon?hl=en) |
| 2026-10-28 | **Gemini 4 Carbon Announcement / Gated Access** | Undisclosed | Undisclosed | 1M-class (GA specs separate) | Announcement; Fairwind gated | Initial announcement and Fairwind security-defense gated rollout. | [S331](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/) |
| 2026-11-10 | **Gemini 4 Carbon GA** | Undisclosed | Undisclosed | 1,048,576 unified in+out | API GA | GA frontier multimodal flagship (AA v5.0.1 score 60.1, unified 1M in+out window). *(Note: Long decode allows longer output within the same unified 1M budget.)* | [S073](https://aistudio.google.com/docs/changelog?hl=en) [S339](https://aistudio.google.com/docs/models/gemini-4-carbon) |
| 2026-11-12 | **Gemini 4 Hydrogen** | Undisclosed | Undisclosed | 1,048,576 unified in+out | API GA | Fast everyday coding & agent model ($1.50/$7.50, $0.075 cached) introducing xhigh thinking. | [S073](https://aistudio.google.com/docs/changelog?hl=en) [S340](https://aistudio.google.com/docs/models/gemini-4-hydrogen) |
| 2026-11-18 | **Gemini 4 Neon** | Undisclosed | Undisclosed | 1,048,576 unified in+out | Proprietary API (GA) + AI Studio / Antigravity | Balanced frontier speed/depth flagship: AA v5.0.2 score 61.5 at xhigh ($6.44/task, 13.9 min); $3/$15 API ($0.15 cached, 95% discount). *(Note: Outscores Carbon while targeting ~3x faster execution; long outputs share the unified 1M window.)* | [S347](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) [S348](https://deepmind.google/models/model-cards/gemini-4-neon/) [S073](https://aistudio.google.com/docs/changelog?hl=en) |
| 2026-12-02 | **Gemini 4 Live** | Undisclosed | Undisclosed (Real-time Audio/Multimodal) | Gemini Live API streaming session | Proprietary Live API (GA) | Unifies low-latency real-time dialogue (>3× faster Time to First Audio vs 3.8 Live) with configurable background thinking (LOW/MEDIUM/HIGH) and async tool use. *(Note: Specialized real-time Live API model; Gemini 4 Argon scheduled for AI Studio sunset Dec 15, 2026.)* | [S073](https://aistudio.google.com/docs/changelog?hl=en) |

### Meta — `Llama · Muse` (17 milestones)

- **Thesis:** Llama catalyzed the global open-weight ecosystem; Muse Superintelligence Labs charts a new natively multimodal & personal-agent path.
- **Best evaluated for:** Self-hosted open deployments (Llama / Glimmer / Spark Open) and high-volume planner/executor agent loops (Wonder + Ember).
- **Key caution:** Muse is NOT Llama 5 and uses a distinct Muse Model License (except Apache-2.0 Glimmer). Scout’s 10M context does not apply to Maverick.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023-02-24 | **LLaMA** | 7B / 13B / 33B / 65B; all active | Dense | 2K | Research-license weights | Open research baseline proving data quality + smaller models rival larger dense LLMs. | [S011](https://arxiv.org/abs/2302.13971) [S012](https://github.com/meta-llama/llama-models) |
| 2023-07-18 | **Llama 2 / Chat** | 7B / 13B / 70B; all active | Dense | 4K | Open weights (custom license) | Commercial-friendly open-weight chat ecosystem (7B/13B/70B). | [S021](https://about.fb.com/news/2023/07/llama-2/) [S022](https://huggingface.co/meta-llama/Llama-2-70b-chat-hf) |
| 2023-08-24 | **Code Llama** | 7B / 13B / 34B; later 70B | Dense | 16K trained; extensible at inference | Open weights (custom license) | Specialized open code completion, fill-in-the-middle (FIM), and Python models. | [S025](https://arxiv.org/abs/2308.12950) [S026](https://huggingface.co/codellama/CodeLlama-34b-Instruct-hf) |
| 2024-04-18 | **Llama 3** | 8B / 70B; all active | Dense | 8K | Open weights (custom license) | Major data and post-training leap (8B/70B, 8K context). | [S067](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/) [S068](https://huggingface.co/meta-llama/Meta-Llama-3-70B-Instruct) |
| 2024-07-23 | **Llama 3.1** | 8B / 70B / 405B; all active | Dense | 128K | Open weights (custom license) | 405B dense flagship, 128K context, multilingual and synthetic-data ecosystem. | [S083](https://about.fb.com/news/2024/07/open-source-ai-is-the-path-forward/) [S084](https://huggingface.co/meta-llama/Llama-3.1-405B-Instruct) |
| 2024-09-25 | **Llama 3.2** | Text 1B/3B; Vision 11B/90B | Dense | 128K | Open weights (custom license) | Simultaneous expansion to edge text (1B/3B) and vision (11B/90B) models. | [S012](https://github.com/meta-llama/llama-models) [S096](https://huggingface.co/meta-llama/Llama-3.2-90B-Vision-Instruct) |
| 2024-12-06 | **Llama 3.3 70B** | 70B / 70B | Dense | 128K | Open weights (custom license) | Post-training efficiency upgrade matching 405B-class quality in 70B. | [S110](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) [S012](https://github.com/meta-llama/llama-models) |
| 2025-04-05 | **Llama 4 Maverick** | 400B / 17B | MoE | 1M | Open weights (custom license) | 128-expert multimodal MoE (400B/17B) with 1M context. | [S141](https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct) [S012](https://github.com/meta-llama/llama-models) |
| 2025-04-05 | **Llama 4 Scout** | 109B / 17B | MoE | 10M | Open weights (custom license) | First Llama MoE (109B/17B, 16 experts), native multimodal, 10M context. | [S142](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct) [S012](https://github.com/meta-llama/llama-models) |
| 2026-04-08 | **Muse Spark** | Undisclosed | Undisclosed | Unverified | Product / gated API | New Meta Superintelligence Labs natively multimodal personal intelligence line. | [S266](https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/) |
| 2026-07-09 | **Muse Spark 1.1** | Undisclosed | Undisclosed | Unverified | Product/Meta Model Proprietary API (preview) | Natively multimodal reasoning, coding, computer use, and Meta Model API preview. *(Note: Verified via official announcement rather than evaluation report.)* | [S285](https://research.meta.ai/blog/introducing-muse-spark-meta-model-api) |
| 2026-08-05 | **Muse Spark 1.2 / Muse Code beta** | Undisclosed | Undisclosed | Unverified | API / code product | Long-horizon engineering and persistent async sub-agents (Muse Code beta). *(Note: Historical record backfilled from official Meta Research post.)* | [S299](https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2) |
| 2026-08-10 | **Muse Glimmer** | 30B; activeUnverified | Unverified | Unverified | Open weights (Apache-2.0) | 30B Apache-2.0 open-weight local agentic model via teacher distillation. *(Note: Historical record backfilled from official Meta Research post.)* | [S300](https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model) |
| 2026-09-02 | **Muse Spark 1.3** | Undisclosed | Undisclosed | Unverified | Meta Model API / Muse Code | Higher long-horizon reliability trained across diverse agent harnesses. *(Note: Historical record backfilled from official Meta Research post.)* | [S310](https://research.meta.ai/blog/introducing-muse-spark-1-3) |
| 2026-10-12 | **Muse Wonder / Wonder Full** | Undisclosed | Undisclosed | ~1M (varies by endpoint) | API / subscription product | Flagship API tier with Active Memory, Active Focus, and professional agents (AA 50). | [S323](https://about.fb.com/news/2026/10/introducing-muse-wonder-models/) [S126](https://artificialanalysis.ai/leaderboards/models) |
| 2026-10-15 | **Muse Spark Open** | 816B / 42B | Multimodal MoE | 1M | Open weights (Muse Model License) | 816B/42B natively multimodal MoE open weights under Muse Model License (1M ctx). *(Note: Muse Model License (custom commercial terms, not Llama or Apache-2.0).)* | [S325](https://research.meta.ai/blog/muse-spark-open) |
| 2026-11-09 | **Muse Ember** | Undisclosed | Undisclosed | 1M; max out 512K | Meta Model API | High-frequency agent execution tier ($0.10/$0.50, 1M ctx, 512K out) trained with Wonder Full. | [S338](https://research.meta.ai/blog/muse-ember) |

### DeepSeek — `V-series · R1 · Coder` (24 milestones)

- **Thesis:** Systems-first MIT open-weight engineering: fine-grained MoE, MLA, GRPO, CSA2 (890 B/tok KV), Engram memory, asymmetric CED (8B/16B), and parallel-tool CUA agents.
- **Best evaluated for:** MIT self-hosting, parallel-tool coding & desktop CUA agents (V4.1-Flash-1214), and ultra-low-KV (2.3 GB @ 1M) inference systems.
- **Key caution:** V4.1-Flash activates 8B in prefill and 16B in decode; 552B backbone excludes 196B Engram + ~15B ViT/DSpark (763B stored, 510 GB on disk). Independent AA v5.0.2 run for 1214 is still pending.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023-11-02 | **DeepSeek-Coder** | 1.3B / 6.7B / 33B | Dense | 16K | Open weights (custom license) | Open code pretraining baseline with fill-in-the-middle support (1.3B–33B). | [S033](https://github.com/deepseek-ai/DeepSeek-Coder) |
| 2023-11-29 | **DeepSeek LLM** | 7B / 67B | Dense | 4K | Open weights (custom license) | Dense 7B/67B general language baseline. | [S038](https://github.com/deepseek-ai/DeepSeek-LLM) |
| 2024-01-11 | **DeepSeekMoE** | 16B / 2.8B | MoE | 4K | Open weights | Fine-grained expert segmentation and shared-expert isolation (16B/2.8B). | [S045](https://github.com/deepseek-ai/DeepSeek-MoE) [S046](https://arxiv.org/abs/2401.06066) |
| 2024-02-05 | **DeepSeekMath** | 7B / 7B | Dense | 4K | Open weights | Mathematical RL foundation introducing GRPO (Group Relative Policy Optimization). | [S048](https://github.com/deepseek-ai/DeepSeek-Math) [S049](https://arxiv.org/abs/2402.03300) |
| 2024-05-06 | **DeepSeek-V2 / Lite** | 236B/21B; Lite 16B/2.4B | MoE | 128K; Lite 32K | Open weights | Introduced Multi-head Latent Attention (MLA) drastically slashing KV cache (236B/21B). | [S069](https://github.com/deepseek-ai/DeepSeek-V2) [S070](https://huggingface.co/deepseek-ai/DeepSeek-V2-Chat) |
| 2024-06-17 | **DeepSeek-Coder-V2 / Lite** | 236B/21B; 16B/2.4B | MoE | 128K | Open weights | Continued code pretraining on V2 MoE+MLA architecture (128K). | [S078](https://github.com/deepseek-ai/DeepSeek-Coder-V2) |
| 2024-09-05 | **DeepSeek-V2.5** | 236B / 21B | MoE | 128K | Open weights | Merged general chat and coding capabilities into one checkpoint. | [S092](https://huggingface.co/deepseek-ai/DeepSeek-V2.5) [S093](https://api-docs.deepseek.com/updates/) |
| 2024-11-20 | **DeepSeek-R1-Lite-Preview** | Undisclosed | Undisclosed | Unverified | Chat product preview | Early web preview of RL reasoning prior to open R1 weights. | [S093](https://api-docs.deepseek.com/updates/) |
| 2024-12-26 | **DeepSeek-V3** | 671B / 37B | MoE | 128K | Open weights (original license) | 671B/37B MoE with FP8 mixed-precision training, aux-loss-free balancing, and MTP. | [S112](https://github.com/deepseek-ai/DeepSeek-V3) [S113](https://huggingface.co/deepseek-ai/DeepSeek-V3) |
| 2025-01-20 | **DeepSeek-R1 / R1-Zero** | 671B / 37B | MoE | 128K | Open weights (MIT) | MIT-licensed open reasoning landmark; R1-Zero showed pure-RL reasoning emergence. | [S116](https://github.com/deepseek-ai/DeepSeek-R1) [S117](https://huggingface.co/deepseek-ai/DeepSeek-R1) |
| 2025-01-20 | **R1-Distill Qwen / Llama** | 1.5B / 7B / 8B / 14B / 32B / 70B | Dense | 128K config; varies by base | Open weights (inherits base license) | Dense Qwen/Llama checkpoints distilled from R1 reasoning traces (1.5B–70B). | [S116](https://github.com/deepseek-ai/DeepSeek-R1) |
| 2025-03-24 | **DeepSeek-V3-0324** | 671B / 37B | MoE | 128K | Open weights (MIT) | Post-training upgrade for coding, reasoning, and function calling. | [S137](https://huggingface.co/deepseek-ai/DeepSeek-V3-0324) [S093](https://api-docs.deepseek.com/updates/) |
| 2025-05-28 | **DeepSeek-R1-0528** | 671B / 37B | MoE | 128K | Open weights (MIT) | Deeper reasoning, better tool use, and structured outputs. | [S156](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528) [S093](https://api-docs.deepseek.com/updates/) |
| 2025-08-21 | **DeepSeek-V3.1** | 671B / 37B | MoE | 128K | Open weights (MIT) | Hybrid thinking/non-thinking toggle in one checkpoint with stronger agent skills. | [S186](https://huggingface.co/deepseek-ai/DeepSeek-V3.1) [S093](https://api-docs.deepseek.com/updates/) |
| 2025-09-22 | **DeepSeek-V3.1-Terminus** | 671B / 37B | MoE | 128K | Open weights (MIT) | Improved stability, language consistency, and tool execution. | [S193](https://huggingface.co/deepseek-ai/DeepSeek-V3.1-Terminus) [S093](https://api-docs.deepseek.com/updates/) |
| 2025-09-29 | **DeepSeek-V3.2-Exp** | 671B / 37B | MoE | 128K | Experimental open weights (MIT) | Experimental validation of DeepSeek Sparse Attention (DSA) for long context. | [S200](https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Exp) [S093](https://api-docs.deepseek.com/updates/) |
| 2025-12-01 | **DeepSeek-V3.2 / Speciale** | 671B / 37B | MoE | 128K | Open weights (MIT) | Unified reasoning and tools; Speciale variant targets higher reasoning budgets. | [S213](https://huggingface.co/deepseek-ai/DeepSeek-V3.2) [S214](https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Speciale) [S093](https://api-docs.deepseek.com/updates/) |
| 2026-04 (mo) | **DeepSeek-V4 Flash / Pro Preview** | Flash 284B/13B; Pro 1.6T/49B | MoE | 1M | Preview/Open weights (MIT) | CSA/HCA compressed attention, mHC residuals, and Muon across Flash (284B/13B) & Pro (1.6T/49B). *(Note: Month-level; Hugging Face repo creation date is not used as launch date.)* | [S256](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro) [S093](https://api-docs.deepseek.com/updates/) |
| 2026-07-31 | **DeepSeek-V4-Flash-0731** | 284B / 13B | MoE | 1M | Open weights (MIT) | Post-training refresh for V4-Flash (284B/13B, 1M ctx). | [S291](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731) [S093](https://api-docs.deepseek.com/updates/) |
| 2026-08-13 | **DeepSeek-V4-Pro-0813** | 1.6T / 49B | MoE | 1M | Open weights (MIT) | Upgraded long-horizon software engineering and tool workflows on 1.6T Pro. | [S302](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813) [S093](https://api-docs.deepseek.com/updates/) |
| 2026-08-31 | **DeepSeek-V4-Flash-Vision-Exp** | 284B languageBackbone / 13B | MoE | 1M | Vision experimental open weights | Experimental vision-understanding branch built on V4-Flash. | [S307](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp) [S093](https://api-docs.deepseek.com/updates/) |
| 2026-09-10 | **DeepSeek-V4.1-Flash** | Backbone 552B; Prefill 8B / Decode 16B | MoE + CED | 1M | Open weights (MIT) | 552B MoE with asymmetric CED (8B prefill / 16B decode), CSA2, FP4 KV, Engram, and native vision. | [S312](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash) [S093](https://api-docs.deepseek.com/updates/) |
| 2026-10-17 | **DeepSeek-V4.1-Flash-1017** | Backbone 552B; Prefill 8B / Decode 16B | MoE + CED | 1M | Open weights (MIT) | Cost-optimized post-training refresh: AA v5.0.2 score 33.0 at $0.60/task & 13.0 min. | [S326](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017) [S093](https://api-docs.deepseek.com/updates/) |
| 2026-12-14 | **DeepSeek-V4.1-Flash-1214** | Backbone 552B (+196B Engram + ViT/DSpark = 763B stored); Prefill 8B / Decode 16B | MoE + CED + CSA2 + Engram + DSpark | 1,048,576; max out 384K | Open weights (MIT) + API ($0.15/$0.60 off-peak, $0.30/$1.20 peak) | Major post-training refresh jointly trained on NVIDIA GPUs + Huawei Ascend 950DT: parallel tool calling cuts DeepSWE wall-clock time 70%, Terminal-Bench 4.1 61.1 (+21.9), TB Science 46.5 (+35.2), SWE-sweep 13.1, OSWorld V2.1 83.3*, THU-ResearchMath 65.7, and 3.57× Ascend 950DT kernel speedup. *(Note: Same V4.1 config.json; re-sharded 32 ViT blocks across shards 3–34; upgraded encoding.py anti-injection & 8 grounding tokens + chat_template multimodal tool_result. AA v5.0.2 independent run pending as of Dec 15.)* | [S359](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) [S360](https://github.com/deepseek-ai/deepseek-recipe) [S093](https://api-docs.deepseek.com/updates/) |

### Qwen (Alibaba) — `Qwen · QwQ · Coder · VL/Omni` (37 milestones)

- **Thesis:** Full-spectrum size coverage (0.5B to 2.4T), multilingual & multimodal breadth, Gated DeltaNet hybrid attention, and parametric n-gram embeddings.
- **Best evaluated for:** Multilingual & Chinese enterprise workloads, Apache-2.0 local deployment (Qwen4-35B-A3B / Qwen3.8), and 1M multimodal cloud tasks (Qwen4-Max).
- **Key caution:** Qwen4-Max remains proprietary API only; Qwen4-35B-A3B is Apache-2.0 open-weight, but its 20B PLE n-gram + 2B MTP bring total stored weights to 56.8B (plan VRAM accordingly).

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023-08-03 | **Qwen-7B / Qwen-7B-Chat** | 7B / 7B | Dense | 8K | Open weights (early custom license) | First open-weight Qwen language checkpoints (7B Dense). | [S023](https://github.com/QwenLM/Qwen) |
| 2023-08-24 | **Qwen-VL / VL-Chat** | ~9.6B total; 7B language | Multimodal Dense | 8K | Open weights | Open multimodal model for VQA, grounding, and OCR. | [S027](https://github.com/QwenLM/Qwen-VL) |
| 2023-09-25 | **Qwen-14B** | 14B / 14B | Dense | 8K | Open weights | Mid-size dense expansion of the Qwen 1.0 series. | [S023](https://github.com/QwenLM/Qwen) |
| 2023-11-30 | **Qwen-1.8B / 72B** | 1.8B / 72B | Dense | 32K | Open weights | Edge-to-large expansion (1.8B and 72B, 32K context). | [S023](https://github.com/QwenLM/Qwen) |
| 2024-02-04 | **Qwen1.5** | 0.5B–72B; later 110B | Dense | 32K | Open weights (varies by size) | Broad 0.5B–110B dense family upgrading multilingual and instruction quality. | [S047](https://qwenlm.github.io/blog/qwen1.5/) |
| 2024-03-28 | **Qwen1.5-MoE-A2.7B** | 14.3B / 2.7B | MoE | 32K | Open weights (Apache-2.0) | First sparse MoE in the Qwen line (14.3B/2.7B, Apache-2.0). | [S059](https://qwenlm.github.io/blog/qwen-moe/) [S060](https://huggingface.co/Qwen/Qwen1.5-MoE-A2.7B-Chat) |
| 2024-06-07 | **Qwen2** | Dense 0.5/1.5/7/72B; MoE 57B/A14B | Dense + MoE family | Up to 128K (varies by size) | Open weights (varies by size) | Dense (0.5B–72B) + MoE (57B/A14B) family expanding context up to 128K. | [S077](https://qwenlm.github.io/blog/qwen2/) |
| 2024-08-29 | **Qwen2-VL** | 2B / 7B / 72B | Multimodal Dense | 32K | Open weights (varies by size) | Naive dynamic resolution vision-language models with video understanding. | [S088](https://qwenlm.github.io/blog/qwen2-vl/) |
| 2024-09-19 | **Qwen2.5 / Coder / Math** | General 0.5B–72B; Coder later 32B | Dense | Up to 128K (varies by size) | Open weights (varies by size) | Major dense upgrade spanning General, Coder, and Math specialists (0.5B–72B). | [S095](https://qwenlm.github.io/blog/qwen2.5/) |
| 2024-11-11 | **Qwen2.5-Coder-32B** | 32B / 32B | Dense | 32K native; 128K extended | Open weights (Apache-2.0) | Landmark 32B open-weight coding model under Apache-2.0. | [S104](https://qwenlm.github.io/blog/qwen2.5-coder-family/) [S105](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct) |
| 2024-11-28 | **QwQ-32B-Preview** | 32B / 32B | Dense | 32K | Open weights (Apache-2.0) | Early 32B open research preview for long chain-of-thought reasoning. | [S108](https://qwenlm.github.io/blog/qwq-32b-preview/) |
| 2025-01-27 | **Qwen2.5-1M** | 7B / 14B | Dense | 1M extended | Open weights (Apache-2.0) | 1M-context long-sequence training and sparse inference checkpoints (7B/14B). | [S119](https://qwenlm.github.io/blog/qwen2.5-1m/) |
| 2025-01-28 | **Qwen2.5-Max** | Undisclosed | MoE | API ~32K | Proprietary API | Large proprietary MoE cloud flagship (distinct from 72B open weights). | [S120](https://qwenlm.github.io/blog/qwen2.5-max/) |
| 2025-01-28 | **Qwen2.5-VL** | 3B / 7B / 72B; later 32B | Multimodal Dense | Up to 128K (varies by size) | Open weights (varies by size) | Upgraded visual grounding, document parsing, and GUI agent interaction. | [S121](https://qwenlm.github.io/blog/qwen2.5-vl/) |
| 2025-03-05 | **QwQ-32B** | 32B / 32B | Dense | 131,072 | Open weights (Apache-2.0) | Large-scale RL reasoning model rivaling much larger dense models. | [S131](https://qwenlm.github.io/blog/qwq-32b/) [S132](https://huggingface.co/Qwen/QwQ-32B) |
| 2025-03-26 | **Qwen2.5-Omni-7B** | 7B -class, modular count varies | Multimodal Dense | ~32K | Open weights (Apache-2.0) | End-to-end 7B omnimodal model with text/image/audio/video input and speech output. | [S139](https://qwenlm.github.io/blog/qwen2.5-omni/) [S140](https://huggingface.co/Qwen/Qwen2.5-Omni-7B) |
| 2025-04-29 | **Qwen3** | Dense 0.6–32B; 30B/A3B, 235B/A22B | Dense + MoE family | 32K native; up to 128K extended | Open weights (Apache-2.0) | Unified thinking/non-thinking Apache-2.0 family (0.6B–32B Dense; 30B/A3B & 235B/A22B MoE). *(Note: US timezone coverage cites Apr 28; official Qwen blog uses Apr 29.)* | [S147](https://qwenlm.github.io/blog/qwen3/) [S148](https://huggingface.co/Qwen/Qwen3-235B-A22B) |
| 2025-07-21 | **Qwen3 Instruct/Thinking-2507** | 235B/A22B; later 30B/A3B & others | Primarily MoE | 262,144 | Open weights (Apache-2.0) | Split dedicated Instruct and Thinking checkpoints expanded to 256K native context. | [S171](https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507) [S172](https://huggingface.co/Qwen/Qwen3-235B-A22B-Thinking-2507) |
| 2025-07-23 | **Qwen3-Coder** | 480B / 35B; later 30B/A3B | MoE | 256K native; 1M extended | Open weights (Apache-2.0) | 480B/35B Apache-2.0 MoE coding agent for repository-scale engineering. | [S173](https://qwenlm.github.io/blog/qwen3-coder/) [S174](https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct) |
| 2025-09-11 | **Qwen3-Next** | 80B / 3B | MoE + Hybrid Attention | 256K native; 1M extended | Open weights (Apache-2.0) | 80B/3B ultra-sparse MoE introducing Gated DeltaNet + global hybrid attention. | [S189](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct) |
| 2025-09-23 | **Qwen3-Max** | Undisclosed | Undisclosed | 262K API | Proprietary API | Proprietary cloud flagship tier (262K API). | [S194](https://qwen.ai/blog?id=qwen3-max) |
| 2025-09-23 | **Qwen3-Omni** | 30B / 3B language backbone | Multimodal MoE | Varies by modality (unverified) | Open weights (Apache-2.0) | 30B/3B MoE omnimodal architecture with streaming speech. | [S195](https://qwen.ai/blog?id=qwen3-omni) [S196](https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct) |
| 2025-09-23 | **Qwen3-VL Series** | Dense 2–32B; 30B/A3B, 235B/A22B | Dense + MoE Multimodal | 256K native; 1M extended | Staged open weights (Apache-2.0) | Broad dense + MoE visual-agent and video family (2B–235B/A22B). | [S197](https://qwen.ai/blog?id=qwen3-vl) [S198](https://huggingface.co/Qwen/Qwen3-VL-235B-A22B-Instruct) |
| 2026-01-26 | **Qwen3-Max-Thinking** | Undisclosed | Undisclosed | 262K API | Proprietary API | Proprietary cloud reasoning tier scaling test-time compute and tool use. | [S230](https://qwen.ai/blog?id=qwen3-max-thinking) |
| 2026-02 (mo) | **Qwen3.5 Medium Series** | 122B/A10B; 35B/A3B; 27B Dense | Dense + MoE family | 262K native; ~1M extended | Open weights (Apache-2.0) | Balanced Apache-2.0 open tiers (122B/A10B, 35B/A3B, 27B Dense). *(Note: Month-level; repo creation date is not used as launch date.)* | [S234](https://huggingface.co/Qwen/Qwen3.5-122B-A10B) [S235](https://huggingface.co/Qwen/Qwen3.5-27B) |
| 2026-02-03 | **Qwen3-Coder-Next** | 80B / 3B | MoE + Hybrid Attention | 256K | Open weights (Apache-2.0) | 80B/3B hybrid-attention coding agent optimized for low active compute. | [S236](https://huggingface.co/Qwen/Qwen3-Coder-Next) [S237](https://qwen.ai/blog?id=qwen3-coder-next) |
| 2026-02-16 | **Qwen3.5 Launch / Plus** | Open 397B / 17B; cloud varies | MoE + Hybrid Attention | 262K native; ~1M extended | Open weights + API | 397B/17B native vision-language MoE with Gated DeltaNet hybrid attention. | [S244](https://huggingface.co/Qwen/Qwen3.5-397B-A17B) [S245](https://qwen.ai/blog?id=qwen3.5) |
| 2026-03 (mo) | **Qwen3.5 Small Series** | 0.8B / 2B / 4B / 9B | Dense + Hybrid Attention | 262K (see model card) | Open weights (Apache-2.0) | Edge/local multimodal hybrid-attention checkpoints (0.8B–9B). *(Note: Public release month differs from Feb repo creation date.)* | [S249](https://huggingface.co/Qwen/Qwen3.5-9B) |
| 2026-04 (mo) | **Qwen3.6 Open Series** | 35B/A3B; 27B Dense | Dense + MoE family | 262K native; ~1M extended | Open weights (Apache-2.0) | Open-weight 35B/A3B & 27B coding-focused post-training refresh. *(Note: Released in two batches; recorded at month precision.)* | [S260](https://huggingface.co/Qwen/Qwen3.6-35B-A3B) [S261](https://huggingface.co/Qwen/Qwen3.6-27B) |
| 2026-04-02 | **Qwen3.6-Plus** | Undisclosed | Undisclosed | ~1M API | Proprietary API | Proprietary 1M-context coding and multimodal agent API. | [S263](https://qwen.ai/blog?id=qwen3.6) |
| 2026-05-19 | **Qwen3.7-Max** | Undisclosed | Undisclosed | Unverified | Proprietary API | Proprietary flagship for long-horizon agents and workflow automation. | [S272](https://qwen.ai/blog?id=qwen3.7) |
| 2026-05-31 | **Qwen3.7-Plus** | Undisclosed | Undisclosed | Unverified | Proprietary API | Multimodal GUI/CLI agent cloud workhorse. | [S276](https://qwen.ai/blog?id=qwen3.7-plus) |
| 2026-08 (mo) | **Qwen3.8-27B** | 27B / 27B | Dense + Hybrid Attention | 262K native; ~1M extended | Open weights (see card license) | Compact 27B hybrid-attention post-training upgrade. *(Note: Month-level precision only.)* | [S294](https://huggingface.co/Qwen/Qwen3.8-27B) [S295](https://qwen.ai/blog?id=qwen3.8) |
| 2026-08 (mo) | **Qwen3.8-Flash-Next** | Backbone 125B/6B; + 51B n-gram, 4B MTP | MoE + Hybrid Attention | 262,144 native; 1M extended | Open weights (see card license) | Architecture preview (125B/6B + 51B n-gram + 4B MTP) introducing QSA & Gated Residuals. *(Note: Backbone and auxiliary n-gram/MTP parameters reported separately.)* | [S296](https://huggingface.co/Qwen/Qwen3.8-Flash-Next) [S297](https://qwen.ai/blog?id=qwen3.8-flash-next) |
| 2026-08 (mo) | **Qwen3.8-Max / 2.4T-A95B** | Weights 2.4T/95B; API exact count undisclosed | Weights MoE + Hybrid Attention | Weights 262K native / 1.01M ext.; API ~1M | Open weights (custom license) + API | First open Max-tier weights (2.4T/95B hybrid MoE); API adds vision & non-thinking. *(Note: AA evaluated API Max (0902), not this open-weight checkpoint.)* | [S298](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B) [S295](https://qwen.ai/blog?id=qwen3.8) |
| 2026-11-16 | **Qwen4-Max** | Backbone 2.4T / 71B; blog also lists 328B n-gram | MoE + Hybrid Attention | 1M API | Proprietary API (no Max weights) | Cloud flagship (2.4T/71B active + 328B n-gram, native vision, 1M ctx); AA v5.0.2 score 43.0 ($1.50/$4.50). *(Note: Cloud API only; smaller Apache-2.0 Qwen4-35B-A3B open weights followed on Dec 4, 2026.)* | [S343](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max) [S344](https://www.qwencloud.com/models/qwen4-max) [S345](https://qwen.ai/blog?id=qwen4-max) |
| 2026-12-04 | **Qwen4-35B-A3B** | 35B / 3B active (+20B PLE n-gram + 2B MTP; 56.8B stored) | MoE (256 experts, top-9) + 3:1 Gated DeltaNet / QSA Hybrid | 1,048,576 native | Open weights (Apache-2.0) + API ($0.06/$0.36) | First open-weight Qwen4 model (native text+image+video, 40 layers = 10×[3 Gated DeltaNet + 1 QSA]); AA v5 score 25.0 at $0.55/task (#1 open-weight <150B). *(Note: Published Dec 4 UTC (late Dec 3 US/EU) on Hugging Face under Apache-2.0 with day-0 vLLM/SGLang/llama.cpp/MLX support; HF blog notes ~3.8B active incl. multimodal overhead.)* | [S354](https://huggingface.co/Qwen/Qwen4-35B-A3B) [S355](https://huggingface.co/blog/qwen4) |

### GLM / Z.ai — `ChatGLM · GLM-4/5 · Loop` (20 milestones)

- **Thesis:** From bilingual ChatGLM to MIT MoE coding agents, IndexShare 1M sparse attention, and the first production Loop Transformer flagship (GLM-5.4).
- **Best evaluated for:** Long-horizon agentic coding, low-hallucination reasoning & Loop Transformer research (GLM-5.4), and MIT self-hosting (GLM-5.2 / 5.3-Flash).
- **Key caution:** GLM-5.3 is text-only while GLM-5.3-Flash is a separate 320B/18B MIT multimodal backbone. GLM-5.4 open weights are planned with no release date yet ($5.08/task on AA).

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2022-08 (mo) | **GLM-130B** | 130B / 130B | Dense | 2K | Open weights (research license) | 130B bilingual open-weight dense foundation with blank-infill pretraining. *(Note: Weights opened in Aug; arXiv paper date is not launch date.)* | [S007](https://github.com/THUDM/GLM-130B) [S008](https://arxiv.org/abs/2210.02414) |
| 2023-03-14 | **ChatGLM-6B** | 6B / 6B | Dense | 2K | Open weights (custom license) | Consumer-GPU bilingual conversational open model. | [S014](https://github.com/THUDM/ChatGLM-6B) |
| 2023-06-25 | **ChatGLM2-6B** | 6B / 6B | Dense | 32K | Open weights (custom license) | Added MQA and 32K context for faster multi-turn serving. | [S019](https://github.com/THUDM/ChatGLM2-6B) |
| 2023-10-27 | **ChatGLM3-6B** | 6B / 6B | Dense | 8K; also 32K/128K variants | Open weights (custom license) | Introduced native tool calling and code-interpreter formatting. | [S032](https://github.com/THUDM/ChatGLM3) |
| 2024-01 (mo) | **GLM-4** | Undisclosed | Undisclosed | Up to 128K API | Proprietary API | Proprietary general, multimodal, and agentic cloud flagship (128K). *(Note: Historical month-level date; day-level primary post unverified.)* | [S043](https://docs.bigmodel.cn/cn/guide/start/model-overview) [S044](https://github.com/THUDM/GLM-4) |
| 2024-06-05 | **GLM-4-9B / Chat / 1M / 4V** | 9B; vision adds encoder | Dense | 128K; separate 1M variant | Open weights (custom license) | Open-weight 9B family including 1M long-context and 4V vision checkpoints. | [S044](https://github.com/THUDM/GLM-4) [S076](https://huggingface.co/zai-org/glm-4-9b-chat) |
| 2025-04-14 | **GLM-4-32B / GLM-Z1 Series** | 9B / 32B | Dense | 32K–128K (by branch) | Open weights | Dense 9B/32B general, Z1 reasoning, and rumination open branches. | [S044](https://github.com/THUDM/GLM-4) [S144](https://huggingface.co/zai-org/GLM-4-32B-0414) |
| 2025-07-28 | **GLM-4.5 / Air** | 355B/32B; 106B/12B | MoE | 128K | Open weights (MIT) | Transition to large MIT-licensed MoE (355B/32B; Air 106B/12B) for agentic coding. | [S175](https://z.ai/blog/glm-4.5) [S176](https://huggingface.co/zai-org/GLM-4.5) |
| 2025-08-11 | **GLM-4.5V** | 106B / 12B language backbone | Multimodal MoE | 64K (by endpoint) | Open weights (MIT) | 106B/12B multimodal MoE for visual reasoning and GUI grounding. | [S185](https://huggingface.co/zai-org/GLM-4.5V) |
| 2025-09-30 | **GLM-4.6** | 355B / 32B | MoE | 200K | Open weights (MIT) | 200K-context coding and agentic reliability upgrade on 355B/32B MoE. | [S201](https://z.ai/blog/glm-4.6) [S202](https://huggingface.co/zai-org/GLM-4.6) |
| 2025-12-08 | **GLM-4.6V / Flash** | 106B/A12B; Flash 9B Dense | MoE + Multimodal Dense | 128K | Open weights (MIT) | Native visual tool-calling family (106B/A12B MoE & 9B Flash Dense). | [S217](https://huggingface.co/zai-org/GLM-4.6V) [S218](https://huggingface.co/zai-org/GLM-4.6V-Flash) |
| 2025-12-22 | **GLM-4.7** | 355B / 32B | MoE | 200K | Open weights (MIT) | Improved code execution, tool use, and preserved thinking. | [S225](https://z.ai/blog/glm-4.7) [S226](https://huggingface.co/zai-org/GLM-4.7) |
| 2026-01-19 | **GLM-4.7-Flash** | ~30B / 3B | MoE | 200K | Open weights (MIT) | Compact ~30B/3B MIT MoE for fast local coding & reasoning. | [S229](https://huggingface.co/zai-org/GLM-4.7-Flash) |
| 2026-02-11 | **GLM-5** | 744B / 40B | MoE + DSA | 200K | Open weights (MIT) | 744B/40B MIT MoE introducing DSA sparse attention and slime async RL. | [S240](https://github.com/zai-org/GLM-5) [S241](https://huggingface.co/zai-org/GLM-5) [S242](https://z.ai/blog/glm-5) |
| 2026-04-07 | **GLM-5.1** | 744B / 40B | MoE + DSA | 200K | Open weights (MIT) | Sustained multi-hour software engineering and iterative self-correction. | [S264](https://z.ai/blog/glm-5.1) [S265](https://huggingface.co/zai-org/GLM-5.1) |
| 2026-06-16 | **GLM-5.2** | Exact total/active undisclosed on card | MoE + DSA | 1M | Open weights (MIT) | 1M-context MIT MoE adding IndexShare cross-layer sparse index reuse. | [S281](https://z.ai/blog/glm-5.2) [S282](https://huggingface.co/zai-org/GLM-5.2) |
| 2026-08 (mo) | **GLM-5.3-Flash** | 320B / 18B | MoE + Hybrid Attention | 1M | Open weights (MIT, current card) | Fresh 320B/18B MIT natively multimodal hybrid-attention + mHC backbone (1M ctx). *(Note: Month-level; license verified as MIT on current model card.)* | [S292](https://z.ai/blog/glm-5.3-flash) [S293](https://huggingface.co/zai-org/GLM-5.3-Flash) |
| 2026-08-14 | **GLM-5.3** | Same base as 5.2; exact counts undisclosed | MoE + DSA | 1M; max out 128K | API; open weights later (custom license) | Pure post-training leap for long-horizon text coding (AA v5.0.1 score 32). | [S303](https://z.ai/blog/glm-5.3) [S304](https://huggingface.co/zai-org/GLM-5.3) |
| 2026-11-02 | **GLM-Legal** | 320B / 18B (GLM-5.3-Flash base) | MoE + Hybrid Attention | 1M | Proprietary API (domain) | Legal-domain mid-training & RL over tens of thousands of legal environments; multimodal input, mandatory thinking. *(Note: Domain-specialized model; reported 19.2% all-pass on Harvey LAB (Vals eval), not mixed into general leaderboard.)* | [S043](https://docs.bigmodel.cn/cn/guide/start/model-overview) |
| 2026-11-23 | **GLM-5.4** | GLM-5 base (~744B/40B class) with 28 layers looped 2× | Loop Transformer + MoE + DSA | 1M; max out 128K | Proprietary API (Dec 2 GA) + GLM Coding Plan (Nov 23) | First production Loop Transformer flagship: 2-pass recurrent depth over 28 layers with per-token write gates, cross-loop KV + SWA sharing, and zero-overhead index reuse. AA v5.0.2 score 41.7 ($5.08/task, 13.2 min; $1.40/$4.40 API). *(Note: Announced Nov 23 (Coding Plan/ZCode) and opened on Z.ai API Dec 2; AA v5.0.2 scored 41.7 (rounded 42, +9.7 pts vs GLM-5.3, 11.9% hallucination rate). Open weights planned with no release date yet.)* | [S349](https://z.ai/blog/glm-5.4) [S350](https://docs.z.ai/guides/llm/glm-5.4) [S351](https://artificialanalysis.ai/models/glm-5-4) |

### MiniMax — `abab · Text-01 · M1–M4` (11 milestones)

- **Thesis:** Linear & sparse attention pioneers scaling from Lightning Attention and low-active M2 to 2.74T multimodal M4 with MFlashKV SSD offloading.
- **Best evaluated for:** Cost-sensitive 1M coding/3D/GUI multimodal agents ($1.74/task on AA) and non-NVIDIA hardware inference optimization.
- **Key caution:** MiniMax M4 weights remain pending safety evaluations as of 2026-12-14—do not count M4 as currently downloadable open weights yet. M3/M3.1-Flash weights are live.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023 (yr) | **abab 5 / Early Chat Models** | Undisclosed | Undisclosed | Unverified | API / product | Early proprietary conversational foundation line from MiniMax. *(Note: Year-level precision only; month/day not fabricated.)* | [S010](https://github.com/MiniMax-AI) |
| 2024-04 (mo) | **abab 6.5 / 6.5s** | Undisclosed | MoE | Up to ~200K (varies by size) | Proprietary API | Early sparse MoE long-context proprietary series (up to 200K). *(Note: Month-level historical record; parameters undisclosed.)* | [S062](https://arxiv.org/abs/2501.08313) |
| 2025-01-15 | **MiniMax-Text-01 / VL-01** | 456B / 45.9B language backbone | MoE + Hybrid Attention | 1M trained; claimed extensible to 4M | Open weights (custom license) | 456B/45.9B open MoE pioneering Lightning Attention across 1M–4M context. | [S114](https://platform.minimax.io/docs/release-notes/models) [S115](https://huggingface.co/MiniMaxAI/MiniMax-Text-01) [S062](https://arxiv.org/abs/2501.08313) |
| 2025-06-16 | **MiniMax-M1 40K / 80K** | 456B / 45.9B | MoE + Hybrid Attention | 1M; 40K/80K thinking budget | Open weights (Apache-2.0) | Apache-2.0 hybrid-attention reasoning model trained with CISPO (40K/80K thinking budget). | [S163](https://huggingface.co/MiniMaxAI/MiniMax-M1-80k) [S164](https://arxiv.org/abs/2506.13585) |
| 2025-10-27 | **MiniMax-M2** | 230B / 10B | MoE | ~200K | Open weights (custom license) | Ultra-efficient 230B/10B MoE tuned for coding and agentic tool loops. | [S114](https://platform.minimax.io/docs/release-notes/models) [S204](https://huggingface.co/MiniMaxAI/MiniMax-M2) |
| 2025-12-22 | **MiniMax-M2.1** | 230B / 10B | MoE | ~200K | Open weights (custom license) | Multilingual programming and precise codebase refactoring. | [S114](https://platform.minimax.io/docs/release-notes/models) [S227](https://huggingface.co/MiniMaxAI/MiniMax-M2.1) |
| 2026-02 (mo) | **MiniMax-M2.5** | 230B / 10B | MoE | ~200K | Open weights (custom license) | Scaled agentic RL for office and tool workflows (230B/10B). *(Note: Official release notes state Feb only; repo creation date not substituted.)* | [S114](https://platform.minimax.io/docs/release-notes/models) [S233](https://huggingface.co/MiniMaxAI/MiniMax-M2.5) |
| 2026-03-18 | **MiniMax-M2.7** | 230B / 10B | MoE | ~200K | API; open weights in Apr | Autonomous software engineering and self-improving RL workflow (API Mar, weights Apr). | [S114](https://platform.minimax.io/docs/release-notes/models) [S255](https://huggingface.co/MiniMaxAI/MiniMax-M2.7) |
| 2026-06-01 | **MiniMax-M3** | ~428B / 23B | MoE + MSA | 1M | API/Open weights (custom license) | 428B/23B natively multimodal MoE introducing MiniMax Sparse Attention (MSA) at 1M. | [S114](https://platform.minimax.io/docs/release-notes/models) [S277](https://huggingface.co/MiniMaxAI/MiniMax-M3) |
| 2026-10-19 | **MiniMax-M3.1-Flash** | ~428B / 23B | MoE + MSA | 1,000,000 | Open weights (custom license) | Full-layer MSA, QAT, and DSpark speculative decoding ($0.15/$0.60; AA v5 score 29.0). | [S114](https://platform.minimax.io/docs/release-notes/models) [S327](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash) |
| 2026-12-03 | **MiniMax M4** | 2.74T / 66B active (+ 631M ViT; 68×384 MoE top-4+1) | MoE + MSA2 + MFlashKV | 1M | API ($0.80/$3.10, $0.05 cached); open weights announced to follow | 2.74T natively multimodal flagship (text/image/video) with MSA2, MFlashKV SSD offloading, 28-domain RL + MOPD, and 1,589 tok/s/chip on Ascend 950DT. AA v5.0.2 score 46.7 at $1.74/task. *(Note: Top-scoring Chinese model on AA v5.0.2 (46.7 at $1.74/task, <1/2 Kimi K3.1 Pro cost). Weights still pending safety reviews as of Dec 14, 2026—not counted as live open weights yet.)* | [S352](https://github.com/MiniMax-AI/MiniMax-M4) [S114](https://platform.minimax.io/docs/release-notes/models) [S353](https://artificialanalysis.ai/models/minimax-m4/providers) |

### Xiaomi MiMo — `MiMo-7B · V2-Flash · V2.6` (9 milestones)

- **Thesis:** MIT-licensed reasoning and omnimodal scaling from 7B to 1.02T/42B MoE with 5:1 SWA hybrid attention, async joint RL, and MOPD2 distillation.
- **Best evaluated for:** Permissive MIT omnimodal deployment ($0.26/task on AA), RL/distillation research, and ultra-low-cost long-context coding.
- **Key caution:** UltraSpeed is a faster FP4/speculative serving mode, not a separate model generation. RL and MOPD checkpoints are released distinctly.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2025-04-30 | **MiMo-7B Base / SFT / RL / RL-Zero** | 7B / 7B | Dense | 32K | Open weights (MIT) | 7B MIT dense reasoning model combining pretraining and RL-Zero exploration. | [S149](https://github.com/XiaomiMiMo/MiMo) [S150](https://huggingface.co/XiaomiMiMo/MiMo-7B-RL) |
| 2025-05-30 | **MiMo-7B-RL-0530** | 7B / 7B | Dense | 48K extended training | Open weights (MIT) | Extended 48K SFT/RL training context refresh. | [S149](https://github.com/XiaomiMiMo/MiMo) [S157](https://huggingface.co/XiaomiMiMo/MiMo-7B-RL-0530) |
| 2025-06 (mo) | **MiMo-VL-7B SFT / RL** | 7B -classlanguage backbone | Multimodal Dense | Unverified | Open weights (MIT) | 7B MIT visual reasoning, grounding, and multimodal alignment. *(Note: Month-level; May repo creation date is not launch date.)* | [S158](https://huggingface.co/XiaomiMiMo/MiMo-VL-7B-RL) |
| 2025-08 (mo) | **MiMo-VL-7B-2508** | 7B -classlanguage backbone | Multimodal Dense | Unverified | Open weights (MIT) | Visual reasoning branch update. *(Note: Month-level precision.)* | [S177](https://huggingface.co/XiaomiMiMo/MiMo-VL-7B-RL-2508) |
| 2025-12-16 | **MiMo-V2-Flash** | 309B / 15B | MoE + SWA/Global Hybrid | 256K | Open weights (MIT) | 309B/15B MIT MoE with 5:1 SWA/global hybrid attention and 3-layer MTP. | [S222](https://github.com/XiaomiMiMo/MiMo-V2-Flash) [S223](https://huggingface.co/XiaomiMiMo/MiMo-V2-Flash) |
| 2026-03 (mo) | **MiMo-V2-Pro / Omni** | Pro ~1T/42B; Omni unverified | MoE; Omni details pending | Pro: 1M; Omni: by endpoint | API (distinct from open weights) | 1T/42B Pro reasoning and Omni multimodal API launch. *(Note: Month-level; V2.5 open weights are distinct from V2-Pro API launch.)* | [S248](https://mimo.xiaomi.com/) |
| 2026-04 (mo) | **MiMo-V2.5 / V2.5-Pro** | 309B/15B; Pro 1.02T/42B | MoE + Hybrid Attention | 1M; Pro-Base 256K | Open weights (MIT) | MIT open weights for 1.02T/42B Pro and 309B/15B Flash with 1M context & multi-teacher distillation. *(Note: Month-level; Apr 27 repo creation date not used as launch date.)* | [S258](https://huggingface.co/XiaomiMiMo/MiMo-V2.5) [S259](https://huggingface.co/XiaomiMiMo/MiMo-V2.5-Pro) |
| 2026-09 (mo) | **MiMo-V2.6 Pro / Flash MOPD** | Pro 1.02T/42B; Flash 309B/15B | MoE + Hybrid Attention | 1M | Open weights (MIT) | MOPD2 multi-teacher on-policy distilled MIT checkpoints of V2.6. *(Note: Month-level; repo creation date not substituted.)* | [S308](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-MOPD) [S309](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-MOPD) |
| 2026-09-22 | **MiMo-V2.6-Pro / Flash (RL)** | Pro 1.02T/42B; Flash 309B/15B | MoE + Hybrid Attention | 1M | API/Open weights (MIT) | Natively omnimodal MIT flagships (Pro 1.02T/42B, Flash 309B/15B) with joint RL, GRS/GAR, and 20× UltraSpeed mode. | [S315](https://mimo.xiaomi.com/mimo-v2-6) [S316](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL) [S317](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-RL) |

### Tencent Hunyuan — `Hunyuan · Hy3 · Hy4` (12 milestones)

- **Thesis:** Enterprise productivity and open-weight MoEs advancing Gated DSA, IndexCache, LatentMoE, Engram memory, and CLI/GUI computer use.
- **Best evaluated for:** Chinese enterprise office/finance automation, internal self-hosting (Hy4), and ultra-low-cost daily workflows (Hy4 flash).
- **Key caution:** Final Hy4 weights on HF switched from Apache-2.0 (preview) to Tencent Hy License 1.0 (separate license required for MaaS >$50M revenue or >100M MAU; internal use exempt). Hy4 flash’s 224B total includes 64B Engram.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023-09-07 | **Tencent Hunyuan Initial Public Unveiling** | Undisclosed | Undisclosed | Unverified | API / product | Initial public unveiling of Tencent Hunyuan foundation model on Tencent Cloud. | [S028](https://www.tencent.com/tencent-unveils-hunyuan-its-proprietary-large-foundation-model-on-tencent-cloud/) |
| 2024-09 (mo) | **Hunyuan-Turbo** | Undisclosed | MoE | Unverified | Proprietary API | Proprietary MoE efficiency tier on Tencent Cloud. *(Note: Month-level; historical API specs not conflated with current tiers.)* | [S089](https://hunyuan.tencent.com/model/hy-model) |
| 2024-11-05 | **Hunyuan-Large** | 389B / 52B | MoE | 256K | Open weights (Tencent license) | 389B/52B open-weight MoE with shared experts and 256K context. | [S101](https://github.com/Tencent/Tencent-Hunyuan-Large) [S102](https://huggingface.co/tencent/Tencent-Hunyuan-Large) [S103](https://arxiv.org/abs/2411.02265) |
| 2025-02 (mo) | **Hunyuan-Turbo S** | Undisclosed | Hybrid architecture (details unverified) | Varies by service tier | Proprietary API | Low-latency hybrid-architecture fast-response API. *(Note: Month-level precision only.)* | [S089](https://hunyuan.tencent.com/model/hy-model) |
| 2025-03-21 | **Hunyuan-T1** | Undisclosed | Undisclosed | Unverified | Proprietary API | Deep reasoning and agentic API model. *(Note: Dated from official release coverage; primary announcement link pending.)* | [S089](https://hunyuan.tencent.com/model/hy-model) |
| 2025-06-25 | **Hunyuan-A13B** | 80B / 13B | MoE | 256K (in 224K / out 32K) | API; open weights later (Tencent license) | 80B/13B open MoE unifying fast and deep thinking modes (256K). *(Note: Dated from Tencent Cloud API launch; open weights followed separately.)* | [S165](https://cloud.tencent.com/document/product/1729/104753) [S166](https://github.com/Tencent-Hunyuan/Hunyuan-A13B) [S167](https://huggingface.co/tencent/Hunyuan-A13B-Instruct) |
| 2025-09 (mo) | **Hunyuan-Vision-1.5** | Unverified | Multimodal MoE | Unverified | API / product staged rollout | Multimodal MoE visual-understanding branch. *(Note: Official catalog indicates Sep; exact day & full specs pending.)* | [S187](https://hunyuan.tencent.com/modelSquare/home/list?modelKey=VisionUnderstand) |
| 2026-04-23 | **Hy3 Preview** | 295B / 21B | MoE | 256K | Open weights (see card license) | 295B/21B open MoE preview for long-horizon coding and agent tasks. *(Note: Date confirmed retroactively via official Hy3 GA announcement.)* | [S268](https://huggingface.co/tencent/Hy3-preview) [S269](https://www.tencent.com/en-us/articles/2202386.html) |
| 2026-07-06 | **Hy3 GA** | 295B / 21B | MoE | 256K | Open weights (see card license) | GA 295B/21B open agentic MoE. | [S284](https://huggingface.co/tencent/Hy3) [S269](https://www.tencent.com/en-us/articles/2202386.html) |
| 2026-08-28 | **Hy4 Preview** | Backbone 770B/49B; + MTP 10B/0.7B | MoE + Gated DSA | 1M | Open weights (Apache-2.0, preview) | 770B/49B Apache-2.0 preview introducing Gated DSA, IndexCache, iHC, and 1M context. *(Note: Day-level from official published_time; preview distinct from Nov 4 GA.)* | [S305](https://huggingface.co/tencent/Hy4-preview) [S306](https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/) |
| 2026-11-04 | **Tencent Hy4 (GA)** | 770B / 49B backbone + 1.23B ViT + 3.3B DFly2 drafter | MoE + Gated DSA | 1,048,576 | Open weights (Tencent Hy License 1.0) + API | GA flagship adding native vision/video understanding, CLI/GUI computer use, Blender/CAD workflows, and IndexCache + iHC. *(Note: Hosted GA launched Nov 4 ($0.90/$2.70, $0.045 cached); final HF weights (Hy4, Hy4-FP8, Hy4 base) use Tencent Hy License 1.0 (requires separate license for MaaS >$50M revenue or >100M MAU; internal use exempt).)* | [S334](https://www.tencent.com/zh-hk/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/) [S335](https://huggingface.co/tencent/Hy4) [S089](https://hunyuan.tencent.com/model/hy-model) |
| 2026-11-16 | **Tencent Hy4 flash** | 224B total (155.5B backbone + 64B Engram + ViT/drafter) / 12B active | LatentMoE + Hybrid Sparse/SWA + Engram | 1M | Open weights + API | Ultra-low-cost multimodal MoE (16/512 LatentMoE + 64B Engram) cutting KV cache to 1/6 of Hy4; $0.070/$0.281 per 1M. *(Note: Press release cites 224B total; model card decomposes 155.5B backbone + 63.5B Engram/ViT/drafter.)* | [S341](https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/) [S342](https://hy.tencent.com/research/hy4-flash) |

### Moonshot / Kimi — `Moonshot · Kimi K2/K3` (17 milestones)

- **Thesis:** Long-context pioneer scaling to the highest-scoring open-weight frontier model on AA v5.0.1 (K3.1 Pro: 2.8T/104B, 69 KDA + 24 Gated DSA).
- **Best evaluated for:** Top open-weight terminal agents, complex 3D/financial modeling, and deep long-document research.
- **Key caution:** K3.1 Pro uses a custom Kimi K3.1 Pro License (not pure MIT). Highspeed mode is a 2–3× faster serving tier at 2× price, not a new architecture.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023-10 (mo) | **Kimi Assistant / Moonshot** | Undisclosed | Undisclosed | ~200K Chinese chars (product; not tokens) | Product | Consumer long-document assistant (~200K Chinese chars; product metric, not raw tokens). *(Note: Early product launch recorded at month precision.)* | [S031](https://www.kimi.com/en/blog/) |
| 2024-03 (mo) | **Moonshot-v1 API / Long-Context Expansion** | Undisclosed | Undisclosed | API 8K / 32K / 128K | API / product | Developer API (8K/32K/128K) alongside consumer long-text beta. *(Note: Month-level precision.)* | [S031](https://www.kimi.com/en/blog/) |
| 2025-01-20 | **Kimi k1.5** | Undisclosed | Undisclosed | 128K train/infer | Tech report / product | Long-context RL and multimodal reasoning technical report. | [S118](https://arxiv.org/abs/2501.12599) |
| 2025-02-26 | **Moonlight** | 16B / 3B | MoE | 8K | Open weights (see card license) | 16B/3B open MoE validating Muon optimizer scaling for LLMs. | [S128](https://huggingface.co/moonshotai/Moonlight-16B-A3B-Instruct) [S129](https://arxiv.org/abs/2502.16982) |
| 2025-04-09 | **Kimi-VL-A3B / Thinking** | ~16B / 2.8B language backbone | Multimodal MoE | 128K | Open weights (MIT) | 16B/2.8B MIT vision-language MoE with Thinking mode. | [S143](https://huggingface.co/moonshotai/Kimi-VL-A3B-Thinking) |
| 2025-06-16 | **Kimi-Dev-72B** | 72B / 72B | Dense | 128K | Open weights (see base license) | 72B open dense model tuned for SWE-bench repository repair. | [S162](https://huggingface.co/moonshotai/Kimi-Dev-72B) |
| 2025-07-11 | **Kimi K2 Base / Instruct** | 1T / 32B | MoE | 128K | Open weights (Modified MIT) | 1T/32B Modified-MIT MoE trained with Muon for coding and agentic tool use. | [S169](https://huggingface.co/moonshotai/Kimi-K2-Instruct) [S170](https://github.com/MoonshotAI/Kimi-K2) |
| 2025-09-05 | **Kimi K2-Instruct-0905** | 1T / 32B | MoE | 256K | Open weights (Modified MIT) | Expanded 256K context with stronger frontend and coding quality. | [S188](https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905) |
| 2025-10-30 | **Kimi Linear 48B-A3B** | 48B / 3B | MoE + KDA/MLA Hybrid | 1M | Open weights | 48B/3B open MoE pioneering Kimi Delta Attention (KDA) + MLA hybrid at 1M context. | [S205](https://huggingface.co/moonshotai/Kimi-Linear-48B-A3B-Instruct) |
| 2025-11-06 | **Kimi K2 Thinking** | 1T / 32B | MoE | 256K | Open weights (Modified MIT) | 1T/32B long-chain reasoning with sustained multi-step tool calls. | [S206](https://huggingface.co/moonshotai/Kimi-K2-Thinking) [S207](https://www.kimi.com/en/blog/kimi-k2-thinking) |
| 2026-01-27 | **Kimi K2.5** | 1T / 32B language backbone | Multimodal MoE | 256K | Open weights (custom license) | Native multimodal 1T/32B MoE introducing Agent Swarm orchestration. | [S231](https://huggingface.co/moonshotai/Kimi-K2.5) [S232](https://www.kimi.com/en/blog/kimi-k2-5) |
| 2026-04 (mo) | **Kimi K2.6** | 1T / 32B language backbone | Multimodal MoE | 256K (by card/endpoint) | Open weights (custom license) | Sustained coding and agent orchestration update. *(Note: Month-level precision.)* | [S257](https://huggingface.co/moonshotai/Kimi-K2.6) |
| 2026-06-12 | **Kimi K2.7 Code** | 1T / 32B; vision encoder 400M | MoE + MLA Multimodal | 256K | Open weights (Modified MIT) / Code | Code-specialized 1T/32B multimodal MoE reducing thinking-token overhead. | [S279](https://huggingface.co/moonshotai/Kimi-K2.7-Code) [S280](https://www.kimi.com/code/docs/en/kimi-code/whats-new.html) |
| 2026-07-16 | **Kimi K3** | 2.8T / 104B | MoE + KDA/MLA | 1M | API / open weights (Kimi K3 license) | 2.8T/104B open MoE (896 experts) uniting KDA, AttnRes, LatentMoE, and native vision/video. *(Note: Jul 16 Code launch; weights opened Jul 26 (HF repo created Jun 13).)* | [S287](https://huggingface.co/moonshotai/Kimi-K3) [S288](https://www.kimi.com/en/blog/kimi-k3) [S280](https://www.kimi.com/code/docs/en/kimi-code/whats-new.html) |
| 2026-09-11 | **Kimi K2.8 Preview** | Unverified | Undisclosed | 1M | Code product preview | Efficiency-focused 1M-context code preview serving non-thinking routes. | [S280](https://www.kimi.com/code/docs/en/kimi-code/whats-new.html) |
| 2026-10-23 | **Kimi K3.1 Pro / Highspeed** | 2.8T / 104B (confirmed on model card) | MoE (69 KDA + 24 Gated DSA) | 1M | API launch; open weights in Nov | API flagship (2.8T/104B, 69 KDA + 24 Gated DSA) leading live open weights on AA v5.0.2 (46.6, $2/$10). *(Note: Retains Oct 23 API launch date; Nov weight release listed separately.)* | [S280](https://www.kimi.com/code/docs/en/kimi-code/whats-new.html) [S328](https://www.kimi.com/en/blog/kimi-k3-1-pro) [S329](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) |
| 2026-11 (mo) | **Kimi K3.1 Pro Open Weights Release** | 2.8T / 104B | MoE (69 KDA + 24 Gated DSA) | 1M | Open weights (Kimi K3.1 Pro license) | Downloadable open weights confirming exact 2.8T/104B and 69 KDA + 24 Gated DSA architecture. *(Note: Month-level; Nov 2 repo creation and Nov 4 target date not substituted.)* | [S329](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) |

### Mistral AI — `Mistral · Mixtral · Devstral` (21 milestones)

- **Thesis:** European open-weight efficiency leader spanning Mistral 7B, Mixtral, Devstral coding agents, and 1T/52B 1M-context Mistral Large 4.
- **Best evaluated for:** Sovereign EU / on-prem deployments, multilingual enterprise workflows, and low-cost $0.70/$2.10 API serving.
- **Key caution:** Mistral Large 4 uses the Mistral Ecosystem Open-Weight License—commercial MaaS hosting requires a separate license (unlike Apache-2.0 Small 4 / Large 3).

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023-09-27 | **Mistral 7B** | 7B / 7B | Dense | 8K original config | Open weights (Apache-2.0) | Apache-2.0 7B dense landmark popularizing GQA and sliding-window attention. | [S029](https://mistral.ai/news/announcing-mistral-7b) [S030](https://huggingface.co/mistralai/Mistral-7B-v0.1) |
| 2023-12-11 | **Mixtral 8x7B** | 46.7B / 12.9B | MoE | 32K | Open weights (Apache-2.0) | 46.7B/12.9B Apache-2.0 sparse MoE (8 experts, top-2) catalyzing open MoE adoption. | [S041](https://mistral.ai/news/mixtral-of-experts) [S042](https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1) |
| 2024-02-26 | **Mistral Large** | Undisclosed | Undisclosed | 32K | Proprietary API | Proprietary enterprise multilingual & function-calling flagship. | [S055](https://mistral.ai/news/mistral-large) |
| 2024-04-17 | **Mixtral 8x22B** | 141B / 39B | MoE | 64K | Open weights (Apache-2.0) | 141B/39B Apache-2.0 MoE expanding context to 64K. | [S065](https://mistral.ai/news/mixtral-8x22b) [S066](https://huggingface.co/mistralai/Mixtral-8x22B-Instruct-v0.1) |
| 2024-05-29 | **Codestral 22B** | 22B / 22B | Dense | 32K | Open weights (research license) | 22B open coding & fill-in-the-middle specialist. | [S074](https://mistral.ai/news/codestral) [S075](https://huggingface.co/mistralai/Codestral-22B-v0.1) |
| 2024-07-24 | **Mistral Large 2** | 123B / 123B | Dense | 128K | Open weights (research/commercial split) | 123B dense flagship with 128K context, strong code, and tool calling. | [S085](https://mistral.ai/news/mistral-large-2407) [S086](https://huggingface.co/mistralai/Mistral-Large-Instruct-2407) |
| 2024-09 (mo) | **Pixtral 12B** | 12B languageBackbone + vision encoder | Multimodal Dense | 128K | Open weights (Apache-2.0) | 12B Apache-2.0 native multi-image vision-language model. *(Note: Weights preceded official blog; month-level precision.)* | [S090](https://mistral.ai/news/pixtral-12b) [S091](https://huggingface.co/mistralai/Pixtral-12B-2409) |
| 2024-10-16 | **Ministral 3B / 8B** | 3B / 8B | Dense | Up to 128K | API; 8B weights under custom license | 3B/8B edge and low-latency deployment models. | [S097](https://mistral.ai/news/ministraux) |
| 2024-11-18 | **Pixtral Large** | 124B total | Multimodal Dense | 128K | Open weights (research license) | 124B dense multimodal flagship for document & visual reasoning. | [S106](https://mistral.ai/news/pixtral-large) [S107](https://huggingface.co/mistralai/Pixtral-Large-Instruct-2411) |
| 2025-01-30 | **Mistral Small 3** | 24B / 24B | Dense | 32K | Open weights (Apache-2.0) | 24B Apache-2.0 compact high-efficiency general model. | [S122](https://mistral.ai/news/mistral-small-3) [S123](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501) |
| 2025-03-17 | **Mistral Small 3.1** | 24B / 24B | Multimodal Dense | 128K | Open weights (Apache-2.0) | 24B Apache-2.0 multimodal & 128K context upgrade. | [S135](https://mistral.ai/news/mistral-small-3-1) [S136](https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503) |
| 2025-05-07 | **Mistral Medium 3** | Undisclosed | Undisclosed | 128K | Proprietary API | Proprietary enterprise cost-performance tier. | [S151](https://mistral.ai/news/mistral-medium-3) |
| 2025-05-21 | **Devstral Small** | 24B / 24B | Dense | 128K | Open weights (Apache-2.0) | 24B Apache-2.0 repository-level software engineering agent. | [S153](https://mistral.ai/news/devstral) [S154](https://huggingface.co/mistralai/Devstral-Small-2505) |
| 2025-06-10 | **Magistral Small / Medium** | Small 24B; Medium Undisclosed | Small: Dense; Medium: undisclosed | Up to ~40K (varies by endpoint) | Small open; Medium API | Explicit multilingual reasoning family (24B open Small / proprietary Medium). | [S159](https://mistral.ai/news/magistral) [S160](https://huggingface.co/mistralai/Magistral-Small-2506) |
| 2025-08 (mo) | **Mistral Medium 3.1** | Undisclosed | Undisclosed | 128K | Proprietary API | Instruction and coding upgrade for Medium API. *(Note: Month-level from official model docs.)* | [S178](https://docs.mistral.ai/models/mistral-medium-3-1-25-08) |
| 2025-12-02 | **Mistral Large 3 / Ministral 3** | Large 675B/41B; Small 3/8/14B | MoE + Dense family | Up to 256K (varies by size) | Open weights (Apache-2.0) | 675B/41B Apache-2.0 MoE flagship alongside 3B/8B/14B Ministral 3 edge models. | [S215](https://mistral.ai/news/mistral-3) [S216](https://huggingface.co/mistralai/Mistral-Large-3-675B-Instruct-2512) |
| 2025-12-09 | **Devstral 2 / Small 2** | 123B / 24B; all active | Multimodal Dense | 256K | Open weights (varies by size) | 123B/24B multimodal coding agents powering Vibe CLI. | [S219](https://mistral.ai/news/devstral-2-vibe-cli) [S220](https://huggingface.co/mistralai/Devstral-2-123B-Instruct-2512) |
| 2026-03-16 | **Mistral Small 4** | 119B / ~6.5B | Multimodal MoE | 256K | Open weights (Apache-2.0) | 119B/6.5B Apache-2.0 multimodal MoE unifying Instruct, Reasoning, and Devstral. | [S252](https://mistral.ai/news/mistral-small-4/) [S253](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603) |
| 2026-05-22 | **Mistral Medium 3.5** | 128B / 128B | Multimodal Dense | 256K | Open weights (Modified MIT) | 128B dense Modified-MIT unified model with adjustable reasoning effort. *(Note: Dated from official datePublished; Mar 31 repo creation is not launch date.)* | [S273](https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5) [S274](https://huggingface.co/mistralai/Mistral-Medium-3.5-128B) |
| 2026-10-06 | **Mistral Large 4 Preview** | 1T / 52B | Multimodal MoE | Preview ~512K; open weights separate | Historical proprietary API preview | Initial 1T/52B multimodal MoE public API preview (~512K context). *(Note: Superseded by Oct 29 open-weight release; historical preview specs preserved.)* | [S321](https://mistral.ai/news/mistral-large-4/) |
| 2026-10-29 | **Mistral Large 4 Open Weights** | ~1T; 49B active backbone / incl. embed/lm-head~52B | Multimodal MoE | 1M | Open weights (Mistral Ecosystem Open-Weight License) | 1T/49B-backbone (52B w/ embed) 1M-ctx open weights with 3 reasoning tiers & DSpark (AA 26; MaaS restricted). *(Note: Commercial MaaS hosting requires separate licensing under Mistral Ecosystem license.)* | [S332](https://mistral.ai/news/mistral-large-4-oss/) [S333](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B) |

### xAI / Grok — `Grok 1–4.7` (15 milestones)

- **Thesis:** Real-time search integration paired with large-cluster RL scaling for multi-hour coding, self-verification, and knowledge work.
- **Best evaluated for:** Search-augmented analysis, interactive coding (Cursor / Grok Build), and high-effort verification tasks.
- **Key caution:** All post-Grok-1 parameters and architectures remain undisclosed. Real-time freshness comes from live search tools, not online weight updates.

| Date | Model | Parameters (Total/Active) | Architecture | Context | Access / License | Key Feature | Sources |
|---|---|---|---|---|---|---|---|
| 2023-11-03 | **Grok-1** | 314B; active ~25% | MoE | 8K | Product beta; weights Mar 17, 2024 | 314B MoE real-time assistant debut (base weights open-sourced Mar 17, 2024). *(Note: Official article metadata date; some regions reported Nov 4.)* | [S034](https://x.ai/news/grok) [S035](https://github.com/xai-org/grok-1) |
| 2024-03-17 | **Grok-1 Base Open Weights Release** | 314B; 8 experts, top-2 | MoE | 8K | Open weights (Apache-2.0) | Apache-2.0 release of unaligned 314B MoE base weights. | [S058](https://x.ai/news/grok-os) [S035](https://github.com/xai-org/grok-1) |
| 2024-03-28 | **Grok-1.5** | Undisclosed | Undisclosed | 128K | Preview / product | 128K long-context and reasoning upgrade. | [S061](https://x.ai/news/grok-1.5) |
| 2024-04-12 | **Grok-1.5V** | Undisclosed | Undisclosed | Unverified | Multimodal preview | First multimodal visual understanding preview. | [S064](https://x.ai/news/grok-1.5v) |
| 2024-08-13 | **Grok-2 / Grok-2 mini** | Undisclosed | Undisclosed | ~128K (by tier) | Product beta; API later | Upgraded reasoning, coding, and vision (beta + later API). | [S087](https://x.ai/news/grok-2) |
| 2025-02 (mo) | **Grok 3 / Grok 3 mini** | Undisclosed | Undisclosed | API 131,072; product separate | Product launch; API later | Test-time reasoning compute and integrated live web/X search. *(Note: Livestream Feb 17 (US) vs blog Feb 19; kept at month precision.)* | [S125](https://x.ai/news/grok-3) [S126](https://artificialanalysis.ai/leaderboards/models) |
| 2025-07-09 | **Grok 4 / Heavy** | Undisclosed | Undisclosed | 256K API | API / product | High-compute reasoning flagship; Heavy tier scales parallel test-time compute. | [S168](https://x.ai/news/grok-4) |
| 2025-09-19 | **Grok 4 Fast** | Undisclosed | Undisclosed | 2M | API / product | Low-cost 2M-context fast reasoning/non-reasoning API. | [S192](https://x.ai/news/grok-4-fast) |
| 2025-11-17 | **Grok 4.1** | Undisclosed | Undisclosed | Unverified | Product | More natural dialogue and lower hallucination consumer update. | [S209](https://x.ai/news/grok-4-1) |
| 2025-11-19 | **Grok 4.1 Fast** | Undisclosed | Undisclosed | 2M | API | 2M-context rapid agentic tool-calling tier. | [S211](https://x.ai/news/grok-4-1-fast) |
| 2026 (yr) | **Grok 4.3** | Undisclosed | Undisclosed | 1M | API | Intermediate 1M-context general reasoning update on xAI API. *(Note: Confirmed on official API docs; exact launch month/day unverified (year-level).)* | [S228](https://docs.x.ai/developers/models) |
| 2026-03 (mo) | **Grok 4.20 / Multi-Agent** | Undisclosed | Undisclosed | 1M | Beta / staged API | 1M-context reasoning/non-reasoning and multi-agent API beta. *(Note: Snapshot tag 0309 is not standalone launch proof; month-level only.)* | [S228](https://docs.x.ai/developers/models) |
| 2026-07-16 | **Grok 4.5** | Undisclosed | Undisclosed | 500K | API / product | 500K-context coding and knowledge-work model co-trained with Cursor. | [S289](https://x.ai/news/grok-4-5) [S228](https://docs.x.ai/developers/models) |
| 2026-08-12 | **Grok 4.6** | Undisclosed | Undisclosed | ~500K API | API / product | Upgraded complex coding, self-verification, and safeguards. | [S301](https://x.ai/news/grok-4-6) |
| 2026-09-21 | **Grok 4.7 / Fast Service Tier** | Undisclosed | Undisclosed | 500K (AA endpoint) | API / product | Larger base + long-horizon RL flagship (500K ctx; AA v5.0.1 score 35 at xhigh; Fast is a serving tier). | [S313](https://x.ai/news/grok-4-7) [S126](https://artificialanalysis.ai/leaderboards/models) |

## 4. Primary Sources Index (365 References)

- **S001** · Official Announcement · [improving-language-understanding-with-unsupervised-learning / ](https://openai.com/index/improving-language-understanding-with-unsupervised-learning/)
- **S002** · Official Announcement · [better-language-models / ](https://openai.com/index/better-language-models/)
- **S003** · Technical Report · [2005.14165](https://arxiv.org/abs/2005.14165)
- **S004** · Official Announcement · [instruction-following / ](https://openai.com/index/instruction-following/)
- **S005** · Technical Report · [2203.02155](https://arxiv.org/abs/2203.02155)
- **S006** · Technical Report · [2204.02311](https://arxiv.org/abs/2204.02311)
- **S007** · Official Repo · [THUDM / GLM-130B](https://github.com/THUDM/GLM-130B)
- **S008** · Technical Report · [2210.02414](https://arxiv.org/abs/2210.02414)
- **S009** · Official Announcement · [chatgpt / ](https://openai.com/index/chatgpt/)
- **S010** · Official Repo · [MiniMax-AI](https://github.com/MiniMax-AI)
- **S011** · Technical Report · [2302.13971](https://arxiv.org/abs/2302.13971)
- **S012** · Official Repo · [Meta Llama Models Repository](https://github.com/meta-llama/llama-models)
- **S013** · Official Announcement · [introducing-claude](https://www.anthropic.com/news/introducing-claude)
- **S014** · Official Repo · [THUDM / ChatGLM-6B](https://github.com/THUDM/ChatGLM-6B)
- **S015** · Official Announcement · [gpt-4-research / ](https://openai.com/index/gpt-4-research/)
- **S016** · Official Blog · [technology / ai / google-palm-2-ai-large-language-model / ](https://blog.google/technology/ai/google-palm-2-ai-large-language-model/)
- **S017** · Official Announcement · [100k-context-windows](https://www.anthropic.com/news/100k-context-windows)
- **S018** · Official Announcement · [function-calling-and-other-api-updates / ](https://openai.com/index/function-calling-and-other-api-updates/)
- **S019** · Official Repo · [THUDM / ChatGLM2-6B](https://github.com/THUDM/ChatGLM2-6B)
- **S020** · Official Announcement · [claude-2](https://www.anthropic.com/news/claude-2)
- **S021** · Official Announcement · [2023 / 07 / llama-2 / ](https://about.fb.com/news/2023/07/llama-2/)
- **S022** · Model Card · [meta-llama / Llama-2-70b-chat-hf](https://huggingface.co/meta-llama/Llama-2-70b-chat-hf)
- **S023** · Official Repo · [QwenLM / Qwen](https://github.com/QwenLM/Qwen)
- **S024** · Official Announcement · [releasing-claude-instant-1-2](https://www.anthropic.com/news/releasing-claude-instant-1-2)
- **S025** · Technical Report · [2308.12950](https://arxiv.org/abs/2308.12950)
- **S026** · Model Card · [codellama / CodeLlama-34b-Instruct-hf](https://huggingface.co/codellama/CodeLlama-34b-Instruct-hf)
- **S027** · Official Repo · [QwenLM / Qwen-VL](https://github.com/QwenLM/Qwen-VL)
- **S028** · Official Announcement · [Tencent Unveils Hunyuan Announcement](https://www.tencent.com/tencent-unveils-hunyuan-its-proprietary-large-foundation-model-on-tencent-cloud/)
- **S029** · Official Announcement · [announcing-mistral-7b](https://mistral.ai/news/announcing-mistral-7b)
- **S030** · Model Card · [mistralai / Mistral-7B-v0.1](https://huggingface.co/mistralai/Mistral-7B-v0.1)
- **S031** · Official Blog · [](https://www.kimi.com/en/blog/)
- **S032** · Official Repo · [THUDM / ChatGLM3](https://github.com/THUDM/ChatGLM3)
- **S033** · Official Repo · [deepseek-ai / DeepSeek-Coder](https://github.com/deepseek-ai/DeepSeek-Coder)
- **S034** · Official Announcement · [grok](https://x.ai/news/grok)
- **S035** · Official Repo · [xai-org / grok-1](https://github.com/xai-org/grok-1)
- **S036** · Official Announcement · [new-models-and-developer-products-announced-at-devday / ](https://openai.com/index/new-models-and-developer-products-announced-at-devday/)
- **S037** · Official Announcement · [claude-2-1](https://www.anthropic.com/news/claude-2-1)
- **S038** · Official Repo · [deepseek-ai / DeepSeek-LLM](https://github.com/deepseek-ai/DeepSeek-LLM)
- **S039** · Official Blog · [technology / ai / google-gemini-ai / ](https://blog.google/technology/ai/google-gemini-ai/)
- **S040** · Technical Report · [2312.11805](https://arxiv.org/abs/2312.11805)
- **S041** · Official Announcement · [mixtral-of-experts](https://mistral.ai/news/mixtral-of-experts)
- **S042** · Model Card · [mistralai / Mixtral-8x7B-Instruct-v0.1](https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1)
- **S043** · Official Docs · [Zhipu / Z.ai Model Overview](https://docs.bigmodel.cn/cn/guide/start/model-overview)
- **S044** · Official Repo · [THUDM / GLM-4](https://github.com/THUDM/GLM-4)
- **S045** · Official Repo · [deepseek-ai / DeepSeek-MoE](https://github.com/deepseek-ai/DeepSeek-MoE)
- **S046** · Technical Report · [2401.06066](https://arxiv.org/abs/2401.06066)
- **S047** · Official Blog · [qwen1.5 / ](https://qwenlm.github.io/blog/qwen1.5/)
- **S048** · Official Repo · [deepseek-ai / DeepSeek-Math](https://github.com/deepseek-ai/DeepSeek-Math)
- **S049** · Technical Report · [2402.03300](https://arxiv.org/abs/2402.03300)
- **S050** · Official Blog · [products / gemini / bard-gemini-advanced-app / ](https://blog.google/products/gemini/bard-gemini-advanced-app/)
- **S051** · Official Blog · [technology / ai / google-gemini-next-generation-model-february-2024 / ](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/)
- **S052** · Technical Report · [2403.05530](https://arxiv.org/abs/2403.05530)
- **S053** · Official Blog · [technology / developers / gemma-open-models / ](https://blog.google/technology/developers/gemma-open-models/)
- **S054** · Model Card · [google / gemma-7b-it](https://huggingface.co/google/gemma-7b-it)
- **S055** · Official Announcement · [mistral-large](https://mistral.ai/news/mistral-large)
- **S056** · Official Announcement · [claude-3-family](https://www.anthropic.com/news/claude-3-family)
- **S057** · Official Announcement · [claude-3-haiku](https://www.anthropic.com/news/claude-3-haiku)
- **S058** · Official Announcement · [grok-os](https://x.ai/news/grok-os)
- **S059** · Official Blog · [qwen-moe / ](https://qwenlm.github.io/blog/qwen-moe/)
- **S060** · Model Card · [Qwen / Qwen1.5-MoE-A2.7B-Chat](https://huggingface.co/Qwen/Qwen1.5-MoE-A2.7B-Chat)
- **S061** · Official Announcement · [grok-1.5](https://x.ai/news/grok-1.5)
- **S062** · Technical Report · [2501.08313](https://arxiv.org/abs/2501.08313)
- **S063** · Official Docs · [OpenAI API Changelog](https://developers.openai.com/api/docs/changelog)
- **S064** · Official Announcement · [grok-1.5v](https://x.ai/news/grok-1.5v)
- **S065** · Official Announcement · [mixtral-8x22b](https://mistral.ai/news/mixtral-8x22b)
- **S066** · Model Card · [mistralai / Mixtral-8x22B-Instruct-v0.1](https://huggingface.co/mistralai/Mixtral-8x22B-Instruct-v0.1)
- **S067** · Official Announcement · [2024 / 04 / meta-ai-assistant-built-with-llama-3 / ](https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/)
- **S068** · Model Card · [meta-llama / Meta-Llama-3-70B-Instruct](https://huggingface.co/meta-llama/Meta-Llama-3-70B-Instruct)
- **S069** · Official Repo · [deepseek-ai / DeepSeek-V2](https://github.com/deepseek-ai/DeepSeek-V2)
- **S070** · Model Card · [deepseek-ai / DeepSeek-V2-Chat](https://huggingface.co/deepseek-ai/DeepSeek-V2-Chat)
- **S071** · Official Announcement · [hello-gpt-4o / ](https://openai.com/index/hello-gpt-4o/)
- **S072** · Official Blog · [technology / ai / google-gemini-update-flash-ai-assistant-io-2024 / ](https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/)
- **S073** · Official Docs · [Gemini API Release Notes](https://aistudio.google.com/docs/changelog?hl=en)
- **S074** · Official Announcement · [codestral](https://mistral.ai/news/codestral)
- **S075** · Model Card · [mistralai / Codestral-22B-v0.1](https://huggingface.co/mistralai/Codestral-22B-v0.1)
- **S076** · Model Card · [zai-org / glm-4-9b-chat](https://huggingface.co/zai-org/glm-4-9b-chat)
- **S077** · Official Blog · [qwen2 / ](https://qwenlm.github.io/blog/qwen2/)
- **S078** · Official Repo · [deepseek-ai / DeepSeek-Coder-V2](https://github.com/deepseek-ai/DeepSeek-Coder-V2)
- **S079** · Official Announcement · [claude-3-5-sonnet](https://www.anthropic.com/news/claude-3-5-sonnet)
- **S080** · Official Blog · [technology / developers / google-gemma-2 / ](https://blog.google/technology/developers/google-gemma-2/)
- **S081** · Model Card · [google / gemma-2-27b-it](https://huggingface.co/google/gemma-2-27b-it)
- **S082** · Official Announcement · [gpt-4o-mini-advancing-cost-efficient-intelligence / ](https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/)
- **S083** · Official Announcement · [2024 / 07 / open-source-ai-is-the-path-forward / ](https://about.fb.com/news/2024/07/open-source-ai-is-the-path-forward/)
- **S084** · Model Card · [meta-llama / Llama-3.1-405B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-405B-Instruct)
- **S085** · Official Announcement · [mistral-large-2407](https://mistral.ai/news/mistral-large-2407)
- **S086** · Model Card · [mistralai / Mistral-Large-Instruct-2407](https://huggingface.co/mistralai/Mistral-Large-Instruct-2407)
- **S087** · Official Announcement · [grok-2](https://x.ai/news/grok-2)
- **S088** · Official Blog · [qwen2-vl / ](https://qwenlm.github.io/blog/qwen2-vl/)
- **S089** · Official Docs · [Tencent Hunyuan Model Directory](https://hunyuan.tencent.com/model/hy-model)
- **S090** · Official Announcement · [pixtral-12b](https://mistral.ai/news/pixtral-12b)
- **S091** · Model Card · [mistralai / Pixtral-12B-2409](https://huggingface.co/mistralai/Pixtral-12B-2409)
- **S092** · Model Card · [deepseek-ai / DeepSeek-V2.5](https://huggingface.co/deepseek-ai/DeepSeek-V2.5)
- **S093** · Official Docs · [DeepSeek API Updates](https://api-docs.deepseek.com/updates/)
- **S094** · Official Announcement · [introducing-openai-o1-preview / ](https://openai.com/index/introducing-openai-o1-preview/)
- **S095** · Official Blog · [qwen2.5 / ](https://qwenlm.github.io/blog/qwen2.5/)
- **S096** · Model Card · [meta-llama / Llama-3.2-90B-Vision-Instruct](https://huggingface.co/meta-llama/Llama-3.2-90B-Vision-Instruct)
- **S097** · Official Announcement · [ministraux](https://mistral.ai/news/ministraux)
- **S098** · Official Announcement · [3-5-models-and-computer-use](https://www.anthropic.com/news/3-5-models-and-computer-use)
- **S099** · Official Docs · [Anthropic System Cards Directory](https://www.anthropic.com/system-cards)
- **S100** · Official Docs · [Anthropic Claude Models Overview](https://platform.claude.com/docs/en/models/overview)
- **S101** · Official Repo · [Tencent / Tencent-Hunyuan-Large](https://github.com/Tencent/Tencent-Hunyuan-Large)
- **S102** · Model Card · [tencent / Tencent-Hunyuan-Large](https://huggingface.co/tencent/Tencent-Hunyuan-Large)
- **S103** · Technical Report · [2411.02265](https://arxiv.org/abs/2411.02265)
- **S104** · Official Blog · [qwen2.5-coder-family / ](https://qwenlm.github.io/blog/qwen2.5-coder-family/)
- **S105** · Model Card · [Qwen / Qwen2.5-Coder-32B-Instruct](https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct)
- **S106** · Official Announcement · [pixtral-large](https://mistral.ai/news/pixtral-large)
- **S107** · Model Card · [mistralai / Pixtral-Large-Instruct-2411](https://huggingface.co/mistralai/Pixtral-Large-Instruct-2411)
- **S108** · Official Blog · [qwq-32b-preview / ](https://qwenlm.github.io/blog/qwq-32b-preview/)
- **S109** · Official Announcement · [introducing-chatgpt-pro / ](https://openai.com/index/introducing-chatgpt-pro/)
- **S110** · Model Card · [meta-llama / Llama-3.3-70B-Instruct](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct)
- **S111** · Official Blog · [technology / google-deepmind / google-gemini-ai-update-december-2024 / ](https://blog.google/technology/google-deepmind/google-gemini-ai-update-december-2024/)
- **S112** · Official Repo · [deepseek-ai / DeepSeek-V3](https://github.com/deepseek-ai/DeepSeek-V3)
- **S113** · Model Card · [deepseek-ai / DeepSeek-V3](https://huggingface.co/deepseek-ai/DeepSeek-V3)
- **S114** · Official Docs · [MiniMax Model Release Notes](https://platform.minimax.io/docs/release-notes/models)
- **S115** · Model Card · [MiniMaxAI / MiniMax-Text-01](https://huggingface.co/MiniMaxAI/MiniMax-Text-01)
- **S116** · Official Repo · [deepseek-ai / DeepSeek-R1](https://github.com/deepseek-ai/DeepSeek-R1)
- **S117** · Model Card · [deepseek-ai / DeepSeek-R1](https://huggingface.co/deepseek-ai/DeepSeek-R1)
- **S118** · Technical Report · [2501.12599](https://arxiv.org/abs/2501.12599)
- **S119** · Official Blog · [qwen2.5-1m / ](https://qwenlm.github.io/blog/qwen2.5-1m/)
- **S120** · Official Blog · [qwen2.5-max / ](https://qwenlm.github.io/blog/qwen2.5-max/)
- **S121** · Official Blog · [qwen2.5-vl / ](https://qwenlm.github.io/blog/qwen2.5-vl/)
- **S122** · Official Announcement · [mistral-small-3](https://mistral.ai/news/mistral-small-3)
- **S123** · Model Card · [mistralai / Mistral-Small-24B-Instruct-2501](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501)
- **S124** · Official Announcement · [openai-o3-mini / ](https://openai.com/index/openai-o3-mini/)
- **S125** · Official Announcement · [grok-3](https://x.ai/news/grok-3)
- **S126** · Independent Eval · [Artificial Analysis Model Leaderboard](https://artificialanalysis.ai/leaderboards/models)
- **S127** · Official Announcement · [claude-3-7-sonnet](https://www.anthropic.com/news/claude-3-7-sonnet)
- **S128** · Model Card · [moonshotai / Moonlight-16B-A3B-Instruct](https://huggingface.co/moonshotai/Moonlight-16B-A3B-Instruct)
- **S129** · Technical Report · [2502.16982](https://arxiv.org/abs/2502.16982)
- **S130** · Official Announcement · [introducing-gpt-4-5 / ](https://openai.com/index/introducing-gpt-4-5/)
- **S131** · Official Blog · [qwq-32b / ](https://qwenlm.github.io/blog/qwq-32b/)
- **S132** · Model Card · [Qwen / QwQ-32B](https://huggingface.co/Qwen/QwQ-32B)
- **S133** · Official Blog · [technology / developers / gemma-3 / ](https://blog.google/technology/developers/gemma-3/)
- **S134** · Model Card · [google / gemma-3-27b-it](https://huggingface.co/google/gemma-3-27b-it)
- **S135** · Official Announcement · [mistral-small-3-1](https://mistral.ai/news/mistral-small-3-1)
- **S136** · Model Card · [mistralai / Mistral-Small-3.1-24B-Instruct-2503](https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503)
- **S137** · Model Card · [deepseek-ai / DeepSeek-V3-0324](https://huggingface.co/deepseek-ai/DeepSeek-V3-0324)
- **S138** · Official Blog · [technology / google-deepmind / gemini-model-thinking-updates-march-2025 / ](https://blog.google/technology/google-deepmind/gemini-model-thinking-updates-march-2025/)
- **S139** · Official Blog · [qwen2.5-omni / ](https://qwenlm.github.io/blog/qwen2.5-omni/)
- **S140** · Model Card · [Qwen / Qwen2.5-Omni-7B](https://huggingface.co/Qwen/Qwen2.5-Omni-7B)
- **S141** · Model Card · [meta-llama / Llama-4-Maverick-17B-128E-Instruct](https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct)
- **S142** · Model Card · [meta-llama / Llama-4-Scout-17B-16E-Instruct](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct)
- **S143** · Model Card · [moonshotai / Kimi-VL-A3B-Thinking](https://huggingface.co/moonshotai/Kimi-VL-A3B-Thinking)
- **S144** · Model Card · [zai-org / GLM-4-32B-0414](https://huggingface.co/zai-org/GLM-4-32B-0414)
- **S145** · Official Announcement · [gpt-4-1 / ](https://openai.com/index/gpt-4-1/)
- **S146** · Official Announcement · [introducing-o3-and-o4-mini / ](https://openai.com/index/introducing-o3-and-o4-mini/)
- **S147** · Official Blog · [qwen3 / ](https://qwenlm.github.io/blog/qwen3/)
- **S148** · Model Card · [Qwen / Qwen3-235B-A22B](https://huggingface.co/Qwen/Qwen3-235B-A22B)
- **S149** · Official Repo · [XiaomiMiMo / MiMo](https://github.com/XiaomiMiMo/MiMo)
- **S150** · Model Card · [XiaomiMiMo / MiMo-7B-RL](https://huggingface.co/XiaomiMiMo/MiMo-7B-RL)
- **S151** · Official Announcement · [mistral-medium-3](https://mistral.ai/news/mistral-medium-3)
- **S152** · Model Card · [google / gemma-3n-E4B-it](https://huggingface.co/google/gemma-3n-E4B-it)
- **S153** · Official Announcement · [devstral](https://mistral.ai/news/devstral)
- **S154** · Model Card · [mistralai / Devstral-Small-2505](https://huggingface.co/mistralai/Devstral-Small-2505)
- **S155** · Official Announcement · [claude-4](https://www.anthropic.com/news/claude-4)
- **S156** · Model Card · [deepseek-ai / DeepSeek-R1-0528](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528)
- **S157** · Model Card · [XiaomiMiMo / MiMo-7B-RL-0530](https://huggingface.co/XiaomiMiMo/MiMo-7B-RL-0530)
- **S158** · Model Card · [XiaomiMiMo / MiMo-VL-7B-RL](https://huggingface.co/XiaomiMiMo/MiMo-VL-7B-RL)
- **S159** · Official Announcement · [magistral](https://mistral.ai/news/magistral)
- **S160** · Model Card · [mistralai / Magistral-Small-2506](https://huggingface.co/mistralai/Magistral-Small-2506)
- **S161** · Official Docs · [o3-pro](https://developers.openai.com/api/docs/models/o3-pro)
- **S162** · Model Card · [moonshotai / Kimi-Dev-72B](https://huggingface.co/moonshotai/Kimi-Dev-72B)
- **S163** · Model Card · [MiniMaxAI / MiniMax-M1-80k](https://huggingface.co/MiniMaxAI/MiniMax-M1-80k)
- **S164** · Technical Report · [2506.13585](https://arxiv.org/abs/2506.13585)
- **S165** · Official Docs · [Tencent Cloud Hunyuan API Specs](https://cloud.tencent.com/document/product/1729/104753)
- **S166** · Official Repo · [Tencent-Hunyuan / Hunyuan-A13B](https://github.com/Tencent-Hunyuan/Hunyuan-A13B)
- **S167** · Model Card · [tencent / Hunyuan-A13B-Instruct](https://huggingface.co/tencent/Hunyuan-A13B-Instruct)
- **S168** · Official Announcement · [grok-4](https://x.ai/news/grok-4)
- **S169** · Model Card · [moonshotai / Kimi-K2-Instruct](https://huggingface.co/moonshotai/Kimi-K2-Instruct)
- **S170** · Official Repo · [MoonshotAI / Kimi-K2](https://github.com/MoonshotAI/Kimi-K2)
- **S171** · Model Card · [Qwen / Qwen3-235B-A22B-Instruct-2507](https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507)
- **S172** · Model Card · [Qwen / Qwen3-235B-A22B-Thinking-2507](https://huggingface.co/Qwen/Qwen3-235B-A22B-Thinking-2507)
- **S173** · Official Blog · [qwen3-coder / ](https://qwenlm.github.io/blog/qwen3-coder/)
- **S174** · Model Card · [Qwen / Qwen3-Coder-480B-A35B-Instruct](https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct)
- **S175** · Official Blog · [glm-4.5](https://z.ai/blog/glm-4.5)
- **S176** · Model Card · [zai-org / GLM-4.5](https://huggingface.co/zai-org/GLM-4.5)
- **S177** · Model Card · [XiaomiMiMo / MiMo-VL-7B-RL-2508](https://huggingface.co/XiaomiMiMo/MiMo-VL-7B-RL-2508)
- **S178** · Official Docs · [mistral-medium-3-1-25-08](https://docs.mistral.ai/models/mistral-medium-3-1-25-08)
- **S179** · Official Blog · [products / gemini / gemini-2-5-deep-think / ](https://blog.google/products/gemini/gemini-2-5-deep-think/)
- **S180** · Official Announcement · [claude-opus-4-1](https://www.anthropic.com/news/claude-opus-4-1)
- **S181** · Official Announcement · [introducing-gpt-oss / ](https://openai.com/index/introducing-gpt-oss/)
- **S182** · Model Card · [openai / gpt-oss-120b](https://huggingface.co/openai/gpt-oss-120b)
- **S183** · Official Announcement · [introducing-gpt-5 / ](https://openai.com/index/introducing-gpt-5/)
- **S184** · Official Docs · [gpt-5](https://developers.openai.com/api/docs/models/gpt-5)
- **S185** · Model Card · [zai-org / GLM-4.5V](https://huggingface.co/zai-org/GLM-4.5V)
- **S186** · Model Card · [deepseek-ai / DeepSeek-V3.1](https://huggingface.co/deepseek-ai/DeepSeek-V3.1)
- **S187** · Official Catalog · [Tencent Hunyuan Vision Model Catalog](https://hunyuan.tencent.com/modelSquare/home/list?modelKey=VisionUnderstand)
- **S188** · Model Card · [moonshotai / Kimi-K2-Instruct-0905](https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905)
- **S189** · Model Card · [Qwen / Qwen3-Next-80B-A3B-Instruct](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct)
- **S190** · Official Announcement · [introducing-upgrades-to-codex / ](https://openai.com/index/introducing-upgrades-to-codex/)
- **S191** · Official Docs · [gpt-5-codex](https://developers.openai.com/api/docs/models/gpt-5-codex)
- **S192** · Official Announcement · [grok-4-fast](https://x.ai/news/grok-4-fast)
- **S193** · Model Card · [deepseek-ai / DeepSeek-V3.1-Terminus](https://huggingface.co/deepseek-ai/DeepSeek-V3.1-Terminus)
- **S194** · Official Blog · [qwen3-max](https://qwen.ai/blog?id=qwen3-max)
- **S195** · Official Blog · [qwen3-omni](https://qwen.ai/blog?id=qwen3-omni)
- **S196** · Model Card · [Qwen / Qwen3-Omni-30B-A3B-Instruct](https://huggingface.co/Qwen/Qwen3-Omni-30B-A3B-Instruct)
- **S197** · Official Blog · [qwen3-vl](https://qwen.ai/blog?id=qwen3-vl)
- **S198** · Model Card · [Qwen / Qwen3-VL-235B-A22B-Instruct](https://huggingface.co/Qwen/Qwen3-VL-235B-A22B-Instruct)
- **S199** · Official Announcement · [claude-sonnet-4-5](https://www.anthropic.com/news/claude-sonnet-4-5)
- **S200** · Model Card · [deepseek-ai / DeepSeek-V3.2-Exp](https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Exp)
- **S201** · Official Blog · [glm-4.6](https://z.ai/blog/glm-4.6)
- **S202** · Model Card · [zai-org / GLM-4.6](https://huggingface.co/zai-org/GLM-4.6)
- **S203** · Official Announcement · [claude-haiku-4-5](https://www.anthropic.com/news/claude-haiku-4-5)
- **S204** · Model Card · [MiniMaxAI / MiniMax-M2](https://huggingface.co/MiniMaxAI/MiniMax-M2)
- **S205** · Model Card · [moonshotai / Kimi-Linear-48B-A3B-Instruct](https://huggingface.co/moonshotai/Kimi-Linear-48B-A3B-Instruct)
- **S206** · Model Card · [moonshotai / Kimi-K2-Thinking](https://huggingface.co/moonshotai/Kimi-K2-Thinking)
- **S207** · Official Blog · [kimi-k2-thinking](https://www.kimi.com/en/blog/kimi-k2-thinking)
- **S208** · Official Announcement · [gpt-5-1 / ](https://openai.com/index/gpt-5-1/)
- **S209** · Official Announcement · [grok-4-1](https://x.ai/news/grok-4-1)
- **S210** · Official Announcement · [gpt-5-1-codex-max / ](https://openai.com/index/gpt-5-1-codex-max/)
- **S211** · Official Announcement · [grok-4-1-fast](https://x.ai/news/grok-4-1-fast)
- **S212** · Official Announcement · [claude-opus-4-5](https://www.anthropic.com/news/claude-opus-4-5)
- **S213** · Model Card · [deepseek-ai / DeepSeek-V3.2](https://huggingface.co/deepseek-ai/DeepSeek-V3.2)
- **S214** · Model Card · [deepseek-ai / DeepSeek-V3.2-Speciale](https://huggingface.co/deepseek-ai/DeepSeek-V3.2-Speciale)
- **S215** · Official Announcement · [mistral-3](https://mistral.ai/news/mistral-3)
- **S216** · Model Card · [mistralai / Mistral-Large-3-675B-Instruct-2512](https://huggingface.co/mistralai/Mistral-Large-3-675B-Instruct-2512)
- **S217** · Model Card · [zai-org / GLM-4.6V](https://huggingface.co/zai-org/GLM-4.6V)
- **S218** · Model Card · [zai-org / GLM-4.6V-Flash](https://huggingface.co/zai-org/GLM-4.6V-Flash)
- **S219** · Official Announcement · [devstral-2-vibe-cli](https://mistral.ai/news/devstral-2-vibe-cli)
- **S220** · Model Card · [mistralai / Devstral-2-123B-Instruct-2512](https://huggingface.co/mistralai/Devstral-2-123B-Instruct-2512)
- **S221** · Official Docs · [gpt-5.2](https://developers.openai.com/api/docs/models/gpt-5.2)
- **S222** · Official Repo · [XiaomiMiMo / MiMo-V2-Flash](https://github.com/XiaomiMiMo/MiMo-V2-Flash)
- **S223** · Model Card · [XiaomiMiMo / MiMo-V2-Flash](https://huggingface.co/XiaomiMiMo/MiMo-V2-Flash)
- **S224** · Official Announcement · [introducing-gpt-5-2-codex / ](https://openai.com/index/introducing-gpt-5-2-codex/)
- **S225** · Official Blog · [glm-4.7](https://z.ai/blog/glm-4.7)
- **S226** · Model Card · [zai-org / GLM-4.7](https://huggingface.co/zai-org/GLM-4.7)
- **S227** · Model Card · [MiniMaxAI / MiniMax-M2.1](https://huggingface.co/MiniMaxAI/MiniMax-M2.1)
- **S228** · Official Docs · [xAI Grok API Models Documentation](https://docs.x.ai/developers/models)
- **S229** · Model Card · [zai-org / GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash)
- **S230** · Official Blog · [qwen3-max-thinking](https://qwen.ai/blog?id=qwen3-max-thinking)
- **S231** · Model Card · [moonshotai / Kimi-K2.5](https://huggingface.co/moonshotai/Kimi-K2.5)
- **S232** · Official Blog · [kimi-k2-5](https://www.kimi.com/en/blog/kimi-k2-5)
- **S233** · Model Card · [MiniMaxAI / MiniMax-M2.5](https://huggingface.co/MiniMaxAI/MiniMax-M2.5)
- **S234** · Model Card · [Qwen / Qwen3.5-122B-A10B](https://huggingface.co/Qwen/Qwen3.5-122B-A10B)
- **S235** · Model Card · [Qwen / Qwen3.5-27B](https://huggingface.co/Qwen/Qwen3.5-27B)
- **S236** · Model Card · [Qwen / Qwen3-Coder-Next](https://huggingface.co/Qwen/Qwen3-Coder-Next)
- **S237** · Official Blog · [qwen3-coder-next](https://qwen.ai/blog?id=qwen3-coder-next)
- **S238** · Official Announcement · [claude-opus-4-6](https://www.anthropic.com/news/claude-opus-4-6)
- **S239** · Official Announcement · [introducing-gpt-5-3-codex / ](https://openai.com/index/introducing-gpt-5-3-codex/)
- **S240** · Official Repo · [Z.ai GLM-5 Repository](https://github.com/zai-org/GLM-5)
- **S241** · Model Card · [zai-org / GLM-5](https://huggingface.co/zai-org/GLM-5)
- **S242** · Official Blog · [glm-5](https://z.ai/blog/glm-5)
- **S243** · Official Announcement · [introducing-gpt-5-3-codex-spark / ](https://openai.com/index/introducing-gpt-5-3-codex-spark/)
- **S244** · Model Card · [Qwen / Qwen3.5-397B-A17B](https://huggingface.co/Qwen/Qwen3.5-397B-A17B)
- **S245** · Official Blog · [qwen3.5](https://qwen.ai/blog?id=qwen3.5)
- **S246** · Official Announcement · [claude-sonnet-4-6](https://www.anthropic.com/news/claude-sonnet-4-6)
- **S247** · Official Blog · [innovation-and-ai / models-and-research / gemini-models / gemini-3-1-pro / ](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/)
- **S248** · Official Site · [Xiaomi MiMo Research Hub](https://mimo.xiaomi.com/)
- **S249** · Model Card · [Qwen / Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B)
- **S250** · Official Docs · [gpt-5.3-chat-latest](https://developers.openai.com/api/docs/models/gpt-5.3-chat-latest)
- **S251** · Official Docs · [gpt-5.4](https://developers.openai.com/api/docs/models/gpt-5.4)
- **S252** · Official Announcement · [mistral-small-4 / ](https://mistral.ai/news/mistral-small-4/)
- **S253** · Model Card · [mistralai / Mistral-Small-4-119B-2603](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)
- **S254** · Official Docs · [gpt-5.4-mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini)
- **S255** · Model Card · [MiniMaxAI / MiniMax-M2.7](https://huggingface.co/MiniMaxAI/MiniMax-M2.7)
- **S256** · Model Card · [deepseek-ai / DeepSeek-V4-Pro](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)
- **S257** · Model Card · [moonshotai / Kimi-K2.6](https://huggingface.co/moonshotai/Kimi-K2.6)
- **S258** · Model Card · [XiaomiMiMo / MiMo-V2.5](https://huggingface.co/XiaomiMiMo/MiMo-V2.5)
- **S259** · Model Card · [XiaomiMiMo / MiMo-V2.5-Pro](https://huggingface.co/XiaomiMiMo/MiMo-V2.5-Pro)
- **S260** · Model Card · [Qwen / Qwen3.6-35B-A3B](https://huggingface.co/Qwen/Qwen3.6-35B-A3B)
- **S261** · Model Card · [Qwen / Qwen3.6-27B](https://huggingface.co/Qwen/Qwen3.6-27B)
- **S262** · Model Card · [google / gemma-4-31B-it](https://huggingface.co/google/gemma-4-31B-it)
- **S263** · Official Blog · [qwen3.6](https://qwen.ai/blog?id=qwen3.6)
- **S264** · Official Blog · [glm-5.1](https://z.ai/blog/glm-5.1)
- **S265** · Model Card · [zai-org / GLM-5.1](https://huggingface.co/zai-org/GLM-5.1)
- **S266** · Official Announcement · [2026 / 04 / introducing-muse-spark-meta-superintelligence-labs / ](https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/)
- **S267** · Official Announcement · [claude-opus-4-7](https://www.anthropic.com/news/claude-opus-4-7)
- **S268** · Model Card · [tencent / Hy3-preview](https://huggingface.co/tencent/Hy3-preview)
- **S269** · Official Announcement · [Tencent Hy3 GA Announcement](https://www.tencent.com/en-us/articles/2202386.html)
- **S270** · Official Announcement · [introducing-gpt-5-5 / ](https://openai.com/index/introducing-gpt-5-5/)
- **S271** · Official Blog · [innovation-and-ai / models-and-research / gemini-models / gemini-3-5 / ](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/)
- **S272** · Official Blog · [qwen3.7](https://qwen.ai/blog?id=qwen3.7)
- **S273** · Official Announcement · [vibe-remote-agents-mistral-medium-3-5](https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5)
- **S274** · Model Card · [mistralai / Mistral-Medium-3.5-128B](https://huggingface.co/mistralai/Mistral-Medium-3.5-128B)
- **S275** · Official Announcement · [claude-opus-4-8](https://www.anthropic.com/news/claude-opus-4-8)
- **S276** · Official Blog · [qwen3.7-plus](https://qwen.ai/blog?id=qwen3.7-plus)
- **S277** · Model Card · [MiniMaxAI / MiniMax-M3](https://huggingface.co/MiniMaxAI/MiniMax-M3)
- **S278** · Official Announcement · [redeploying-fable-5](https://www.anthropic.com/news/redeploying-fable-5)
- **S279** · Model Card · [moonshotai / Kimi-K2.7-Code](https://huggingface.co/moonshotai/Kimi-K2.7-Code)
- **S280** · Official Docs · [Kimi Code What’s New](https://www.kimi.com/code/docs/en/kimi-code/whats-new.html)
- **S281** · Official Blog · [glm-5.2](https://z.ai/blog/glm-5.2)
- **S282** · Model Card · [zai-org / GLM-5.2](https://huggingface.co/zai-org/GLM-5.2)
- **S283** · Official Announcement · [claude-sonnet-5](https://www.anthropic.com/news/claude-sonnet-5)
- **S284** · Model Card · [tencent / Hy3](https://huggingface.co/tencent/Hy3)
- **S285** · Official Research · [introducing-muse-spark-meta-model-api](https://research.meta.ai/blog/introducing-muse-spark-meta-model-api)
- **S286** · Official Docs · [gpt-5.6-sol](https://developers.openai.com/api/docs/models/gpt-5.6-sol)
- **S287** · Model Card · [moonshotai / Kimi-K3](https://huggingface.co/moonshotai/Kimi-K3)
- **S288** · Official Blog · [kimi-k3](https://www.kimi.com/en/blog/kimi-k3)
- **S289** · Official Announcement · [grok-4-5](https://x.ai/news/grok-4-5)
- **S290** · Official Announcement · [claude-opus-5](https://www.anthropic.com/news/claude-opus-5)
- **S291** · Model Card · [deepseek-ai / DeepSeek-V4-Flash-0731](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731)
- **S292** · Official Blog · [glm-5.3-flash](https://z.ai/blog/glm-5.3-flash)
- **S293** · Model Card · [zai-org / GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash)
- **S294** · Model Card · [Qwen / Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B)
- **S295** · Official Blog · [qwen3.8](https://qwen.ai/blog?id=qwen3.8)
- **S296** · Model Card · [Qwen / Qwen3.8-Flash-Next](https://huggingface.co/Qwen/Qwen3.8-Flash-Next)
- **S297** · Official Blog · [qwen3.8-flash-next](https://qwen.ai/blog?id=qwen3.8-flash-next)
- **S298** · Model Card · [Qwen / Qwen3.8-2.4T-A95B](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B)
- **S299** · Official Research · [introducing-muse-code-and-muse-spark-1-2](https://research.meta.ai/blog/introducing-muse-code-and-muse-spark-1-2)
- **S300** · Official Research · [introducing-muse-glimmer-open-agentic-model](https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model)
- **S301** · Official Announcement · [grok-4-6](https://x.ai/news/grok-4-6)
- **S302** · Model Card · [deepseek-ai / DeepSeek-V4-Pro-0813](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813)
- **S303** · Official Blog · [glm-5.3](https://z.ai/blog/glm-5.3)
- **S304** · Model Card · [zai-org / GLM-5.3](https://huggingface.co/zai-org/GLM-5.3)
- **S305** · Model Card · [tencent / Hy4-preview](https://huggingface.co/tencent/Hy4-preview)
- **S306** · Official Announcement · [Tencent Hy4 Preview Announcement](https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/)
- **S307** · Model Card · [deepseek-ai / DeepSeek-V4-Flash-Vision-Exp](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-Vision-Exp)
- **S308** · Model Card · [XiaomiMiMo / MiMo-V2.6-Pro-MOPD](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-MOPD)
- **S309** · Model Card · [XiaomiMiMo / MiMo-V2.6-Flash-MOPD](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-MOPD)
- **S310** · Official Research · [introducing-muse-spark-1-3](https://research.meta.ai/blog/introducing-muse-spark-1-3)
- **S311** · Official Docs · [gpt-6-astra](https://developers.openai.com/api/docs/models/gpt-6-astra)
- **S312** · Model Card · [deepseek-ai / DeepSeek-V4.1-Flash](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)
- **S313** · Official Announcement · [grok-4-7](https://x.ai/news/grok-4-7)
- **S314** · Official Announcement · [claude-opus-5-5](https://www.anthropic.com/news/claude-opus-5-5)
- **S315** · Official Announcement · [Xiaomi MiMo-V2.6 Release Announcement](https://mimo.xiaomi.com/mimo-v2-6)
- **S316** · Model Card · [XiaomiMiMo / MiMo-V2.6-Pro-RL](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL)
- **S317** · Model Card · [XiaomiMiMo / MiMo-V2.6-Flash-RL](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-RL)
- **S318** · Official Docs · [gpt-6-sol](https://developers.openai.com/api/docs/models/gpt-6-sol)
- **S319** · Official Announcement · [claude-sonnet-5-5](https://www.anthropic.com/news/claude-sonnet-5-5)
- **S320** · Official Docs · [gpt-6.1-sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol)
- **S321** · Official Announcement · [mistral-large-4 / ](https://mistral.ai/news/mistral-large-4/)
- **S322** · Official Announcement · [claude-haiku-5-5](https://www.anthropic.com/news/claude-haiku-5-5)
- **S323** · Official Announcement · [2026 / 10 / introducing-muse-wonder-models / ](https://about.fb.com/news/2026/10/introducing-muse-wonder-models/)
- **S324** · Official Docs · [Gemini 4 Argon Model Docs](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon?hl=en)
- **S325** · Official Research · [muse-spark-open](https://research.meta.ai/blog/muse-spark-open)
- **S326** · Model Card · [deepseek-ai / DeepSeek-V4.1-Flash-1017](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017)
- **S327** · Model Card · [MiniMaxAI / MiniMax-M3.1-Flash](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash)
- **S328** · Official Blog · [kimi-k3-1-pro](https://www.kimi.com/en/blog/kimi-k3-1-pro)
- **S329** · Model Card · [moonshotai / Kimi-K3.1-Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)
- **S330** · Official Docs · [gpt-6.1-terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra)
- **S331** · Official Blog · [innovation-and-ai / models-and-research / gemini-models / introducing-gemini-4-carbon / ](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/)
- **S332** · Official Announcement · [mistral-large-4-oss / ](https://mistral.ai/news/mistral-large-4-oss/)
- **S333** · Model Card · [mistralai / Mistral-Large-4-1T-A52B](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B)
- **S334** · Official Announcement · [Tencent Launches Hy4 GA Announcement](https://www.tencent.com/zh-hk/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/)
- **S335** · Model Card · [tencent / Hy4](https://huggingface.co/tencent/Hy4)
- **S336** · Official Docs · [gpt-6-cyber](https://developers.openai.com/api/docs/models/gpt-6-cyber)
- **S337** · Official Announcement · [Introducing Claude Fable 5.2 & Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- **S338** · Official Research · [muse-ember](https://research.meta.ai/blog/muse-ember)
- **S339** · Official Docs · [Gemini 4 Carbon Model Docs](https://aistudio.google.com/docs/models/gemini-4-carbon)
- **S340** · Official Docs · [Gemini 4 Hydrogen Model Docs](https://aistudio.google.com/docs/models/gemini-4-hydrogen)
- **S341** · Official Announcement · [Tencent Launches Hy4 flash Announcement](https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/)
- **S342** · Official Research · [Tencent Hy4 flash Research Note](https://hy.tencent.com/research/hy4-flash)
- **S343** · Official Announcement · [Alibaba Cloud Unveils Qwen4-Max](https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max)
- **S344** · Official Docs · [Qwen4-Max API Specs & Pricing](https://www.qwencloud.com/models/qwen4-max)
- **S345** · Official Blog · [qwen4-max](https://qwen.ai/blog?id=qwen4-max)
- **S346** · Official Announcement · [introducing-gpt-6-2-astra-sol / ](https://openai.com/index/introducing-gpt-6-2-astra-sol/)
- **S347** · Official Announcement · [Introducing Gemini 4 Neon (Google Blog)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)
- **S348** · Model Card · [Gemini 4 Neon Model Card (DeepMind)](https://deepmind.google/models/model-cards/gemini-4-neon/)
- **S349** · Official Blog · [glm-5.4](https://z.ai/blog/glm-5.4)
- **S350** · Official Docs · [Z.ai GLM-5.4 Developer Overview](https://docs.z.ai/guides/llm/glm-5.4)
- **S351** · Independent Eval · [Artificial Analysis: GLM-5.4](https://artificialanalysis.ai/models/glm-5-4)
- **S352** · Official Repo · [MiniMax-AI/MiniMax-M4 Official Repository](https://github.com/MiniMax-AI/MiniMax-M4)
- **S353** · Independent Eval · [Artificial Analysis: MiniMax M4](https://artificialanalysis.ai/models/minimax-m4/providers)
- **S354** · Model Card · [Qwen / Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- **S355** · Model Card · [blog / qwen4](https://huggingface.co/blog/qwen4)
- **S356** · Official Announcement · [introducing-gpt-6-3-astra / ](https://openai.com/index/introducing-gpt-6-3-astra/)
- **S357** · Official Docs · [gpt-6.3-astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- **S358** · Independent Eval · [Artificial Analysis: GPT-6.3 Astra](https://artificialanalysis.ai/models/gpt-6-3-astra)
- **S359** · Model Card · [deepseek-ai / DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)
- **S360** · Official Repo · [deepseek-ai / deepseek-recipe](https://github.com/deepseek-ai/deepseek-recipe)
- **S361** · Official Announcement · [Introducing Amazon Ergo (About Amazon)](https://www.aboutamazon.com/amazon-ergo)
- **S362** · Independent Analysis · [Step 5 vs Kimi K3.1 Pro AA v5 Analysis](https://www.openlux.ai/ai-news/397)
- **S363** · Model Card · [thinkingmachines / Inkling-2-Small](https://huggingface.co/thinkingmachines/Inkling-2-Small)
- **S364** · Model Card · [thinkingmachines / Inkling-2-Mini](https://huggingface.co/thinkingmachines/Inkling-2-Mini)
- **S365** · Independent Eval · [AA Intelligence Index v5 Methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking)
