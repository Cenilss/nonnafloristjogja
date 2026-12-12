import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nonnafloristjogja.vercel.app"),
  title: "Nonna Florist Jogja | Karangan Bunga Papan Cepat Yogyakarta",
  description:
    "Nonna Florist Jogja — Bunga untuk setiap cerita. Melayani karangan bunga papan grand opening, duka cita, anniversary, peresmian, wedding, dan wisuda di Yogyakarta.",
  icons: {
    icon: [{ url: "/assets/logo.jpg", type: "image/jpeg" }],
    apple: [{ url: "/assets/logo.jpg", type: "image/jpeg" }],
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
    title: "NonnaFlorist Jogja | Karangan Bunga Papan Cepat Sleman, Yogyakarta",
    description:
      "Bunga untuk setiap cerita. Melayani karangan bunga papan cepat di Yogyakarta.",
    images: ["/assets/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}