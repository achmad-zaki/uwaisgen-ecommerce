import * as React from "react";
import { Link, useParams } from "react-router";
import type { Route } from "./+types/blog-detail";
import {
  RiArrowLeftLine,
  RiArrowRightSLine,
  RiCalendarLine,
  RiTimeLine,
  RiShareLine,
  RiWhatsappLine,
  RiTwitterXLine,
  RiFileCopyLine,
  RiCheckLine,
  RiMapPinLine,
  RiBookmarkLine,
  RiHotelLine,
  RiSparklingLine,
  RiFlowerLine,
  RiArrowRightLine,
} from "@remixicon/react";
import { getBlogPostBySlug, getRelatedBlogPosts } from "~/data/blog";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";
import { siteConfig } from "~/config/site";

export function meta({ params }: Route.MetaArgs) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    return [
      { title: `Artikel Tidak Ditemukan — ${siteConfig.name}` },
      { name: "description", content: "Artikel blog yang Anda cari tidak dapat ditemukan." },
    ];
  }

  return [
    { title: `${post.title} — ${siteConfig.name}` },
    { name: "description", content: post.excerpt },
    { property: "og:title", content: post.title },
    { property: "og:description", content: post.excerpt },
    { property: "og:image", content: post.coverImage },
    { property: "og:type", content: "article" },
  ];
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPostBySlug(slug || "hotel-resort-bali-arsitektur-tradisional");
  const relatedPosts = getRelatedBlogPosts(post ? post.slug : "");

  const [copied, setCopied] = React.useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const currentUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = post
    ? encodeURIComponent(`${post.title} - Baca artikel di UwaisGen Bali: ${currentUrl}`)
    : "";

  if (!post) {
    return (
      <div className="bg-background min-h-[60vh] flex items-center justify-center py-20">
        <PageContainer>
          <div className="text-center max-w-md mx-auto space-y-4">
            <h1 className="font-serif text-3xl font-medium text-foreground">
              Artikel Tidak Ditemukan
            </h1>
            <p className="text-muted-foreground text-sm">
              Maaf, artikel yang Anda cari tidak tersedia atau tautan telah dipindahkan.
            </p>
            <div className="pt-4">
              <Button asChild>
                <Link to="/blog">
                  <RiArrowLeftLine className="size-4" />
                  <span>Kembali ke Halaman Blog</span>
                </Link>
              </Button>
            </div>
          </div>
        </PageContainer>
      </div>
    );
  }

  return (
    <article className="bg-background min-h-screen py-8 md:py-14 text-foreground">
      <PageContainer>
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground mb-8"
        >
          <Link
            to="/"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 shrink-0 text-muted-foreground/50" />
          <Link
            to="/blog"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            Blog
          </Link>
          <RiArrowRightSLine className="size-3.5 shrink-0 text-muted-foreground/50" />
          <span
            className="text-foreground font-medium truncate max-w-[200px] sm:max-w-xs md:max-w-md"
            aria-current="page"
          >
            {post.title}
          </span>
        </nav>

        {/* Article Header / Hero */}
        <header className="max-w-4xl mx-auto mb-10 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-4">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <RiTimeLine className="size-3.5" />
              <span>{post.readTime}</span>
            </span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <RiCalendarLine className="size-3.5" />
              <span>{post.publishedDate}</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-medium tracking-tight text-foreground leading-[1.18] sm:leading-[1.16]">
            {post.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            {post.subtitle}
          </p>

          {/* Social Share Bar */}
          <div className="mt-8 pt-6 border-t border-border flex items-center justify-between gap-4">
            <span className="text-xs text-muted-foreground">
              Dipublikasikan pada {post.publishedDate}
            </span>

            {/* Share Buttons using shadcn Button */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground mr-1 flex items-center gap-1">
                <RiShareLine className="size-3.5" />
                <span>Bagikan:</span>
              </span>
              <Button asChild variant="outline" size="icon-sm">
                <a
                  href={`https://wa.me/?text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bagikan ke WhatsApp"
                >
                  <RiWhatsappLine className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon-sm">
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Bagikan ke X (Twitter)"
                >
                  <RiTwitterXLine className="size-4" />
                </a>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={handleCopyLink}
                className="relative"
                aria-label="Salin tautan artikel"
              >
                {copied ? (
                  <RiCheckLine className="size-4 text-primary" />
                ) : (
                  <RiFileCopyLine className="size-4" />
                )}
                {copied && (
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-charcoal text-white text-[10px] px-2 py-0.5 rounded shadow-md whitespace-nowrap">
                    Tersalin!
                  </span>
                )}
              </Button>
            </div>
          </div>
        </header>

        {/* Feature Hero Cover Image (Framed) */}
        <div className="max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="relative aspect-[16/9] sm:aspect-[21/10] overflow-hidden rounded-xl border border-border bg-muted shadow-sm">
            <img
              src={post.coverImage}
              alt={post.coverImageAlt}
              className="size-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-xl pointer-events-none" />
          </div>
        </div>

        {/* Article Main Grid: Sidebar (TOC) + Content */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Reading Flow */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-16">
            {/* Opening Excerpt Box */}
            <section
              aria-label="Pengantar Artikel"
              className="rounded-xl border-l-4 border-primary bg-primary-50/60 p-6 sm:p-7 text-foreground"
            >
              <p className="text-base sm:text-lg leading-relaxed font-serif italic text-primary-950">
                "{post.leadParagraph}"
              </p>
            </section>

            {/* Section 1: 5 Hotels and Resorts */}
            <section id="resort-list" aria-labelledby="hotels-heading" className="space-y-10">
              <div className="border-b border-border pb-4">
                <span className="block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-1">
                  Daftar Akomodasi
                </span>
                <h2
                  id="hotels-heading"
                  className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-foreground"
                >
                  5 Hotel & Resort Tradisional Ikonik Pilihan Turis Dunia
                </h2>
              </div>

              {/* Loop through each of the 5 hotels */}
              <div className="space-y-12">
                {post.hotels.map((hotel) => (
                  <div
                    key={hotel.name}
                    id={`hotel-${hotel.order}`}
                    className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-2xs hover:border-primary-300 transition-colors scroll-mt-24"
                  >
                    {/* Hotel Header */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-serif text-base font-semibold shrink-0">
                          {hotel.order}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                          {hotel.name}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2.5 py-1 rounded-md self-start sm:self-auto">
                        <RiMapPinLine className="size-3.5 text-primary" />
                        <span>{hotel.location}</span>
                      </span>
                    </div>

                    {/* Hotel Visual */}
                    <div className="my-5 overflow-hidden rounded-lg aspect-[16/9] bg-muted relative">
                      <img
                        src={hotel.image}
                        alt={hotel.alt}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>

                    {/* Summary Paragraph */}
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {hotel.summary}
                    </p>

                    {/* Architectural Features List */}
                    <div className="mt-6 pt-5 border-t border-border">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground mb-3 flex items-center gap-1.5">
                        <RiSparklingLine className="size-3.5 text-primary" />
                        <span>Ciri Khas Arsitekturnya Antara Lain:</span>
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {hotel.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 p-2.5 rounded-md bg-secondary/70 border border-border/60 text-xs sm:text-xs text-foreground/90 font-medium"
                          >
                            <RiCheckLine className="size-4 text-primary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Global Recognition Note */}
                    <div className="mt-5 p-4 rounded-lg bg-warm-bg border border-sand-beige text-xs sm:text-sm text-foreground/80 leading-relaxed flex items-start gap-3">
                      <RiHotelLine className="size-5 text-primary shrink-0 mt-0.5" />
                      <p>{hotel.worldRecognition}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2: Why International Tourists Love Traditional Balinese Architecture */}
            <section
              id="alasan-arsitektur"
              aria-labelledby="reasons-heading"
              className="space-y-8 scroll-mt-24 pt-4 border-t border-border"
            >
              <div>
                <span className="block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-1">
                  Analisis Filosofis & Budaya
                </span>
                <h2
                  id="reasons-heading"
                  className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-foreground"
                >
                  {post.reasonsTitle}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {post.reasonsIntro}
                </p>
              </div>

              {/* 4 In-Depth Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {post.reasons.map((reason) => (
                  <div
                    key={reason.number}
                    className="p-6 rounded-xl border border-border bg-card flex flex-col justify-between shadow-2xs hover:border-primary-300 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-serif text-3xl font-light text-primary">
                          {reason.number}
                        </span>
                        {reason.principle && (
                          <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-primary-50 text-primary border border-primary-200">
                            {reason.principle.split("(")[0].trim()}
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-foreground mb-2">
                        {reason.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {reason.description}
                      </p>
                    </div>

                    {reason.detail && (
                      <div className="mt-4 pt-3 border-t border-border/60 text-xs text-muted-foreground italic">
                        {reason.detail}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Penutup / Conclusion */}
            <section
              id="penutup"
              aria-labelledby="conclusion-heading"
              className="scroll-mt-24 rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50/70 via-warm-bg to-sand-beige/40 p-6 sm:p-9 space-y-6"
            >
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                <h2
                  id="conclusion-heading"
                  className="font-serif text-2xl sm:text-3xl font-medium text-foreground tracking-tight"
                >
                  Penutup
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
                {post.conclusion.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {post.conclusion.quote && (
                <blockquote className="mt-6 pt-5 border-t border-primary-200 text-sm font-serif italic text-primary-900 leading-relaxed">
                  "{post.conclusion.quote}"
                </blockquote>
              )}
            </section>

            {/* UwaisGen Heritage Touchpoint */}
            <section
              aria-labelledby="craft-connection-heading"
              className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="flex-1 space-y-3">
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary block">
                    Harmoni Nilai Budaya
                  </span>
                  <h3
                    id="craft-connection-heading"
                    className="font-serif text-xl sm:text-2xl font-medium text-foreground"
                  >
                    Membawa Kehangatan Bali ke Keseharian Anda
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Filosofi yang sama yang menjiwai arsitektur resort tradisional Bali hadir dalam setiap jahitan tas dan dompet UwaisGen. Ditenun dari serat alami, kain tenun Endek Bali, dan kulit asli oleh tangan-tangan terampil pengrajin lokal kami.
                  </p>
                  <div className="pt-2">
                    <Button asChild size="sm">
                      <Link to="/products">
                        <span>Jelajahi Koleksi UwaisGen</span>
                        <RiArrowRightLine className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </section>

            {/* Single Footer Line for Licensing Credits */}
            <footer className="pt-6 border-t border-border text-[11px] text-muted-foreground/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p>
                Dokumentasi fotografi arsitektur dan suasana resort berlisensi editorial Unsplash (Four Seasons Sayan, Amandari, Alila Uluwatu, The Legian, Bambu Indah).
              </p>
              <p className="shrink-0">UwaisGen Bali © 2024</p>
            </footer>
          </div>

          {/* Sticky Sidebar Navigation (Desktop) */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="lg:sticky lg:top-24 space-y-6">
              {/* Table of Contents Card */}
              <div className="p-6 rounded-xl border border-border bg-card shadow-2xs">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-foreground mb-4 flex items-center gap-2">
                  <RiBookmarkLine className="size-4 text-primary" />
                  <span>Daftar Isi Artikel</span>
                </h3>
                <nav className="space-y-1 text-xs">
                  <a
                    href="#resort-list"
                    className="block py-1.5 text-muted-foreground hover:text-primary transition-colors"
                  >
                    • 5 Resort Tradisional Ikonik
                  </a>
                  <div className="pl-3 space-y-1 border-l border-border/80 my-1">
                    {post.hotels.map((h) => (
                      <a
                        key={h.name}
                        href={`#hotel-${h.order}`}
                        className="block py-1 text-muted-foreground/90 hover:text-primary transition-colors truncate"
                      >
                        {h.order}. {h.name}
                      </a>
                    ))}
                  </div>
                  <a
                    href="#alasan-arsitektur"
                    className="block py-1.5 text-muted-foreground hover:text-primary transition-colors"
                  >
                    • Mengapa Turis Internasional Menyukai Desain Bali?
                  </a>
                  <a
                    href="#penutup"
                    className="block py-1.5 text-muted-foreground hover:text-primary transition-colors"
                  >
                    • Penutup & Esensi Harmoni Alam
                  </a>
                </nav>
              </div>

              {/* Quick Balinese Architecture Fact Sheet */}
              <div className="p-6 rounded-xl border border-border bg-secondary/50">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-primary block mb-2">
                  Fakta Arsitektur
                </span>
                <h4 className="font-serif text-base font-semibold text-foreground mb-2">
                  Konsep Tata Ruang Sanga Mandala
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  Arsitektur tradisional Bali membagi lahan menjadi 9 zona berdasarkan arah mata angin dan orientasi gunung (Kaja / Utama) menuju laut (Kelod / Nista), menciptakan keseimbangan spasial yang menenteramkan.
                </p>
                <div className="text-[11px] text-foreground/80 flex items-center gap-1.5">
                  <RiFlowerLine className="size-3.5 text-primary" />
                  <span>Warisan Budaya Nusantara</span>
                </div>
              </div>

              {/* Back Link using shadcn Button asChild */}
              <div className="pt-2">
                <Button asChild variant="outline" size="sm" className="w-full justify-center">
                  <Link to="/blog">
                    <RiArrowLeftLine className="size-4" />
                    <span>Kembali ke Semua Artikel</span>
                  </Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mt-20 pt-12 border-t border-border"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary block mb-1">
                  Artikel Terkait
                </span>
                <h2
                  id="related-heading"
                  className="font-serif text-2xl sm:text-3xl font-medium text-foreground"
                >
                  Baca Cerita Lainnya
                </h2>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link to="/blog">
                  <span>Lihat Semua</span>
                  <RiArrowRightLine className="size-3.5 ml-1" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.slice(0, 2).map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="group flex flex-col sm:flex-row gap-5 p-5 rounded-xl border border-border bg-card hover:border-primary-300 hover:shadow-xs transition-colors"
                >
                  <div className="sm:w-44 aspect-[16/10] sm:aspect-square overflow-hidden rounded-lg bg-muted shrink-0 relative">
                    <img
                      src={rel.coverImage}
                      alt={rel.coverImageAlt}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {rel.title}
                      </h3>
                      <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {rel.excerpt}
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>{rel.readTime}</span>
                      <span className="font-medium text-primary flex items-center gap-1">
                        Baca <RiArrowRightLine className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </PageContainer>
    </article>
  );
}
