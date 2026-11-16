import { BrandStorySection } from "~/components/home/brand-story-section";
import { CollectionSection } from "~/components/home/collection-section";
import { HeroSection } from "~/components/home/hero-section";
import { SustainabilitySection } from "~/components/home/sustainability-section";
import { TestimonialsSection } from "~/components/home/testimonials-section";
import { WhatsAppCTASection } from "~/components/home/whatsapp-cta-section";
import { siteConfig } from "~/config/site";
import type { Route } from "./+types/home";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: `${siteConfig.name} — ${siteConfig.tagline}` },
    {
      name: "description",
      content: siteConfig.description,
    },
    {
      property: "og:title",
      content: `${siteConfig.name} — ${siteConfig.heroHeadline}`,
    },
    {
      property: "og:description",
      content: siteConfig.description,
    },
  ];
}

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <BrandStorySection />
      <CollectionSection />
      <SustainabilitySection />
      <TestimonialsSection />
      <WhatsAppCTASection />
    </div>
  );
}
