"use client";
import { useRouter } from "next/navigation";

export default function MenuPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-sm rounded-xl shadow-lg p-6 space-y-4 text-center">

        <h1 className="text-2xl font-bold text-slate-800">
          AE Battery Point
        </h1>

        <button
          onClick={() => router.push("/stock")}
          className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold"
        >
          Stock Count
        </button>

        <button
          onClick={() => router.push("/scrape")}
          className="w-full bg-green-600 text-white py-3 rounded-lg text-lg font-semibold"
        >
          Scrap Count
        </button>

      </div>
    </div>
  );
}
