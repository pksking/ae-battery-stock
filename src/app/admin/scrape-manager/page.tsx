"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  initScrapeStorage,
  getScrapeMaster,
  addScrapeItem,
  updateScrapeItem,
  deleteScrapeItem,
  ScrapeCategory,
} from "@/lib/scrapeStorage";

const categories: ScrapeCategory[] = [
  "2 Wheeler",
  "4 Wheeler",
  "Tubular",
  "SMF Battery",
];

export default function ScrapeManagerPage() {
  const router = useRouter();

  const [category, setCategory] = useState<ScrapeCategory>("2 Wheeler");
  const [items, setItems] = useState<{ name: string; weight: number }[]>([]);
  const [newBattery, setNewBattery] = useState("");
  const [newWeight, setNewWeight] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ScrapeCategory>("2 Wheeler");

  /* 🔒 AUTH CHECK */
  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("admin_logged_in");
    if (isLoggedIn !== "true") {
      router.push("/admin");
    }
  }, [router]);

  /* 🔒 INIT STORAGE */
  useEffect(() => {
    initScrapeStorage();
    loadItems("2 Wheeler");
  }, []);

  const loadItems = (cat: ScrapeCategory) => {
    const data = getScrapeMaster();
    const list = Array.isArray(data[cat]) ? data[cat] : [];
    setItems(list);
  };

  const handleCategoryChange = (cat: ScrapeCategory) => {
    setCategory(cat);
    loadItems(cat);
  };

  const handleEdit = (index: number) => {
    const current = items[index];

    const newName = prompt("Edit battery name", current.name);
    if (!newName) return;

    const newWeight = prompt(
      "Edit weight (kg)",
      String(current.weight)
    );

    updateScrapeItem(category, index, {
      name: newName.trim(),
      weight: Number(newWeight || 0),
    });

    loadItems(category);
  };

  const handleDelete = (index: number) => {
    if (!confirm("Delete this item?")) return;
    deleteScrapeItem(category, index);
    loadItems(category);
  };

  const handleAddBattery = () => {
    if (!newBattery.trim()) return;

    const weight = Number(newWeight || 0);

    addScrapeItem(
      selectedCategory,
      newBattery.trim(),
      weight
    );

    if (selectedCategory === category) {
      loadItems(category);
    }

    setNewBattery("");
    setNewWeight("");
  };

  const logout = () => {
    sessionStorage.removeItem("admin_logged_in");
    router.push("/");
  };

  return (
    <div className="min-h-screen p-6 bg-slate-100">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 bg-indigo-600 text-white p-4 rounded max-w-3xl mx-auto">
        <h1 className="text-xl font-semibold">Scrape Manager (Admin)</h1>

        <div className="flex gap-2">
          <button
            onClick={() => router.back()}
            className="bg-white text-indigo-600 px-3 py-1 rounded"
          >
            Back to App
          </button>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {/* ADD NEW BATTERY */}
        <div className="flex gap-2">
          <input
            value={newBattery}
            onChange={(e) => setNewBattery(e.target.value)}
            placeholder="Battery name"
            className="flex-1 p-2 border rounded"
          />

          <input
            type="number"
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)}
            placeholder="Weight (kg)"
            className="w-32 p-2 border rounded"
          />

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value as ScrapeCategory)
            }
            className="p-2 border rounded"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            onClick={handleAddBattery}
            className="px-4 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Add
          </button>
        </div>

        {/* CATEGORY SELECT */}
        <select
          value={category}
          onChange={(e) =>
            handleCategoryChange(e.target.value as ScrapeCategory)
          }
          className="w-full p-2 border rounded"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* ITEM LIST */}
        <div className="border rounded max-h-[400px] overflow-y-auto">
          {items.length === 0 && (
            <p className="p-4 text-gray-500 text-center">
              No items in this category
            </p>
          )}

          {items.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center p-2 border-b last:border-b-0"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-gray-500">
                  Weight: {item.weight} kg
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="px-2 py-1 bg-blue-500 text-white rounded text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
