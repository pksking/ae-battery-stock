"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ScrapeAutocomplete from "@/components/ScrapeAutocomplete";
import { ScrapeCategory } from "@/lib/scrapeStorage";

const SCRAP_KEY = "scrap_items";
const SCRAPE_STORAGE_KEY = "scrape_master_v2";

/* Category prices */
const CATEGORY_PRICE: Record<ScrapeCategory, number> = {
  "2 Wheeler": 45,
  "4 Wheeler": 55,
  "SMF Battery": 50,
  Tubular: 60,
};

type ScrapItem = {
  name: string;
  qty: number;
  weight: number;
  pricePerKg: number;
};

type StoredScrapeItem = {
  name: string;
  weight: number;
};

export default function ScrapPage() {
  const router = useRouter();

  const [scrap, setScrap] = useState<ScrapItem[]>([]);
  const [category, setCategory] =
    useState<ScrapeCategory>("2 Wheeler");

  const [name, setName] = useState("");
  const [qty, setQty] = useState("");

  /* Manual price */
  const [useManualPrice, setUseManualPrice] = useState(false);
  const [manualPrice, setManualPrice] = useState("");

  /* 🔹 Load scrape master list */
  const scrapeMaster: Record<ScrapeCategory, StoredScrapeItem[]> =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem(SCRAPE_STORAGE_KEY) || "{}")
      : {};

  const batteryList = scrapeMaster[category] || [];
  const selectedBattery = batteryList.find(
    b => b.name === name
  );

  const unitWeight = selectedBattery?.weight || 0;
  const quantity = Number(qty || 0);
  const totalWeight = unitWeight * quantity;

  const pricePerKg =
    useManualPrice && manualPrice
      ? Number(manualPrice)
      : CATEGORY_PRICE[category];

  const previewAmount = totalWeight * pricePerKg;

  /* Load saved scrap */
  useEffect(() => {
    const saved = localStorage.getItem(SCRAP_KEY);
    if (saved) setScrap(JSON.parse(saved));
  }, []);

  /* Persist scrap */
  useEffect(() => {
    localStorage.setItem(SCRAP_KEY, JSON.stringify(scrap));
  }, [scrap]);

  const addScrap = () => {
    if (!name || !qty || unitWeight === 0) return;

    setScrap(prev => [
      ...prev,
      {
        name,
        qty: quantity,
        weight: totalWeight,
        pricePerKg,
      },
    ]);

    setName("");
    setQty("");
    setManualPrice("");
    setUseManualPrice(false);
  };

  const removeScrap = (index: number) => {
    setScrap(prev => prev.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    if (!confirm("Clear all scrap data?")) return;
    setScrap([]);
    localStorage.removeItem(SCRAP_KEY);
  };

  const exportToExcel = () => {
    if (scrap.length === 0) return;

    const header = [
      "Battery Name",
      "Quantity",
      "Total Weight (kg)",
      "Price per kg",
      "Amount",
    ];

    const rows = scrap.map(i => [
      i.name,
      i.qty,
      i.weight,
      i.pricePerKg,
      i.weight * i.pricePerKg,
    ]);

    const csv =
      [header, ...rows]
        .map(row => row.join(","))
        .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "scrap-list.csv";
    a.click();

    URL.revokeObjectURL(url);
  };

  const grandTotal = scrap.reduce(
    (sum, i) => sum + i.weight * i.pricePerKg,
    0
  );

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-xl font-bold mb-4 text-blue-700">
        Scrap Count
      </h1>

      {/* Category */}
      <select
        className="border p-2 rounded mb-3"
        value={category}
        onChange={e =>
          setCategory(e.target.value as ScrapeCategory)
        }
      >
        <option>2 Wheeler</option>
        <option>4 Wheeler</option>
        <option>SMF Battery</option>
        <option>Tubular</option>
      </select>

      {/* Inputs */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <ScrapeAutocomplete
          category={category}
          value={name}
          onChange={setName}
        />

        <input
          className="border p-2 rounded"
          placeholder="Quantity"
          value={qty}
          onChange={e => setQty(e.target.value)}
        />
      </div>

      {/* Price */}
      <div className="border p-3 rounded mb-3 text-sm">
        <label className="mr-4">
          <input
            type="radio"
            checked={!useManualPrice}
            onChange={() => setUseManualPrice(false)}
          />{" "}
          Category price (₹{CATEGORY_PRICE[category]}/kg)
        </label>

        <label>
          <input
            type="radio"
            checked={useManualPrice}
            onChange={() => setUseManualPrice(true)}
          />{" "}
          Manual price
        </label>

        {useManualPrice && (
          <input
            className="border p-2 rounded mt-2 w-full"
            placeholder="Manual price per kg"
            value={manualPrice}
            onChange={e => setManualPrice(e.target.value)}
          />
        )}
      </div>

      {/* Preview */}
      {name && qty && (
        <div className="border rounded p-3 mb-4 bg-gray-50 text-sm">
          <p>Battery weight: <b>{unitWeight} kg</b></p>
          <p>Total weight: <b>{totalWeight.toFixed(2)} kg</b></p>
          <p>Price per kg: <b>₹{pricePerKg}</b></p>
          <p className="text-green-700 font-bold">
            You will get: ₹{previewAmount.toFixed(2)}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={addScrap}
          disabled={unitWeight === 0}
          className="bg-green-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
        >
          Add Scrap
        </button>

        <button
          onClick={exportToExcel}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Export to Excel
        </button>

        <button
          onClick={clearAll}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Clear All
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-1">Name</th>
              <th className="border p-1">Qty</th>
              <th className="border p-1">Weight</th>
              <th className="border p-1">₹/kg</th>
              <th className="border p-1">Amount</th>
              <th className="border p-1">Action</th>
            </tr>
          </thead>
          <tbody>
            {scrap.map((i, idx) => (
              <tr key={idx}>
                <td className="border p-1">{i.name}</td>
                <td className="border p-1">{i.qty}</td>
                <td className="border p-1">{i.weight}</td>
                <td className="border p-1">{i.pricePerKg}</td>
                <td className="border p-1">
                  {i.weight * i.pricePerKg}
                </td>
                <td className="border p-1 text-center">
                  <button
                    onClick={() => removeScrap(idx)}
                    className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 font-bold text-green-700">
        Total Amount: ₹ {grandTotal}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => router.push("/menu")}
          className="bg-blue-700 text-white px-6 py-3 rounded"
        >
          ⬅ Back to Main Menu
        </button>
      </div>
    </div>
  );
}
