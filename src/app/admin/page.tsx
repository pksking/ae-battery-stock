"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("admin_logged_in");
    if (isLoggedIn === "true") {
      router.replace("/admin/dashboard");
    }
  }, [router]);

  const handleLogin = () => {
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

    if (password === adminPassword) {
      sessionStorage.setItem("admin_logged_in", "true");
      router.replace("/admin/dashboard");
    } else {
      setError("Invalid password");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm rounded-xl shadow-lg p-6 space-y-4">

        {/* HEADER */}
        <h1 className="text-2xl font-bold text-center text-slate-800">
          Admin Login
        </h1>

        {/* PASSWORD INPUT */}
        <input
          type="password"
          placeholder="Enter admin password"
          className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* ERROR */}
        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Login
        </button>

        {/* BACK TO MAIN PAGE */}
        <button
          onClick={() => router.push("/")}
          className="w-full border border-slate-300 py-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
        >
          ← Back to Main Page
        </button>

      </div>
    </div>
  );
}
