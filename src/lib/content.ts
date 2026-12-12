import fs from "fs/promises";
import path from "path";
import { SiteData } from "@/types/site";
import { isGitHubConfigured, readJsonFromGitHub, commitFileToGitHub } from "./github";

const DATA_FILE = path.join(process.cwd(), "data.json");

function normalizeSiteData(raw: Partial<SiteData>): SiteData {
  return {
    store: {
      name: raw.store?.name || "Nonna Florist",
      accentName: raw.store?.accentName || "Jogja",
      logo: raw.store?.logo || "/assets/logo.jpg",
      whatsappNumber: raw.store?.whatsappNumber || "6285784023997",
      whatsappDefaultMessage:
        raw.store?.whatsappDefaultMessage ||
        "Halo Nonna Florist Jogja, saya ingin bertanya tentang pemesanan karangan bunga.",
      instagramHandle: raw.store?.instagramHandle || "@nonnafloristjogja",
      instagramUrl: raw.store?.instagramUrl || "https://www.instagram.com/nonnafloristjogja/",
    },
    theme: {
      primary: raw.theme?.primary || "#1e4d36",
      primaryHover: raw.theme?.primaryHover || "#163a28",
      secondary: raw.theme?.secondary || "#7c583a",
      background: raw.theme?.background || "#f9f6f0",
      surface: raw.theme?.surface || "#ffffff",
      text: raw.theme?.text || "#2c221e",
    },
    hero: {
      badge: raw.hero?.badge || "Florist Yogyakarta • Bunga untuk Setiap Cerita",
      title: raw.hero?.title || "Karangan Bunga Papan Segar &",
      titleAccent: raw.hero?.titleAccent || "Tepat Waktu",
      description: raw.hero?.description || "",
      primaryCtaText: raw.hero?.primaryCtaText || "Pesan via WhatsApp",
      secondaryCtaText: raw.hero?.secondaryCtaText || "Lihat Katalog Bunga",
      heroImage: raw.hero?.heroImage || "/assets/banner.png",
    },
    catalog: raw.catalog || [],
    about: {
      title: raw.about?.title || "Tentang Kami",
      description: raw.about?.description || "",
      image: raw.about?.image || "/assets/lokasi.jpg",
    },
    features: raw.features || [],
    testimonialsSection: {
      enabled: raw.testimonialsSection?.enabled ?? false,
      subtitle: raw.testimonialsSection?.subtitle || "Testimoni",
      title: raw.testimonialsSection?.title || "Cerita dari Pelanggan Kami",
    },
    testimonials: (raw.testimonials || []).map((t) => ({
      ...t,
      type: t.type || "text",
      image: t.image || "",
      rating: t.rating || 5,
    })),
    contact: {
      address: raw.contact?.address || "Nonna Florist Papan Bunga Cepat, Yogyakarta",
      serviceArea: raw.contact?.serviceArea || "",
      hours: raw.contact?.hours || "Setiap Hari",
      mapEmbedUrl: raw.contact?.mapEmbedUrl || "",
      mapUrl: raw.contact?.mapUrl || "",
    },
  };
}

export async function getSiteData(): Promise<SiteData> {
  if (isGitHubConfigured()) {
    try {
      const remoteData = await readJsonFromGitHub<Partial<SiteData>>("data.json");
      if (remoteData) return normalizeSiteData(remoteData);
    } catch (err) {
      console.error("Gagal membaca data.json dari GitHub, beralih ke file lokal:", err);
    }
  }

  const raw = await fs.readFile(DATA_FILE, "utf8");
  return normalizeSiteData(JSON.parse(raw) as Partial<SiteData>);
}

export async function saveSiteData(newData: SiteData): Promise<"github" | "local"> {
  const jsonString = JSON.stringify(newData, null, 2);

  if (isGitHubConfigured()) {
    const base64 = Buffer.from(jsonString, "utf8").toString("base64");
    await commitFileToGitHub(
      "data.json",
      base64,
      "chore(cms): update data.json via Admin Panel"
    );
    return "github";
  }

  await fs.writeFile(DATA_FILE, jsonString, "utf8");
  return "local";
}
