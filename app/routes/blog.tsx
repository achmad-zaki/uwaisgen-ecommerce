import {
  RiArrowRightLine,
  RiArrowRightSLine,
  RiCalendarLine,
} from "@remixicon/react";
import { Link } from "react-router";
import { PageContainer } from "~/components/layout/page-container";
import { Button } from "~/components/ui/button";
import { siteConfig } from "~/config/site";
import { blogPosts } from "~/data/blog";
import type { Route } from "./+types/blog";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: `Blog & Jurnal — ${siteConfig.name}` },
    {
      name: "description",
      content:
        "Jurnal arsitektur tradisional Bali, resort vernakular, filosofi budaya, dan kerajinan tangan warisan Pulau Dewata.",
    },
  ];
}

export default function BlogPage() {
  return (
    <div className="bg-background min-h-screen py-8 md:py-14">
      <PageContainer>
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6 md:mb-8"
        >
          <Link
            to="/"
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
          >
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 shrink-0 text-muted-foreground/50" />
          <span className="text-foreground font-medium" aria-current="page">
            Blog
          </span>
        </nav>

        {/* Page Header */}
        <header className="max-w-3xl mb-10 md:mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2.5">
            Jurnal & Cerita Bali
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground leading-[1.15]">
            Blog
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Eksplorasi keindahan arsitektur tradisional, sentuhan alam tropis, serta filosofi budaya khas Bali yang memadukan keaslian lokal dengan kenyamanan berkelas dunia.
          </p>
        </header>

        {/* Card & Grid Section */}
        <section aria-label="Daftar Artikel Blog" className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden shadow-2xs hover:border-primary-300 transition-colors"
              >
                {/* Thumbnail Frame */}
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={post.coverImage}
                    alt={post.coverImageAlt}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Meta Info */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <span className="inline-flex items-center gap-1">
                        <RiCalendarLine className="size-3.5" />
                        <span>{post.publishedDate}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-foreground leading-snug group-hover:text-primary transition-colors">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    {/* Excerpt */}
                    <p className="mt-3.5 text-sm text-muted-foreground leading-relaxed line-clamp-4">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Card Footer: Read More Button using shadcn Button asChild */}
                  <div className="mt-6 pt-5 border-t border-border flex items-center justify-end">
                    <Button asChild size="sm">
                      <Link
                        to={`/blog/${post.slug}`}
                        aria-label={`Baca selengkapnya tentang ${post.title}`}
                      >
                        <span>Baca Selengkapnya</span>
                        <RiArrowRightLine className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </PageContainer>
    </div>
  );
}
