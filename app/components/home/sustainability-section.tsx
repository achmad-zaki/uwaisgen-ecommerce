import {
  RiAncientGateLine,
  RiHandHeartLine,
  RiSparklingLine,
  RiVipCrownLine,
  RiLeafLine,
} from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { SectionHeading } from "~/components/common/section-heading";
import { cn } from "~/lib/utils";

export function SustainabilitySection() {
  const features = [
    {
      icon: <RiAncientGateLine className="size-6" />,
      title: "Identitas Lokal yang Kuat",
      description:
        "Setiap produk Tas Etnik Bali UwaisGen dibuat dengan sentuhan budaya lokal. Kami menggunakan kain tenun endek Bali, bahan tradisional yang jadi ikon budaya Bali. Hasilnya? Produk yang bukan cuma cantik, tapi punya cerita.",
    },
    {
      icon: <RiHandHeartLine className="size-6" />,
      title: "Handmade & Berkualitas Tinggi",
      description:
        "Semua produk tas etnik Bali UwaisGen dibuat secara manual oleh pengrajin berpengalaman. Detailnya rapi, kuat, dan setiap item itu unik karena dibuat satu per satu.",
    },
    {
      icon: <RiSparklingLine className="size-6" />,
      title: "Desain Modern yang Tetap Elegan",
      description:
        "Walaupun berbahan tradisional, desain tas etnik Bali UwaisGen dibuat modern dan kekinian. Jadi gampang dipadukan dengan outfit sehari-hari maupun acara spesial.",
    },
    {
      icon: <RiVipCrownLine className="size-6" />,
      title: "Tas Etnik Bali Eksklusif & Limited",
      description:
        "Kami tidak produksi massal. Setiap koleksi punya jumlah terbatas, memastikan kamu tampil beda dan elegan.",
    },
    {
      icon: <RiLeafLine className="size-6" />,
      title: "Ramah Lingkungan",
      description:
        "Dengan mengutamakan bahan natural dan proses handmade, UwaisGen ikut mendukung fashion yang lebih berkelanjutan.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      <PageContainer>
        <SectionHeading
          eyebrow="Mengapa Memilih Kami"
          title="Keunggulan Tas Etnik Bali UwaisGen"
          subtitle="Harmoni antara warisan seni tenun Bali, dedikasi pengrajin lokal, dan siluet kontemporer untuk gaya hidup modern Anda."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className={cn(
                "relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs",
                // Grid layout: 3 cards in top row, 2 cards centered in bottom row on desktop
                idx < 3 ? "lg:col-span-2" : "",
                idx === 3 ? "lg:col-span-2 lg:col-start-2" : "",
                idx === 4
                  ? "md:col-span-2 md:max-w-md md:mx-auto w-full lg:max-w-none lg:col-span-2"
                  : ""
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary-50 text-primary border border-primary/10 shadow-xs">
                    {item.icon}
                  </div>
                  <span className="font-serif text-2xl sm:text-3xl font-light text-muted-foreground/30 select-none">
                    0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-foreground tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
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

// Alias export for semantic naming
export const KeunggulanSection = SustainabilitySection;
