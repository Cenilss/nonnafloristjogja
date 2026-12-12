"use client";

import React, { useState, useMemo } from "react";
import {
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  Star,
  Menu,
  X,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { SiteData } from "@/types/site";

interface LandingPageProps {
  data: SiteData;
}

function buildWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

// Ekstrak URL src jika admin mem-paste seluruh tag <iframe>...</iframe> atau langsung link https://...
function extractMapEmbedSrc(input: string): string {
  if (!input) return "";
  const trimmed = input.trim();
  const match = trimmed.match(/src=["']([^"']+)["']/i);
  if (match && match[1]) return match[1];
  return trimmed;
}

function FormattedDescription({ text }: { text: string }) {
  const lines = text.split("\n");

  return (
    <div className="space-y-1.5 text-base sm:text-lg leading-relaxed opacity-90">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (trimmed === "") {
          return <div key={index} className="h-2" />;
        }
        if (trimmed.startsWith("- ")) {
          return (
            <div key={index} className="flex items-start gap-2.5 pl-1">
              <span
                className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                style={{ backgroundColor: "var(--primary-color)" }}
              />
              <span>{trimmed.slice(2)}</span>
            </div>
          );
        }
        return <p key={index}>{line}</p>;
      })}
    </div>
  );
}

export default function LandingPage({ data }: LandingPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(data.catalog.map((item) => item.category)));
    return ["Semua", ...unique];
  }, [data.catalog]);

  const filteredCatalog = useMemo(() => {
    if (selectedCategory === "Semua") return data.catalog;
    return data.catalog.filter((item) => item.category === selectedCategory);
  }, [data.catalog, selectedCategory]);

  const defaultWaLink = buildWhatsAppUrl(
    data.store.whatsappNumber,
    data.store.whatsappDefaultMessage
  );

  const showTestimonials =
    Boolean(data.testimonialsSection?.enabled) && data.testimonials.length > 0;

  const embedSrc = extractMapEmbedSrc(data.contact.mapEmbedUrl);

  const themeVars = {
    "--primary-color": data.theme.primary,
    "--primary-hover": data.theme.primaryHover,
    "--secondary-color": data.theme.secondary,
    "--bg-color": data.theme.background,
    "--surface-color": data.theme.surface,
    "--text-color": data.theme.text,
  } as React.CSSProperties;

  return (
    <div
      style={{
        ...themeVars,
        backgroundColor: data.theme.background,
        color: data.theme.text,
      }}
      className="min-h-screen flex flex-col"
    >
      {/* ==================== NAVBAR ==================== */}
      <header
        style={{ backgroundColor: `${data.theme.surface}f2` }}
        className="sticky top-0 z-40 backdrop-blur-md border-b border-black/5"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            {data.store.logo && (
              <img
                src={data.store.logo}
                alt={data.store.name}
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover bg-white border border-black/10 shadow-xs"
              />
            )}
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight">
              {data.store.name}{" "}
              <span
                className="italic font-normal"
                style={{ color: data.theme.secondary }}
              >
                {data.store.accentName}
              </span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <a href="#katalog" className="hover:opacity-75 transition">
              Katalog
            </a>
            <a href="#tentang" className="hover:opacity-75 transition">
              Tentang Kami
            </a>
            {showTestimonials && (
              <a href="#ulasan" className="hover:opacity-75 transition">
                Ulasan
              </a>
            )}
            <a href="#kontak" className="hover:opacity-75 transition">
              Lokasi & Jam Buka
            </a>
            <a
              href={defaultWaLink}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: data.theme.primary }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-white font-semibold shadow-sm hover:opacity-95 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Chat WhatsApp
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
            className="md:hidden p-2 rounded-xl border border-black/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div
            style={{ backgroundColor: data.theme.surface }}
            className="md:hidden px-4 pb-5 pt-2 border-b border-black/10 space-y-3 text-sm font-medium"
          >
            <a
              href="#katalog"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5"
            >
              Katalog Bunga
            </a>
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5"
            >
              Tentang Kami
            </a>
            {showTestimonials && (
              <a
                href="#ulasan"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5"
              >
                Ulasan Pelanggan
              </a>
            )}
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5"
            >
              Lokasi & Jam Buka
            </a>
            <a
              href={defaultWaLink}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: data.theme.primary }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-white font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Pesan via WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* ==================== HERO SECTION ==================== */}
      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            {data.hero.badge && (
              <div
                style={{
                  backgroundColor: `${data.theme.secondary}1a`,
                  color: data.theme.secondary,
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{data.hero.badge}</span>
              </div>
            )}

            <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-[1.15]">
              {data.hero.title}{" "}
              <span
                className="italic font-normal"
                style={{ color: data.theme.primary }}
              >
                {data.hero.titleAccent}
              </span>
            </h1>

            <FormattedDescription text={data.hero.description} />

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={defaultWaLink}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: data.theme.primary }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-white font-semibold text-sm sm:text-base shadow-md hover:opacity-95 transition"
              >
                <MessageCircle className="w-5 h-5" />
                {data.hero.primaryCtaText}
              </a>

              <a
                href="#katalog"
                style={{
                  backgroundColor: data.theme.surface,
                  borderColor: `${data.theme.secondary}40`,
                  color: data.theme.text,
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border font-semibold text-sm sm:text-base hover:opacity-80 transition"
              >
                {data.hero.secondaryCtaText}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              style={{ backgroundColor: data.theme.surface }}
              className="p-3 sm:p-4 rounded-3xl shadow-lg border border-black/5"
            >
              <img
                src={data.hero.heroImage}
                alt={data.store.name}
                className="w-full h-auto max-h-[440px] object-contain rounded-2xl bg-[#fbf8f1]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== KATALOG PRODUK ==================== */}
      <section id="katalog" className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span
              style={{ color: data.theme.secondary }}
              className="text-xs sm:text-sm font-bold uppercase tracking-widest"
            >
              Koleksi Pilihan
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Katalog Karangan Bunga
            </h2>
            <p className="text-sm sm:text-base opacity-75">
              Pilih contoh rangkaian di bawah ini atau konsultasikan desain serta tulisan papan bunga custom langsung via WhatsApp.
            </p>
          </div>

          {/* Filter Kategori */}
          {categories.length > 2 && (
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={
                      active
                        ? { backgroundColor: data.theme.primary, color: "#ffffff" }
                        : { backgroundColor: data.theme.surface, color: data.theme.text }
                    }
                    className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border border-black/10 transition cursor-pointer"
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}

          {/* Grid Produk */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCatalog.map((item) => {
              const itemWaUrl = buildWhatsAppUrl(
                data.store.whatsappNumber,
                item.whatsappMessage ||
                  `Halo ${data.store.name}, saya tertarik memesan ${item.name}.`
              );

              return (
                <div
                  key={item.id}
                  style={{ backgroundColor: data.theme.surface }}
                  className="rounded-3xl overflow-hidden border border-black/5 shadow-sm hover:shadow-md transition flex flex-col"
                >
                  <div className="relative h-72 bg-black/5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    {item.badge && (
                      <span
                        style={{ backgroundColor: data.theme.secondary }}
                        className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-xs"
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span
                        style={{ color: data.theme.secondary }}
                        className="text-xs font-semibold uppercase tracking-wider"
                      >
                        {item.category}
                      </span>
                      <h3 className="font-serif text-xl font-bold">{item.name}</h3>
                      <p
                        style={{ color: data.theme.primary }}
                        className="text-base font-bold"
                      >
                        {item.price}
                      </p>
                      <p className="text-sm opacity-75 whitespace-pre-line leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <a
                      href={itemWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ backgroundColor: data.theme.primary }}
                      className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white text-sm font-semibold hover:opacity-95 transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Pesan Rangkaian Ini
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== TENTANG KAMI & KEUNGGULAN ==================== */}
      <section id="tentang" className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div
                style={{ backgroundColor: data.theme.surface }}
                className="p-3 rounded-3xl border border-black/5 shadow-sm"
              >
                <img
                  src={data.about.image}
                  alt={data.about.title}
                  className="w-full h-72 sm:h-80 object-cover rounded-2xl"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span
                style={{ color: data.theme.secondary }}
                className="text-xs sm:text-sm font-bold uppercase tracking-widest"
              >
                Tentang Kami
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                {data.about.title}
              </h2>
              <p className="text-sm sm:text-base opacity-80 whitespace-pre-line leading-relaxed">
                {data.about.description}
              </p>
            </div>
          </div>

          {/* Kotak Keunggulan Layanan (Dinamis: bisa ditambah/dihapus dari Admin) */}
          {data.features.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {data.features.map((feat) => (
                <div
                  key={feat.id}
                  style={{ backgroundColor: data.theme.surface }}
                  className="p-6 rounded-2xl border border-black/5 shadow-xs space-y-2.5"
                >
                  <CheckCircle2
                    className="w-6 h-6"
                    style={{ color: data.theme.primary }}
                  />
                  <h3 className="font-serif text-lg font-bold">{feat.title}</h3>
                  <p className="text-sm opacity-75 leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==================== TESTIMONI PELANGGAN (Bisa Di-hide dari Admin) ==================== */}
      {showTestimonials && (
        <section id="ulasan" className="py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span
                style={{ color: data.theme.secondary }}
                className="text-xs sm:text-sm font-bold uppercase tracking-widest"
              >
                {data.testimonialsSection.subtitle || "Testimoni"}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                {data.testimonialsSection.title || "Cerita dari Pelanggan Kami"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.testimonials.map((t) => {
                if (t.type === "screenshot" && t.image) {
                  return (
                    <div
                      key={t.id}
                      style={{ backgroundColor: data.theme.surface }}
                      className="p-4 rounded-3xl border border-black/5 shadow-xs flex flex-col justify-between space-y-3"
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxImage(t.image || null)}
                        className="group relative overflow-hidden rounded-2xl border border-black/10 bg-black/5 cursor-zoom-in"
                      >
                        <img
                          src={t.image}
                          alt={`Testimoni ${t.name}`}
                          className="w-full h-72 object-cover group-hover:scale-[1.02] transition"
                        />
                        <span className="absolute bottom-2.5 right-2.5 bg-black/70 text-white text-[11px] px-2.5 py-1 rounded-full">
                          Klik untuk perbesar
                        </span>
                      </button>

                      {(t.name || t.role) && (
                        <div className="px-1">
                          {t.name && <p className="font-bold text-sm">{t.name}</p>}
                          {t.role && <p className="text-xs opacity-65">{t.role}</p>}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <div
                    key={t.id}
                    style={{ backgroundColor: data.theme.surface }}
                    className="p-6 rounded-3xl border border-black/5 shadow-xs flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex gap-1 text-amber-500">
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm sm:text-base italic opacity-85 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>

                    <div>
                      <p className="font-bold text-sm">{t.name}</p>
                      <p className="text-xs opacity-65">{t.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ==================== KONTAK & LOKASI (Logo dulu, Judul, Kiri Info, Kanan WA + Embed Map + Tombol Maps) ==================== */}
      <section id="kontak" className="py-14 sm:py-20 px-4 sm:px-6">
        <div
          style={{ backgroundColor: data.theme.surface }}
          className="max-w-6xl mx-auto rounded-3xl p-6 sm:p-10 border border-black/5 shadow-sm space-y-8"
        >
          {/* Atas: Logo lalu Judul */}
          <div className="flex flex-col items-center text-center space-y-3 border-b border-black/5 pb-7">
            {data.store.logo && (
              <img
                src={data.store.logo}
                alt={data.store.name}
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-full object-cover border-2 shadow-sm bg-white"
                style={{ borderColor: data.theme.primary }}
              />
            )}
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">
              Kunjungi atau Hubungi {data.store.name} {data.store.accentName}
            </h2>
            <p className="text-xs sm:text-sm opacity-75 max-w-xl">
              Bunga untuk setiap cerita • Siap melayani pemesanan karangan bunga papan cepat dan konsultasi desain.
            </p>
          </div>

          {/* Bawah: Kolom Kiri (Alamat, Jam, Instagram) & Kolom Kanan (Konsultasi WA, Embed Peta Maps, Tombol Buka Google Maps) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Bagian Kiri: Alamat, Jam, Instagram */}
            <div className="lg:col-span-5 space-y-5 text-sm sm:text-base">
              <div className="flex items-start gap-3.5">
                <div
                  style={{ backgroundColor: `${data.theme.primary}15`, color: data.theme.primary }}
                  className="p-2.5 rounded-xl shrink-0"
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-0.5">
                    Alamat Workshop
                  </p>
                  <p className="font-semibold">{data.contact.address}</p>
                  {data.contact.serviceArea && (
                    <p className="text-sm opacity-75 mt-1 leading-relaxed">
                      {data.contact.serviceArea}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div
                  style={{ backgroundColor: `${data.theme.secondary}18`, color: data.theme.secondary }}
                  className="p-2.5 rounded-xl shrink-0"
                >
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-0.5">
                    Jam Operasional
                  </p>
                  <p className="font-medium">{data.contact.hours}</p>
                </div>
              </div>

              {data.store.instagramHandle && (
                <div className="flex items-start gap-3.5">
                  <div
                    style={{ backgroundColor: `${data.theme.primary}15`, color: data.theme.primary }}
                    className="p-2.5 rounded-xl shrink-0"
                  >
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-0.5">
                      Instagram Resmi
                    </p>
                    <a
                      href={data.store.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline hover:opacity-75"
                    >
                      {data.store.instagramHandle}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Bagian Kanan: Konsultasi WA, Embed Peta Maps, Tombol Buka di Google Maps */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <a
                href={defaultWaLink}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: data.theme.primary }}
                className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-4 rounded-2xl text-white font-semibold text-base shadow-md hover:opacity-95 transition"
              >
                <MessageCircle className="w-5 h-5" />
                Konsultasi & Pesan via WhatsApp
              </a>

              {embedSrc && (
                <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-black/10 shadow-xs bg-black/5">
                  <iframe
                    src={embedSrc}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lokasi Google Maps Nonna Florist Jogja"
                  />
                </div>
              )}

              {data.contact.mapUrl && (
                <a
                  href={data.contact.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    borderColor: `${data.theme.secondary}50`,
                    color: data.theme.text,
                  }}
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-2xl border font-semibold text-sm hover:opacity-80 transition"
                >
                  Buka di Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="mt-auto py-8 px-4 border-t border-black/5 text-center text-xs sm:text-sm opacity-70">
        <p>
          © {new Date().getFullYear()} {data.store.name} {data.store.accentName}. All rights reserved.
        </p>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={defaultWaLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
        style={{ backgroundColor: data.theme.primary }}
        className="fixed bottom-5 right-5 z-40 p-3.5 sm:px-5 sm:py-3.5 rounded-full text-white shadow-lg flex items-center gap-2 hover:scale-105 transition"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm font-semibold">Chat Admin</span>
      </a>

      {/* Lightbox Perbesar Screenshot Testimoni */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-lg w-full">
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute -top-10 right-0 text-white text-sm font-semibold hover:underline"
            >
              Tutup ✕
            </button>
            <img
              src={lightboxImage}
              alt="Detail Testimoni"
              className="w-full max-h-[85vh] object-contain rounded-2xl bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
