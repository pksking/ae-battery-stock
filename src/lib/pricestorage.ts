const PRICE_KEY = "category_prices";
const WEIGHT_KEY = "battery_weights";

export type CategoryPrice = Record<string, number>;
export type BatteryWeights = Record<string, number>;

/* EXISTING PRICES (UNCHANGED) */
const DEFAULT_PRICES: CategoryPrice = {
  "2 Wheeler": 111,
  "4 Wheeler": 111,
  Tubular: 115,
  SMF: 115,
};

/* ✅ NEW: DEFAULT BATTERY WEIGHTS (ADD / EDIT FREELY) */
const DEFAULT_BATTERY_WEIGHTS: BatteryWeights = {
  Exide: 30,
  Amaron: 28,
  Luminous: 32,
  SF_Sonic: 29,
};

export function initPriceStorage() {
  if (!localStorage.getItem(PRICE_KEY)) {
    localStorage.setItem(PRICE_KEY, JSON.stringify(DEFAULT_PRICES));
  }

  if (!localStorage.getItem(WEIGHT_KEY)) {
    localStorage.setItem(
      WEIGHT_KEY,
      JSON.stringify(DEFAULT_BATTERY_WEIGHTS)
    );
  }
}

/* PRICE PER KG (UNCHANGED) */
export function getPrices(): CategoryPrice {
  const data = localStorage.getItem(PRICE_KEY);
  return data ? JSON.parse(data) : DEFAULT_PRICES;
}

export function savePrices(p: CategoryPrice) {
  localStorage.setItem(PRICE_KEY, JSON.stringify(p));
}

/* ✅ NEW: BATTERY WEIGHTS */
export function getBatteryWeights(): BatteryWeights {
  const data = localStorage.getItem(WEIGHT_KEY);
  return data ? JSON.parse(data) : DEFAULT_BATTERY_WEIGHTS;
}

export function saveBatteryWeights(w: BatteryWeights) {
  localStorage.setItem(WEIGHT_KEY, JSON.stringify(w));
}
