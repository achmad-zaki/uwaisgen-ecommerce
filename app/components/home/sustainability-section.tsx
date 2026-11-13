import {
  RiCommunityLine,
  RiFlowerLine,
  RiHandHeartLine,
  RiPlantLine,
} from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { SectionHeading } from "~/components/common/section-heading";

export function SustainabilitySection() {
  const impacts = [
    {
      icon: <RiHandHeartLine className="size-6 text-primary" />,
      title: "Upah Pengrajin yang Layak",
      description:
        "Setiap keluarga pengrajin menerima penghasilan yang adil dan bermartabat secara langsung tanpa potongan perantara.",
    },
    {
      icon: <RiFlowerLine className="size-6 text-primary" />,
      title: "Kelestarian Warisan Budaya",
      description:
        "Investasi pada alat tenun kayu tradisional menjaga keahlian tenun ikat Bali tetap hidup melintasi generasi.",
    },
    {
      icon: <RiPlantLine className="size-6 text-primary" />,
      title: "Material Ramah Lingkungan",
      description:
        "Mengutamakan serat goni alami yang mudah terurai, benang katun ramah lingkungan, serta kulit samak nabati.",
    },
    {
      icon: <RiCommunityLine className="size-6 text-primary" />,
      title: "Pemberdayaan Wanita",
      description:
        "Lebih dari 80% kelompok penenun kami adalah wanita Bali yang berkarya fleksibel dari desa tempat tinggal mereka.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <PageContainer>
        <SectionHeading
          eyebrow="Filosofi Berkelanjutan"
          title="Berakar pada Komunitas Lokal"
          subtitle="Kemewahan sejati menghargai sang pembuat karya dan kelestarian bumi. Kami membangun hubungan yang saling memberdayakan."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-border bg-card p-6 text-center space-y-3 shadow-xs hover:border-primary/40 transition-colors"
            >
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary-50">
                {item.icon}
              </div>
              <h3 className="font-serif text-lg font-medium text-foreground">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

