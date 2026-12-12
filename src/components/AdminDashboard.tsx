"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SiteData, ProductItem, FeatureItem, TestimonialItem } from "@/types/site";

interface AdminDashboardProps {
  initialData: SiteData;
}

export default function AdminDashboard({ initialData }: AdminDashboardProps) {
  const router = useRouter();
  const [data, setData] = useState<SiteData>(initialData);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [activeTab, setActiveTab] = useState<
    "toko" | "halaman-utama" | "katalog" | "keunggulan" | "testimoni" | "kontak" | "warna"
  >("toko");

  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 6000);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Gagal menyimpan perubahan.");
      showToast(
        "success",
        "Berhasil disimpan! Website akan diperbarui otomatis dalam ±30 detik."
      );
      router.refresh();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan.";
      showToast("error", message);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (
    file: File,
    key: string,
    onSuccess: (url: string) => void
  ) => {
    setUploadingKey(key);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Gagal mengunggah foto.");
      onSuccess(result.url);
      showToast(
        "success",
        "Foto berhasil diunggah! Jangan lupa klik tombol hijau 'Simpan Semua Perubahan' di atas."
      );
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Gagal mengunggah foto.";
      showToast("error", message);
    } finally {
      setUploadingKey(null);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const tabs = [
    { id: "toko", label: "1. Identitas Toko & WA" },
    { id: "halaman-utama", label: "2. Bagian Atas (Sambutan)" },
    { id: "katalog", label: "3. Daftar Produk Bunga" },
    { id: "keunggulan", label: "4. Tentang Kami & Keunggulan" },
    { id: "testimoni", label: "5. Ulasan Pelanggan" },
    { id: "kontak", label: "6. Alamat & Peta Maps" },
    { id: "warna", label: "7. Warna Tampilan" },
  ] as const;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20">
      {/* Header Atas */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              Pengaturan Website {data.store.name} {data.store.accentName}
            </h1>
            <p className="text-xs text-slate-500">
              Ubah foto, tulisan, harga produk, hingga kontak WhatsApp dengan mudah
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
            >
              Lihat Website ↗
            </a>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-60 shadow-sm transition cursor-pointer"
            >
              {saving ? "Menyimpan..." : "Simpan Semua Perubahan"}
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-rose-600 hover:bg-rose-50 transition cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>

        {/* Menu Navigasi Bagian */}
        <div className="max-w-5xl mx-auto px-4 pb-2.5 flex gap-1.5 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                activeTab === tab.id
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Notifikasi */}
      {toast && (
        <div className="max-w-5xl mx-auto px-4 mt-4">
          <div
            className={`p-3.5 rounded-xl text-sm font-medium border ${
              toast.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
          >
            {toast.text}
          </div>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-4 mt-6 space-y-6">
        {/* Panduan Singkat */}
        <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 text-xs sm:text-sm text-amber-950">
          <p className="font-bold mb-1">Panduan Singkat Cara Mengedit Website:</p>
          <ol className="list-decimal list-inside space-y-1 text-amber-900">
            <li>Pilih bagian yang ingin diubah pada menu nomor 1 sampai 7 di atas.</li>
            <li>Ganti tulisan atau unggah foto baru langsung dari HP atau Laptop Anda.</li>
            <li>
              Klik tombol hijau <strong>&quot;Simpan Semua Perubahan&quot;</strong> di pojok kanan atas, lalu tunggu sekitar <strong>30 detik</strong> sebelum menyegarkan halaman website utama.
            </li>
          </ol>
        </div>

        {/* ==================== TAB 1: IDENTITAS TOKO & WA ==================== */}
        {activeTab === "toko" && (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                1. Identitas Toko, Logo & Nomor WhatsApp
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Bagian ini mengatur logo toko, nama toko, akun Instagram, serta nomor WhatsApp tujuan saat pembeli menekan tombol pesan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Upload Logo */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-800">
                  Logo Toko
                </label>
                <p className="text-xs text-slate-500">
                  Tampil di bagian atas website dan di bagian Kontak/Lokasi bawah.
                </p>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col items-center justify-center gap-3">
                  {data.store.logo ? (
                    <img
                      src={data.store.logo}
                      alt="Preview Logo Toko"
                      className="h-24 w-24 object-cover rounded-full bg-white p-1 border border-slate-200"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">Belum ada logo</span>
                  )}
                  <label className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer shadow-xs">
                    {uploadingKey === "logo" ? "Sedang Mengunggah..." : "Pilih & Ganti Logo Toko"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingKey === "logo"}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleImageUpload(file, "logo", (url) =>
                            setData({ ...data, store: { ...data.store, logo: url } })
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Nama Toko & Sosmed */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Nama Utama Toko
                  </label>
                  <p className="text-xs text-slate-500 mb-1">
                    Teks pertama nama toko (Contoh: Nonna Florist).
                  </p>
                  <input
                    type="text"
                    value={data.store.name}
                    onChange={(e) =>
                      setData({ ...data, store: { ...data.store, name: e.target.value } })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Nama Tambahan / Kota (Huruf Miring)
                  </label>
                  <p className="text-xs text-slate-500 mb-1">
                    Kata pelengkap di belakang nama utama (Contoh: Jogja).
                  </p>
                  <input
                    type="text"
                    value={data.store.accentName}
                    onChange={(e) =>
                      setData({ ...data, store: { ...data.store, accentName: e.target.value } })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Username Instagram
                  </label>
                  <input
                    type="text"
                    value={data.store.instagramHandle}
                    onChange={(e) =>
                      setData({
                        ...data,
                        store: { ...data.store, instagramHandle: e.target.value },
                      })
                    }
                    className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Link Profil Instagram
                  </label>
                  <input
                    type="text"
                    value={data.store.instagramUrl}
                    onChange={(e) =>
                      setData({ ...data, store: { ...data.store, instagramUrl: e.target.value } })
                    }
                    className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* WhatsApp */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Nomor WhatsApp Admin (Wajib diawali 62)
                </label>
                <p className="text-xs text-slate-500 mb-1">
                  Ganti angka 0 di depan dengan 62 (Contoh: 6285784023997).
                </p>
                <input
                  type="text"
                  value={data.store.whatsappNumber}
                  onChange={(e) =>
                    setData({
                      ...data,
                      store: { ...data.store, whatsappNumber: e.target.value },
                    })
                  }
                  placeholder="6285784023997"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Pesan Chat WhatsApp Otomatis (Umum)
                </label>
                <p className="text-xs text-slate-500 mb-1">
                  Kalimat pembuka otomatis saat pembeli mengklik tombol WhatsApp umum.
                </p>
                <input
                  type="text"
                  value={data.store.whatsappDefaultMessage}
                  onChange={(e) =>
                    setData({
                      ...data,
                      store: { ...data.store, whatsappDefaultMessage: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>
            </div>
          </section>
        )}

        {/* ==================== TAB 2: BAGIAN ATAS (SAMBUTAN) ==================== */}
        {activeTab === "halaman-utama" && (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                2. Tampilan Paling Atas (Banner Sambutan Utama)
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Bagian paling pertama yang dilihat pengunjung begitu membuka halaman website Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Foto Banner Utama */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-800">
                  Banner / Foto Utama di Halaman Depan
                </label>
                <p className="text-xs text-slate-500">
                  Gambar banner yang tampil di sebelah kanan bagian atas website.
                </p>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col items-center gap-3">
                  {data.hero.heroImage && (
                    <img
                      src={data.hero.heroImage}
                      alt="Banner Utama"
                      className="w-full h-52 object-contain rounded-xl border border-slate-200 bg-white"
                    />
                  )}
                  <label className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer shadow-xs">
                    {uploadingKey === "heroImage" ? "Sedang Mengunggah..." : "Pilih & Ganti Banner Utama"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingKey === "heroImage"}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleImageUpload(file, "heroImage", (url) =>
                            setData({ ...data, hero: { ...data.hero, heroImage: url } })
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Teks Judul & Deskripsi */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Label Kecil di Atas Judul
                  </label>
                  <input
                    type="text"
                    value={data.hero.badge}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...data.hero, badge: e.target.value } })
                    }
                    className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Judul Besar Utama
                  </label>
                  <input
                    type="text"
                    value={data.hero.title}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...data.hero, title: e.target.value } })
                    }
                    className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Judul Tambahan (Warna Aksen / Miring)
                  </label>
                  <input
                    type="text"
                    value={data.hero.titleAccent}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...data.hero, titleAccent: e.target.value } })
                    }
                    className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Deskripsi & Daftar Layanan Utama
                  </label>
                  <p className="text-xs text-slate-500 mb-1">
                    Tekan <strong>Enter</strong> untuk baris baru. Awali baris dengan <strong>- </strong> (tanda strip dan spasi) untuk membuat daftar poin otomatis.
                  </p>
                  <textarea
                    rows={9}
                    value={data.hero.description}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...data.hero, description: e.target.value } })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800">
                      Teks Tombol Utama
                    </label>
                    <input
                      type="text"
                      value={data.hero.primaryCtaText}
                      onChange={(e) =>
                        setData({
                          ...data,
                          hero: { ...data.hero, primaryCtaText: e.target.value },
                        })
                      }
                      className="w-full mt-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-800">
                      Teks Tombol Kedua
                    </label>
                    <input
                      type="text"
                      value={data.hero.secondaryCtaText}
                      onChange={(e) =>
                        setData({
                          ...data,
                          hero: { ...data.hero, secondaryCtaText: e.target.value },
                        })
                      }
                      className="w-full mt-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================== TAB 3: KATALOG PRODUK BUNGA ==================== */}
        {activeTab === "katalog" && (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  3. Daftar Produk & Katalog Bunga
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Tambah produk baru, ubah foto, ganti harga, atau hapus rangkaian bunga yang tampil di katalog.
                </p>
              </div>
              <button
                onClick={() => {
                  const newItem: ProductItem = {
                    id: `produk-${Date.now()}`,
                    name: "Karangan Bunga Papan Baru",
                    category: "Grand Opening",
                    price: "Mulai Rp 450.000",
                    description: "Tuliskan deskripsi singkat desain dan nuansa warna karangan bunga.",
                    image: data.hero.heroImage || "",
                    badge: "",
                    whatsappMessage: "Halo Nonna Florist Jogja, saya tertarik memesan karangan bunga ini.",
                  };
                  setData({ ...data, catalog: [...data.catalog, newItem] });
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 cursor-pointer"
              >
                + Tambah Produk Baru
              </button>
            </div>

            <div className="space-y-6">
              {data.catalog.map((item, idx) => (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-2xl p-4 sm:p-5 bg-slate-50/50 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-800">
                      Produk #{idx + 1} — {item.name}
                    </span>
                    <button
                      onClick={() => {
                        const filtered = data.catalog.filter((_, i) => i !== idx);
                        setData({ ...data, catalog: filtered });
                      }}
                      className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      Hapus Produk Ini
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Foto Produk */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-700">
                        Foto Produk
                      </label>
                      <div className="border border-slate-200 rounded-xl p-3 bg-white flex flex-col items-center gap-2.5">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-44 object-cover rounded-lg"
                          />
                        )}
                        <label className="w-full text-center px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer">
                          {uploadingKey === `prod-${idx}`
                            ? "Mengunggah..."
                            : "Pilih & Ganti Foto Produk"}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={uploadingKey === `prod-${idx}`}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                handleImageUpload(file, `prod-${idx}`, (url) => {
                                  const updated = [...data.catalog];
                                  updated[idx] = { ...item, image: url };
                                  setData({ ...data, catalog: updated });
                                });
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    {/* Detail Produk */}
                    <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Nama Produk Bunga
                        </label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => {
                            const updated = [...data.catalog];
                            updated[idx] = { ...item, name: e.target.value };
                            setData({ ...data, catalog: updated });
                          }}
                          className="w-full mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Kategori (Tombol Filter di Website)
                        </label>
                        <input
                          type="text"
                          value={item.category}
                          placeholder="Contoh: Turut Berduka Cita / Grand Opening"
                          onChange={(e) => {
                            const updated = [...data.catalog];
                            updated[idx] = { ...item, category: e.target.value };
                            setData({ ...data, catalog: updated });
                          }}
                          className="w-full mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Harga yang Ditampilkan
                        </label>
                        <input
                          type="text"
                          value={item.price}
                          placeholder="Contoh: Mulai Rp 450.000"
                          onChange={(e) => {
                            const updated = [...data.catalog];
                            updated[idx] = { ...item, price: e.target.value };
                            setData({ ...data, catalog: updated });
                          }}
                          className="w-full mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Label Sorotan di Pojok Foto (Opsional)
                        </label>
                        <input
                          type="text"
                          value={item.badge || ""}
                          placeholder="Contoh: Terlaris (Kosongkan jika tidak perlu)"
                          onChange={(e) => {
                            const updated = [...data.catalog];
                            updated[idx] = { ...item, badge: e.target.value };
                            setData({ ...data, catalog: updated });
                          }}
                          className="w-full mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700">
                          Deskripsi Singkat Produk
                        </label>
                        <textarea
                          rows={3}
                          value={item.description}
                          onChange={(e) => {
                            const updated = [...data.catalog];
                            updated[idx] = { ...item, description: e.target.value };
                            setData({ ...data, catalog: updated });
                          }}
                          className="w-full mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700">
                          Pesan WhatsApp Otomatis Saat Pembeli Klik Produk Ini
                        </label>
                        <input
                          type="text"
                          value={item.whatsappMessage}
                          onChange={(e) => {
                            const updated = [...data.catalog];
                            updated[idx] = { ...item, whatsappMessage: e.target.value };
                            setData({ ...data, catalog: updated });
                          }}
                          className="w-full mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==================== TAB 4: TENTANG KAMI & KEUNGGULAN (Bisa Tambah / Hapus) ==================== */}
        {activeTab === "keunggulan" && (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                4. Bagian Tentang Kami & Keunggulan Toko
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Menjelaskan profil singkat toko dan daftar poin keunggulan layanan yang bisa ditambah maupun dihapus sesuai kebutuhan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Judul Bagian Tentang Kami
                  </label>
                  <input
                    type="text"
                    value={data.about.title}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, title: e.target.value } })
                    }
                    className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-800">
                    Cerita Singkat Toko (Bisa pakai Enter untuk paragraf baru)
                  </label>
                  <textarea
                    rows={5}
                    value={data.about.description}
                    onChange={(e) =>
                      setData({
                        ...data,
                        about: { ...data.about, description: e.target.value },
                      })
                    }
                    className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-800">
                  Foto Lokasi / Studio Tentang Kami
                </label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col items-center gap-3">
                  {data.about.image && (
                    <img
                      src={data.about.image}
                      alt="Tentang Kami"
                      className="w-full h-44 object-cover rounded-xl"
                    />
                  )}
                  <label className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">
                    {uploadingKey === "aboutImage"
                      ? "Mengunggah..."
                      : "Pilih & Ganti Foto Tentang Kami"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingKey === "aboutImage"}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleImageUpload(file, "aboutImage", (url) =>
                            setData({ ...data, about: { ...data.about, image: url } })
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Kotak Keunggulan Layanan Dinamis */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    Kotak Keunggulan Layanan ({data.features.length} Kotak)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Anda bebas menambah kotak keunggulan baru atau menghapus yang tidak diperlukan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const newFeat: FeatureItem = {
                      id: `feat-${Date.now()}`,
                      title: "Keunggulan Baru",
                      description: "Tuliskan penjelasan singkat keunggulan layanan toko Anda.",
                    };
                    setData({ ...data, features: [...data.features, newFeat] });
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 cursor-pointer"
                >
                  + Tambah Kotak Keunggulan
                </button>
              </div>

              {data.features.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-slate-300 rounded-xl text-xs text-slate-500">
                  Belum ada kotak keunggulan. Klik &quot;+ Tambah Kotak Keunggulan&quot; untuk menambahkan.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.features.map((feat: FeatureItem, idx: number) => (
                    <div
                      key={feat.id}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-bold text-slate-700">
                          Keunggulan #{idx + 1}
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = data.features.filter((_, i) => i !== idx);
                            setData({ ...data, features: updated });
                          }}
                          className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                        >
                          Hapus Kotak
                        </button>
                      </div>
                      <input
                        type="text"
                        value={feat.title}
                        placeholder="Judul Keunggulan"
                        onChange={(e) => {
                          const updated = [...data.features];
                          updated[idx] = { ...feat, title: e.target.value };
                          setData({ ...data, features: updated });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium"
                      />
                      <textarea
                        rows={2}
                        value={feat.description}
                        placeholder="Penjelasan singkat..."
                        onChange={(e) => {
                          const updated = [...data.features];
                          updated[idx] = { ...feat, description: e.target.value };
                          setData({ ...data, features: updated });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ==================== TAB 5: ULASAN PELANGGAN (Hide/Show + Tulisan/Screenshot WA) ==================== */}
        {activeTab === "testimoni" && (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  5. Ulasan / Testimoni Pelanggan
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Bisa disembunyikan terlebih dahulu jika belum ada testimoni, dan mendukung testimoni tulisan maupun foto screenshot chat WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newTesti: TestimonialItem = {
                    id: `testi-${Date.now()}`,
                    type: "screenshot",
                    name: "Pelanggan Nonna Florist",
                    role: "Order Karangan Bunga",
                    quote: "Bunganya segar sekali dan pengirimannya tepat waktu!",
                    image: "",
                    rating: 5,
                  };
                  setData({ ...data, testimonials: [...data.testimonials, newTesti] });
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 cursor-pointer"
              >
                + Tambah Testimoni
              </button>
            </div>

            {/* Sakelar Tampilkan / Sembunyikan Bagian Testimoni */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50">
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Status Tampilan Bagian Ulasan di Website:{" "}
                  <span
                    className={
                      data.testimonialsSection.enabled
                        ? "text-emerald-700"
                        : "text-amber-700"
                    }
                  >
                    {data.testimonialsSection.enabled
                      ? "AKTIF (Ditampilkan)"
                      : "DISEMBUNYIKAN (Hide)"}
                  </span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Jika dimatikan, seluruh bagian ulasan dan menu &quot;Ulasan&quot; di navigasi atas akan tersembunyi dari pengunjung.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    testimonialsSection: {
                      ...data.testimonialsSection,
                      enabled: !data.testimonialsSection.enabled,
                    },
                  })
                }
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0 ${
                  data.testimonialsSection.enabled
                    ? "bg-amber-600 text-white hover:bg-amber-700"
                    : "bg-emerald-700 text-white hover:bg-emerald-800"
                }`}
              >
                {data.testimonialsSection.enabled
                  ? "Sembunyikan Bagian Ulasan"
                  : "Aktifkan & Tampilkan Ulasan"}
              </button>
            </div>

            {/* Daftar Testimoni */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.testimonials.map((t, idx) => (
                <div
                  key={t.id}
                  className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-3.5"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800">
                      Testimoni #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const filtered = data.testimonials.filter((_, i) => i !== idx);
                        setData({ ...data, testimonials: filtered });
                      }}
                      className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>

                  {/* Pilihan Tipe: Tulisan atau Screenshot WA */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Jenis Testimoni
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const updated = [...data.testimonials];
                          updated[idx] = { ...t, type: "text" };
                          setData({ ...data, testimonials: updated });
                        }}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                          t.type === "text"
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-700 border-slate-300"
                        }`}
                      >
                        Teks / Tulisan
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = [...data.testimonials];
                          updated[idx] = { ...t, type: "screenshot" };
                          setData({ ...data, testimonials: updated });
                        }}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                          t.type === "screenshot"
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-700 border-slate-300"
                        }`}
                      >
                        Foto Screenshot WA
                      </button>
                    </div>
                  </div>

                  {t.type === "screenshot" ? (
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-slate-700">
                        Upload Foto Screenshot Chat WhatsApp
                      </label>
                      <div className="border border-dashed border-slate-300 rounded-xl p-3 bg-white flex flex-col items-center gap-2.5">
                        {t.image ? (
                          <img
                            src={t.image}
                            alt="Screenshot WA"
                            className="w-full h-48 object-contain rounded-lg bg-slate-100"
                          />
                        ) : (
                          <span className="text-xs text-slate-400 py-6">
                            Belum ada foto screenshot
                          </span>
                        )}
                        <label className="w-full text-center px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-semibold text-slate-700 cursor-pointer">
                          {uploadingKey === `testi-${idx}`
                            ? "Mengunggah..."
                            : "Pilih Foto Screenshot WA"}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            disabled={uploadingKey === `testi-${idx}`}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                handleImageUpload(file, `testi-${idx}`, (url) => {
                                  const updated = [...data.testimonials];
                                  updated[idx] = { ...t, image: url };
                                  setData({ ...data, testimonials: updated });
                                });
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Isi Komentar / Testimoni Tulisan
                      </label>
                      <textarea
                        rows={3}
                        value={t.quote}
                        onChange={(e) => {
                          const updated = [...data.testimonials];
                          updated[idx] = { ...t, quote: e.target.value };
                          setData({ ...data, testimonials: updated });
                        }}
                        className="w-full mt-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Nama Pelanggan (Opsional)
                      </label>
                      <input
                        type="text"
                        value={t.name}
                        onChange={(e) => {
                          const updated = [...data.testimonials];
                          updated[idx] = { ...t, name: e.target.value };
                          setData({ ...data, testimonials: updated });
                        }}
                        className="w-full mt-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Keterangan Acara (Opsional)
                      </label>
                      <input
                        type="text"
                        value={t.role}
                        placeholder="Contoh: Grand Opening"
                        onChange={(e) => {
                          const updated = [...data.testimonials];
                          updated[idx] = { ...t, role: e.target.value };
                          setData({ ...data, testimonials: updated });
                        }}
                        className="w-full mt-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==================== TAB 6: ALAMAT & PETA GOOGLE MAPS ==================== */}
        {activeTab === "kontak" && (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                6. Alamat Workshop, Jam Buka & Peta Google Maps
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Mengatur informasi alamat, jam buka, serta tampilan peta Google Maps interaktif di bagian bawah website.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Alamat Lengkap Workshop / Toko
                </label>
                <textarea
                  rows={2}
                  value={data.contact.address}
                  onChange={(e) =>
                    setData({ ...data, contact: { ...data.contact, address: e.target.value } })
                  }
                  className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Jangkauan Area Pengiriman
                </label>
                <textarea
                  rows={2}
                  value={data.contact.serviceArea}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contact: { ...data.contact, serviceArea: e.target.value },
                    })
                  }
                  className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Jam Operasional / Jam Buka
                </label>
                <input
                  type="text"
                  value={data.contact.hours}
                  onChange={(e) =>
                    setData({ ...data, contact: { ...data.contact, hours: e.target.value } })
                  }
                  className="w-full mt-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Link Tombol &quot;Buka di Google Maps&quot;
                </label>
                <p className="text-xs text-slate-500 mb-1">
                  Link Google Maps untuk membuka aplikasi Maps saat tombol diklik.
                </p>
                <input
                  type="text"
                  value={data.contact.mapUrl}
                  onChange={(e) =>
                    setData({ ...data, contact: { ...data.contact, mapUrl: e.target.value } })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-800">
                  Link / Kode Embed Peta Google Maps (Iframe)
                </label>
                <p className="text-xs text-slate-500 mb-1">
                  Anda bisa menempelkan langsung kode <code>&lt;iframe src=&quot;...&quot;&gt;</code> dari Google Maps atau cukup link <code>https://www.google.com/maps/embed?pb=...</code> saja.
                </p>
                <textarea
                  rows={3}
                  value={data.contact.mapEmbedUrl}
                  onChange={(e) =>
                    setData({
                      ...data,
                      contact: { ...data.contact, mapEmbedUrl: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-mono"
                />
              </div>
            </div>
          </section>
        )}

        {/* ==================== TAB 7: WARNA TAMPILAN ==================== */}
        {activeTab === "warna" && (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  7. Tema Warna Website (Hijau Botanical & Coklat Hangat)
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Klik kotak warna di bawah untuk menyesuaikan nuansa warna website.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setData({
                    ...data,
                    theme: {
                      primary: "#1e4d36",
                      primaryHover: "#163a28",
                      secondary: "#7c583a",
                      background: "#f9f6f0",
                      surface: "#ffffff",
                      text: "#2c221e",
                    },
                  })
                }
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Reset ke Hijau & Coklat Default
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                {
                  key: "primary",
                  label: "Warna Utama (Hijau Botanical)",
                  desc: "Warna pada tombol WhatsApp, judul aksen, dan ikon utama.",
                },
                {
                  key: "primaryHover",
                  label: "Warna Tombol Saat Disentuh",
                  desc: "Warna tombol saat diarahkan kursor.",
                },
                {
                  key: "secondary",
                  label: "Warna Pendukung (Coklat Hangat)",
                  desc: "Warna pelengkap untuk label kategori, badge, dan aksen.",
                },
                {
                  key: "background",
                  label: "Warna Latar Belakang (Krem Hangat)",
                  desc: "Warna dasar keseluruhan halaman website.",
                },
                {
                  key: "surface",
                  label: "Warna Kotak / Kartu Produk",
                  desc: "Warna latar pada setiap kartu produk dan kotak informasi.",
                },
                {
                  key: "text",
                  label: "Warna Tulisan Utama (Coklat Tua)",
                  desc: "Warna huruf untuk judul dan isi bacaan.",
                },
              ].map((item) => {
                const colorKey = item.key as keyof SiteData["theme"];
                return (
                  <div
                    key={item.key}
                    className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-2"
                  >
                    <label className="block text-xs font-bold text-slate-800">
                      {item.label}
                    </label>
                    <p className="text-[11px] text-slate-500">{item.desc}</p>
                    <div className="flex items-center gap-3 pt-1">
                      <input
                        type="color"
                        value={data.theme[colorKey]}
                        onChange={(e) =>
                          setData({
                            ...data,
                            theme: { ...data.theme, [colorKey]: e.target.value },
                          })
                        }
                        className="h-10 w-14 rounded-lg border border-slate-300 cursor-pointer"
                      />
                      <span className="text-xs font-mono text-slate-600 uppercase">
                        {data.theme[colorKey]}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
