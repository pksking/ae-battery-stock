export type ScrapeCategory =
  | "2 Wheeler"
  | "4 Wheeler"
  | "Tubular"
  | "SMF Battery";

export type ScrapeItem = {
  name: string;
  weight: number;
};

export type ScrapeMaster = Record<ScrapeCategory, ScrapeItem[]>;

const STORAGE_KEY = "scrape_master_v2"; // ⬅️ VERSIONED KEY (IMPORTANT)

/* ---------- DEFAULT DATA ---------- */

const defaultScrapeData: ScrapeMaster = {
  "2 Wheeler": [
   { name: "A 2.5 LC", weight: 1 },
{ name: "A 5LB", weight: 1.9 },
{ name: "A 7B", weight: 2.4 },
{ name: "A 9B", weight: 3.2 },
{ name: "A Z4", weight: 1.5 },
{ name: "A Z5", weight: 1.95 },
{ name: "A Z7", weight: 2 },
{ name: "A Z9", weight: 3.15 },
{ name: "A Z14R", weight: 4.8 },

{ name: "E Z4", weight: 1.5 },
{ name: "E Z5", weight: 2.15 },
{ name: "E Z7", weight: 2.5 },
{ name: "E Z9", weight: 3.35 },
{ name: "E 2.5 LC", weight: 1.15 },
{ name: "E 5L-B", weight: 2.2 },
{ name: "E 7B-B", weight: 2.75 },
{ name: "E 9B", weight: 3.3 },
{ name: "E 14L-A2", weight: 5.6 },
{ name: "E 14", weight: 5 },

  ],

  "4 Wheeler": [
    { name: "A 50B20L/R", weight: 9.5 },
{ name: "574102069", weight: 0 },
{ name: "600109087", weight: 0 },
{ name: "A 55B24LS", weight: 10.5 },
{ name: "A 40B20 L / R", weight: 7 },
{ name: "A 42B20 L/ R", weight: 8.5 },
{ name: "A 45D20L", weight: 12.3 },
{ name: "A 90D23L", weight: 16 },
{ name: "AAM-FL-545106036 (din 45)", weight: 11.2 },
{ name: "AAM-FL-566112060 (Din 66)", weight: 14.5 },
{ name: "AAM-FL-545102054 (din 55L)", weight: 0 },
{ name: "A 80D23L", weight: 14.4 },
{ name: "AAM-FL-550113042 (din 50R)", weight: 10.5 },
{ name: "AAM-FL-550114042 (din 50L)", weight: 10.5 },
{ name: "AAM-FL-555111054 (din 55R)", weight: 0 },
{ name: "AAM-FL-565106590 (din 65LH)", weight: 13.5 },
{ name: "AAM-FL-580112073", weight: 0 },
{ name: "AAM-GO-0034B20R", weight: 0 },
{ name: "AAM-GO-0034B20L", weight: 0 },
{ name: "A 38B20 L / R", weight: 7.5 },
{ name: "A 95D26 L / R", weight: 17.5 },
{ name: "AAM-GO-565106590", weight: 0 },
{ name: "A 105D26R", weight: 20.2 },
{ name: "A 105D31R/L", weight: 22 },
{ name: "AAM-GO-135D31R", weight: 26 },
{ name: "A 50B24L", weight: 10.6 },
{ name: "AAM-HR-TR500D31 L/R", weight: 0 },
{ name: "AAM-HR-NT600H29 L/R", weight: 0 },
{ name: "AAM-HR-NT600E41 L/R", weight: 0 },
{ name: "AAM-HW-HC620D31R", weight: 0 },
{ name: "AAM-HW-NT650H29R", weight: 0 },
{ name: "AAM-HW-NT700H29R", weight: 0 },
{ name: "AAM-HW-NT800D04R", weight: 0 },
{ name: "AAM-HW-NTX00D04R", weight: 0 },
{ name: "AAM-HW-HC180D04R", weight: 0 },
{ name: "AAM-HW-HCX20H52R", weight: 0 },
{ name: "AAM-HW-NT700E41R", weight: 0 },
{ name: "AAM-HW-NT800E41R", weight: 0 },
{ name: "AAM-HW-NT800F51R", weight: 0 },
{ name: "AAM-BL-0BL100RMF/LMF", weight: 0 },
{ name: "AAM-BL-0BL300RMF/LMF", weight: 0 },
{ name: "AAM-BL-0BL400RMF/LMF", weight: 0 },
{ name: "A 600RMF/LMF", weight: 13.5 },
{ name: "AAM-BL-0BL700RMF/LMF", weight: 0 },
{ name: "AAM-BL-0BL800RMF/LMF", weight: 0 },
{ name: "AAM-BL-0BL900RMF/LMF", weight: 0 },
{ name: "AAM-BL-BL1000RMF/LMF", weight: 0 },
{ name: "AAM-BL-BL1300RMF", weight: 0 },
{ name: "AAM-FR-0FR300RMF", weight: 0 },
{ name: "AAM-FR-0FR400LMF/RMF", weight: 0 },
{ name: "AAM-FR-0FR650RMF/LMF", weight: 0 },
{ name: "E 38B20L/R", weight: 7.75 },
{ name: "FML5-ML40LBH/RBH", weight: 0 },
{ name: "E MLDIN44LH/R", weight: 0 },
{ name: "FML0-ML45D21LBH", weight: 0 },
{ name: "E MLDIN50", weight: 0 },
{ name: "E MLDIN55L/R", weight: 0 },
{ name: "E ML55D23L", weight: 0 },
{ name: "E MLDIN60", weight: 0 },
{ name: "FML0-MLDIN65LH", weight: 0 },
{ name: "E MLDIN66", weight: 0 },
{ name: "FML0-ML75D23LBH", weight: 0 },
{ name: "E MLDIN80", weight: 0 },
{ name: "FML0-MLM42(ISS)", weight: 0 },
{ name: "FML0-MLDIN47RMFISS", weight: 0 },
{ name: "E MLDIN70(ISS)", weight: 0 },
{ name: "FML0-MLN55(ISS)", weight: 0 },
{ name: "FMTO-MTRED35L/35R", weight: 0 },
{ name: "FMTO-MTRED45L", weight: 0 },
{ name: "FMTO-MTREDDIN100", weight: 0 },
{ name: "E EY700/L/R", weight: 0 },
{ name: "FEYO-EY105D31L/R", weight: 0 },
{ name: "FEPO-EGRID80D26R", weight: 0 },
{ name: "FEYO-EY34B19L/R", weight: 0 },
{ name: "FEPO-EPIQDIN74L", weight: 0 },
{ name: "FEPO-EPIQ35L/R", weight: 0 },
{ name: "FEPO-EPIQ35LBH", weight: 0 },
{ name: "EKO32", weight: 7 },
{ name: "FEKO-EKO40/L", weight: 0 },
{ name: "FEKO-EKO60L/R", weight: 0 },
{ name: "FEKO-EKO50L", weight: 0 },
{ name: "FEGO-DRIVE130R", weight: 0 },
{ name: "FEGO-DRIVE100L", weight: 0 },
{ name: "FEGO-DRIVE80L/R", weight: 0 },
{ name: "FEGO-DRIVE88L", weight: 0 },
{ name: "FEG5-DRIVE150R", weight: 0 },
{ name: "AMARON 85D23R", weight: 13 },
{ name: "auto local battery", weight: 5.5 },
  ],

  Tubular: [
    { name: "AM 130L", weight: 32.5 },
{ name: "AM 150L", weight: 40 },
{ name: "AM 200L", weight: 49 },
{ name: "XP800", weight: 19 },
{ name: "XP880", weight: 21 },
{ name: "FXP5-XP1000", weight: 22 },
{ name: "XP1200", weight: 29 },
{ name: "XP1300", weight: 27 },
{ name: "XP1500", weight: 35 },
{ name: "FXP5-XP1800", weight: 46 },
{ name: "FXP5-XP2000", weight: 0 },
{ name: "FEIO-IT500", weight: 0 },
{ name: "FEIO-IT500 SLK", weight: 0 },
{ name: "FEIO-IT750", weight: 0 },
{ name: "FEIO-IT900", weight: 0 },
{ name: "FEIO-IT950", weight: 0 },
{ name: "IMST1000", weight: 31 },
{ name: "IMST1500", weight: 40 },
{ name: "FEM0-IMTT1500", weight: 45 },
{ name: "IMTT1800", weight: 0 },
{ name: "FEM0-IMTT2000", weight: 50 },
{ name: "FEM0-IMTT2300", weight: 0 },
{ name: "FEM0-IMTT2500", weight: 0 },
{ name: "FELO-IGST1500", weight: 0 },
{ name: "FELO-IGTT1500", weight: 0 },
{ name: "FEH0-IHST1000", weight: 0 },
{ name: "FEH0-IHST1200", weight: 0 },
{ name: "FEH0-IHST1350", weight: 0 },
{ name: "FEH0-IHTT1500", weight: 0 },
{ name: "IHTT2000", weight: 0 },
{ name: "IHJT-IHJT2000", weight: 0 },
{ name: "ILST 8036 (60 AH)", weight: 0 },
{ name: "LPTT 12200", weight: 0 },
{ name: "ILST 12042", weight: 24 },
{ name: "BC 16048ST", weight: 28 },
{ name: "RC 15000 pro (120 AH)", weight: 0 },
{ name: "BC 18048ST", weight: 32 },
{ name: "BC 12036ST (100AH)", weight: 21 },
{ name: "ILTT 18060 pro", weight: 0 },
{ name: "RC 18000ST (22+22) PRO", weight: 32 },
{ name: "RC 18000 PRO (150AH)", weight: 36 },
{ name: "RC 25000 PRO", weight: 0 },
{ name: "RC18000 ST (18+18) (150AH)", weight: 32 },
{ name: "RC18000 TALL (18+18) (150AH)", weight: 36 },
{ name: "6LMS 200L", weight: 50 },
{ name: "6LMS 150L", weight: 45 },
{ name: "6LMS100 F", weight: 28 },
{ name: "6LMS100 T", weight: 28 },
{ name: "EL 150 48 MONTHS", weight: 30 },
{ name: "6EL150L", weight: 35 },
{ name: "6sez105L", weight: 30 },
{ name: "ELITO 150AH", weight: 0 },
{ name: "MGST 1200", weight: 25 },
{ name: "mgst 1500", weight: 34 },
{ name: "koel green 100 ah", weight: 18.8 },
{ name: "hp power 65 ah", weight: 13.5 },
{ name: "lptt 12100l 100ah", weight: 28.1 },
{ name: "APC 150ah", weight: 46 },
  ],

  "SMF Battery": [
    { name: "EP-7.5 AH", weight: 2.2 },
{ name: "EP-1234 (9AH)", weight: 2.5 },
{ name: "CS 7 AH", weight: 2 },
{ name: "EP 12", weight: 3.8 },
{ name: "EP 18", weight: 4 },
{ name: "EP 26", weight: 8.8 },
{ name: "EP 42", weight: 12.65 },
{ name: "EP 65", weight: 19.4 },
{ name: "EP75-12", weight: 24 },
{ name: "EP 100", weight: 32.8 },
{ name: "EP120-12", weight: 37.5 },
{ name: "EP130-12", weight: 0 },
{ name: "EP150-12", weight: 45 },
{ name: "EP160-12", weight: 0 },
{ name: "EP 200-12", weight: 60 },

{ name: "Q 7AH", weight: 1.9 },
{ name: "Q 9 AH", weight: 0 },
{ name: "Q 12-12 AH", weight: 0 },
{ name: "Q 18-12 AH", weight: 4 },
{ name: "Q 26", weight: 8.35 },
{ name: "Q 42", weight: 12.45 },
{ name: "Q 65", weight: 20.2 },
{ name: "Q75-12 AH", weight: 0 },
{ name: "Q100", weight: 31.15 },
{ name: "Q 120", weight: 36.4 },
{ name: "Q 130", weight: 0 },
{ name: "Q 150", weight: 43 },
{ name: "Q 160-12 AH", weight: 0 },
{ name: "Q 200-12 AH", weight: 56 },

  ],
};

