"use client";
import { Product } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useWishlistStore } from "@/lib/store/wishlistStore";
import { useCartStore } from "@/lib/store/cartStore";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { toggle, isWishlisted } = useWishlistStore();
  const { addItem, openCart } = useCartStore();
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, product.sizes[0], product.colors[0].name);
    openCart();
  };

  return (
    <div className="group">
      <Link href={`/products/${product.id}`}>
        <div className="relative overflow-hidden rounded-xl bg-[#f5f3f3] dark:bg-[#2a2a2a] aspect-[4/5] mb-5">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span className="bg-white/90 dark:bg-[#1b1c1c]/90 text-[#5340db] dark:text-[#c6c0ff] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full">
                {product.badge}
              </span>
            </div>
          )}

          {/* Hover Actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                toggle(product);
              }}
              className={`p-2.5 rounded-full backdrop-blur-sm transition-colors duration-200 ${
                wishlisted
                  ? "bg-[#5340db] text-white"
                  : "bg-white/80 text-[#1b1c1c] hover:bg-white"
              }`}
              aria-label="Add to wishlist"
            >
              <Heart size={15} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Quick Add */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleQuickAdd}
              className="w-full bg-[#1b1c1c]/90 dark:bg-white/90 text-white dark:text-[#1b1c1c] py-3.5 text-[11px] font-bold tracking-widest uppercase backdrop-blur-sm hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <ShoppingBag size={13} />
              Quick Add
            </button>
          </div>
        </div>
      </Link>

      <div className="text-center px-2">
        {product.badge && (
          <p className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#747878] dark:text-[#868381] mb-1.5">
            {product.badge}
          </p>
        )}
        <Link href={`/products/${product.id}`}>
          <h3 className="text-base font-medium text-[#1b1c1c] dark:text-white hover:text-[#5340db] dark:hover:text-[#c6c0ff] transition-colors leading-snug mb-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-[#747878] dark:text-[#868381]">${product.price.toLocaleString()}</p>
      </div>
    </div>
  );
}
