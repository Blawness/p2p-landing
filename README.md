# P2P Lending — Landing Page

Landing page untuk platform P2P (Peer-to-Peer) lending. Dibangun sesuai [PRD](../PRD.md) dengan Next.js 16, App Router, shadcn/ui, dan Tailwind CSS v4.

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **shadcn/ui** (Button, Card, Input, Slider, Accordion, Sheet, Tabs, Badge, Avatar, Carousel, Form, Select, Dialog, Sonner, Skeleton, Label)
- **Lucide React** (icons)
- **Framer Motion** (installed, siap untuk animasi)
- **React Hook Form + Zod** (form registrasi)
- **Zustand** (installed, siap untuk state)
- **next-themes** (dark mode)

## Menjalankan

```bash
# Install (jika belum)
npm install

# Development
npm run dev

# Build
npm run build

# Production
npm start
```

Buka [http://localhost:3000](http://localhost:3000) setelah `npm run dev`.

## Struktur

- `src/app/` — Route & layout (metadata, sitemap, robots)
- `src/components/layout/` — Header, Footer
- `src/components/sections/` — Hero, Features, HowItWorks, Calculator, Testimonials, Stats, FAQ
- `src/components/shared/` — LiveChat (WhatsApp)
- `src/components/ui/` — shadcn components
- `src/lib/` — utils, calculations
- `src/hooks/` — useCalculator

## Halaman

- `/` — Homepage (semua section)
- `/tentang-kami` — Tentang Kami
- `/produk` — Produk pinjaman
- `/registrasi` — Form pendaftaran (Peminjam/Investor)
- `/faq` — FAQ
- `/login` — Placeholder login

## Environment

- `NEXT_PUBLIC_SITE_URL` — Base URL untuk sitemap/robots (opsional, default: https://p2plending.id)

## Live Chat

Widget WhatsApp mengarah ke `WHATSAPP_NUMBER` di `src/components/shared/LiveChat.tsx`. Ganti dengan nomor CRM/CS Anda.
