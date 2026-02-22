import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Clock, Percent, Shield, FileCheck } from "lucide-react";

const features = [
  {
    title: "Proses Cepat",
    description: "Dana cair dalam 24 jam setelah persetujuan. Tanpa antre panjang.",
    icon: Clock,
  },
  {
    title: "Bunga Kompetitif",
    description: "Suku bunga transparan dan bersaing untuk peminjam dan investor.",
    icon: Percent,
  },
  {
    title: "Aman & Terpercaya",
    description: "Terdaftar OJK, data aman, dan proses yang transparan.",
    icon: Shield,
  },
  {
    title: "Tanpa Jaminan",
    description: "Pinjaman tanpa agunan untuk kebutuhan mendesak Anda.",
    icon: FileCheck,
  },
];

export function Features() {
  return (
    <section id="tentang-kami" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Keunggulan Platform Kami
          </h2>
          <p className="mt-2 text-muted-foreground">
            Solusi pinjaman dan investasi yang mengutamakan kecepatan dan keamanan.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {features.map((f) => (
            <Card key={f.title} className="border-border bg-card">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{f.title}</CardTitle>
                <CardDescription>{f.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
