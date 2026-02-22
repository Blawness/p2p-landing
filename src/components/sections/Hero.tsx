import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, Users } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-muted/30 to-background py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-foreground">
            Pinjaman Cepat,{" "}
            <span className="text-primary">Investasi Menguntungkan</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">
            Platform P2P lending yang menghubungkan Anda dengan pinjaman tanpa jaminan atau peluang investasi dengan imbal hasil menarik. Proses 24 jam, aman & terpercaya.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base" asChild>
              <Link href="/registrasi?role=peminjam">Ajukan Pinjaman</Link>
            </Button>
            <Button size="lg" variant="secondary" className="text-base" asChild>
              <Link href="/registrasi?role=investor">Mulai Investasi</Link>
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              Terdaftar OJK
            </span>
            <span className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              50.000+ pengguna aktif
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
