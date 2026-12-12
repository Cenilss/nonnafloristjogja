import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://nonnafloristjogja.vercel.app"),
  title: "NonnaFlorist Jogja | Karangan Bunga Papan Cepat Sleman, Yogyakarta",
  description:
    "Nonna Florist Jogja — Bunga untuk setiap cerita. Melayani karangan bunga papan grand opening, duka cita, anniversary, peresmian, wedding, dan wisuda di Yogyakarta.",
  icons: {
    icon: [
      { url: "/assets/logo.jpg", type: "image/jpeg" },
    ],
    apple: [
      { url: "/assets/logo.jpg", type: "image/jpeg" },
    ],
  },
  openGraph: {
    title: "NonnaFlorist Jogja | Karangan Bunga Papan Cepat Sleman, Yogyakarta",
    description:
      "Bunga untuk setiap cerita. Melayani karangan bunga papan grand opening, duka cita, anniversary, peresmian, wedding, dan wisuda di Yogyakarta.",
    url: "https://nonnafloristjogja.vercel.app",
    siteName: "Nonna Florist Jogja",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/assets/logo.jpg",
        width: 800,
        height: 800,
        alt: "Logo Nonna Florist Jogja",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Nonna Florist Jogja | Karangan Bunga Papan Cepat Yogyakarta",
    description:
      "Bunga untuk setiap ceritamu. Melayani karangan bunga papan cepat.",
    images: ["/assets/logo.jpg"],
  },
};