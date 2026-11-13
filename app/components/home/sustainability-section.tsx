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
      title: "Fair Artisan Wages",
      description:
        "Every artisan family receives fair, dignified compensation directly without intermediary markups.",
    },
    {
      icon: <RiFlowerLine className="size-6 text-primary" />,
      title: "Cultural Heritage Living",
      description:
        "Investing in traditional wooden handloom weavers keeps ancient Balinese ikat skills alive across generations.",
    },
    {
      icon: <RiPlantLine className="size-6 text-primary" />,
      title: "Earth-Friendly Materials",
      description:
        "Prioritizing natural biodegradable jute fibers, natural cotton threads, and vegetable-tanned leather.",
    },
    {
      icon: <RiCommunityLine className="size-6 text-primary" />,
      title: "Women's Empowerment",
      description:
        "Over 80% of our weaving collective members are local Balinese women working flexibly within their home villages.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <PageContainer>
        <SectionHeading
          eyebrow="Ethical Philosophy"
          title="Rooted in Local Community"
          subtitle="True luxury respects both the creator and the earth. We build relationships that sustain communities."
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

