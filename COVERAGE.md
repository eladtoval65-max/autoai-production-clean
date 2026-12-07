# Catalog coverage plan

Goal: every car model marketed new in Israel today, plus every model sold here since 2010 that is common on the used market,
appears in `generations.ts` (browse by make), and the popular ones also appear in the recommendation catalog.
The daily market agent works through this list top to bottom and ticks items off. Owner can reorder or add lines at any time.

## Rules
- Source for "marketed in Israel": the importer price list as shown on carzone.co.il brand pages (or cartube.co.il price list).
- A model goes into `generations.ts` when its generations since 2010, engines and status can be stated; Euro NCAP only when confirmed.
- A model goes into the recommendation catalog only when list price, powertrain and consumption are verified from a model page.
- Up to 8 models into `generations.ts` and up to 3 into the catalog per daily run. Quality over speed.

## Queue — missing models of makes already covered
- [x] Toyota: Aygo X, Corolla Cross, C-HR+, Camry, Land Cruiser, Hilux (2026-10-20)
- [x] Toyota: Prius (used) (2026-10-20)
- [x] Hyundai: Venue (2026-10-20)
- [x] Hyundai: Kona, Kona Electric, Ioniq 6, Santa Fe, Sonata (still on sale), i30 (used) (2026-10-20)
- [x] Kia: Stonic (2026-10-20)
- [x] Kia: EV3, Sorento, Carnival, EV9, Ceed (used), Rio (used) (2026-10-20)
- [ ] Kia: Carnival YP generation (2014–2020) and Ceed ED (2010–2012) not filled — Wikipedia page lacked the details; JD/CD/UB horsepower not tied to a generation
- [x] Mazda: CX-90, Mazda6 (used), CX-3 (used) (2026-10-20)
- [ ] Mazda6 GH generation (2010–2012): engines/hp for Israel not on Wikipedia, not filled
- [x] Skoda: Fabia, Scala, Elroq, Enyaq, Rapid (used), Yeti (used) (2026-10-20)
- [ ] Skoda: carzone.co.il/Skoda/ brand page could not be read this run — prices taken from model/compare pages; re-check full ranges (Scala shows one priced trim only)
- [x] BYD: Dolphin Surf, Atto 2, Sealion 7 (2026-10-20)
- [x] BYD: Sealion 05 DM-i, Seal 05 DM-i (2026-10-23)
- [ ] BYD: Atto 2 EV (₪148,990) — inside the Atto 2 range; decide whether to list separately
- [x] Omoda & Jaecoo: Omoda 7, Omoda 9 (2026-10-21)
- [x] Chery: Tiggo 9 (2026-10-21); FX EV stays inside the FX line (brand page lists FX 146,990–159,990 and FX EV 151,990–173,990)
- [x] Suzuki: Baleno (used), SX4 (used), Celerio (used) (2026-10-20)
- [ ] Suzuki Fronx: not on the Suzuki price list 2026-10-20 — skip unless it appears
- [x] Peugeot: Rifter, 308 (used, no longer on price list), 301 (used) (2026-10-20)
- [ ] Peugeot: e-208; 308 T9/P5 engine outputs to fill
- [x] Volkswagen: T-Cross, T-Roc (unverified: not on brand page), ID.3, Passat (used), Jetta (used) (2026-10-20)
- [x] Volkswagen: ID. Buzz (price null: sources disagree) (2026-10-23)
- [ ] Volkswagen: T-Roc status (model page shows ₪180,000–189,900 but brand page omits it)
- [x] MG: MG3, S5 (2026-10-20)
- [x] MG: S6, S9, Cyberster (2026-10-23)
- [ ] MG: EHS (₪175,888) — decide whether to fold into the HS line (owner)
- [x] Mercedes-Benz: GLA (2026-10-20)
- [x] Mercedes-Benz: CLA, GLB (unverified: not on price list), EQA (price null: sources conflict), EQB (unverified) (2026-10-21)
- [x] Mercedes-Benz: CLE (coupé; cabrio noted) (2026-10-23)
- [ ] Mercedes-Benz: EQA price to settle (carzone card 359,900–409,900, model page 299,000, cartube 379,900–439,900)
- [x] BMW: 5 Series, X1 (iX1 noted in X1 line) (2026-10-20)
- [x] BMW: X2 (iX2 noted in X2 line), iX3 (2026-10-21)
- [x] BMW: 2 Series Gran Coupé, X6 (2026-10-23)
- [x] Audi: Q7 (2026-10-20)
- [x] Audi: A5, Q4 e-tron, Q8 (2026-10-21)
- [x] Audi: A6 (price null: carzone and cartube disagree), Q6 e-tron (incl. Sportback), Q2 (2026-10-23)
- [x] Audi: A6 e-tron (separate model, ₪532,600–659,600 Sportback) (2026-10-24)
- [ ] Seat/Cupra: verify current price lists for Ibiza, Ateca, Leon, Tarraco, Born

## Queue — seen on importer price lists 2026-10-20, not yet covered
- [x] Hyundai: Palisade, Ioniq 9 (2026-10-20)
- [x] Hyundai: Elantra N / Ioniq 5 N (performance versions) — added 2026-11-14 as separate lines (+ Ioniq 6 N)
- [x] Volkswagen: Tayron (2026-10-20)
- [x] Volkswagen: Golf GTI (added 2026-11-30)
- [ ] Peugeot: e-3008 / e-5008 (check whether to fold into 3008/5008 lines)
- [ ] Mercedes-Benz: EQE, EQE SUV, EQS SUV, GLC Coupé, GLE Coupé, GLS, S-Class, G-Class, CLE Cabrio, SL
- [ ] BMW: 2 Series Coupé, iX2, 4 Series, X6, X7, 7 Series / i7, Z4
- [ ] Audi: Q2, A6 e-tron, A8, e-tron GT
- [ ] Commercial (low priority): Toyota ProAce / ProAce City / ProAce Verso, Peugeot Boxer, VW Caddy / Transporter / Crafter / ID.Buzz Cargo

