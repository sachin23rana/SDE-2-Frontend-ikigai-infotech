"use client";
import { use, useState, useEffect } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { fetchProduct, fetchRelatedProducts } from "@/lib/api";
import { Product } from "@/lib/types";
import { useCartStore } from "@/lib/store/cartStore";
import { useWishlistStore } from "@/lib/store/wishlistStore";
import ProductCard from "@/components/products/ProductCard";
import { Heart, ShoppingBag, Star, ChevronDown, ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: Props) {
  const { id } = use(params);

  const [product, setProduct] = useState<Product | null | undefined>(undefined);
  const [related, setRelated] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedMsg, setAddedMsg] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [descOpen, setDescOpen] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const { addItem, openCart } = useCartStore();
  const { toggle, isWishlisted } = useWishlistStore();

  useEffect(() => {
    setProduct(undefined);
    setSelectedImage(0);
    setSelectedSize("");
    setRelated([]);

    fetchProduct(id).then((p) => {
      setProduct(p);
      if (p) {
        setSelectedColor(p.colors[0].name);
        fetchRelatedProducts(p.subcategory, id).then(setRelated);
      }
    });
  }, [id]);

  if (product === undefined) {
    return (
      <div className="min-h-screen bg-[#fbf9f8] dark:bg-[#1b1c1c] pt-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 animate-pulse">
            <div className="bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded-2xl aspect-[4/5]" />
            <div className="space-y-6 lg:py-6">
              <div className="h-4 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-1/4" />
              <div className="h-10 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-3/4" />
              <div className="h-8 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-1/4" />
              <div className="h-4 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-full" />
              <div className="h-4 bg-[#e4e2e2] dark:bg-[#2a2a2a] rounded w-5/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return notFound();

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedSize, selectedColor);
    }
    setAddedMsg(true);
    openCart();
    setTimeout(() => setAddedMsg(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#fbf9f8] dark:bg-[#1b1c1c] pt-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8">
          <Link href="/collections" className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#747878] dark:text-[#868381] hover:text-[#5340db] transition-colors">
            <ArrowLeft size={12} /> Collections
          </Link>
          <span className="text-[#c4c7c7]">/</span>
          <span className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#f5f3f3] dark:bg-[#2a2a2a]">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                priority
                className="object-cover transition-opacity duration-300"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {product.badge && (
                <div className="absolute top-5 left-5">
                  <span className="bg-white/90 dark:bg-[#1b1c1c]/90 text-[#5340db] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative rounded-lg overflow-hidden aspect-square border-2 transition-all duration-200 ${
                      selectedImage === i ? "border-[#5340db]" : "border-transparent opacity-60 hover:opacity-90"
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:py-6">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5340db] dark:text-[#c6c0ff] mb-3">
              {product.brand}
            </p>
            <h1
              className="text-[#1b1c1c] dark:text-white mb-4"
              style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 600, lineHeight: "1.15" }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < Math.floor(product.rating) ? "text-[#5340db] fill-[#5340db]" : "text-[#c4c7c7]"} />
                ))}
              </div>
              <span className="text-sm text-[#747878] dark:text-[#868381]">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-2xl font-semibold text-[#1b1c1c] dark:text-white mb-8">
              ${product.price.toLocaleString()}
            </p>

            {/* Color Selector */}
            <div className="mb-7">
              <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#1b1c1c] dark:text-white mb-3">
                Colour: <span className="text-[#5340db]">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                    className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                      selectedColor === color.name
                        ? "border-[#5340db] scale-110"
                        : "border-transparent hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex, outline: "2px solid rgba(0,0,0,0.08)", outlineOffset: "1px" }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <p className={`text-[11px] font-bold tracking-[0.15em] uppercase ${sizeError ? "text-[#ba1a1a]" : "text-[#1b1c1c] dark:text-white"}`}>
                  {sizeError ? "Please select a size" : "Select Size"}
                </p>
                <button className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#5340db] underline underline-offset-2">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={`min-w-[48px] h-11 px-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                      selectedSize === size
                        ? "bg-[#1b1c1c] dark:bg-white border-[#1b1c1c] dark:border-white text-white dark:text-[#1b1c1c]"
                        : "bg-white dark:bg-[#2a2a2a] border-[#c4c7c7]/60 dark:border-[#444748] text-[#1b1c1c] dark:text-white hover:border-[#1b1c1c] dark:hover:border-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex gap-3 mb-6">
              <div className="flex items-center border border-[#c4c7c7]/50 dark:border-[#444748] rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3.5 hover:bg-[#efeded] dark:hover:bg-[#2a2a2a] transition-colors text-[#1b1c1c] dark:text-white text-lg">−</button>
                <span className="px-4 text-sm font-medium text-[#1b1c1c] dark:text-white">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3.5 hover:bg-[#efeded] dark:hover:bg-[#2a2a2a] transition-colors text-[#1b1c1c] dark:text-white text-lg">+</button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-[11px] font-bold tracking-widest uppercase transition-all duration-300 ${
                  addedMsg
                    ? "bg-green-600 text-white"
                    : "bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white"
                }`}
              >
                <ShoppingBag size={14} />
                {addedMsg ? "Added to Bag!" : "Add to Bag"}
              </button>
              <button
                onClick={() => toggle(product)}
                className={`p-3.5 rounded-xl border transition-all duration-200 ${
                  wishlisted
                    ? "bg-[#5340db] border-[#5340db] text-white"
                    : "border-[#c4c7c7]/50 dark:border-[#444748] text-[#1b1c1c] dark:text-white hover:border-[#5340db] hover:text-[#5340db]"
                }`}
              >
                <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            <p className="text-xs text-[#747878] dark:text-[#868381] mb-8">
              Complimentary shipping · Free 30-day returns
            </p>

            {/* Accordion */}
            <div className="space-y-px border-t border-[#c4c7c7]/30 dark:border-[#444748]">
              {[
                { key: "desc", label: "Description", open: descOpen, toggle: () => setDescOpen(!descOpen), content: product.description },
                { key: "details", label: "Material & Care", open: detailsOpen, toggle: () => setDetailsOpen(!detailsOpen), content: `Material: ${product.material}\n\nCare: Dry clean only. Store flat or hanging in a breathable garment bag. Avoid direct sunlight.` },
              ].map((acc) => (
                <div key={acc.key} className="border-b border-[#c4c7c7]/30 dark:border-[#444748]">
                  <button onClick={acc.toggle} className="w-full flex justify-between items-center py-4 text-left">
                    <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#1b1c1c] dark:text-white">{acc.label}</span>
                    <ChevronDown size={16} className={`text-[#747878] transition-transform duration-200 ${acc.open ? "rotate-180" : ""}`} />
                  </button>
                  {acc.open && (
                    <p className="text-sm text-[#444748] dark:text-[#868381] pb-4 leading-relaxed whitespace-pre-line">
                      {acc.content}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24">
            <div className="text-center mb-12">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5340db] dark:text-[#c6c0ff] mb-3">You May Also Like</p>
              <h2 className="text-[#1b1c1c] dark:text-white" style={{ fontFamily: "var(--font-playfair), serif", fontSize: "28px", fontWeight: 500 }}>
                Complete the Look
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

