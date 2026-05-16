"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { categories } from "@/lib/data";
import { fetchFashionProducts } from "@/lib/api";
import { Product } from "@/lib/types";
import ProductCard from "@/components/products/ProductCard";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFashionProducts()
      .then(setAllProducts)
      .finally(() => setLoading(false));
  }, []);

  const featured = allProducts.filter((p) => p.featured).slice(0, 3);
  const newArrivals = allProducts.filter((p) => p.isNew).slice(0, 4);

  return (
    <div className="bg-[#fbf9f8] dark:bg-[#1b1c1c]">
      {/* ── Hero ── */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1600&q=90"
            alt="LUXE hero – luxury fashion editorial"
            fill
            priority
            className="object-cover object-top"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />
        </div>

        <div className="relative z-10 text-center px-5 md:px-16">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/60 mb-6 animate-fade-in-up">
            SS / 2026 Collection
          </p>
          <h1
            className="text-white mb-8 max-w-4xl mx-auto animate-fade-in-up"
            style={{
              fontFamily: "var(--font-playfair), serif",
              fontSize: "clamp(42px, 7vw, 96px)",
              lineHeight: "1.08",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              animationDelay: "0.1s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            The New Standard
          </h1>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up"
            style={{ animationDelay: "0.25s", opacity: 0, animationFillMode: "forwards" }}
          >
            <Link
              href="/collections"
              className="bg-white text-[#1b1c1c] px-10 py-4 rounded-lg text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-[#5340db] hover:text-white transition-colors duration-300"
            >
              Explore Collections
            </Link>
            <Link
              href="/collections"
              className="border border-white text-white px-10 py-4 rounded-lg text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-white/10 backdrop-blur-sm transition-colors duration-300"
            >
              View Lookbook
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-white/50 to-white/80" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/50">Scroll</span>
        </div>
      </section>

      {/* ── Shop by Category ── */}
      <section className="py-28 bg-white dark:bg-[#1d1b1a]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          <div className="flex justify-between items-end mb-14">
            <div>
              <h2
                className="text-[#1b1c1c] dark:text-white mb-2"
                style={{ fontFamily: "var(--font-playfair), serif", fontSize: "32px", fontWeight: 500 }}
              >
                Shop by Category
              </h2>
              <p className="text-sm text-[#444748] dark:text-[#868381]">Curated essentials for every facet of your life.</p>
            </div>
            <Link href="/collections" className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#5340db] border-b border-[#5340db] pb-0.5 hover:opacity-70 transition-opacity hidden md:block">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/collections?category=${cat.name}`} className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer">
                <Image src={cat.image} alt={cat.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-7 left-6">
                  <h3 className="text-white font-semibold text-lg">{cat.name}</h3>
                  <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white/70 group-hover:text-white transition-colors">Discover</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-28 bg-[#fbf9f8] dark:bg-[#1b1c1c]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          <div className="text-center mb-16">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5340db] dark:text-[#c6c0ff] mb-4">The Curated Edit</p>
            <h2 className="text-[#1b1c1c] dark:text-white" style={{ fontFamily: "var(--font-playfair), serif", fontSize: "32px", fontWeight: 500 }}>Featured Essentials</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="animate-pulse space-y-4">
                    <div className="bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded-xl aspect-[3/4]" />
                    <div className="h-4 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-3/4" />
                    <div className="h-4 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-1/3" />
                  </div>
                ))
              : featured.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          <div className="text-center mt-14">
            <Link href="/collections" className="inline-flex items-center gap-2 bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] px-10 py-4 rounded-lg text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors duration-300">
              Shop All Pieces <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Editorial Banner ── */}
      <section className="relative h-[70vh] overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=85" alt="LUXE editorial" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-white/60 mb-5">Autumn / Winter 2026</p>
          <h2 className="text-white mb-8 max-w-2xl" style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 600, lineHeight: "1.15" }}>
            Dressed for Every Chapter
          </h2>
          <Link href="/collections" className="border border-white text-white px-10 py-4 rounded-lg text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-white hover:text-[#1b1c1c] transition-all duration-300">
            Explore the Story
          </Link>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      <section className="py-28 bg-white dark:bg-[#1d1b1a]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          <div className="flex justify-between items-end mb-14">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5340db] dark:text-[#c6c0ff] mb-3">Just Arrived</p>
              <h2 className="text-[#1b1c1c] dark:text-white" style={{ fontFamily: "var(--font-playfair), serif", fontSize: "32px", fontWeight: 500 }}>New This Season</h2>
            </div>
            <Link href="/collections" className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#5340db] border-b border-[#5340db] pb-0.5 hover:opacity-70 transition-opacity hidden md:flex items-center gap-1">
              See All New <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="animate-pulse space-y-3">
                    <div className="bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded-xl aspect-[3/4]" />
                    <div className="h-3 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-3/4" />
                    <div className="h-3 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-1/3" />
                  </div>
                ))
              : newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      {/* ── About the Creator ── */}
      <section className="py-28 bg-white dark:bg-[#1d1b1a]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5340db] dark:text-[#c6c0ff] mb-4">Crafted By</p>
              <h2 className="text-[#1b1c1c] dark:text-white mb-6" style={{ fontFamily: "var(--font-playfair), serif", fontSize: "36px", fontWeight: 600 }}>
                Sachin Rana
              </h2>
              <p className="text-lg text-[#747878] dark:text-[#868381] leading-relaxed mb-6 max-w-lg">
                A full-stack developer passionate about building premium digital experiences. This luxury editorial e-commerce platform showcases proficiency in modern web technologies, with a focus on performance, accessibility, and meticulous attention to detail.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white">Phone:</span>
                  <a href="tel:+918521235575" className="text-[#5340db] hover:opacity-70 transition-opacity">
                    +91 8521 235 575
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white">Based In:</span>
                  <span className="text-[#747878] dark:text-[#868381]">India</span>
                </div>
              </div>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] px-8 py-4 rounded-lg text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors duration-300">
                Get In Touch →
              </Link>
            </div>
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-[#5340db] to-[#3d22c6] rounded-xl p-8 text-white space-y-4">
                <h3 className="text-lg font-semibold" style={{ fontFamily: "var(--font-playfair), serif" }}>Tech Stack</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    "Next.js 16",
                    "TypeScript",
                    "Tailwind v4",
                    "Zustand",
                    "DummyJSON API",
                    "React 19",
                  ].map((tech) => (
                    <div key={tech} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-white/60 rounded-full" />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-sm text-[#747878] dark:text-[#868381]">
                <span className="font-semibold text-[#1b1c1c] dark:text-white">Project highlights:</span> Real-time product filtering, persistent cart/wishlist state, dark/light mode toggle, responsive design, optimized image loading, and comprehensive TypeScript type safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Brand Values ── */}
      <section className="py-20 bg-[#1b1c1c] dark:bg-[#0d0d0d]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { title: "Complimentary Shipping", desc: "On all orders worldwide. Delivered in 2–4 business days." },
            { title: "Curated Quality", desc: "Each piece is hand-selected from ateliers and independent designers." },
            { title: "Easy Returns", desc: "Hassle-free 30-day returns on all full-price items." },
          ].map((v) => (
            <div key={v.title} className="space-y-3">
              <h3 className="text-white text-lg font-semibold" style={{ fontFamily: "var(--font-playfair), serif" }}>{v.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed max-w-xs mx-auto">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
