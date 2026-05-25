import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sami Maulana Zullal — Monitoring & Network Engineer",
  description:
    "Portfolio Sami Maulana Zullal — Monitoring Engineer, Network Engineer, Linux Administrator. Fresh graduate SMK N 1 Cileungsi dengan pengalaman di 5 perusahaan teknologi. Bogor, Jawa Barat.",
  keywords: [
    "Sami Maulana Zullal",
    "Network Engineer",
    "Monitoring Engineer",
    "Zabbix",
    "Observium",
    "Cacti",
    "Mikrotik",
    "Juniper",
    "Huawei",
    "Linux Administrator",
    "Infrastructure Engineer",
    "Bogor",
    "Jawa Barat",
    "PKL",
    "Fresh Graduate",
  ],
  authors: [{ name: "Sami Maulana Zullal", url: "https://linkedin.com/in/sami-maulana-zullal" }],
  creator: "Sami Maulana Zullal",
  metadataBase: new URL("https://samimaulana.dev"), // ganti dengan domain asli
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sami Maulana Zullal — Monitoring & Network Engineer",
    description:
      "Fresh graduate TKJ dengan pengalaman nyata di 5 perusahaan teknologi. Spesialisasi monitoring, network infrastructure, dan Linux server.",
    url: "https://samimaulana.dev",
    siteName: "Sami Maulana Zullal",
    images: [
      {
        url: "/og-image.png", // taruh file 1200x630 di public/og-image.png
        width: 1200,
        height: 630,
        alt: "Sami Maulana Zullal — Monitoring & Network Engineer",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sami Maulana Zullal — Monitoring & Network Engineer",
    description:
      "Fresh graduate TKJ dengan pengalaman nyata di 5 perusahaan teknologi. Spesialisasi monitoring, network infrastructure, dan Linux server.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/profile.png" />
        <meta name="theme-color" content="#070709" />
        <meta name="geo.region" content="ID-JB" />
        <meta name="geo.placename" content="Bogor, Jawa Barat" />
      </head>
      <body className="bg-[#0a0a0a] text-[#f0f0f0] antialiased">{children}</body>
    </html>
  );
}