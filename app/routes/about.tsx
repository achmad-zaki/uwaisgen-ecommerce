import {
  RiArrowRightLine,
  RiArrowRightSLine,
  RiCheckLine,
  RiCommunityLine,
  RiCompass3Line,
  RiEyeLine,
  RiFlowerLine,
  RiGlobalLine,
  RiHandHeartLine,
  RiPlantLine,
  RiRecycleLine,
  RiShieldCheckLine,
  RiSparklingLine,
  RiWhatsappLine,
} from "@remixicon/react";
import { Link } from "react-router";
import aboutImg from "~/assets/about-img.webp";
import brandStoryImg from "~/assets/brand-story.webp";
import uwaisScaledImg from "~/assets/uwais-scaled.webp";
import { SectionHeading } from "~/components/common/section-heading";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";
import { siteConfig } from "~/config/site";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";
import type { Route } from "./+types/about";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: `Tentang Kami — ${siteConfig.name}` },
    {
      name: "description",
      content:
        "UwaisGen adalah merek lokal Indonesia berbasis di Bali yang menghadirkan koleksi tas dan dompet kerajinan tangan (handmade) berkualitas tinggi dengan kain tenun endek khas Bali, goni, dan kulit asli.",
    },
  ];
}

const missionList = [
  {
    num: "01",
    title: "Desain Modern & Nilai Budaya",
    description:
      "Menghadirkan aksesori berkualitas tinggi yang memadukan desain modern dengan nilai sejarah dan budaya Bali secara autentik.",
    icon: <RiSparklingLine className="size-5 text-primary" />,
  },
  {
    num: "02",
    title: "Zero Waste & Keberlanjutan",
    description:
      "Menerapkan proses produksi yang ramah lingkungan dengan prinsip zero waste dan keberlanjutan pada setiap tahap pembuatan produk.",
    icon: <RiRecycleLine className="size-5 text-primary" />,
  },
  {
    num: "03",
    title: "Material Bertanggung Jawab",
    description:
      "Menggunakan material pilihan yang bertanggung jawab untuk meminimalkan dampak terhadap lingkungan.",
    icon: <RiPlantLine className="size-5 text-primary" />,
  },
  {
    num: "04",
    title: "Pelestarian Warisan Budaya Bali",
    description:
      "Melestarikan warisan budaya Bali melalui karya handmade yang dikerjakan dengan ketelitian, dedikasi, dan sentuhan seni tinggi.",
    icon: <RiFlowerLine className="size-5 text-primary" />,
  },
  {
    num: "05",
    title: "Pemberdayaan Perempuan Lokal",
    description:
      "Memberdayakan perempuan lokal dengan menciptakan ruang kerja yang inklusif, adil, dan berkelanjutan.",
    icon: <RiHandHeartLine className="size-5 text-primary" />,
  },
  {
    num: "06",
    title: "Penguatan Ekonomi Kreatif",
    description:
      "Mendukung pengrajin lokal serta memperkuat ekonomi kreatif Bali.",
    icon: <RiCommunityLine className="size-5 text-primary" />,
  },
  {
    num: "07",
    title: "Kepercayaan Nasional & Global",
    description:
      "Membangun brand yang dipercaya secara nasional dan internasional dengan mengedepankan kualitas, etika, dan nilai budaya.",
    icon: <RiGlobalLine className="size-5 text-primary" />,
  },
];

