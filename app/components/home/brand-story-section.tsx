import { RiArrowRightLine, RiCompass3Line, RiFlowerLine } from "@remixicon/react";
import { Link } from "react-router";
import brandStoryImg from "~/assets/brand-story.webp";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";

export function BrandStorySection() {
  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Image Composition */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="aspect-[2/3] w-full overflow-hidden rounded-2xl border border-border shadow-md bg-secondary/60 relative group">
                <img
                  src={brandStoryImg}
                  alt="Pendiri UwaisGen menunjukkan tas etnik handmade perpaduan kain endek Bali dan goni"
                  loading="lazy"
                  className="h-full w-full object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Story Narrative */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2 text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary font-sans">
              <RiCompass3Line className="size-3.5" />
              <span>KISAH KAMI</span>
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground leading-[1.16]">
              Dari Mimpi & Sisa Kain Tenun, <br />
              <span className="italic font-normal text-primary">Lahir Karya Bernilai Luhur.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                Usaha ini berawal dari mimpi kami yang ingin membuka peluang usaha bagi lingkungan sekitar. Dengan latar belakang sebagai penjahit profesional khususnya pakaian endek, kami melihat ada banyak sisa potongan kain tak terpakai yang sering dianggap sebagai limbah. Melihat hal tersebut, kami mencoba mengubah sisa potongan kain tenun endek menjadi sesuatu yang lebih bernilai.
              </p>
              <p>
                Setelah melakukan <em>trial & error</em> selama 1 tahun, akhirnya kami menemukan satu bahan yang sangat unik yang saat dipasangkan dengan kain endek menciptakan aura yang berbeda dibandingkan bahan lainnya yaitu kain goni. Sejak saat itu, kami fokus memproduksi tas etnik yang menggunakan material utama Kain Tenun Endek dengan kombinasi kain goni yang diproses secara handmade.
              </p>
            </div>

            {/* Mengapa Kain Endek Highlight */}
            <div className="rounded-xl border border-primary/20 bg-primary-50/60 p-4 sm:p-5 space-y-1.5">
              <div className="flex items-center gap-2 text-primary font-serif font-semibold text-base">
                <RiFlowerLine className="size-4.5 shrink-0" />
                <h3>Mengapa kami memilih kain endek?</h3>
              </div>
              <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-sans pl-6.5">
                Salah satunya yaitu karena kami ingin melestarikan tekstil dan budaya lokal Bali dengan harapan siapapun yang menggunakan produk kami otomatis juga ikut melestarikannya.
              </p>
            </div>

            {/* CTA Button to About Page */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Button asChild size="lg" className="gap-2">
                <Link to="/about">
                  <span>Baca Selengkapnya Tentang Kami</span>
                  <RiArrowRightLine className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
