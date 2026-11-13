import type { Route } from "./+types/home";
import { siteConfig } from "~/config/site";
import { HeroSection } from "~/components/home/hero-section";
import { CategoryGrid } from "~/components/home/category-grid";
import { BestSellers } from "~/components/home/best-sellers";
import { BrandStorySection } from "~/components/home/brand-story-section";
import { MaterialsSection } from "~/components/home/materials-section";
import { SustainabilitySection } from "~/components/home/sustainability-section";
import { TestimonialsSection } from "~/components/home/testimonials-section";
import { GalleryPreviewSection } from "~/components/home/gallery-preview-section";
import { WhatsAppCTASection } from "~/components/home/whatsapp-cta-section";

export function meta({}: Route.MetaArgs) {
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
      <CategoryGrid />
      <BestSellers />
      <BrandStorySection />
      <MaterialsSection />
      <SustainabilitySection />
      <TestimonialsSection />
      <GalleryPreviewSection />
      <WhatsAppCTASection />
    </div>
  );
}
