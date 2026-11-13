import { Link } from "react-router";
import { RiArrowRightLine } from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";

export function BrandStorySection() {
  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Image Composition */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border shadow-md bg-secondary/60">
                <img
                  src="https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=80"
                  alt="Pengrajin Bali menenun kain tenun Endek tradisional"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Overlaid Quote Card */}
              <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-6 max-w-[260px] sm:max-w-[300px] rounded-xl border border-border/80 bg-card p-5 shadow-lg">
                <p className="font-serif italic text-sm sm:text-base text-foreground leading-snug">
                  &ldquo;Setiap helai benang menyimpan doa. Setiap jahitan menghormati leluhur kami.&rdquo;
                </p>
                <span className="mt-2 block text-xs uppercase tracking-wider text-primary font-semibold font-sans">
                  — Ibu Ketut, Ahli Penenun
                </span>
              </div>
            </div>
          </div>

          {/* Story Narrative */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2 text-center lg:text-left">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary font-sans block">
              KISAH KAMI
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground leading-[1.15]">
              Lebih dari Sekadar Tas. <br />
              <span className="italic font-normal text-primary">Sehelai Jiwa Budaya Bali.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                Di era tren serba cepat, UwaisGen hadir dengan satu tujuan tulus: melestarikan jiwa hidup seni kerajinan tangan Bali melalui aksesori fungsional yang bernilai abadi.
              </p>
              <p>
                Dari alat tenun kayu di Klungkung tempat kain Endek ditenun dengan sabar helai demi helai, hingga bengkel kulit di Sukawati tempat setiap tepi dihaluskan dengan tangan, setiap karya lahir dari dedikasi penuh pengrajin lokal.
              </p>
            </div>

            <div className="pt-2">
              <Button asChild size="lg" className="gap-2">
                <Link to="/about">
                  <span>Pelajari Kisah Kami</span>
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

