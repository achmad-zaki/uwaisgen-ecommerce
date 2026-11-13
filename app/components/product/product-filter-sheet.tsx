import { RiFilter3Line } from "@remixicon/react";
import type { SortOption } from "~/types/product";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "~/components/ui/sheet";
import { Button } from "~/components/ui/button";
import { ProductFilters } from "./product-filters";

interface ProductFilterSheetProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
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
  totalFiltered: number;
}

export function ProductFilterSheet({
  isOpen,
  onOpenChange,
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
  totalFiltered,
}: ProductFilterSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="default"
          className="lg:hidden w-full gap-2 justify-center border-border shadow-xs"
        >
          <RiFilter3Line className="size-4 text-primary" />
          <span>Filter & Urutkan</span>
          {hasActiveFilters && (
            <span className="flex size-2 rounded-full bg-primary" />
          )}
        </Button>
      </SheetTrigger>

      <SheetContent side="bottom" className="p-6">
        <SheetHeader className="mb-4">
          <SheetTitle className="font-serif text-xl">
            Filter & Urutkan Produk
          </SheetTitle>
        </SheetHeader>

        <div className="py-2">
          <ProductFilters
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
            selectedMaterial={selectedMaterial}
            onSelectMaterial={onSelectMaterial}
            selectedSort={selectedSort}
            onSelectSort={onSelectSort}
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            onReset={onReset}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        <SheetFooter className="mt-6 pt-4 border-t border-border flex flex-row gap-3">
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="lg"
              onClick={onReset}
              className="flex-1"
            >
              Atur Ulang
            </Button>
          )}
          <Button
            size="lg"
            onClick={() => onOpenChange(false)}
            className="flex-1"
          >
            Tampilkan {totalFiltered} Produk
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