/* ---------- INIT (FORCED & SAFE) ---------- */

export function initScrapeStorage() {
  if (typeof window === "undefined") return;

  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultScrapeData));
    return;
  }

  let parsed: any;

  try {
    parsed = JSON.parse(raw);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultScrapeData));
    return;
  }

  const fixed: ScrapeMaster = {
    "2 Wheeler": [],
    "4 Wheeler": [],
    Tubular: [],
    "SMF Battery": [],
  };

  (Object.keys(fixed) as ScrapeCategory[]).forEach((cat) => {
    const source = Array.isArray(parsed[cat])
      ? parsed[cat]
      : defaultScrapeData[cat];

    fixed[cat] = source.map((item: any) => {
      if (typeof item === "string") {
        return { name: item, weight: 0 };
      }

      return {
        name: String(item.name),
        weight: Number(item.weight) || 0,
      };
    });
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(fixed));
}

/* ---------- GET ---------- */

export function getScrapeMaster(): ScrapeMaster {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) return structuredClone(defaultScrapeData);

  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(defaultScrapeData);
  }
}

/* ---------- SAVE ---------- */

export function saveScrapeMaster(data: ScrapeMaster) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/* ---------- ADMIN HELPERS ---------- */

export function addScrapeItem(
  category: ScrapeCategory,
  name: string,
  weight: number
) {
  const data = getScrapeMaster();

  if (!data[category]) data[category] = [];

  // 🔒 enforce unique name
  if (data[category].some((i) => i.name === name)) return;

  data[category].push({ name, weight });
  saveScrapeMaster(data);
}

export function updateScrapeItem(
  category: ScrapeCategory,
  index: number,
  item: ScrapeItem
) {
  const data = getScrapeMaster();
  if (!data[category]) return;

  data[category][index] = item;
  saveScrapeMaster(data);
}

export function deleteScrapeItem(
  category: ScrapeCategory,
  index: number
) {
  const data = getScrapeMaster();
  if (!data[category]) return;

  data[category].splice(index, 1);
  saveScrapeMaster(data);
}
