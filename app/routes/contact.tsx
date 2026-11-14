import {
  RiArrowRightLine,
  RiArrowRightSLine,
  RiCheckLine,
  RiExternalLinkLine,
  RiFileCopyLine,
  RiMailLine,
  RiMapPin2Line,
  RiQuestionLine,
  RiShieldCheckLine,
  RiSparklingLine,
  RiTimeLine,
  RiWhatsappLine,
} from "@remixicon/react";
import * as React from "react";
import { Link } from "react-router";
import { PageContainer } from "~/components/layout/page-container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";
import { Button } from "~/components/ui/button";
import { siteConfig } from "~/config/site";
import { whatsappConfig } from "~/config/whatsapp";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";
import type { Route } from "./+types/contact";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Kontak & Studio — ${siteConfig.name}` },
    {
      name: "description",
      content:
        "Hubungi UwaisGen Bali untuk konsultasi pesanan kustom, ketersediaan koleksi tas tenun Endek, hampers korporat, atau kunjungi studio kami di Ubud, Bali.",
    },
  ];
}

const quickTopics = [
  {
    label: "Konsultasi Pesanan Kustom & Hampers",
    topic: "pemesanan khusus / hampers kustom untuk acara atau perusahaan",
  },
  {
    label: "Cek Stok & Varian Warna Endek",
    topic: "ketersediaan stok dan pilihan motif kain Endek terbaru",
  },
  {
    label: "Janji Temu Kunjungan Studio",
    topic: "jadwal kunjungan dan konsultasi langsung di studio UwaisGen Bali",
  },
  {
    label: "Informasi Pengiriman & Ekspedisi",
    topic: "estimasi ongkos kirim dan pengemasan pesanan ke luar daerah",
  },
];

const faqItems = [
  {
    question: "Bagaimana cara memesan produk tas atau dompet di UwaisGen?",
    answer:
      "Pilih produk yang Anda inginkan dari katalog, lalu lanjutkan ke WhatsApp resmi kami. Tim kami akan mengonfirmasi ketersediaan stok, pilihan varian motif kain Endek, rincian biaya kirim, dan opsi pembayaran.",
  },
  {
    question: "Apakah melayani pemesanan kustom, suvenir acara, atau hampers perusahaan?",
    answer:
      "Ya. Kami melayani pesanan kustom baik satuan maupun partai besar seperti hampers perusahaan, cenderamata pernikahan, dan suvenir acara resmi. Anda dapat mendiskusikan pilihan motif tenun Endek, aksen kulit, dan opsi emboss logo langsung dengan kami.",
  },
  {
    question: "Apakah saya bisa berkunjung langsung ke studio di Bali?",
    answer:
      "Studio dan workshop kami terbuka setiap Senin hingga Sabtu pukul 09.00 – 17.00 WITA. Anda dipersilakan datang langsung untuk melihat koleksi kami. Jika Anda ingin berkonsultasi pesanan khusus secara mendalam, kami menyarankan membuat janji temu terlebih dahulu via WhatsApp.",
  },
  {
    question: "Bagaimana pengiriman ke luar Bali dan luar negeri?",
    answer:
      "Seluruh produk dikirim langsung dari workshop kami di Bali menggunakan ekspedisi terpercaya dengan pengemasan aman dan opsi asuransi. Kami juga melayani pengiriman internasional via pos kilat internasional.",
  },
  {
    question: "Metode pembayaran apa saja yang diterima?",
    answer:
      "Pembayaran diproses secara aman melalui transfer bank resmi (BCA, Mandiri, BRI) atau QRIS setelah rincian pesanan dan total disepakati bersama admin kami via WhatsApp.",
  },
];

export default function ContactPage() {
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    if (typeof window !== "undefined" && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    }
  };

  return (
    <div className="py-8 sm:py-12 bg-background min-h-screen">
      <PageContainer>
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground font-sans"
        >
          <Link to="/" className="hover:text-foreground transition-colors">
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-medium">Kontak & Studio</span>
        </nav>

        {/* Hero Header */}
        <header className="py-10 md:py-16 text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-primary font-sans bg-primary-50 px-3.5 py-1 rounded-full border border-primary-200/60 shadow-2xs">
            <RiSparklingLine className="size-3.5" />
            <span>Studio & Layanan Pelanggan</span>
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-foreground leading-[1.12]">
            Kontak & Lokasi Studio
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed pt-1 max-w-2xl mx-auto">
            Punya pertanyaan seputar pesanan khusus, ketersediaan motif tenun
            Endek, atau ingin berkunjung ke studio kami di Bali? Tim perajin kami
            siap menyambut Anda.
          </p>
        </header>

        {/* Main Section: Contact Hub & Maps */}
        <section
          aria-labelledby="contact-hub-heading"
          className="my-8 md:my-14"
        >
          <h2 id="contact-hub-heading" className="sr-only">
            Pusat Komunikasi & Lokasi Studio
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Column 1: Direct Communication Hub (5 Columns) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              {/* Featured WhatsApp Business Card */}
              <div className="rounded-2xl border-2 border-primary-500/25 bg-gradient-to-br from-primary-50/70 via-background to-secondary/30 p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary font-sans">
                      Saluran Utama · Respon Cepat
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground font-mono bg-background/80 px-2 py-0.5 rounded border border-border/60">
                    WITA (GMT+8)
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
                    <RiWhatsappLine className="size-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-medium text-foreground">
                      WhatsApp Resmi UwaisGen
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Konsultasi langsung untuk pemesanan tas, konfirmasi warna kain Endek, dan biaya kirim.
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-card rounded-xl border border-border flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wider block">
                      Nomor WhatsApp Bisnis
                    </span>
                    <span className="text-base font-semibold text-foreground font-mono">
                      {whatsappConfig.displayPhoneNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        whatsappConfig.phoneNumber,
                        "whatsapp"
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors px-2.5 py-1.5 rounded-md hover:bg-muted font-medium"
                    aria-label="Salin nomor WhatsApp"
                  >
                    {copiedField === "whatsapp" ? (
                      <>
                        <RiCheckLine className="size-3.5 text-emerald-600" />
                        <span className="text-emerald-600 font-semibold">
                          Tersalin!
                        </span>
                      </>
                    ) : (
                      <>
                        <RiFileCopyLine className="size-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <Button asChild size="lg" className="w-full gap-2 shadow-xs">
                  <a
                    href={getGeneralInquiryWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <RiWhatsappLine className="size-5" />
                    <span>Mulai Chat via WhatsApp</span>
                  </a>
                </Button>
              </div>

              {/* Quick WhatsApp Topic Chips */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-xs space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block font-sans">
                  Pilih Topik Konsultasi Cepat
                </span>
                <div className="flex flex-col gap-2 pt-1">
                  {quickTopics.map((item, idx) => (
                    <a
                      key={idx}
                      href={getGeneralInquiryWhatsAppUrl(item.topic)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-2.5 rounded-lg border border-border hover:border-primary/50 bg-secondary/20 hover:bg-primary-50/50 transition-all text-left"
                    >
                      <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors pr-2">
                        {item.label}
                      </span>
                      <RiArrowRightLine className="size-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 group-hover:translate-x-0.5 duration-200" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Email & Hours Detail Card */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-xs space-y-4">
                {/* Email Row */}
                <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-border/70">
                  <div className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 border border-primary-100 text-primary mt-0.5">
                      <RiMailLine className="size-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block font-sans">
                        Email Korespondensi
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(siteConfig.contact.email, "email")
                    }
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded border border-border/60 hover:bg-muted shrink-0"
                    aria-label="Salin alamat email"
                  >
                    {copiedField === "email" ? (
                      <span className="text-emerald-600 font-semibold flex items-center gap-0.5 text-[11px]">
                        <RiCheckLine className="size-3" /> Tersalin!
                      </span>
                    ) : (
                      <span className="text-[11px]">Salin</span>
                    )}
                  </button>
                </div>

                {/* Operating Hours Row */}
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary border border-border mt-0.5">
                    <RiTimeLine className="size-4" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block font-sans">
                      Jam Layanan & Operasional
                    </span>
                    <p className="text-sm font-medium text-foreground">
                      Senin – Sabtu, 09.00 – 17.00 WITA
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Hari Minggu & Hari Raya Keagamaan Bali: Libur (Pesan WhatsApp tetap diterima).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Studio Location & Google Maps (7 Columns) */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="rounded-2xl border border-border bg-card shadow-md overflow-hidden flex flex-col h-full">
                {/* Map Header Card */}
                <div className="p-4 sm:p-5 border-b border-border bg-secondary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-primary font-sans bg-primary-50 px-2.5 py-0.5 rounded-full border border-primary-200/60">
                      <RiMapPin2Line className="size-3" />
                      Lokasi Studio & Galeri
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground">
                      UwaisGen Atelier & Workshop
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {siteConfig.contact.address}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <Button asChild variant="outline" size="sm" className="gap-1.5 h-9 text-xs">
                      <a
                        href={siteConfig.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Petunjuk Arah</span>
                        <RiExternalLinkLine className="size-3.5" />
                      </a>
                    </Button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(siteConfig.contact.address, "address")
                      }
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground px-2.5 py-1.5 border border-border rounded-md hover:bg-muted"
                      title="Salin Alamat"
                      aria-label="Salin alamat studio"
                    >
                      {copiedField === "address" ? (
                        <span className="text-emerald-600 font-semibold flex items-center gap-1">
                          <RiCheckLine className="size-3" /> Tersalin!
                        </span>
                      ) : (
                        <>
                          <RiFileCopyLine className="size-3" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Google Maps Responsive Frame */}
                <div className="relative w-full flex-1 min-h-[380px] sm:min-h-[460px] bg-secondary/40">
                  <iframe
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    title="Lokasi UwaisGen di Bali — Google Maps"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    className="w-full h-full min-h-[380px] sm:min-h-[460px]"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Map Footer Note */}
                <div className="p-3.5 sm:px-5 bg-card border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <RiShieldCheckLine className="size-4 text-primary shrink-0" />
                    <span>Area parkir mobil & motor tersedia di lokasi studio.</span>
                  </div>
                  <a
                    href={getGeneralInquiryWhatsAppUrl("jadwal janji temu kunjungan ke studio")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-medium inline-flex items-center gap-1"
                  >
                    <span>Konfirmasi Kunjungan via WhatsApp</span>
                    <RiArrowRightLine className="size-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Frequently Asked Questions */}
        <section
          aria-labelledby="faq-heading"
          className="my-16 md:my-24 max-w-3xl mx-auto"
        >
          <div className="text-center space-y-3 mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-primary font-sans bg-primary-50 px-3.5 py-1 rounded-full border border-primary-200/60 shadow-2xs">
              <RiQuestionLine className="size-3.5" />
              <span>BANTUAN & INFORMASI</span>
            </span>
            <h2
              id="faq-heading"
              className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-foreground"
            >
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Jawaban seputar pemesanan produk, pengiriman ke luar daerah, kunjungan studio, dan pesanan kustom.
            </p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 shadow-xs">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className={index === faqItems.length - 1 ? "border-b-0" : ""}
                >
                  <AccordionTrigger className="text-left font-serif text-base sm:text-lg font-medium text-foreground py-4 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1 pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="text-center mt-6">
            <p className="text-xs text-muted-foreground">
              Masih memiliki pertanyaan lain yang belum terjawab?{" "}
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline inline-flex items-center gap-1"
              >
                <span>Tanyakan langsung via WhatsApp</span>
                <RiArrowRightLine className="size-3" />
              </a>
            </p>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="my-16 text-center max-w-3xl mx-auto py-12 px-6 sm:px-10 rounded-2xl bg-primary-900 text-primary-50 space-y-5 shadow-lg">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-primary-200 font-sans">
            <RiSparklingLine className="size-3.5" />
            KARYA DARI BALI UNTUK ANDA
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-white leading-tight">
            Bawa Sentuhan Jiwa Budaya Bali Kemanapun Anda Melangkah
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-primary-100 max-w-xl mx-auto leading-relaxed">
            Dukung pengrajin lokal dan miliki koleksi tas tenun Endek, clutch,
            serta dompet kulit asli berkualitas tinggi buatan tangan hari ini.
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary-900 hover:bg-primary-50 font-medium"
            >
              <Link to="/products">
                <span>Jelajahi Katalog Produk</span>
                <RiArrowRightLine className="size-4 ml-1.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-transparent border-primary-300 text-white hover:bg-white/10"
            >
              <a
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiWhatsappLine className="size-4 mr-1.5 text-primary-200" />
                <span>Konsultasi WhatsApp</span>
              </a>
            </Button>
          </div>
        </section>
      </PageContainer>
    </div>
  );
}