## Queue — seen on importer price lists 2026-10-21, not yet covered
- [ ] Kia: Sportage Long (₪189,900–209,900) — decide whether to fold into Sportage
- [ ] Skoda: Enyaq Coupé (now folded into the Enyaq range), Octavia RS (₪249,990)
- [ ] MG: S6 (₪168,888–178,888), EHS (₪175,888), S9 (₪189,888–198,888; in catalog since 2026-10-21), Cyberster (₪363,888–393,888)
- [ ] Leapmotor: B10 PHEV (₪154,900–164,900), C10 REEV (₪174,900–184,900) — fold into B10 / C10 lines?
- [ ] Genesis: GV70 Electrified (₪549,900–609,900), GV80 Coupé (₪599,990–725,000)
- [ ] Citroën: C4 X (₪129,990), ë-Berlingo (₪177,990); Opel: Combo Life XL (₪184,990), Zafira (₪289,990)
- [ ] Ford: F-250 / F-350 Crew Cab, e-Transit; Bronco 3-door (₪499,000) inside Bronco range
- [ ] Mercedes-Benz: CLE Cabrio, GLC EQ (₪439,900–639,900), A-Class AMG only (A-Class status still unverified)
- [ ] BMW: iX1 / iX2 as separate lines?, 4 Series (Coupé / Gran Coupé / Cabrio), X6, X7, 7 Series / i7, Z4, M models
- [ ] Audi: Q2 (₪230,500), A6 e-tron, A8, e-tron GT, S/RS models

