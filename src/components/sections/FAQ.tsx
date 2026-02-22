import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const faqPeminjam = [
  {
    q: "Apa syarat mengajukan pinjaman?",
    a: "Usia 21–55 tahun, WNI, berpenghasilan tetap, dan dokumen identitas serta slip gaji atau bukti penghasilan.",
  },
  {
    q: "Berapa lama proses persetujuan?",
    a: "Biasanya 1x24 jam setelah dokumen lengkap. Dana cair ke rekening dalam 24 jam setelah disetujui.",
  },
  {
    q: "Apakah ada biaya provisi?",
    a: "Biaya administrasi dan provisi (jika ada) akan diinformasikan secara transparan sebelum Anda setuju.",
  },
];

const faqInvestor = [
  {
    q: "Bagaimana cara mulai investasi?",
    a: "Daftar sebagai investor, lengkapi profil dan dokumen, lalu pilih pinjaman yang ingin didanai sesuai risk grade.",
  },
  {
    q: "Apakah ada jaminan pengembalian?",
    a: "Investasi P2P memiliki risiko. Kami menyediakan diversifikasi dan grading risiko. Baca disclaimer dan terms sebelum investasi.",
  },
  {
    q: "Kapan imbal hasil dibayarkan?",
    a: "Imbal hasil mengikuti jadwal angsuran peminjam, biasanya per bulan sesuai tenor yang Anda pilih.",
  },
];

const faqUmum = [
  {
    q: "Apakah platform ini terdaftar OJK?",
    a: "Ya. Kami beroperasi sesuai regulasi Otoritas Jasa Keuangan (OJK).",
  },
  {
    q: "Data saya aman?",
    a: "Kami mematuhi UU PDP dan menggunakan enkripsi serta praktik keamanan standar industri.",
  },
];

function AccordionBlock({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, i) => (
        <AccordionItem key={i} value={`item-${i}`}>
          <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Pertanyaan Umum
          </h2>
          <p className="mt-2 text-muted-foreground">
            Kategori: Peminjam, Investor, dan Umum.
          </p>
        </div>
        <div className="mx-auto max-w-2xl">
          <Tabs defaultValue="peminjam">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="peminjam">Peminjam</TabsTrigger>
              <TabsTrigger value="investor">Investor</TabsTrigger>
              <TabsTrigger value="umum">Umum</TabsTrigger>
            </TabsList>
            <TabsContent value="peminjam" className="mt-6">
              <AccordionBlock items={faqPeminjam} />
            </TabsContent>
            <TabsContent value="investor" className="mt-6">
              <AccordionBlock items={faqInvestor} />
            </TabsContent>
            <TabsContent value="umum" className="mt-6">
              <AccordionBlock items={faqUmum} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
