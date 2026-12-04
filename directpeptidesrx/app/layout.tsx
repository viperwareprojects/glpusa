import type { Metadata } from "next";
import { Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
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
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
