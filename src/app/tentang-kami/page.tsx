import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Target, Users, Scale } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Sejarah, visi, misi, dan tim di balik platform P2P Lending. Legalitas dan komitmen kami kepada pengguna.",
};

export default function TentangKamiPage() {
  return (
    <div className="container px-4 py-12 md:py-20">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
          Tentang Kami
        </h1>
        <p className="mt-4 text-muted-foreground">
          Menghubungkan kebutuhan pinjaman dengan peluang investasi secara transparan dan aman.
        </p>
      </div>

      <section className="max-w-3xl mx-auto space-y-6 mb-16">
        <h2 className="text-xl font-semibold text-foreground">Sejarah</h2>
        <p className="text-muted-foreground">
          P2P Lending didirikan dengan misi memberikan akses pembiayaan yang cepat dan adil bagi masyarakat, sekaligus membuka peluang investasi yang terukur bagi investor. Kami beroperasi sesuai regulasi OJK dan berkomitmen pada transparansi serta perlindungan data pengguna.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto mb-16">
        <Card className="border-border bg-card">
          <CardHeader>
            <Target className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Visi</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Menjadi platform P2P lending terpercaya yang mendukung inklusi keuangan dan pertumbuhan UMKM di Indonesia.
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardHeader>
            <Users className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Misi</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Memberikan layanan pinjaman dan investasi yang cepat, aman, dan transparan dengan teknologi dan proses yang andal.
          </CardContent>
        </Card>
      </div>

      <section className="max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold text-foreground mb-4">Legalitas & Lisensi</h2>
        <Card className="border-border bg-card">
          <CardContent className="pt-6 flex items-start gap-4">
            <Shield className="h-8 w-8 text-primary shrink-0" />
            <div>
              <p className="font-medium text-foreground">Terdaftar OJK</p>
              <p className="text-sm text-muted-foreground mt-1">
                Platform kami beroperasi sesuai ketentuan Otoritas Jasa Keuangan (OJK) untuk layanan pinjam meminjam uang berbasis teknologi informasi.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card mt-4">
          <CardContent className="pt-6 flex items-start gap-4">
            <Scale className="h-8 w-8 text-primary shrink-0" />
            <div>
              <p className="font-medium text-foreground">UU Perlindungan Data Pribadi (PDP)</p>
              <p className="text-sm text-muted-foreground mt-1">
                Kami mematuhi regulasi perlindungan data pribadi dan menjaga keamanan data pengguna dengan standar yang berlaku.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
