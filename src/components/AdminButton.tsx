"use client";

import { useRouter } from "next/navigation";

export default function AdminButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/admin")}
      className="fixed bottom-4 right-4 z-50 border px-3 py-2 text-sm"
      title="Admin Login"
    >
      Admin
    </button>
  );
}
