# Evidence Policy & Verification Ledger

**Snapshot date:** `2026-12-14`  
**Scope:** 13 core frontier LLM lineages (`287` verified release milestones, 2018–2026) + 3 late-2026 emerging frontier entrants (`Amazon Ergo 1.0`, `StepFun Step 5`, `Thinking Machines Inkling 2`) + `18` audited RSI systems.

## 1. Epistemic Principles

1. **Primary sources first.** Every milestone links directly to official vendor announcements, API changelogs, Hugging Face / GitHub model cards, arXiv technical reports, or independent benchmark methodologies (indexed in [`data/sources.json`](data/sources.json)).
2. **Preserve date precision—never fabricate days.**
   - `YYYY-MM-DD` (`day`): confirmed from an official launch announcement, changelog entry, or verified publication timestamp.
   - `YYYY-MM` (`month`) / `YYYY` (`year`): explicitly rendered with hollow dots and dashed uncertainty bars in swimlanes. Hugging Face repository creation timestamps (`createdAt`) are **never** substituted for public release dates.
3. **Separate distinct launch events.** Announcement, restricted preview, API GA, consumer product rollout, and downloadable open-weight publication are recorded separately when they occur on different dates (e.g., Gemini 4 Carbon preview Oct 28 vs GA Nov 10; Mistral Large 4 preview Oct 6 vs open weights Oct 29; GLM-5.4 Coding Plan Nov 23 vs API GA Dec 2; Inkling 2 Small Tinker preview Nov 5 vs Apache-2.0 HF weights Nov 12).
4. **No rumor parameters.** Undisclosed proprietary parameter counts and Dense/MoE designs (e.g., post-GPT-4 OpenAI, Claude, Gemini 4, Muse Wonder/Ember, post-Grok-1) are explicitly marked `Undisclosed`.
5. **Decompose auxiliary parameter tables.** Static O(1) lookup tables (`Engram` / `PLE n-gram` embeddings), vision encoders (`ViT`), and speculative decoding drafters (`MTP` / `DFly2` / `DSpark`) are reported separately from the language MoE backbone so numbers remain comparable (e.g., Qwen4-35B-A3B = 35B/3B active + 20B PLE + 2B MTP = 56.8B stored).
6. **Open Weights ≠ OSI Open Source.** Permissive licenses (`MIT`, `Apache-2.0`) are separated from custom commercial or MaaS/MAU-restricted licenses (`Llama`, `Muse Model License`, `Kimi K3.1 Pro License`, `Mistral Ecosystem Open-Weight License`, `Tencent Hy License 1.0`). Announced *"weights to follow"* commitments (`MiniMax M4`, `GLM-5.4`, `Step 5`) are **not** marked as open weights until downloadable checkpoints exist.
7. **Benchmark comparability.** All leaderboard rows come from **Artificial Analysis Intelligence Index v5.0.2** (as of `2026-12-14`; same 9-eval 4-pillar v5 scale introduced Oct 2026, equally weighting Knowledge Work, Coding, Science, and General Knowledge at 25% each). Legacy `v4.3.2` scores are never subtracted from `v5.0.x`. Missing runs (`Muse Wonder` API cost/time, `Qwen4-35B-A3B` task time) are marked `N/A`—never zero-filled or replaced with vendor self-reported benchmarks.
8. **RSI boundary.** Weight updates (`θ`), automated model R&D pipelines (`R`), and frozen-base harness/infra/search evolution (`H`) are strictly separated. Self-grading without an immutable held-out verifier is treated as unverified.

## 2. Excluded / Deferred Claims (As of 2026-12-14)

- **Llama 4 Behemoth:** Training preview only; no downloadable weights or GA endpoint.
- **DeepSeek-V4.1-Pro / GPT-5.7 / Grok 5 / Nemotron 4 Super:** Announced/rumored for future release (`Nemotron 4 Super` slated for early 2027); not counted as shipped models as of `2026-12-14`.
- **MiniMax M4, GLM-5.4 & Step 5 open weights:** Officially announced as planned/pending safety review; tracked transparently as pending rather than live open weights.
- **Pure image/video generators, pure TTS/ASR, embedding models, and rerankers:** Tracked outside the general-LLM lineage timeline count.

## 3. Automated Validation

Every commit is validated by `.github/workflows/validate.yml` running `npm run check`, `npm test`, and `npm run audit:health`, verifying:
- Unique IDs, valid calendar dates (`<= asOf`), valid family & source references, HTTPS URLs, and zero duplicate source URLs
- Zero untranslated CJK leaks in English structured catalog fields, complete EN/ZH bilingual parity, and zero shell-expanded price corruption
- Exact synchronization between `data/`, all 8 SVGs in `assets/`, `assets/bundle.js`, `CATALOG.md`, `docs/glossary.{en,zh-CN}.md`, and auto-synced sections of `README.md` / `README.zh-CN.md`
