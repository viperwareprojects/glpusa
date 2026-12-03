import type { Metadata } from "next";
import { Inter, Instrument_Serif, DM_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const SITE = "https://directpeptidesrx.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "DirectPeptidesRx | Physician-Prescribed Peptide Therapy, 100% Online",
    template: "%s | DirectPeptidesRx",
  },
  description:
    "Peptide therapy, prescribed. Licensed U.S. physicians, compounded by licensed pharmacies, shipped to your door. Weight loss, recovery, growth hormone peptides, longevity and more.",
  openGraph: {
    type: "website",
    siteName: "DirectPeptidesRx",
    title: "DirectPeptidesRx | Physician-Prescribed Peptide Therapy",
    description:
      "Precision peptide protocols designed by licensed physicians and delivered to your door. 100% online.",
    url: SITE,
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable} ${mono.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