export default function AboutPage() {
  return (
    <div className="py-8 sm:py-12 bg-background">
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
          <span className="text-foreground font-medium">Tentang UwaisGen</span>
        </nav>

        {/* Hero Header */}
        <header className="py-8 md:py-14 text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] font-semibold text-primary font-sans bg-primary-50 px-3.5 py-1 rounded-full border border-primary-200/60 shadow-2xs">
            <RiSparklingLine className="size-3.5" />
            <span>Merek Lokal Indonesia · Bali</span>
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-foreground leading-[1.14]">
            Harmoni Tradisi Bali & Desain Modern
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed pt-1 max-w-2xl mx-auto">
            Tas dan dompet kerajinan tangan buatan pengrajin terampil Bali, memadukan
            kearifan lokal, keberlanjutan lingkungan, dan nilai estetika tinggi.
          </p>
        </header>

        {/* Editorial Story Section with uwais-scaled.webp */}
        <section
          aria-labelledby="about-story-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center my-8 md:my-16"
        >
          {/* Portrait Image Column */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border shadow-md bg-secondary/60 relative group">
              <img
                src={uwaisScaledImg}
                alt="Koleksi tas dan dompet kerajinan tangan handmade UwaisGen Bali"
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Story Narrative Column */}
          <div className="lg:col-span-6 space-y-6 pt-6 lg:pt-0">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary font-sans block">
              TENTANG UWAISGEN
            </span>

            <h2
              id="about-story-heading"
              className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-foreground leading-snug"
            >
              Kearifan Lokal dalam Setiap Karya Handmade
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                UwaisGen adalah merek lokal Indonesia yang berbasis di Bali,
                yang menghadirkan koleksi tas dan dompet kerajinan tangan
                (handmade) dengan kualitas tinggi. Mengusung kearifan lokal,
                setiap produk UwaisGen memadukan keindahan desain modern dengan
                tradisi Bali yang kaya, menggunakan bahan baku terbaik seperti
                kain tenun endek khas Bali, goni, dan kulit asli.
              </p>
              <p>
                Setiap produk dibuat dengan penuh perhatian dan keahlian oleh
                pengrajin lokal Bali yang terampil, menjadikan setiap tas dan
                dompet unik, fungsional, dan estetis. UwaisGen tidak hanya
                berfokus pada kualitas, tetapi juga pada keberlanjutan, dengan
                menggunakan bahan-bahan yang ramah lingkungan dan mendukung
                perekonomian lokal serta pemberdayaan perempuan.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-secondary/80 px-3 py-1.5 rounded-full border border-border">
                <RiFlowerLine className="size-3.5 text-primary" />
                Tenun Endek Khas Bali
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-secondary/80 px-3 py-1.5 rounded-full border border-border">
                <RiPlantLine className="size-3.5 text-primary" />
                Goni Alami & Kulit Asli
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground bg-secondary/80 px-3 py-1.5 rounded-full border border-border">
                <RiHandHeartLine className="size-3.5 text-primary" />
                Pemberdayaan Perempuan
              </span>
            </div>

            {/* CTAs */}
            <div className="pt-3 flex flex-wrap gap-3.5">
              <Button asChild size="lg" className="gap-2">
                <Link to="/products">
                  <span>Jelajahi Koleksi</span>
                  <RiArrowRightLine className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <a
                  href={getGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RiWhatsappLine className="size-4 text-primary" />
                  <span>Chat via WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Cerita Brand Ini Dibuat (Brand Origin Story) */}
        <section
          aria-labelledby="brand-origin-heading"
          className="my-14 md:my-24 py-10 sm:py-14 md:py-16 px-6 sm:px-10 lg:px-12 rounded-3xl bg-card border border-border relative overflow-hidden"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Story Text Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary font-sans">
                  <RiCompass3Line className="size-3.5" />
                  <span>Kisah di Balik Layar</span>
                </span>
                <h2
                  id="brand-origin-heading"
                  className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-foreground leading-snug"
                >
                  Cerita Brand Ini Dibuat
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p>
                  Usaha ini berawal dari mimpi kami yang ingin membuka peluang usaha
                  bagi lingkungan sekitar. Dengan latar belakang kami sebagai
                  penjahit profesional khususnya pakaian endek, kami melihat ada
                  banyak sisa potongan kain tak terpakai yang sering dianggap
                  sebagai limbah. Melihat hal tersebut kami mencoba mengubah sisa
                  potongan kain tenun endek menjadi sesuatu yang lebih bernilai.
                </p>
                <p>
                  Setelah melakukan trial error selama 1 tahun, akhirnya kami
                  menemukan satu bahan yang sangat unik yang saat dipasangkan
                  dengan kain endek menciptakan aura yang berbeda dibandingkan
                  bahan lainnya yaitu kain goni. Sejak saat itu kami fokus untuk
                  memproduksi tas etnik yang menggunakan material utama Kain
                  Tenun Endek dengan kombinasi kain goni yang dimana prosesnya
                  dilakukan secara handmade.
                </p>
              </div>

              {/* Mengapa Memilih Kain Endek Callout */}
              <div className="rounded-2xl border border-primary/25 bg-card/90 p-5 sm:p-6 shadow-xs space-y-2.5">
                <div className="flex items-center gap-2 text-primary font-serif font-semibold text-base sm:text-lg">
                  <RiFlowerLine className="size-5 shrink-0 text-primary" />
                  <h3>Mengapa kami memilih kain endek?</h3>
                </div>
                <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-sans pl-7">
                  Salah satunya yaitu karena kami ingin melestarikan tekstil dan
                  budaya lokal Bali dengan harapan siapapun yang menggunakan produk
                  kami otomatis juga ikut melestarikannya.
                </p>
              </div>

              {/* Highlight Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl border border-border/70 bg-card/70 p-3.5 text-left">
                  <span className="block font-serif text-lg font-semibold text-primary">
                    1 Tahun
                  </span>
                  <span className="text-xs text-muted-foreground leading-snug">
                    Trial error eksplorasi material kain & goni
                  </span>
                </div>
                <div className="rounded-xl border border-border/70 bg-card/70 p-3.5 text-left">
                  <span className="block font-serif text-lg font-semibold text-primary">
                    Endek & Goni
                  </span>
                  <span className="text-xs text-muted-foreground leading-snug">
                    Perpaduan tekstur unik & aura berbeda
                  </span>
                </div>
                <div className="rounded-xl border border-border/70 bg-card/70 p-3.5 text-left">
                  <span className="block font-serif text-lg font-semibold text-primary">
                    100% Handmade
                  </span>
                  <span className="text-xs text-muted-foreground leading-snug">
                    Sentuhan tangan penjahit profesional
                  </span>
                </div>
              </div>
            </div>

            {/* Image Column */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="w-full max-w-sm lg:max-w-none">
                <div className="aspect-[2/3] w-full overflow-hidden rounded-2xl border border-border shadow-md bg-secondary/80 relative group">
                  <img
                    src={brandStoryImg}
                    alt="Kisah pembuatan produk tas etnik UwaisGen dengan kain endek Bali dan goni"
                    loading="lazy"
                    className="h-full w-full object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Wide Visual Banner with about-img.webp */}
        <section
          aria-label="Studio dan Pengrajin UwaisGen"
          className="my-14 md:my-24"
        >
          <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded-2xl border border-border shadow-md relative group bg-secondary/60">
            <img
              src={aboutImg}
              alt="Pengrajin lokal Bali sedang mengerjakan kerajinan tangan produk UwaisGen"
              loading="lazy"
              className="h-full w-full object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 flex flex-col justify-end p-6 sm:p-8 md:p-12 text-white">
              <div className="max-w-2xl space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-primary-200 font-sans">
                  <RiCompass3Line className="size-3.5" />
                  WARISAN BUDAYA HIDUP
                </span>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium tracking-tight text-white leading-snug">
                  Sentuhan Tangan Terampil Pengrajin Lokal Bali
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-white/80 leading-relaxed font-sans max-w-xl pt-1">
                  Melestarikan kekayaan seni dan kearifan tradisional melalui
                  dedikasi, ketelitian, serta cinta di setiap helai jahitan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Visi Section */}
        <section
          aria-labelledby="vision-heading"
          className="my-14 md:my-20"
        >
          <div className="rounded-2xl border border-primary-800 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950 text-white p-8 sm:p-12 md:p-16 shadow-xl relative overflow-hidden">
            {/* Subtle decorative glow */}
            <div className="absolute -top-24 -right-24 size-72 rounded-full bg-primary-400/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-primary-300/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] font-semibold text-primary-200 font-sans bg-white/10 px-4 py-1.5 rounded-full border border-white/15 backdrop-blur-xs">
                <RiEyeLine className="size-3.5" />
                Visi UwaisGen
              </span>

              <h2
                id="vision-heading"
                className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-medium tracking-tight text-white leading-relaxed italic"
              >
                &ldquo;Menjadi brand aksesori berkelas dunia yang
                memperkenalkan keindahan, filosofi, dan kekayaan budaya Bali
                melalui karya autentik bernilai estetika tinggi, diproduksi
                secara berkelanjutan, ramah lingkungan, serta memberikan dampak
                positif bagi alam dan masyarakat.&rdquo;
              </h2>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-primary-100 font-sans">
                <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  <RiCheckLine className="size-3.5 text-primary-300" />
                  Berkelas Dunia
                </span>
                <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  <RiCheckLine className="size-3.5 text-primary-300" />
                  Kekayaan Budaya Bali
                </span>
                <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  <RiCheckLine className="size-3.5 text-primary-300" />
                  Produksi Berkelanjutan
                </span>
                <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  <RiCheckLine className="size-3.5 text-primary-300" />
                  Dampak Sosial Positif
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Misi Section */}
        <section
          aria-labelledby="missions-heading"
          className="my-14 md:my-24 pt-6"
        >
          <SectionHeading
            eyebrow="Komitmen Nyata Kami"
            title="Misi UwaisGen"
            subtitle="Tujuh langkah nyata UwaisGen dalam mewujudkan karya berkualitas, melestarikan alam, dan memberdayakan masyarakat."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {missionList.map((item, idx) => {
              const isLast = idx === 6;
              return (
                <div
                  key={item.num}
                  className={`rounded-xl border border-border bg-card p-6 shadow-xs hover:border-primary/50 hover:shadow-sm transition-all duration-200 flex flex-col justify-between ${isLast
                    ? "md:col-span-2 md:max-w-md md:mx-auto lg:max-w-none lg:col-start-2 lg:col-span-1 w-full"
                    : ""
                    }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-primary-50 border border-primary-100">
                        {item.icon}
                      </div>
                      <span className="font-mono text-xs font-semibold text-primary bg-secondary px-2.5 py-1 rounded-md border border-border/60">
                        {item.num}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-lg sm:text-xl font-medium text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-border/50 flex items-center gap-1.5 text-[11px] text-primary font-medium font-sans">
                    <RiShieldCheckLine className="size-3.5" />
                    <span>Komitmen Resmi UwaisGen</span>
                  </div>
                </div>
              );
            })}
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
