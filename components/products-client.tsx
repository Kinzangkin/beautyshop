'use client';

import { useState, useMemo } from "react";
import { Filter as FilterIcon, ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/product-card";

type Product = {
  id: string;
  name: string;
  price: number;
  image_url: string;
  created_at: string;
  category: { name: string } | null;
};

const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest", value: "newest" },
];

export default function ProductsClient({ products, categories }: { products: Product[], categories: string[] }) {
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Filter
    if (filterCategory !== "All") {
      result = result.filter(p => p.category?.name === filterCategory);
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      default:
        // Featured - keep original order
        break;
    }

    return result;
  }, [products, filterCategory, sortBy]);

  return (
    <div className="container mx-auto px-4 md:px-8 py-12 mt-10">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <h1 className="text-4xl md:text-5xl font-serif text-primary">All Products</h1>
        
        <div className="flex items-center gap-4 relative">
          {/* Filter Dropdown */}
          <div className="relative">
            <button 
              onClick={() => { setIsFilterOpen(!isFilterOpen); setIsSortOpen(false); }}
              className={cn(
                "flex items-center gap-2 px-6 py-2 border border-primary/20 rounded-full hover:bg-primary/5 transition-all",
                isFilterOpen && "bg-primary text-white border-primary"
              )}
            >
              <FilterIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Filter: {filterCategory}</span>
            </button>
            
            {isFilterOpen && (
              <div className="absolute top-full mt-2 left-0 w-48 bg-white border border-border rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setFilterCategory(cat); setIsFilterOpen(false); }}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm text-primary hover:bg-muted transition-colors border-b border-border/50 last:border-0"
                  >
                    {cat}
                    {filterCategory === cat && <Check className="w-4 h-4 text-gold" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button 
              onClick={() => { setIsSortOpen(!isSortOpen); setIsFilterOpen(false); }}
              className={cn(
                "flex items-center gap-2 px-6 py-2 border border-primary/20 rounded-full hover:bg-primary/5 transition-all",
                isSortOpen && "bg-primary text-white border-primary"
              )}
            >
              <span className="text-sm font-medium">Sort by: {SORT_OPTIONS.find(o => o.value === sortBy)?.label}</span>
              <ChevronDown className={cn("w-4 h-4 transition-transform", isSortOpen && "rotate-180")} />
            </button>

            {isSortOpen && (
              <div className="absolute top-full mt-2 right-0 w-56 bg-white border border-border rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => { setSortBy(opt.value); setIsSortOpen(false); }}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm text-primary hover:bg-muted transition-colors border-b border-border/50 last:border-0"
                  >
                    {opt.label}
                    {sortBy === opt.value && <Check className="w-4 h-4 text-gold" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard 
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image_url || "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1000&auto=format&fit=crop"}
              category={product.category?.name || "Uncategorized"}
              isNew={new Date(product.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-lg text-primary/60 font-serif">No products found in this category.</p>
          <button 
            onClick={() => setFilterCategory("All")}
            className="mt-4 text-gold font-medium hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
