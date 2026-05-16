"use client";
import { useState, Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { searchProducts } from "@/lib/data";
import ProductCard from "@/components/products/ProductCard";
import { Product } from "@/lib/types";
import { Search } from "lucide-react";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (query) {
      setResults(searchProducts(query));
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-[#fbf9f8] dark:bg-[#1b1c1c] pt-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-14">
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-14">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const input = (e.target as HTMLFormElement).querySelector("input")?.value;
              if (input) {
                window.location.href = `/search?q=${encodeURIComponent(input)}`;
              }
            }}
          >
            <div className="relative">
              <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-[#747878]" />
              <input
                type="text"
                defaultValue={query}
                placeholder="Search pieces, brands, materials..."
                className="w-full bg-white dark:bg-[#1d1b1a] text-[#1b1c1c] dark:text-white text-base px-6 py-4 pl-14 rounded-xl border border-[#c4c7c7]/50 dark:border-[#444748] outline-none focus:ring-2 focus:ring-[#5340db] focus:border-transparent placeholder-[#c4c7c7] dark:placeholder-[#444748] transition-all"
              />
            </div>
          </form>
        </div>

        {query ? (
          <>
            <div className="mb-10">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5340db] dark:text-[#c6c0ff] mb-2">
                Search Results
              </p>
              <h1
                className="text-[#1b1c1c] dark:text-white"
                style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 600 }}
              >
                &ldquo;{query}&rdquo;
              </h1>
              <p className="text-sm text-[#747878] dark:text-[#868381] mt-2">
                {results.length} {results.length === 1 ? "result" : "results"} found
              </p>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 gap-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#efeded] dark:bg-[#2a2a2a] flex items-center justify-center">
                  <Search size={26} className="text-[#c4c7c7]" />
                </div>
                <div>
                  <p className="text-[#1b1c1c] dark:text-white font-medium mb-2">No results for &ldquo;{query}&rdquo;</p>
                  <p className="text-sm text-[#747878] dark:text-[#868381]">Try searching with different terms or browse our collections.</p>
                </div>
                <a href="/collections" className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] hover:opacity-70 transition-opacity">
                  Browse All Collections
                </a>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p
              className="text-[#1b1c1c] dark:text-white mb-3"
              style={{ fontFamily: "var(--font-playfair), serif", fontSize: "28px", fontWeight: 500 }}
            >
              Discover Something New
            </p>
            <p className="text-sm text-[#747878] dark:text-[#868381]">Search by name, brand, material, or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-20 flex items-center justify-center"><div className="text-[#747878]">Loading...</div></div>}>
      <SearchContent />
    </Suspense>
  );
}
