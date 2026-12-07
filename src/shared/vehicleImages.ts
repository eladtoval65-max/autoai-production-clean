/**
 * Vehicle photos.
 * Primary: the lead (infobox) image of the model's English Wikipedia article, fetched via the
 * public MediaWiki API (CORS origin=*). Lead images are curated by editors to show the car's
 * exterior, so they reliably depict the actual vehicle. pilicense=free keeps them freely licensed.
 * Fallback: a pinned Wikimedia Commons file. Attribution: each photo links to its file page,
 * which names the author and licence (CC BY / BY-SA 4.0 §3(a)(2) allows attribution by URI).
 */
export type VehiclePhoto = { src: string; credit: string; file: string };

const COMMONS = "https://commons.wikimedia.org/wiki/";

function commonsPhoto(file: string, width = 1280): VehiclePhoto {
  const name = file.replace(/ /g, "_");
  return {
    file: name,
    src: `${COMMONS}Special:FilePath/${encodeURIComponent(name)}?width=${width}`,
    credit: `${COMMONS}File:${encodeURIComponent(name)}`,
  };
}

/** Keys are lowercase "model" fragments; the longest matching key wins. [wikipedia article, pinned commons file] */
const MODELS: Record<string, [string, string]> = {
  "corolla cross": ["Toyota Corolla Cross", "Toyota_COROLLA_CROSS_HYBRID_Z_2WD_(6AA-ZVG11-KHXEB)_front.jpg"],
  "corolla": ["Toyota Corolla (E210)", "Toyota_Corolla_Hybrid_(E210)_IMG_4338.jpg"],
  "rav4": ["Toyota RAV4", "Toyota_RAV4_Hybrid_facelift_front.jpg"],
  "yaris cross": ["Toyota Yaris Cross", "Toyota_Yaris_Cross_Hybrid_IMG_5621.jpg"],
  "tucson": ["Hyundai Tucson (NX4)", "Hyundai_Tucson_(NX4)_IMG_3678.jpg"],
  "ioniq 5": ["Hyundai Ioniq 5", "2021_Hyundai_Ioniq_5_(France)_front_view.jpg"],
  "ioniq 6": ["Hyundai Ioniq 6", "Hyundai_Ioniq_6_1X7A7258.jpg"],
  "kona": ["Hyundai Kona", "Hyundai_Kona_SX2_1.6_Premium_Hybrid_Atlas_White.jpg"],
  "mazda3": ["Mazda3", "MAZDA3_FASTBACK_15S_Touring_(6BA-BP5P)_front.jpg"],
  "mazda 3": ["Mazda3", "MAZDA3_FASTBACK_15S_Touring_(6BA-BP5P)_front.jpg"],
  "niro": ["Kia Niro", "Kia_Niro_Hybrid_SG2_Steel_Gray_(1).jpg"],
  "sportage": ["Kia Sportage", "Kia_Sportage_Hybrid_NQ5_PE_1.6_HEV_(1).jpg"],
  "picanto": ["Kia Picanto", "2021_KIA_Picanto_1_DPi_-_998cc_1.0_(66PS)_Petrol_-_Blue_Breeze_-_03-2024,_Front.jpg"],
  "qashqai": ["Nissan Qashqai", "Nissan_Qashqai_(J12)_IMG_4897.jpg"],
  "mg4": ["MG4 EV", "MG4_EV_2024_(3).jpg"],
  "octavia": ["Škoda Octavia", "Skoda_Octavia_IV_1.4_TSI_RF.jpg"],
  "puma": ["Ford Puma (crossover)", "2020_Ford_Puma_Titanium_EcoBoost_Hybrid_1.0_Front.jpg"],
  "golf": ["Volkswagen Golf Mk8", "Volkswagen_Golf_VIII_IMG_9737.jpg"],
  "308": ["Peugeot 308", "2022_-_Peugeot_308_III_(C)_-_048.jpg"],
  "atto 3": ["BYD Atto 3", "BYD_Atto_3_front-left.jpg"],
  "j7": ["Jaecoo J7", "Jaecoo_J7_1.6T_4WD_–_f_21032025.jpg"],
  "jaecoo": ["Jaecoo J7", "Jaecoo_J7_1.6T_4WD_–_f_21032025.jpg"],
  "tiggo 8": ["Chery Tiggo 8", "Chery_Tiggo_8_Pro_PHEV_002.jpg"],
  // Batch 7 — Wikipedia lead image only (no pinned fallback yet)
  "tiggo 4": ["Chery Tiggo 4", ""],
  "tiggo 7": ["Chery Tiggo 7", ""],
  "j5": ["Jaecoo J5", ""],
  "j8": ["Jaecoo J8", ""],
  "model y": ["Tesla Model Y", ""],
  "model 3": ["Tesla Model 3", ""],
  "ex5": ["Geely EX5", ""],
  "omoda 7": ["Omoda C7", ""],
  "seal u": ["BYD Song Plus", ""],
  "atto 2": ["BYD Yuan Up", ""],
  "ev3": ["Kia EV3", ""],
  "i20": ["Hyundai i20", ""],
  "venue": ["Hyundai Venue", ""],
  "stonic": ["Kia Stonic", ""],
  "kodiaq": ["Škoda Kodiaq", ""],
  "e vitara": ["Suzuki e Vitara", ""],
  // Batch 12 — Wikipedia lead image only
  "juke": ["Nissan Juke", ""],
  "focus": ["Ford Focus (fourth generation)", ""],
  "hr-v": ["Honda HR-V (third generation)", ""],
  "forester": ["Subaru Forester", ""],
  "lexus nx": ["Lexus NX", ""],
  // Batch 13 — Wikipedia lead image only
  "fabia": ["Škoda Fabia", ""],
  "sorento": ["Kia Sorento", ""],
  "mg3": ["MG3 (automobile)", ""],
  // Batch 17 — Wikipedia lead image only
  "scala": ["Škoda Scala", ""],
  "kamiq": ["Škoda Kamiq", ""],
  "outlander": ["Mitsubishi Outlander", ""],
  "elantra": ["Hyundai Elantra", ""],
  "berlingo": ["Citroën Berlingo", ""],
  // Batch 19 — Wikipedia lead image only
  "yaris": ["Toyota Yaris", ""],
  "cx-5": ["Mazda CX-5", ""],
  "karoq": ["Škoda Karoq", ""],
  "seltos": ["Kia Seltos", ""],
  // Batch 20 — Wikipedia lead image only
  "elroq": ["Škoda Elroq", ""],
  "sealion 7": ["BYD Sealion 7", ""],
  "c-hr+": ["Toyota C-HR+", ""],
  "3008": ["Peugeot 3008", ""],
  // Batch 21 — Wikipedia lead image only
  "swift": ["Suzuki Swift", ""],
  "superb": ["Škoda Superb", ""],
  "dolphin surf": ["BYD Seagull", ""],
  // Batch 22 — Wikipedia lead image only
  "aygo x": ["Toyota Aygo X", ""],
  "hs hybrid": ["MG HS", ""],
  // Batch 23 — Wikipedia lead image only
  "duster": ["Dacia Duster", ""],
  "clio": ["Renault Clio", ""],
  // Batch 24 — Wikipedia lead image only
  "ev5": ["Kia EV5", ""],
  "b05": ["Leapmotor Lafa 5", ""],
  // Batch 25 — Wikipedia lead image only (BYD Seal skipped: "seal" would also match Sealion 05)
  "tiguan": ["Volkswagen Tiguan", ""],
};

