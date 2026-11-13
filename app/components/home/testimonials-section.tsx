import { RiDoubleQuotesL, RiStarFill, RiVerifiedBadgeFill } from "@remixicon/react";
import client1Img from "~/assets/client-1.webp";
import client2Img from "~/assets/client-2.webp";
import client3Img from "~/assets/client-3.webp";
import { SectionHeading } from "~/components/common/section-heading";
import { PageContainer } from "~/components/layout/page-container";

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  rating: number;
}

const testimonials: TestimonialItem[] = [
  {
    id: "client-1",
    name: "Jenny Kartika",
    role: "Business Owner",
    quote:
      "Produknya terbukti berkualitas, aku pake produknya udah 6 tahun masih awet",
    image: client3Img,
    rating: 5,
  },
  {
    id: "client-2",
    name: "Barbara Smith",
    role: "Designer",
    quote:
      "Beautiful product with good quality. I love the ethnic style like Uwais and the other local brand from Bali",
    image: client1Img,
    rating: 5,
  },
  {
    id: "client-3",
    name: "Anak Agung Widnyana",
    role: "Pengusaha Hotel",
    quote:
      "Kerajinan tas sangat cantik dengan kombinasi kain endek khas Bali. Cocok untuk yang mau tampil modis",
    image: client2Img,
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30 relative overflow-hidden" id="testimoni">
      {/* Decorative ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary-100/30 blur-3xl rounded-full pointer-events-none -z-10" />

      <PageContainer>
        <SectionHeading
          eyebrow="Testimoni Pelanggan"
          title="Dipercaya Pecinta Karya Autentik"
          subtitle="Kisah nyata dari mereka yang telah merasakan keindahan, kualitas, dan ketahanan tas etnik khas Bali buatan kami."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-300"
            >
              {/* Top Row: Quote Icon & Star Rating */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary-50 text-primary border border-primary/10">
                    <RiDoubleQuotesL className="size-5" />
                  </div>
                  <div className="flex items-center gap-1" aria-label={`Rating ${item.rating} dari 5 bintang`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <RiStarFill
                        key={i}
                        className="size-4 text-amber-500 fill-amber-500"
                      />
                    ))}
                  </div>
                </div>

                {/* Quote Content */}
                <blockquote className="font-serif italic text-base sm:text-lg text-foreground/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-5 border-t border-border/70 flex items-center gap-3.5">
                <div className="relative size-12 sm:size-13 rounded-full overflow-hidden border-2 border-primary/20 shrink-0 ring-2 ring-background shadow-xs">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-medium text-foreground text-sm sm:text-base font-sans truncate">
                      {item.name}
                    </h4>
                    <span title="Pelanggan Terverifikasi" className="inline-flex">
                      <RiVerifiedBadgeFill
                        className="size-4 text-primary shrink-0"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-sans truncate">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