## Queue — makes not yet covered (add the make, then its models)
- [x] Nissan: Qashqai, Juke, X-Trail, Micra (2026-10-20)
- [x] Nissan: Leaf, Note, Sentra (2026-10-20, second pass)
- [x] Ford: Focus (wagon on sale), Kuga, Puma, Fiesta (2026-10-20)
- [x] Ford: Explorer, Ranger, Bronco, Mustang (2026-10-20, second pass)
- [ ] Ford: F-Series (₪315,000–360,000), Transit / Transit Custom (commercial, low priority)
- [x] Renault: Clio, Captur, Megane, Arkana, Austral; Dacia: Duster, Sandero (Stepway), Jogger (2026-10-20)
- [x] Renault: 5 E-Tech, Symbioz; Dacia: Bigster, Logan (2026-10-20, second pass)
- [ ] Renault: Megane E-Tech (used), Kangoo / Trafic / Master (commercial); Dacia: Spring (not on list)
- [x] Citroën: C3, C4, C5 Aircross, Berlingo (2026-10-20)
- [x] Citroën: C3 Aircross; DS make: DS 3, DS 4, DS 7 (2026-10-20, second pass)
- [ ] Citroën: Jumpy (commercial, low priority)
- [x] Opel: Corsa, Astra, Mokka, Grandland (2026-10-20)
- [x] Opel: Frontera, Crossland (2026-10-20, second pass)
- [ ] Opel: Combo Life (low priority)
- [x] Honda: Civic, Jazz, HR-V, CR-V (2026-10-20)
- [x] Honda: ZR-V; Civic 8th gen and CR-V 3rd gen (2010–2011) added (2026-10-20, second pass)
- [x] Subaru: Impreza, XV/Crosstrek, Forester, Outback (2026-10-20)
- [x] Subaru: BRZ (2026-10-20, second pass)
- [x] Lexus: UX, NX, RX, ES (2026-10-20)
- [x] Lexus: LBX, RZ (2026-10-20, second pass)
- [ ] Lexus: ES EV (₪379,990–429,990, noted under ES), LM (₪930,990–1,089,990)
- [x] Volvo: XC40/EX40, XC60, XC90, EX30 (2026-10-20)
- [x] Volvo: EX90, ES90 (2026-10-20, second pass)
- [x] Volvo: S60, V60, C40 / EC40 (used; cartube marks them no longer marketed) (2026-10-21)
- [x] Geely brands: Zeekr (X, 7GT, 7X, 001), Lynk & Co (01 EM-P, 02, 08), Geely Starray EM-i (2026-10-20)
- [x] Great Wall: ORA 03 / 05 / 07 (2026-10-20). Haval and Tank are not sold in Israel today (no carzone listing; only a 2014 Haval H6 page)
- [x] Xpeng (P7+, G6, P7, G9), Leapmotor (T03, B10, C10), Polestar 2, Smart (#1, #3, #5), Genesis (GV60, GV70, G80, GV80), Mini (Cooper, Countryman, Aceman), Jeep (Avenger, Compass, Wrangler, Grand Cherokee), Fiat (Grande Panda, Doblò), KGM (Tivoli, Torres, Rexton), Isuzu D-Max, Land Rover (Evoque, Discovery Sport, Defender), Porsche (Macan, Cayenne), Alfa Romeo Junior (2026-10-20)
- [ ] Skywell ET5 (₪166,900–187,900), Dongfeng Box (₪104,900) / Mage PHEV (₪149,900), Voyah Courage (₪175,900–190,900) / Free (₪399,985) / Dream (₪429,985) — researched 2026-10-20, not yet added (run limit)
- [ ] Aiways — not researched
- [ ] Not yet added, seen on price lists 2026-10-20: Xpeng X9 (₪399,990, model page failed); Genesis G90; Mini Cabrio as separate line; Jeep Wrangler 4xe; Fiat Ducato/Scudo/Doblò Cargo (commercial); KGM Musso / Musso EV; Land Rover Range Rover, Discovery; Porsche Panamera, 911, Cayenne Electric; Alfa Romeo Giulia, Stelvio
- [ ] Any other make on carzone.co.il's make list with models on sale
- [x] Porsche Taycan (price null: sources disagree); Land Rover Range Rover Velar, Range Rover Sport (price null: sources disagree) (2026-10-23)

## Queue — seen on importer price lists 2026-10-23, not yet covered
- [x] Deepal (Changan) S05 — make added to generations.ts (2026-10-24); Deepal S07 (₪201,990) seen on the brand page, not yet covered
- [ ] Hyundai Elantra N (₪224,900–234,900), Ioniq 5 N (₪409,900); Kia EV6 (cartube 2026 ₪309,900, not on carzone — owner)
- [ ] Genesis G90 (₪849,900–899,900); GV70 Electrified as separate line?
- [ ] Toyota City / ProAce / ProAce Verso (commercial)
- [ ] VW Golf GTI (₪304,900), Taigo, ID.5, ID.7 (cartube only); Cupra Tavascan (cartube only); Skoda Octavia RS (₪249,990) fold?
- [ ] Porsche Cayenne Coupé (₪797,000–1,797,000) fold into Cayenne?; Cayenne EV Coupé
- [ ] Peugeot e-3008 (₪258,990), e-5008 (₪294,990); Alfa Romeo Giulia (₪339,990), Stelvio (₪369,990); Citroën C4 X (₪129,990)
- [ ] MINI Cabrio (₪266,900–321,900); KGM Musso EV (₪239,900–259,900), Musso (₪274,900); XPENG X9 (₪399,990)
- [ ] BMW 2 Coupé, iX1, iX2, 4 Series, X4, X7, 7 Series / i7, Z4, M models; Mercedes GLC Coupé, EQE, EQE SUV, GLS, S-Class, G-Class, SL
- [ ] Leapmotor B10 PHEV (₪154,900–164,900) — fold into B10 (owner)

## Done 2026-10-24
- [x] generations.ts: Alfa Romeo Giulia, Stelvio (unverified: cartube only); KGM Musso, Musso EV; Land Rover Range Rover (price null: sources disagree), Discovery; Porsche Panamera (price null: sources disagree); BMW X7, 4 Series (coupé/GC/cabrio), 7 Series (incl. i7); Mercedes GLS (price null), S-Class, EQE (price null); Audi A6 e-tron; Deepal S05
- [x] Catalog (batch 17): Skoda Scala, Skoda Kamiq, Chery FX, Mitsubishi Outlander

## Queue — seen 2026-10-24, not yet covered
- [x] Porsche 911 (body "sedan" as for CLE; price null: sources disagree), BMW Z4 (same body convention) (2026-10-24)
- [x] Catalog: Kia Niro Hybrid, Citroën Berlingo, Hyundai Elantra Hybrid (batch 18, 2026-10-24)
- [x] Suzuki Vitara: the line holds both the petrol LY and the "e Vitara" generation (gen code can't be moved); combined range ₪154,990–179,990 covers petrol ₪156,900–169,990 — note updated, no split needed (2026-10-24)
- [x] Hyundai Staria (unverified: cartube only), Lexus LM, Mercedes EQE SUV / G-Class (price null), GLE Coupé (note under GLE), BMW X4, Z4, Audi A8 / e-tron GT (price null), Deepal S07 (2026-10-24)
- [ ] Still open: Hyundai Ioniq 6 N (cartube only); Mercedes EQS SUV, GLC Coupé, SL; BMW iX1, iX2, 2 Coupé; Audi Q5 Sportback; Genesis G90 (₪849,900–899,900, both sources agree — generation data not yet verified)
- [ ] MG Marvel R (cartube only ₪198,888–214,888); Cupra Tavascan (cartube only); Porsche 718 Cayman/Boxster (cartube only)

## Owner-review decisions taken 2026-10-24 (owner asked the agent to resolve open items)
- Folded variants stay inside their base line, with the variant price in the generation note: Elantra N, Ioniq 5 N, Sportage Long, Octavia RS, Golf GTI, MG EHS, GV70 Electrified (+ cartube 3.5 Sport), GV80 Coupé, Cayenne Coupé, GLE Coupé, Atto 2 EV, e-3008 / e-5008, Leapmotor B10/C10 REEV.
- Catalog fixes: MG4 Luxury → ₪142,888; Qashqai trim → e-Power Tekna ₪227,990; J7 → Executive 1.6T ₪169,900; Yaris Cross line top → ₪163,990.
- Genesis re-checked on both sites: GV60 / GV70 ranges match carzone (cartube differs at the top) — kept.

## Done 2026-10-25
- [x] generations.ts: Genesis G90; Mercedes EQS SUV (price null), SL (price null; body "sedan" as for Z4/911); BMW 2 Series Coupé; XPENG X9; MG Marvel R (discontinued); new makes Skywell (ET5), Voyah (Courage), Dongfeng (Box — price null, Mage)
- [x] Catalog (batch 19): Toyota Yaris Hybrid, Peugeot 2008, Mazda CX-5, Skoda Karoq, Kia Seltos
- [x] Status → discontinued (absent from both carzone and cartube): Toyota C-HR, VW Polo, Seat Ateca, Seat Tarraco, Geely Okavango / Preface / Coolray

## Queue — seen 2026-10-25, not yet covered
- [ ] Mercedes GLC Coupé (carzone 505,900–679,900 vs cartube 499,900–709,900; C253/C254 coupé years not verified on Wikipedia), GLC EQ (₪439,900–639,900), CLE Cabrio (₪479,900–559,900, fold into CLE?), AMG GT 4-door, CLS (cartube only)
- [ ] Voyah Free (₪399,985) / Dream (₪429,985): carzone lists them, cartube marks them no longer marketed — wait for agreement
- [ ] BMW iX1 (₪379,900–409,900) / iX2 (₪394,900–424,900) separate lines?; i5, iX, 8 Series (cartube only)
- [x] Citroën C4 X (unverified: cartube not opened 2026-10-31), Renault Kangoo (2026-10-31)
- [ ] Opel Zafira / Combo Life XL, Fiat Ulisse, Alfa Romeo Tonale (cartube only)
- [ ] Commercial: Toyota City / ProAce (Verso), Peugeot Boxer, Citroën Jumpy, Fiat Scudo / Ducato, Renault Trafic / Master, Ford F-250 / F-350 / E-Transit, VW Caddy / Transporter / Crafter / Amarok / Caravelle
- [ ] VW Taigo, ID.5, ID.7 (cartube only); Cupra Tavascan (cartube only, carzone /Cupra failed); Porsche 718 Cayman / Boxster (cartube only)

## Done 2026-10-31
- [x] generations.ts: new make Chevrolet (Spark, Aveo / Sonic, Cruze, Malibu, Captiva, Trax); Toyota Auris, Avensis; Hyundai Accent / i25, i40; Kia Optima; Citroën C4 Picasso / SpaceTourer, C4 X (unverified); Renault Kangoo
- [x] Catalog (batch 20): Hyundai Kona Electric, Skoda Elroq, BYD Sealion 7, Toyota C-HR+, Peugeot 3008
- [x] Status → discontinued: Mazda CX-60, Cupra Born, Cupra Ateca. Hyundai Staria → on sale (both sources agree)

## Done 2026-11-01
- [x] generations.ts: Mitsubishi Lancer, Pajero Sport; Mazda5; Renault Fluence, Kadjar; Opel Insignia, Meriva; Ford C-Max, Mondeo; Honda Accord, Insight; Toyota Verso; Peugeot 508; Suzuki Grand Vitara
- [x] Catalog (batch 21): MG ZS Hybrid+, Suzuki Swift, BYD Dolphin Surf, Skoda Superb, Hyundai Ioniq 5
- [x] Citroën C4 X → on sale ₪129,990 (both sources agree)

## Queue — seen 2026-11-01, not yet covered
- [x] Exeed: the "#17" in the sales report is the XPENG G6 (already covered). Chery's premium brand is sold here as Exlantix (אקסלנטיקס, importer Kalmobil) — make + ES / ET added 2026-11-29 (price null / unverified: carzone MY2025 only, no cartube list)
- [ ] Chevrolet Blazer EV (₪389,990, both), Colorado ZR2 (₪433,000, both), Traverse (sources differ), Tahoe / Silverado / Corvette (cartube only)
- [ ] Toyota ProAce City (cartube 177,990–185,990 vs carzone 180,990–189,990); Genesis GV80 Coupé (₪599,990–725,000, both)
- [ ] Mercedes C-Class EQ (cartube 429,900–619,900), GLE Coupé, S-Class Maybach, AMG GT 4-door; BMW i5, iX, 8 Series, XM, M2/M3/M4/M5
- [ ] Renault Trafic / Master, Peugeot Boxer, Fiat Scudo / Ducato, Citroën Jumpy, Opel Combo (commercial, low priority)

## Queue — used-market models since 2010 still missing (common in Israel)
- [x] Mitsubishi Lancer, Pajero Sport (2026-11-01)
- [x] Mitsubishi Pajero (2026-11-07)
- [ ] Chevrolet Cruze J400 (2017–2020 in Israel? carzone lists those model years — verify), Chevrolet Aveo T250 (2010)
- [x] Mazda5, Renault Fluence, Kadjar (2026-11-01)
- [ ] Renault Scenic / Grand Scenic (Wikipedia has no engine/power data — skipped 2026-11-01), Megane E-Tech; Dacia Spring
- [x] Opel Insignia, Meriva; Ford C-Max, Mondeo; Honda Accord, Insight; Toyota Verso (2026-11-01)
- [x] Opel Zafira Tourer (2026-11-07)
- [ ] Mazda5 CR (2010) and Ford C-Max Gen1 (2010) overlap years; Honda Insight Gen3 (Israel?)
- [x] Peugeot 508 (2026-11-01)
- [x] Citroën C-Elysée, C5; Skoda Roomster; Seat Altea (2026-11-07)
- [ ] Peugeot Partner; Seat Toledo
- [x] Suzuki Grand Vitara (2026-11-01)
- [x] Suzuki Alto, Splash; Nissan Tiida, Almera (2026-11-07; Almera / Tiida C12 hp not on Wikipedia → "—")
- [ ] Daihatsu (Sirion, Terios) — check whether Daihatsu was sold here after 2010
- [x] Kia Soul, Venga; Hyundai ix20 (2026-11-07)
- [ ] Kia Ceed JD/CD; Hyundai Getz (pre-2010 end?)

## Queue — seen 2026-10-31, not yet covered
- [ ] Suzuki e Vitara as its own line? (current Vitara line price = e Vitara range; hybrid Vitara 156,900–169,990) — owner
- [x] Mercedes GLC EQ (₪439,900–639,900, both sources agree) (2026-11-07)
- [ ] Porsche Cayenne Electric, 718 Cayman / Boxster; Cupra Tavascan; VW Taigo, ID.5, ID.7

## Done 2026-11-07
- [x] generations.ts: Mitsubishi Pajero; Kia Soul, Venga; Hyundai ix20; Nissan Tiida, Almera; Suzuki Alto, Splash; Skoda Roomster; Citroën C5, C-Elysée; Seat Altea; Opel Zafira Tourer; Mercedes GLC EQ (on sale); Chevrolet Colorado (ZR2 on sale ₪433,000)
- [x] Catalog (batch 22): Toyota Aygo X Hybrid, MG HS Hybrid
- [ ] Catalog candidate skipped: Peugeot 208 — trim hp unclear (auto.co.il 145 hp vs carzone review 100/136 hp), list price 130,490 (auto.co.il) vs 130,990 (carzone)

## Queue — seen 2026-11-07, not yet covered
- [ ] XPENG L03 (₪179,990, carzone only); Dongfeng M-HERO 1 (₪699,000, cartube only)
- [ ] Grouping (owner): Mercedes CLA line holds the CLA EQ range (309,900–479,900); carzone now also lists a plain CLA 319,900–419,900. Audi Q3 / Q4 e-tron / Q5 / Q6 e-tron Sportback lines; MINI 3-door / electric hatch, Countryman electric; Land Rover Defender 90 / 130; Volvo XC40 vs EX40; Isuzu D-Max single / double cab
- [ ] Porsche Cayenne EV / Cayenne EV Coupé, Taycan Sport / Cross Turismo, 911 Cabriolet (carzone); Mercedes GLE Coupé, AMG GT 4-door, Maybach, G-Class EQ; BMW M models, i5 / iX / 8 Series (cartube)
- [ ] VW commercial (Caddy, Transporter, Crafter, ID. Buzz Cargo), Golf R (₪309,900 carzone)

## Done 2026-11-08
- [x] generations.ts (used market, 15): Kia Carens; Toyota Aygo, GT86; VW up!, Touran, Scirocco; Skoda Citigo; Hyundai Veloster; Audi A1; Volvo V40; Opel Adam; Mazda CX-7; Ford EcoSport; Chevrolet Orlando; Mitsubishi i-MiEV
- [x] Catalog (batch 23): Dacia Duster Hybrid, Renault Clio
- [ ] Catalog candidates skipped: Omoda 5 Hybrid (no Israeli list price; cartube Omoda list shows only 7 / 9), Hyundai i10 (no 2026 Israeli price list), Kia Sportage petrol (cartube marks 1.6T Premium "no longer marketed")

## Queue — seen 2026-11-08, not yet covered
- [ ] Kia Cerato / Forte (Wikipedia gives no overall years for gen 2 — skipped), Renault Laguna III, Peugeot Partner / Tepee, Seat Toledo IV (not researched yet)
- [x] Kia EV5, Leapmotor B05 — added 2026-11-09 (generations + catalog batch 24)
- [ ] XPENG L03 (carzone 179,990 vs cartube 169,990–184,990)
- [ ] Alfa Romeo Tonale (carzone 249,990–294,900 vs cartube 229,000–269,000); MINI Cabrio (carzone 266,900–321,900 vs cartube 243,000–353,000)
- [x] Chevrolet Blazer EV (₪389,990) — added 2026-11-09
- [ ] Chevrolet Traverse (sources differ), Savana / Silverado HD (commercial; differ); Ford F-250 / F-350, E-Transit
- [ ] Kia EV6: cartube "no longer marketed", carzone brand page doesn't list it → candidate discontinued (one more confirmation)

## Done 2026-11-09
- [x] generations.ts (15): Fiat Tipo, 500 (+500e), Punto; Jeep Renegade, Cherokee KL; Peugeot 207, 107, 108; Citroën C1; Renault Koleos, Zoe; Alfa Romeo Giulietta; on sale: Leapmotor B05, Chevrolet Blazer EV, Kia EV5
- [x] Catalog (batch 24): Kia EV5, Leapmotor B05

## Queue — seen 2026-11-09, not yet covered
- [x] Genesis GV80 Coupé (₪599,990–725,000, both; JX1C) — added 2026-11-14
- [ ] Hyundai i20 back on carzone (₪136,900; cartube no price); Ioniq 5 N (₪409,900) / Ioniq 6 N (₪399,900), both sources — separate lines?
- [ ] Hyundai Tucson Long (carzone 199,900–248,900), Staria Van (carzone); BYD Tang (cartube 327,990), Seal U DMi separate card (carzone 199,990–214,990)
- [ ] Suzuki e Vitara as its own line: both sources show e Vitara 154,990–179,990 = our "Vitara" range (owner)
- [ ] VW Golf GTI ₪304,900 (both); Taigo / ID.5 / ID.7 (cartube only); Peugeot e-3008 ₪258,990 / e-5008 ₪294,990 (both — fold or separate, owner)
- [ ] Opel Combo Life / Combo Life XL / Zafira (carzone only); Fiat Ulysse, 500C (carzone only); Lexus ES EV (carzone 379,990–429,990)
- [ ] Used market, not yet researched: Renault Scenic / Laguna, Citroën DS5, Seat Toledo, Subaru Legacy, Jeep Compass MK49, Smart Fortwo, Jaguar / Infiniti (makes not on site)
- [ ] Seat Mii (engines/power not found on mirrors 2026-11-14), Citroën C3 Picasso (only autocade.net had years — find a Wikipedia copy)
- [ ] Euro NCAP still to confirm: Peugeot 207, Renault Zoe 2013, Fiat Punto Grande/Evo, Fiat 500 2017 retest, Renault Koleos Gen1

## Done 2026-11-14
- [x] generations.ts (13): on sale — Hyundai Elantra N, Ioniq 5 N, Ioniq 6 N, Genesis GV80 Coupe; used market — Fiat Panda, Mazda MX-5, VW Sharan, Beetle, Arteon, Ford S-Max, Galaxy, Lexus CT 200h, IS
- [x] Alfa Romeo Stelvio → discontinued (missing on carzone brand page + cartube "no longer marketed")
- [ ] Catalog: no additions this run (time spent on full two-source price sweep)

## Queue — seen 2026-11-14, not yet covered
- [ ] Kia PV5 (₪209,900, carzone only); Hyundai Tucson Long / Staria Van (carzone only); Toyota City (both, commercial) / ProAce
- [x] Alfa Romeo Tonale — added 2026-11-22 (₪249,900–294,900, cartube = carzone news; carzone card base 249,990)
- [ ] Alfa Romeo; Giulia Quadrifoglio (carzone 729,900)
- [ ] Mitsubishi Eclipse Cross (carzone 164,990–191,990; cartube "no longer marketed"); Audi A1 Sportback (carzone 183,300–207,550; cartube "no longer marketed")
- [ ] BMW (cartube only): i3 (new), iX1, iX2, iX4, i5, iX, iX5, 8 Series, XM; Mercedes CLS (cartube), EQV (carzone)
- [ ] Peugeot Traveller (carzone 298,990); VW Taigo 160,900 / Golf R / T-Roc Cabrio / Atlas (carzone only)
- [ ] Owner: MG HS line vs EHS/plug-in (both sources now show HS up to 175,888 = EHS); Kia EV3 catalog trim "Premium SR" still ₪169,900 while both sources now list EV3 from ₪164,900 — verify which trim is ₪164,900

## Done 2026-11-15
- [x] generations.ts (11, used market): Renault Scenic / Grand Scenic, Laguna, Megane E-Tech Electric (unverified); Dacia Spring (unverified); Seat Toledo, Mii; Subaru Legacy; Smart Fortwo; DS 5; Peugeot Partner Tepee; Citroën C3 Picasso
- [x] Kia EV6 → discontinued (cartube "no longer marketed" + absent from carzone Kia list)
- [x] Catalog (batch 25): VW Tiguan, BYD Seal

## Queue — seen 2026-11-15, not yet covered
- [x] Kia Cerato / Forte — added 2026-11-21 (TD, YD; BD not sold in Israel per carzone year list — not verified)
- [ ] Catalog: Hyundai Tucson Hybrid would merge into the existing "Tucson" key (builder drops " Hybrid") — needs a different model name or repricing the Tucson row
- [ ] Euro NCAP to confirm: Citroën C3 Picasso 2009 (datasheet name says 4★, not opened), Renault Laguna III, Subaru Legacy BN
- [x] BYD Dolphin → on sale ₪149,990–156,990 (both sources, 2026-11-15)
- [x] Dolphin G DM-i — added 2026-11-22 (₪129,990–139,990, both)
- [x] Chery LEPAS L8 — added 2026-11-28 (price null: carzone 204,900 vs auto.co.il 210,000; not on cartube). Cupra Tavascan still cartube only (242,900–289,900)
- [x] VW Taigo, ID.5, ID.7 — added 2026-11-21 (ID.5 / ID.7 price null, sources disagree)
- [ ] VW Caravelle / Multivan (sources differ)
- [ ] Mercedes C-Class EQ, GLA EQ, EQS, CLE Cabrio, E-Class Coupé, G-Class EQ, EQV; BMW iX1, iX2, i5, iX; MINI Cabrio, Hatch 3-door; Porsche 718, Cayenne Electric (carzone only today — cartube unreadable)
- [ ] Opel Combo Life / Combo Life XL / Zafira, Fiat Ulysse, Jeep Gladiator / Grand Wagoneer, Ford Expedition / Tourneo Custom, Peugeot Traveller (carzone only or commercial)

## Done 2026-11-21
- [x] generations.ts (9): VW Taigo (₪160,900, both), ID.5, ID.7; Cupra Tavascan; Toyota bZ4X; Kia PV5, Forte (Cerato); Hyundai Getz; Mitsubishi Colt
- [x] Price changes: Genesis GV70 top → ₪539,990; Jaecoo 7 top → ₪202,990 (both sources)

## Queue — seen 2026-11-21, not yet covered
- [x] Mazda CX-6e — added 2026-11-22 (₪179,900–199,900, cartube; carzone +₪90)
- [ ] Mercedes GLA: new generation is electric only (cartube 329,900–449,900 = carzone "GLA EQ"; carzone still lists old GLA 359,900–419,900 = ours) — replace / new line? (owner)
- [ ] Genesis GV70 Electrified (₪549,900–609,900, both); Hyundai Tucson Long AWD (₪199,900–248,900, both) — separate lines?
- [ ] BYD Seal U DM-i (₪199,990–234,990, both) — separate line? (Tang Flagship back on sale, added 2026-11-28)
- [ ] Skoda Enyaq Coupé (₪243,990–279,990, both) — our Enyaq top = Coupé RS; Octavia RS ₪249,990 (both)
- [ ] Jaecoo 5 EV (carzone 150,900–159,900) — our Jaecoo 5 "from" is the EV price; hybrid from 147,900 (carzone) / 154,900 (cartube)
- [ ] Cupra: Leon / Formentor / Terramar ranges include VZ performance trims (against convention) — owner
- [ ] Lexus TX / GX (carzone only); BMW i3 (new — added 2026-11-22) / iX4 / iX5 / 8 Series (cartube only); Audi Q3 / Q5 Sportback (both, differ), Q8 e-tron (cartube)
- [ ] Toyota Urban Cruiser EV — not on sale in Israel yet (bizportal 10/2026); add when priced
- [ ] DS 4 plug-in (cartube 269,990–328,990); Dongfeng M-HERO 1 (cartube 699,000); Chevrolet Silverado EV / Traverse / Tahoe / Corvette
- [ ] Euro NCAP to confirm: Kia Forte TD/YD, Mitsubishi Colt Z30, Hyundai Getz

## Done 2026-11-22
- [x] generations.ts (4): Mazda CX-6e, BYD Dolphin G DM-i, BMW i3 (Neue Klasse, ₪369,900–474,900, both), Alfa Romeo Tonale
- [x] Price change: BMW X5 → ₪649,900–774,900 (both sources agree on the "from")
- [x] Status: Renault Megane E-Tech, Dacia Spring → discontinued (absent from both importer lists)

## Queue — seen 2026-11-22, not yet covered
- [x] BMW iX4 (₪469,900–554,900) added 2026-11-23
- [x] BMW iX5 (₪759,900–829,900, both) — added 2026-11-28 (G65, BMW press release)
- [x] Mercedes C-Class EQ (₪429,900–619,900, both) added 2026-11-23 as its own line (like GLC EQ)
- [ ] Mercedes electric GLA (₪329,900–449,900, both) — replace / new line? (owner)
- [x] BMW 3 Series range set to ₪339,900–399,900 (2026-11-23; cartube trims 318 M-Sport → 320 M-Expressive, carzone 339,900–400,000; M350 excluded)
- [ ] Kia Optima (carzone 280,000, doubtful); XPENG L03 (carzone 179,990–184,990); Fiat Ulysse; Citroën Jumpy; Toyota City / Proace
- [x] Old BMW i3 (2013–2022) added as generation I01 of the "i3" line (2026-11-23)

## Seen 2026-11-23
- [ ] Fiat Doblò: both sources now start at ₪168,990 — that is the Cargo Maxi van; passenger Combi still ₪169,990 (= ours) → not changed
- [ ] BMW iX1 (carzone 379,900–409,900 / cartube 354,900–404,000), iX2, i5, iX, XM (both list; ranges differ); 4 Series Gran Coupé ₪455,000 (both)
- [ ] Mercedes GLC Coupé, GLE Coupé, CLE Cabrio (both list, ranges differ); Audi Q3 / Q4 e-tron / Q5 Sportback (both list)
- [ ] Peugeot Traveller — added 2026-11-28 (₪298,990–308,990); still open: Citroën Jumpy, Fiat Scudo / Ducato, Renault Trafic / Master, Ford Transit (commercial, low priority)

## Done 2026-11-28
- [x] Price changes (both sources): Skoda Kamiq, Octavia (from), Kodiaq, Karoq, Superb, Fabia (top) after the 15.11 Skoda price cut; Jaecoo 7 from ₪169,900
- [x] Catalog (batch 26): Skoda Octavia / Karoq / Kodiaq / Superb Selection trims, MINI Countryman base ₪269,000
- [x] generations.ts (3 + 1 status): BMW iX5, Peugeot Traveller, Chery LEPAS L8; BYD Tang Flagship back on sale (₪327,990, both)

## Seen 2026-11-28, not yet covered
- [ ] Mercedes-AMG GT 4-door (carzone 1,199,900–1,599,900; cartube no current prices) — new EV generation arriving; wait
- [ ] Toyota ProAce City 5/7 seats (cartube 177,990–185,990 vs carzone 180,990–189,990; Euro NCAP 2018 4★ expired) — commercial, sources differ
- [ ] Skoda Kamiq catalog trim (Advance 146,990): cartube 141,990, carzone no trim price — one source
- [ ] Skoda Octavia top (carzone 217,490 vs cartube 176,990), Karoq top (cartube 191,490 vs carzone/article 178,990) — re-check
- [x] DS 4 listed on both again → status on sale, price null (carzone 228,000 vs cartube 269,990–328,990) (2026-12-05)
- [ ] Omoda 4 (carzone 165,000, not on cartube); Audi Q8 e-tron (cartube 609,700–730,200) / A1 Sportback (carzone) reappear on one source
- [ ] MINI Countryman catalog trim: cartube names the ₪269,000 base "1.5 Turbo 156" — our row says 170 hp; verify
- [ ] Catalog data: Dacia Duster Hybrid row "Adventure ₪159,990" — cartube Adventure 2X4 149,990 / Ultimate 159,990 (label or price wrong); Skoda Octavia row trim "115hp" vs powerHp 150

## Queue — seen 2026-11-29
- [x] Alfa Romeo Stelvio back on both price lists (₪369,990) → on sale (2026-11-29)
- [ ] Exlantix ES / ET: set a price once a second source (cartube) lists them; Exlantix E05 (EREV) expected 2026
- [ ] Toyota ProAce Verso (both 284,990–289,990), ProAce (van, both 276,990), Highlander (carzone only); Nissan Z (carzone only); Volvo S90 (cartube, no price)
- [ ] Audi Q3 / Q4 e-tron / Q5 Sportback (Q4 SB both 334,900–397,800), A8 / e-tron GT (sources differ), Q8 e-tron (cartube only 609,700–730,200) — owner: separate lines?
- [ ] Mercedes GLS / EQE / EQE SUV / G-Class / EQS SUV / SL still price null — sources differ widely (carzone round placeholders, cartube incl. AMG)
- [ ] Land Rover Range Rover / Range Rover Sport, Porsche Taycan / Panamera / 911 still price null — sources differ
- [ ] Catalog: no additions this run (time spent on the full two-source sweep + Exlantix research)

## Done 2026-11-30
- [x] generations.ts (2): VW Golf GTI (separate line, ₪304,900 both); MINI Cooper Cabrio (separate line, price null — sources differ: carzone 245,900–321,900 + JCW 350,000–353,000, cartube 243,000–353,000)

## Seen 2026-11-30, not yet covered
- [ ] Geely: carzone shows separate cards E5 (161,990–169,490 = ours) and EX5 (161,990–167,990); cartube "E5 (EX5)" 161,990–167,990 — which is ours? (owner/next run)
- [ ] Grouping (owner): Leapmotor B10 incl. plug-in (cartube 139,900–164,900), Genesis GV70 incl. Electrified (cartube 359,990–609,900); Fiat Doblò from 168,990 = Cargo (both) — passenger 169,990 kept
- [ ] On both lists, not yet lines: Porsche 718 Cayman / Boxster, Cayenne Coupé; Chevrolet Traverse / Tahoe / Corvette; Mercedes GLC Coupé / GLE Coupé / CLE Cabrio / AMG GT 4-door; BMW iX1 / iX2 / iX / i5 / i7 / XM / 4 Gran Coupé (455,000 both) / M2–M5; Audi Q3 / Q5 / Q6 Sportback, A3 Sedan, S/RS; VW Golf R (309,900 cartube; carzone 309,900–449,000); Opel Combo Life (from 176,990 both); Suzuki e Vitara (= our Vitara range)
- [ ] Commercial (both lists): Toyota ProAce / ProAce City, Peugeot Boxer, VW Caddy / Transporter / Crafter, Ford Transit / Transit Custom / F-Series, Renault Trafic / Master, Citroën Jumpy, Chevrolet Savana / Silverado HD
- [ ] Catalog: no additions this run (Golf GTI has no official consumption on a model page)

## Done 2026-12-05
- [x] Petrol 95 December price ₪7.61 (gov.il notice) → energyPrices.json
- [x] generations.ts (6, all price null — sources differ): BMW iX1, iX2; Mercedes GLC Coupé; Porsche 718 Cayman / Boxster; Chevrolet Traverse, Tahoe

## Seen 2026-12-05, not yet covered
- [ ] Still open from the 11-30 "both lists" line: Porsche Cayenne Coupé (fold?); Chevrolet Corvette; Mercedes GLE Coupé / CLE Cabrio; BMW iX / i5 / 4 Gran Coupé (455,000 both — fold into 4 Series?); Opel Combo Life; Audi Sportback lines
- [ ] Cupra Formentor / Leon ranges include VZ (carzone regular: Formentor 199,900–229,900, Leon 189,900–204,900) — cartube Cupra list unreadable; confirm and narrow (owner convention)
- [ ] Smart #1 / #3 / #5 ranges include Brabus on both sources — narrow? (owner convention)
- [ ] Possible typos (one source each): Subaru Outback 279,900 (carzone) vs 279,990 (cartube); Leapmotor T03 cartube 89,900 vs ours 92,900
- [ ] Catalog: no additions this run (time spent on the full two-source sweep)

## Done 2026-12-06
- [x] generations.ts (9, all price null — sources differ or carzone shows placeholder prices): BMW i5, iX, 8 Series, XM; Audi Q5 Sportback (GU only); Mercedes GLE Coupé; Toyota ProAce City Verso; Chevrolet Silverado HD, Corvette (C8 only)

## Seen 2026-12-06, not yet covered
- [ ] Audi Q5 Sportback first generation FY (2021–2024) — years/engines not verified yet; Chevrolet Corvette C7 (2014–2019) — sold new in Israel? verify
- [ ] Opel Zafira (current, carzone only ₪289,990, 2.2 diesel 180 hp; Zafira Life diesel hp not verified) — cartube does not list it
- [ ] On both lists, not yet lines: Mercedes AMG GT Coupé / AMG GT 4-Door, CLE Cabrio; VW Golf R; Peugeot e-3008 (258,990 both) / e-5008 (294,990 both) — fold into 3008 / 5008?; Skoda Octavia RS (245,990 both); Toyota Highlander (carzone 339,990–449,900, cartube no price); MINI 5-door (cartube 219,000–299,000) vs our Cooper (Hatch) range; Porsche Cayenne EV / Taycan Sport/Cross Turismo; Chevrolet Silverado EV (cartube 410,200)
- [ ] Owner: Suzuki "Vitara" range 154,990–179,990 = e Vitara on both lists (petrol Vitara carzone 159,990–169,990 / cartube 156,900); Mercedes A-Class (unverified) and VW T-Roc (unverified) listed on both with different ranges
- [ ] Catalog: no additions this run

## Done 2026-12-07
- [x] generations.ts (2): Mercedes AMG GT 4-Door (X290, ₪999,000–1,599,900 on both lists); VW Golf R (Mk8 R only, price null — sources differ)

## Seen 2026-12-07, not yet covered
- [ ] AMG GT 4-Door: hp of 43 / 53 not verified; Golf R Mk7 (2014–2020) — sold new in Israel? verify
- [ ] Both lists, not yet lines (prices differ): Mercedes AMG GT Coupé (929,900–1,399,900 / –1,599,900), CLE Cabrio; BMW M2 / M3 / M4 / M5, i7; Audi Q3 Sportback, S3 / RS3, S5 / RS5; Porsche Cayenne Coupé (inside Cayenne note); Citroën Jumpy, Opel Combo (commercial)
- [ ] Owner / grouping: Audi Q4 e-tron Sportback 334,900–397,800 on both (our Q4 e-tron line 314,900–379,900 — fold?); BMW 4 Gran Coupé 455,000 both; Genesis GV70 Electrified 549,900–609,900 (both include it); Leapmotor B10 PHEV; Geely EX5 vs E5 split on carzone (EX5 161,990–167,990 both; carzone E5 to 169,490 = our top)
- [ ] One-source only today: Kia PV5 (carzone 209,900), Chery Lepas L8 (carzone 204,900), Omoda 4 (carzone 165,000), XPENG L03 (carzone 179,990–184,990), DS N°8 (carzone 458,000)
- [ ] Catalog: no additions this run
