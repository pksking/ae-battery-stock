"use client";

import { useRouter } from "next/navigation";

export default function StockMenu() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-md space-y-4">

        <h1 className="text-xl font-bold text-center">Stock Menu</h1>

        <button
          onClick={() => router.push("/count")}
          className="w-full bg-blue-600 text-white py-3 rounded"
        >
          New Stock Count
        </button>

        <button
          onClick={() => router.push("/history")}
          className="w-full bg-green-600 text-white py-3 rounded"
        >
          View History
        </button>

        <button
          onClick={() => router.push("/menu")}
          className="w-full bg-gray-700 text-white py-3 rounded"
        >
          Back to Main Menu
        </button>

      </div>
    </div>
  );
}
