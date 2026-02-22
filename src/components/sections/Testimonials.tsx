"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Budi Santoso",
    location: "Jakarta",
    rating: 5,
    quote: "Proses cepat, dana cair dalam 1 hari. Sangat membantu untuk kebutuhan mendesak.",
    initial: "BS",
  },
  {
    name: "Siti Aminah",
    location: "Bandung",
    rating: 5,
    quote: "Bunga kompetitif dan tanpa jaminan. Platform yang terpercaya.",
    initial: "SA",
  },
  {
    name: "Ahmad Wijaya",
    location: "Surabaya",
    rating: 5,
    quote: "Sebagai investor, imbal hasil konsisten dan pembayaran tepat waktu.",
    initial: "AW",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Testimoni Pengguna
          </h2>
          <p className="mt-2 text-muted-foreground">
            Pengalaman nyata dari peminjam dan investor kami.
          </p>
        </div>
        <div className="mx-auto max-w-3xl">
          <Carousel opts={{ align: "start", loop: true }}>
            <CarouselContent className="-ml-4">
              {testimonials.map((t) => (
                <CarouselItem key={t.name} className="pl-4 md:basis-1/2">
                  <Card className="border-border bg-card">
                    <CardContent className="pt-6">
                      <div className="flex gap-1 mb-3">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-primary text-primary"
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground italic mb-4">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {t.initial}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{t.name}</p>
                          <p className="text-xs text-muted-foreground">{t.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
