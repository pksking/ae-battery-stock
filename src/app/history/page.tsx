"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";

export default function HistoryPage() {
  const router = useRouter();

  const [date, setDate] = useState("");
  const [previewDate, setPreviewDate] = useState<string | null>(null);
  const [previewData, setPreviewData] = useState<Record<string, number> | null>(null);

  const exportHistory = () => {
    if (!date) return alert("Select a date");

    const key = `stock_${date}`;
    const raw = localStorage.getItem(key);
    if (!raw) return alert("No data found");

    const data = JSON.parse(raw);

    const rows = Object.entries(data)
      .filter(([_, qty]) => qty !== 0)
      .map(([name, qty]) => ({
        "Item Name/MODEL": name,
        Quantity: qty,
      }));

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `Stock ${date}`);
    XLSX.writeFile(wb, `stock_${date}.xlsx`);
  };

  const previewHistory = () => {
    if (!date) return alert("Select a date");

    const key = `stock_${date}`;
    const raw = localStorage.getItem(key);
    if (!raw) return alert("No data found");

    setPreviewDate(date);
    setPreviewData(JSON.parse(raw));
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-md space-y-4">

        <h1 className="text-xl font-bold text-center">View Stock History</h1>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <button
          onClick={exportHistory}
          className="w-full bg-green-600 text-white py-2 rounded font-semibold"
        >
          Export Excel
        </button>

        <button
          onClick={previewHistory}
          className="w-full bg-blue-600 text-white py-2 rounded font-semibold"
        >
          Preview Stock
        </button>

        {/* Preview Section */}
        {previewData && (
          <div className="mt-4 border rounded p-3 bg-gray-900 text-white max-h-64 overflow-y-auto">
            <h3 className="font-bold mb-2">Preview – {previewDate}</h3>

            {Object.entries(previewData)
              .filter(([_, qty]) => qty > 0)
              .map(([name, qty]) => (
                <div key={name} className="flex justify-between border-b border-gray-700 py-1">
                  <span>{name}</span>
                  <span>{qty}</span>
                </div>
              ))}

            <button
              onClick={() => {
                setPreviewData(null);
                setPreviewDate(null);
              }}
              className="mt-3 bg-red-600 px-3 py-1 rounded"
            >
              Close Preview
            </button>
          </div>
        )}

        <div className="flex gap-2 pt-4">
          <button
            onClick={() => router.push("/stock")}
            className="flex-1 bg-blue-500 text-white py-2 rounded"
          >
            ← Stock Menu
          </button>

          <button
            onClick={() => router.push("/menu")}
            className="flex-1 bg-gray-700 text-white py-2 rounded"
          >
            ⌂ Main Menu
          </button>
        </div>

      </div>
    </div>
  );
}
