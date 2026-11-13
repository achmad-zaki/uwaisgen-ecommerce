import { RiWhatsappLine, RiShieldCheckLine, RiTruckLine } from "@remixicon/react";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";
import { getGeneralInquiryWhatsAppUrl } from "~/lib/whatsapp";
import { whatsappConfig } from "~/config/whatsapp";

export function WhatsAppCTASection() {
  return (
    <section className="py-16 md:py-24 bg-primary-900 text-primary-50 relative overflow-hidden">
      {/* Decorative subtle texture/gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary-800),transparent_70%)] opacity-50 pointer-events-none" />

      <PageContainer className="relative z-10 text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-primary-200 block mb-3 font-sans">
          PESAN LANGSUNG KE PENGRAJIN
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.15] mb-4">
          Hadirkan Sentuhan Bali <br />
          <span className="italic font-normal text-primary-200">
            Ke dalam Keseharian Anda.
          </span>
        </h2>

        <p className="text-sm sm:text-base text-primary-100/90 leading-relaxed max-w-xl mx-auto mb-8">
          Setiap karya dibuat dengan penuh dedikasi di Bali. Punya pertanyaan seputar pilihan kain, pesanan khusus, atau ketersediaan stok? Hubungi langsung tim pengrajin kami melalui WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-white text-primary-900 hover:bg-primary-50 font-medium px-8 min-w-[220px] gap-2 shadow-md"
          >
            <a
              href={getGeneralInquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <RiWhatsappLine className="size-5 text-primary-700" />
              <span>Chat via WhatsApp</span>
            </a>
          </Button>
        </div>

        <span className="block text-xs text-primary-200/80 mt-3 font-mono">
          {whatsappConfig.displayPhoneNumber}
        </span>

        {/* Reassurance pills */}
        <div className="mt-10 pt-8 border-t border-primary-800 flex flex-wrap items-center justify-center gap-6 text-xs text-primary-200">
          <div className="flex items-center gap-2">
            <RiShieldCheckLine className="size-4 text-primary-300" />
            <span>100% Keaslian Buatan Tangan</span>
          </div>
          <div className="flex items-center gap-2">
            <RiTruckLine className="size-4 text-primary-300" />
            <span>Dikemas Aman Langsung dari Bali</span>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

