"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Kata sandi salah.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f6f0] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-stone-200 p-7 shadow-sm space-y-5">
        <div className="text-center space-y-1">
          <h1 className="text-xl font-bold text-stone-900">Masuk Pengaturan Website</h1>
          <p className="text-xs sm:text-sm text-stone-500">
            Masukkan kata sandi admin untuk mengubah foto, harga, dan tulisan website
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1">
              Kata Sandi Admin
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi..."
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e4d36]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#1e4d36] text-white text-sm font-semibold hover:bg-[#163a28] disabled:opacity-60 transition cursor-pointer"
          >
            {loading ? "Memeriksa..." : "Masuk ke Dashboard"}
          </button>
        </form>

        <div className="text-center">
          <a href="/" className="text-xs text-stone-500 hover:underline">
            ← Kembali ke Halaman Utama Website
          </a>
        </div>
      </div>
    </div>
  );
}
