import { RiArrowRightSLine, RiShoppingBag3Line } from "@remixicon/react";
import * as React from "react";
import { Link, useSearchParams } from "react-router";
import { EmptyState } from "~/components/common/empty-state";
import { PageContainer } from "~/components/layout/page-container";
import { ProductFilterSheet } from "~/components/product/product-filter-sheet";
import { ProductFilters } from "~/components/product/product-filters";
import { ProductGrid } from "~/components/product/product-grid";
import { siteConfig } from "~/config/site";
import { productsData } from "~/data/products";
import type { SortOption } from "~/types/product";
import type { Route } from "./+types/products";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: `Koleksi Kami — ${siteConfig.name}` },
    {
      name: "description",
      content:
        "Jelajahi koleksi lengkap aksesoris fashion, tas selempang & bahu wanita, tas jinjing, clutch, dompet, dan pouch buatan tangan dari tenun ikat Endek Bali, serat goni alami, dan kulit sapi asli.",
    },
  ];
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL search params
  const initialCategory = searchParams.get("category") ?? "all";
  const initialMaterial = searchParams.get("material") ?? "all";
  const initialSort = (searchParams.get("sort") as SortOption) ?? "featured";
  const initialSearch = searchParams.get("search") ?? "";

  const [selectedCategory, setSelectedCategory] = React.useState<string>(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = React.useState<string>(initialMaterial);
  const [selectedSort, setSelectedSort] = React.useState<SortOption>(initialSort);
  const [searchQuery, setSearchQuery] = React.useState<string>(initialSearch);
  const [filterSheetOpen, setFilterSheetOpen] = React.useState(false);

  // Sync state if URL search params change externally
  React.useEffect(() => {
    setSelectedCategory(searchParams.get("category") ?? "all");
    setSelectedMaterial(searchParams.get("material") ?? "all");
    setSelectedSort((searchParams.get("sort") as SortOption) ?? "featured");
    setSearchQuery(searchParams.get("search") ?? "");
  }, [searchParams]);

  // Update URL search params cleanly
  const updateUrlParams = (cat: string, mat: string, sort: SortOption, search: string) => {
    const params = new URLSearchParams();
    if (cat !== "all") params.set("category", cat);
    if (mat !== "all") params.set("material", mat);
    if (sort !== "featured") params.set("sort", sort);
    if (search.trim()) params.set("search", search.trim());
    setSearchParams(params, { replace: true });
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    updateUrlParams(cat, selectedMaterial, selectedSort, searchQuery);
  };

  const handleSelectMaterial = (mat: string) => {
    setSelectedMaterial(mat);
    updateUrlParams(selectedCategory, mat, selectedSort, searchQuery);
  };

  const handleSelectSort = (sort: SortOption) => {
    setSelectedSort(sort);
    updateUrlParams(selectedCategory, selectedMaterial, sort, searchQuery);
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    updateUrlParams(selectedCategory, selectedMaterial, selectedSort, q);
  };

  const handleReset = () => {
    setSelectedCategory("all");
    setSelectedMaterial("all");
    setSelectedSort("featured");
    setSearchQuery("");
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedMaterial !== "all" ||
    selectedSort !== "featured" ||
    searchQuery.trim().length > 0;

  // Filter and sort computation
  const filteredProducts = React.useMemo(() => {
    let list = [...productsData];

    // Category filter
    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    // Material filter
    if (selectedMaterial !== "all") {
      list = list.filter((p) => p.materials.includes(selectedMaterial as any));
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.materialDescription.toLowerCase().includes(q) ||
          p.materials.some((m) => m.toLowerCase().includes(q))
      );
    }

    // Sorting
    switch (selectedSort) {
      case "price-low":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
        list.sort((a, b) => (b.badge === "new" ? 1 : 0) - (a.badge === "new" ? 1 : 0));
        break;
      case "featured":
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return list;
  }, [selectedCategory, selectedMaterial, selectedSort, searchQuery]);

  return (
    <div className="py-8 sm:py-12 bg-background min-h-[70vh]">
      <PageContainer>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground font-sans">
          <Link to="/" className="hover:text-foreground transition-colors">
            Beranda
          </Link>
          <RiArrowRightSLine className="size-3.5 text-muted-foreground/60" />
          <span className="text-foreground font-medium">Katalog Koleksi</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 border-b border-border/70 pb-6">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary block mb-2 font-sans">
            KATALOG HANDMADE
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-foreground">
                Koleksi Kami
              </h1>
              <p className="mt-2 text-sm text-muted-foreground max-w-xl">
                Jelajahi tas dan dompet buatan tangan yang memadukan kain tenun Endek tradisional Bali, serat goni organik, dan kulit sapi asli pilihan.
              </p>
            </div>
            <span className="text-xs text-muted-foreground font-medium shrink-0 self-start sm:self-auto">
              Menampilkan {filteredProducts.length} dari {productsData.length} produk
            </span>
          </div>
        </div>

        {/* Mobile Filter Button */}
        <div className="mb-6 lg:hidden">
          <ProductFilterSheet
            isOpen={filterSheetOpen}
            onOpenChange={setFilterSheetOpen}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            selectedMaterial={selectedMaterial}
            onSelectMaterial={handleSelectMaterial}
            selectedSort={selectedSort}
            onSelectSort={handleSelectSort}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onReset={handleReset}
            hasActiveFilters={hasActiveFilters}
            totalFiltered={filteredProducts.length}
          />
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 rounded-xl border border-border bg-card p-5 sticky top-24 shadow-2xs">
            <h2 className="font-serif text-lg font-medium text-foreground pb-3 mb-4 border-b border-border">
              Filter Katalog
            </h2>
            <ProductFilters
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              selectedMaterial={selectedMaterial}
              onSelectMaterial={handleSelectMaterial}
              selectedSort={selectedSort}
              onSelectSort={handleSelectSort}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              onReset={handleReset}
              hasActiveFilters={hasActiveFilters}
            />
          </aside>

          {/* Product Grid Area */}
          <section className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} />
            ) : (
              <EmptyState
                icon={<RiShoppingBag3Line className="size-8" />}
                title="Produk Tidak Ditemukan"
                description="Kami tidak dapat menemukan produk yang sesuai dengan filter Anda saat ini. Coba atur ulang filter atau cari dengan kata kunci lain."
                actionText="Atur Ulang Semua Filter"
                onActionClick={handleReset}
              />
            )}
          </section>
        </div>
      </PageContainer>
    </div>
  );
}