/**
 * Models whose Wikipedia article is shared with a sister car (ProAce City = Berlingo / Rifter / Combo), so the
 * article's lead image shows the wrong brand. These always use the pinned Commons photo instead.
 */
const PINNED_ONLY: Record<string, string> = {
  "proace city": "Toyota_Proace_City_Verso_L2_Electric_Executive_\u2013_f_20102024.jpg",
};
const pinnedOnly = (name: string) => {
  const n = name.toLowerCase().replace(/[-_]/g, " ");
  const k = Object.keys(PINNED_ONLY).find((x) => n.includes(x));
  return k ? commonsPhoto(PINNED_ONLY[k]) : null;
};

const KEYS = Object.keys(MODELS).sort((a, b) => b.length - a.length);
const match = (name: string) => { const n = name.toLowerCase(); return KEYS.find((k) => n.includes(k)); };

/** Pinned Commons fallback (synchronous). */
export function photoFor(name: string, width?: number): VehiclePhoto | null {
  const pin = pinnedOnly(name); if (pin) return commonsPhoto(PINNED_ONLY["proace city"], width);
  const key = match(name);
  return key && MODELS[key][1] ? commonsPhoto(MODELS[key][1], width) : null;
}

const cache = new Map<string, Promise<VehiclePhoto | null>>();

