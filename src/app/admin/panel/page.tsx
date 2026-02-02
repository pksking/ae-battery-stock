"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const MASTER_KEY = "stock_master_items";

export default function AdminPanelPage() {
  const router = useRouter();
  const [items, setItems] = useState<string[]>([]);
  const [newItem, setNewItem] = useState("");
  const [bulkText, setBulkText] = useState("");

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("admin_logged_in");
    if (isLoggedIn !== "true") router.push("/admin");
  }, [router]);

  useEffect(() => {
    const raw = localStorage.getItem(MASTER_KEY);
    if (raw) {
      try {
        setItems(JSON.parse(raw));
      } catch {
        setItems([]);
      }
    }
  }, []);

  const saveItems = (list: string[]) => {
    localStorage.setItem(MASTER_KEY, JSON.stringify(list));
    setItems(list);
  };

  const addItem = () => {
    const name = newItem.trim();
    if (!name) return;

    if (items.includes(name)) {
      alert("Item already exists");
      return;
    }

    saveItems([...items, name]);
    setNewItem("");
  };

  const bulkImport = () => {
    const lines = bulkText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length === 0) return;

    const merged = [...items];

    for (const name of lines) {
      if (!merged.includes(name)) merged.push(name);
    }

    saveItems(merged);
    setBulkText("");
    alert("Items imported successfully");
  };

  const removeItem = (name: string) => {
    saveItems(items.filter((i) => i !== name));
  };

 const logout = () => {
  sessionStorage.removeItem("admin_logged_in");
  router.push("/"); // go to main app
};

return (
  <div className="min-h-screen p-6 bg-slate-100">
    {/* HEADER */}
    <div className="flex justify-between items-center mb-6 bg-indigo-600 text-white p-4 rounded">
      <h1 className="text-xl font-semibold">Admin Panel</h1>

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

    {/* SINGLE ADD */}
    <div className="bg-white shadow p-4 mb-4 rounded border-l-4 border-green-500">
      <h2 className="font-medium mb-2 text-green-700">Add Single Item</h2>
      <div className="flex gap-2">
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          className="border px-2 py-1 flex-1 rounded"
          placeholder="Item name"
        />
        <button
          onClick={addItem}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Add
        </button>
      </div>
    </div>

    {/* BULK IMPORT */}
    <div className="bg-white shadow p-4 mb-4 rounded border-l-4 border-blue-500">
      <h2 className="font-medium mb-2 text-blue-700">Bulk Import</h2>
      <textarea
        value={bulkText}
        onChange={(e) => setBulkText(e.target.value)}
        rows={5}
        className="border w-full p-2 mb-2 rounded"
      />
      <button
        onClick={bulkImport}
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        Import
      </button>
    </div>

    {/* LIST */}
    <div className="bg-white shadow p-4 rounded border-l-4 border-purple-500">
      <h2 className="font-medium mb-3 text-purple-700">Master Item List</h2>

      {items.length === 0 && (
        <p className="text-gray-500 text-sm">No items added yet</p>
      )}

      {items.map((name) => (
        <div
          key={name}
          className="flex justify-between items-center mb-2 bg-slate-50 p-2 rounded"
        >
          <span>{name}</span>
          <button
            onClick={() => removeItem(name)}
            className="bg-red-400 text-white px-2 text-xs rounded"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  </div>
);
}
