"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { useCalculator } from "@/hooks/useCalculator";
import { formatRupiah } from "@/lib/calculations";

export function Calculator() {
  const {
    principalAmount,
    setPrincipalAmount,
    interestRate,
    setInterestRate,
    tenureMonths,
    setTenureMonths,
    result,
    limits,
  } = useCalculator();

  return (
    <section id="info" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Kalkulator Pinjaman
          </h2>
          <p className="mt-2 text-muted-foreground">
            Hitung estimasi angsuran bulanan sesuai kebutuhan Anda.
          </p>
        </div>
        <Card className="mx-auto max-w-xl border-border bg-card">
          <CardHeader>
            <CardTitle>Estimasi Angsuran</CardTitle>
            <CardDescription>
              Geser slider untuk mengubah jumlah pinjaman, bunga, dan tenor.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Jumlah Pinjaman</span>
                <span className="font-medium">{formatRupiah(principalAmount)}</span>
              </div>
              <Slider
                value={[principalAmount]}
                onValueChange={([v]) => setPrincipalAmount(v)}
                min={limits.loanMin}
                max={limits.loanMax}
                step={500_000}
                className="w-full"
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Bunga per bulan</span>
                <span className="font-medium">{interestRate}%</span>
              </div>
              <Slider
                value={[interestRate]}
                onValueChange={([v]) => setInterestRate(v)}
                min={limits.rateMin}
                max={limits.rateMax}
                step={0.25}
                className="w-full"
              />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Tenor</span>
                <span className="font-medium">{tenureMonths} bulan</span>
              </div>
              <Slider
                value={[tenureMonths]}
                onValueChange={([v]) => setTenureMonths(v)}
                min={limits.tenureMin}
                max={limits.tenureMax}
                step={1}
                className="w-full"
              />
            </div>
            <div className="rounded-lg bg-muted/50 p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Angsuran per bulan</span>
                <span className="font-semibold text-foreground">
                  {formatRupiah(result.monthlyInstallment)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total bunga</span>
                <span>{formatRupiah(result.totalInterest)}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-border">
                <span className="text-muted-foreground">Total bayar</span>
                <span className="font-semibold">{formatRupiah(result.totalPayment)}</span>
              </div>
            </div>
            <Button className="w-full" size="lg" asChild>
              <Link href="/registrasi">Daftar & Ajukan Pinjaman</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
