import { RiSearchLine, RiCloseLine } from "@remixicon/react";
import type { ProductCategory, ProductMaterial, SortOption } from "~/types/product";
import { Input } from "~/components/ui/input";
import { NativeSelect, NativeSelectOption } from "~/components/ui/native-select";
import { cn } from "~/lib/utils";

interface ProductFiltersProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedMaterial: string;
  onSelectMaterial: (mat: string) => void;
  selectedSort: SortOption;
  onSelectSort: (sort: SortOption) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  className?: string;
}

export function ProductFilters({
  selectedCategory,
  onSelectCategory,
  selectedMaterial,
  onSelectMaterial,
  selectedSort,
  onSelectSort,
  searchQuery,
  onSearchChange,
  onReset,
  hasActiveFilters,
  className,
}: ProductFiltersProps) {
  const categories: { id: string; label: string }[] = [
    { id: "all", label: "Semua Kategori" },
    { id: "shoulder-bags", label: "Tas Selempang & Bahu Wanita" },
    { id: "handbags", label: "Tas Jinjing & Bahu" },
    { id: "clutches", label: "Clutch" },
    { id: "wallets", label: "Dompet" },
    { id: "pouches", label: "Pouch Serbaguna" },
    { id: "accessories", label: "Aksesoris Fashion" },
  ];

  const materials: { id: string; label: string }[] = [
    { id: "all", label: "Semua Material" },
    { id: "endek", label: "Tenun Endek Bali" },
    { id: "goni", label: "Serat Goni Alami" },
    { id: "leather", label: "Kulit Sapi Asli" },
  ];

  const sortOptions: { id: SortOption; label: string }[] = [
    { id: "featured", label: "Unggulan" },
    { id: "newest", label: "Terbaru" },
    { id: "price-low", label: "Harga: Rendah ke Tinggi" },
    { id: "price-high", label: "Harga: Tinggi ke Rendah" },
    { id: "name-asc", label: "Nama: A ke Z" },
  ];

  return (
    <div className={cn("space-y-5", className)}>
      {/* Search Input Bar */}
      <div className="relative">
        <RiSearchLine className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder="Cari tas, dompet, material..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-9 bg-card"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-muted-foreground hover:text-foreground"
            aria-label="Hapus pencarian"
          >
            <RiCloseLine className="size-4" />
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-2">
          Kategori
        </label>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium transition-all min-h-[36px]",
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-2xs font-semibold"
                    : "bg-secondary text-foreground/80 hover:bg-muted hover:text-foreground border border-border/50"
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material Filter Pills */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans block mb-2">
          Material
        </label>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {materials.map((mat) => {
            const isSelected = selectedMaterial === mat.id;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => onSelectMaterial(mat.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium transition-all min-h-[36px]",
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-2xs font-semibold"
                    : "bg-secondary text-foreground/80 hover:bg-muted hover:text-foreground border border-border/50"
                )}
              >
                {mat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sorting Select */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-border/60">
        <div className="flex items-center gap-2">
          <label htmlFor="shop-sort" className="text-xs font-medium text-muted-foreground shrink-0">
            Urutkan:
          </label>
          <NativeSelect
            id="shop-sort"
            value={selectedSort}
            onChange={(e) => onSelectSort(e.target.value as SortOption)}
            className="bg-card"
          >
            {sortOptions.map((opt) => (
              <NativeSelectOption key={opt.id} value={opt.id}>
                {opt.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        {/* Reset Action */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-primary hover:underline self-start sm:self-auto"
          >
            Atur Ulang Filter
          </button>
        )}
      </div>
    </div>
  );
}

