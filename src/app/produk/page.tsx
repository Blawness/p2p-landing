import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Percent, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Produk Pinjaman",
  description:
    "Jenis pinjaman tersedia: pinjaman cepat, pinjaman usaha, dan syarat ketentuan. Pilih produk yang sesuai kebutuhan Anda.",
};

const products = [
  {
    title: "Pinjaman Cepat",
    description: "Untuk kebutuhan mendesak. Dana cair dalam 24 jam, tenor 3–12 bulan.",
    rate: "0.75% - 1.25% / bulan",
    features: ["Tanpa jaminan", "Proses cepat", "Limit Rp 1–25 juta"],
  },
  {
    title: "Pinjaman Usaha",
    description: "Modal kerja atau pengembangan usaha. Tenor fleksibel hingga 24 bulan.",
    rate: "1% - 2% / bulan",
    features: ["Limit hingga Rp 50 juta", "Dokumen sederhana", "Cicilan tetap"],
  },
];

export default function ProdukPage() {
  return (
    <div className="container px-4 py-12 md:py-20">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
          Produk Pinjaman
        </h1>
        <p className="mt-4 text-muted-foreground">
          Pilih jenis pinjaman yang sesuai dengan kebutuhan dan kemampuan Anda.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto mb-16">
        {products.map((p) => (
          <Card key={p.title} className="border-border bg-card flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{p.title}</CardTitle>
                <Badge variant="secondary">Tersedia</Badge>
              </div>
              <CardDescription>{p.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Percent className="h-4 w-4" />
                <span>{p.rate}</span>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button className="mt-auto" asChild>
                <Link href="/registrasi?role=peminjam">Ajukan Sekarang</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Syarat & Ketentuan
        </h2>
        <Card className="border-border bg-card">
          <CardContent className="pt-6 text-sm text-muted-foreground space-y-2">
            <p>• Usia 21–55 tahun, WNI.</p>
            <p>• Memiliki penghasilan tetap (karyawan/wirausaha).</p>
            <p>• Dokumen: KTP, NPWP (jika ada), slip gaji atau bukti penghasilan.</p>
            <p>• Persetujuan mengikuti assessment dan kebijakan platform.</p>
            <p className="pt-2">
              Syarat dapat berubah. Baca lengkap di halaman Terms of Service sebelum mengajukan.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
