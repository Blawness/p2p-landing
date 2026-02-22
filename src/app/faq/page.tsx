import type { Metadata } from "next";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan umum seputar pinjaman, investasi, dan layanan P2P Lending.",
};

export default function FAQPage() {
  return (
    <div className="py-8">
      <FAQ />
    </div>
  );
}
