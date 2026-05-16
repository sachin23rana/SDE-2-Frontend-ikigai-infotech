"use client";
import { useCartStore } from "@/lib/store/cartStore";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm animate-fade-in"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[480px] z-[90] bg-white dark:bg-[#1b1c1c] flex flex-col shadow-2xl transition-transform duration-350 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-[#c4c7c7]/30">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1b1c1c] dark:text-white">Your Bag</h2>
            <p className="text-xs text-[#747878] dark:text-[#868381] mt-0.5">
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-[#efeded] dark:hover:bg-[#2a2a2a] transition-colors text-[#1b1c1c] dark:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-6 text-center">
              <div className="w-20 h-20 rounded-full bg-[#efeded] dark:bg-[#2a2a2a] flex items-center justify-center">
                <ShoppingBag size={32} className="text-[#747878]" />
              </div>
              <div>
                <p className="font-display text-lg font-medium text-[#1b1c1c] dark:text-white mb-2">Your bag is empty</p>
                <p className="text-sm text-[#747878] dark:text-[#868381]">Discover our curated collection</p>
              </div>
              <button
                onClick={closeCart}
                className="bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] px-8 py-3 rounded-lg text-[11px] font-bold tracking-widest uppercase hover:bg-[#5340db] transition-colors duration-300"
              >
                <Link href="/collections">Explore Collections</Link>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="flex gap-4 group"
                >
                  <div className="w-24 h-28 rounded-xl overflow-hidden bg-[#efeded] dark:bg-[#2a2a2a] flex-shrink-0 relative">
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs text-[#5340db] font-bold tracking-widest uppercase mb-0.5">
                            {item.brand}
                          </p>
                          <Link
                            href={`/products/${item.id}`}
                            onClick={closeCart}
                            className="text-sm font-medium text-[#1b1c1c] dark:text-white hover:text-[#5340db] dark:hover:text-[#c6c0ff] transition-colors leading-tight"
                          >
                            {item.name}
                          </Link>
                        </div>
                        <button
                          onClick={() => removeItem(item.id, item.selectedSize, item.selectedColor)}
                          className="text-[#c4c7c7] hover:text-[#ba1a1a] transition-colors flex-shrink-0 mt-0.5"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <div className="flex gap-3 mt-1.5">
                        <span className="text-xs text-[#747878] dark:text-[#868381]">Size: {item.selectedSize}</span>
                        <span className="text-xs text-[#747878] dark:text-[#868381]">•</span>
                        <span className="text-xs text-[#747878] dark:text-[#868381]">{item.selectedColor}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 border border-[#c4c7c7]/50 dark:border-[#444748] rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="p-1.5 hover:bg-[#efeded] dark:hover:bg-[#2a2a2a] rounded-l-lg transition-colors text-[#1b1c1c] dark:text-white"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-6 text-center text-sm font-medium text-[#1b1c1c] dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="p-1.5 hover:bg-[#efeded] dark:hover:bg-[#2a2a2a] rounded-r-lg transition-colors text-[#1b1c1c] dark:text-white"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#1b1c1c] dark:text-white">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-8 py-6 border-t border-[#c4c7c7]/30 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-[#444748] dark:text-[#868381]">
                <span>Subtotal</span>
                <span>${subtotal().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-[#444748] dark:text-[#868381]">
                <span>Shipping</span>
                <span className="text-[#5340db] font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between font-semibold text-[#1b1c1c] dark:text-white text-base pt-2 border-t border-[#c4c7c7]/30">
                <span>Total</span>
                <span>${subtotal().toLocaleString()}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] text-center py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors duration-300"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/collections"
              onClick={closeCart}
              className="block w-full text-center py-3 text-[11px] font-bold tracking-widest uppercase text-[#444748] dark:text-[#868381] hover:text-[#5340db] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
