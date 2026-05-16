"use client";
import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { fetchFashionProducts } from "@/lib/api";
import { Product } from "@/lib/types";
import ProductCard from "@/components/products/ProductCard";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";

const CATEGORIES = ["All", "Ready-to-Wear", "Accessories"];
const SUBCATEGORIES = ["All", "Shirts", "Dresses", "Tops", "Shoes", "Bags", "Jewellery", "Eyewear"];
const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

function CollectionsContent() {
  const searchParams = useSearchParams();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [gender, setGender] = useState<string | null>(null);
  const [subcategory, setSubcategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [priceMax, setPriceMax] = useState(3000);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Sync category/gender from URL params on every navigation
  useEffect(() => {
    const cat = searchParams.get("category") || "All";
    const badge = searchParams.get("badge");
    if (badge === "editorial") {
      setCategory("All");
      setGender(null);
    } else if (cat === "Men" || cat === "Women") {
      // Gender-based filter from homepage category cards
      setCategory("All");
      setGender(cat);
    } else {
      setCategory(cat);
      setGender(null);
    }
  }, [searchParams]);

  // Fetch products from API once
  useEffect(() => {
    fetchFashionProducts().then((data) => {
      setAllProducts(data);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    const isEditorial = searchParams.get("badge") === "editorial";
    let list = isEditorial ? allProducts.filter((p) => p.featured) : [...allProducts];
    if (gender) list = list.filter((p) => p.gender === gender || p.gender === "Unisex");
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (subcategory !== "All") list = list.filter((p) => p.subcategory === subcategory);
    list = list.filter((p) => p.price <= priceMax);
    if (sort === "newest") list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [allProducts, category, subcategory, sort, priceMax, searchParams]);

  return (
    <div className="min-h-screen bg-[#fbf9f8] dark:bg-[#1b1c1c] pt-20">

      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-10">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 gap-4">
          {/* Category Pills */}
          <div className="hidden md:flex items-center gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-widest uppercase transition-colors duration-200 ${
                  category === c
                    ? "bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c]"
                    : "bg-[#efeded] dark:bg-[#2a2a2a] text-[#444748] dark:text-[#868381] hover:bg-[#e4e2e2] dark:hover:bg-[#333]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setFiltersOpen(true)}
              className="md:hidden flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-[#444748] dark:text-[#868381] border border-[#c4c7c7]/50 dark:border-[#444748] px-4 py-2 rounded-lg hover:border-[#5340db] hover:text-[#5340db] transition-colors"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>

            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-[#efeded] dark:bg-[#2a2a2a] text-[#444748] dark:text-[#868381] text-[11px] font-bold tracking-widest uppercase px-4 py-2.5 pr-8 rounded-lg outline-none hover:bg-[#e4e2e2] dark:hover:bg-[#333] transition-colors cursor-pointer"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#747878] pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-10">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden md:block w-56 flex-shrink-0 space-y-8">
            {/* Subcategory */}
            <div>
              <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#1b1c1c] dark:text-white mb-4">Category</h4>
              <div className="space-y-2">
                {SUBCATEGORIES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSubcategory(s)}
                    className={`block w-full text-left text-sm transition-colors duration-200 ${
                      subcategory === s
                        ? "text-[#5340db] dark:text-[#c6c0ff] font-semibold"
                        : "text-[#444748] dark:text-[#868381] hover:text-[#1b1c1c] dark:hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#1b1c1c] dark:text-white mb-4">
                Max Price: <span className="text-[#5340db]">${priceMax.toLocaleString()}</span>
              </h4>
              <input
                type="range"
                min={100}
                max={3000}
                step={50}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-[#5340db] cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[#747878] mt-1">
                <span>$100</span>
                <span>$3,000</span>
              </div>
            </div>

            {/* Reset */}
            {(category !== "All" || subcategory !== "All" || priceMax < 3000) && (
              <button
                onClick={() => { setCategory("All"); setSubcategory("All"); setPriceMax(3000); }}
                className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#ba1a1a] hover:opacity-70 transition-opacity"
              >
                <X size={12} /> Clear Filters
              </button>
            )}
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 gap-4">
                <p className="text-[#747878] dark:text-[#868381] text-lg font-display">No products found</p>
                <button
                  onClick={() => { setCategory("All"); setSubcategory("All"); setPriceMax(3000); }}
                  className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] hover:opacity-70 transition-opacity"
                >
                  Clear Filters
                </button>
              </div>
            ) : loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse space-y-3">
                    <div className="bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded-xl aspect-[3/4]" />
                    <div className="h-3 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-3/4" />
                    <div className="h-3 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-1/3" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {filtersOpen && (
        <>
          <div className="fixed inset-0 z-[80] bg-black/50" onClick={() => setFiltersOpen(false)} />
          <div className="fixed bottom-0 left-0 right-0 z-[90] bg-white dark:bg-[#1b1c1c] rounded-t-2xl p-8 animate-slide-in-right space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-[#1b1c1c] dark:text-white">Filters</h3>
              <button onClick={() => setFiltersOpen(false)} className="text-[#444748] dark:text-[#868381]"><X size={20} /></button>
            </div>
            <div>
              <h4 className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white mb-3">Category</h4>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button key={c} onClick={() => setCategory(c)}
                    className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-widest uppercase transition-colors ${category === c ? "bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c]" : "bg-[#efeded] dark:bg-[#2a2a2a] text-[#444748] dark:text-[#868381]"}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white mb-3">Max Price: ${priceMax.toLocaleString()}</h4>
              <input type="range" min={100} max={3000} step={50} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-[#5340db]" />
            </div>
            <button onClick={() => setFiltersOpen(false)} className="w-full bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase">
              Apply Filters
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-20 flex items-center justify-center"><div className="text-[#747878]">Loading...</div></div>}>
      <CollectionsContent />
    </Suspense>
  );
}
