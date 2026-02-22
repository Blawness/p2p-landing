import { Card, CardContent } from "@/components/ui/card";
import { UserPlus, FileEdit, Wallet, Banknote } from "lucide-react";

const steps = [
  { step: 1, title: "Daftar akun", desc: "Registrasi dengan data diri dan verifikasi.", icon: UserPlus },
  { step: 2, title: "Lengkapi data", desc: "Upload dokumen dan lengkapi profil.", icon: FileEdit },
  { step: 3, title: "Pilih pinjaman", desc: "Pilih tenor dan jumlah pinjaman.", icon: Wallet },
  { step: 4, title: "Dana cair", desc: "Dana masuk ke rekening dalam 24 jam.", icon: Banknote },
];

export function HowItWorks() {
  return (
    <section id="cara-kerja" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Cara Kerja
          </h2>
          <p className="mt-2 text-muted-foreground">
            Empat langkah mudah untuk mengajukan pinjaman atau mulai investasi.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {steps.map((s) => (
            <Card key={s.step} className="relative border-border bg-card overflow-hidden">
              <div className="absolute top-4 right-4 text-4xl font-bold text-primary/20">
                {s.step}
              </div>
              <CardContent className="pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
