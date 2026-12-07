# Debt ledger — follow-ups (no issue tracker in this project)

Newest first. One line each: what, why it matters, where. Remove a line when it ships (and say so in the commit).

- Price-drop alerts send nothing until a verified Resend domain (`LEAD_EMAIL_FROM`) exists — waiting on the owner's domain.
- SMS phone verification for leads — deferred by the owner; needed before insurance-agency pricing talks.
- Calibrate the used-price estimate (`src/features/browse/model/usedValue.ts`) against `price_reports` once there are enough reports.
- Car photos: Wikipedia search fallback is unverified from the sandbox — check `/cars` and quiz results for missing photos in a real browser.
- `.git/gc.log` warns about too many loose objects — run `git prune` in a clean checkout.
- Licensing table (`src/data/licenceFees.json`) must be replaced every April from the Ministry of Transport fee sheet; the price group uses today's thresholds with the launch price (approximate for old cars). `scripts/validate-tco.ts` (legacy DB check) still assumes ₪121.
- Insurance and maintenance curves in `usedCost.ts` are our own estimates — calibrate against real quotes / garage prices when partners send them.
- **Model years 2000–2011 missing** (owner request 2026-12-06): catalog starts 2010 (`generations.ts`) / used 2012 (`FIRST_USED_YEAR`). Needs sourced data per model via the daily data agent (`COVERAGE.md`); never invent. Lower `FIRST_USED_YEAR` only after sourced facts exist. Ask owner which models to prioritise.
- **2000–2011 batch 1 (2026-12-07):** Toyota (Corolla E120, Yaris XP10/XP90, RAV4 XA20, Camry XV30, Avensis T250, Prius XW20, Land Cruiser J120; start years of E150/XA30/XV40/Auris/Aygo/Hilux moved earlier), Mazda3 BK, Octavia Mk1/Mk2, Elantra XD/HD. Codes and years are general knowledge; engines sold in Israel, hp and consumption are NOT verified (notes say so), NCAP left null. Next: Hyundai, Kia, Mazda (rest), Skoda, Suzuki, Mitsubishi… in order of how common they are. `FIRST_USED_YEAR` in expandedCatalog.ts is still 2012 (used-price estimates for 2000–2011 need a sourced depreciation basis).
