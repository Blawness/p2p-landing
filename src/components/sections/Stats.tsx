import { TrendingUp, Users, Star, Building2 } from "lucide-react";

const stats = [
  { label: "Total pinjaman disalurkan", value: "Rp 500 M+", icon: TrendingUp },
  { label: "Pengguna aktif", value: "50.000+", icon: Users },
  { label: "Rating rata-rata", value: "4.8/5", icon: Star },
  { label: "Partner", value: "10+", icon: Building2 },
];

export function Stats() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl rounded-xl bg-primary text-primary-foreground py-12 md:py-16">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 px-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="flex justify-center mb-3">
                  <s.icon className="h-8 w-8 opacity-90" />
                </div>
                <p className="text-2xl md:text-3xl font-bold">{s.value}</p>
                <p className="text-sm opacity-90 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
