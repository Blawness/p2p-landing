import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "P2P Lending — Pinjaman Online & Investasi",
    template: "%s | P2P Lending",
  },
  description:
    "Platform P2P lending menghubungkan peminjam dengan investor. Pinjaman cepat 24 jam, bunga kompetitif, aman & terpercaya. Terdaftar OJK.",
  keywords: ["pinjaman online", "P2P lending", "investasi", "pinjaman tanpa jaminan", "OJK"],
  openGraph: {
    title: "P2P Lending — Pinjaman Online & Investasi",
    description: "Platform P2P lending. Pinjaman cepat, aman, transparan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
