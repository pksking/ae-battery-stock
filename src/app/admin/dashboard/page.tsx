"use client";

import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center">Admin Dashboard</h1>

      <div className="flex flex-col gap-4 max-w-sm mx-auto">
        <button
          onClick={() => router.push("/admin/panel")}
          className="p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Count Manager
        </button>

        <button
          onClick={() => router.push("/admin/scrape-manager")}
          className="p-4 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Scrape Manager
        </button>
      </div>
    </div>
  );
}