/** Wikipedia lead image for the model (async, cached per article+width). Resolves null when unavailable. */
export function wikiPhotoFor(name: string, width = 1280): Promise<VehiclePhoto | null> {
  if (pinnedOnly(name)) return Promise.resolve(photoFor(name, width));
  const key = match(name);
  if (!key || typeof fetch === "undefined") return Promise.resolve(null);
  const title = MODELS[key][0];
  const id = `${title}|${width}`;
  if (!cache.has(id)) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pilicense=free&pithumbsize=${width}&titles=${encodeURIComponent(title)}`;
    cache.set(id, fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: any) => {
        const page = d?.query?.pages?.[0];
        const src = page?.thumbnail?.source, file = page?.pageimage;
        if (!src || !file || /\.svg/i.test(file)) return null;
        return { src, file, credit: `https://en.wikipedia.org/wiki/File:${encodeURIComponent(file)}` };
      })
      .catch(() => null));
  }
  return cache.get(id)!;
}

const flatName = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
/** Sister brands whose Wikipedia article carries another brand's name (same car, different badge). */
const BRAND_ALIASES: Record<string, string[]> = {
  chevrolet: ["daewoo"], daewoo: ["chevrolet"], land: ["range", "discovery", "defender"], kgm: ["ssangyong"],
  dongfeng: ["nammi", "aeolus"], exlantix: ["exeed"], mg: ["roewe"],
};
/**
 * Accept a Wikipedia hit only if its article is about the same make. Articles shared by sister cars
 * (Peugeot Rifter -> Citroën Berlingo, Skoda Citigo -> VW Up, Subaru BRZ -> Toyota 86) would otherwise show another
 * brand's car on the page. No photo (neutral placeholder) is better than the wrong car.
 */
const sameMake = (requested: string | undefined, resolved: string | undefined) => {
  if (!requested || !resolved) return true;
  const brand = flatName(requested.split(" ")[0]);
  const title = flatName(resolved);
  if (title === brand) return false; // generic brand page, not the model
  return [brand, ...(BRAND_ALIASES[brand] ?? [])].some((b) => title.includes(b));
};
const toPhoto = (page: any, requested?: string): VehiclePhoto | null => { // eslint-disable-line @typescript-eslint/no-explicit-any
  const src = page?.thumbnail?.source, file = page?.pageimage;
  if (!src || !file || /\.svg/i.test(file)) return null;
  if (!sameMake(requested, page?.title)) return null;
  return { src, file, credit: `https://en.wikipedia.org/wiki/File:${encodeURIComponent(file)}` };
};
const API = "https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&prop=pageimages&piprop=thumbnail%7Cname&pilicense=free";

/**
 * Wikipedia lead image for an article title (used by the make/model browser and as the questionnaire fallback).
 * When the exact title has no article/image (names differ: "Kia Ceed" vs "Kia Cee'd"), falls back to Wikipedia's
 * own search for "<title> car" and takes the best match — so far fewer cars end up without a photo.
 */
export function wikiPhotoByTitle(title: string, width = 960): Promise<VehiclePhoto | null> {
  if (pinnedOnly(title)) return Promise.resolve(photoFor(title, width));
  const id = `${title}|${width}`;
  if (typeof fetch === "undefined") return Promise.resolve(null);
  if (!cache.has(id)) {
    const get = (url: string) => fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    cache.set(id, get(`${API}&redirects=1&pithumbsize=${width}&titles=${encodeURIComponent(title)}`)
      .then((d) => toPhoto(d?.query?.pages?.[0], title)
        ?? get(`${API}&pithumbsize=${width}&generator=search&gsrlimit=1&gsrnamespace=0&gsrsearch=${encodeURIComponent(`${title} car`)}`)
          .then((s) => {
            // Only accept a search hit whose article title names the same model (never show a different car).
            const page = s?.query?.pages?.[0];
            const flat = (x: string) => x.toLowerCase().replace(/[^a-z0-9]/g, "");
            const model = flat(title.split(" ").slice(1).join(" "));
            return page && model && flat(page.title ?? "").includes(model) ? toPhoto(page, title) : null;
          })));
  }
  return cache.get(id)!;
}
