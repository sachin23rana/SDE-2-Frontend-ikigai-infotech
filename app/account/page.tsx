"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useWishlistStore } from "@/lib/store/wishlistStore";
import { useCartStore } from "@/lib/store/cartStore";
import { mockOrders } from "@/lib/data";
import { Heart, Package, User, Trash2, ShoppingBag } from "lucide-react";

function AccountContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "profile";
  const [tab, setTab] = useState(initialTab);

  const { items: wishlistItems, removeItem } = useWishlistStore();
  const { addItem, openCart } = useCartStore();

  const tabs = [
    { id: "profile", label: "Profile", icon: <User size={16} /> },
    { id: "orders", label: "Orders", icon: <Package size={16} /> },
    { id: "wishlist", label: "Wishlist", icon: <Heart size={16} /> },
  ];

  const statusColors = {
    Processing: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    Shipped: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    Delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    Cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <div className="min-h-screen bg-[#fbf9f8] dark:bg-[#1b1c1c] pt-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-12">
        {/* Header */}
        <div className="mb-10">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5340db] dark:text-[#c6c0ff] mb-2">My Account</p>
          <h1 className="text-[#1b1c1c] dark:text-white" style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 600 }}>
            Welcome back
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-10">
          {/* Sidebar */}
          <div className="space-y-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left ${
                  tab === t.id
                    ? "bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c]"
                    : "text-[#444748] dark:text-[#868381] hover:bg-[#efeded] dark:hover:bg-[#2a2a2a]"
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div>
            {/* Profile */}
            {tab === "profile" && (
              <div className="bg-white dark:bg-[#1d1b1a] rounded-2xl p-8 border border-[#c4c7c7]/30 dark:border-[#444748] space-y-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-[#5340db] flex items-center justify-center text-white text-2xl font-display font-semibold">
                    E
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1b1c1c] dark:text-white text-lg">Editorial User</h3>
                    <p className="text-sm text-[#747878] dark:text-[#868381]">editorial@luxe.com</p>
                    <p className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] mt-0.5">Platinum Member</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#c4c7c7]/30 dark:border-[#444748] pt-6">
                  {[
                    { label: "Full Name", value: "Editorial User" },
                    { label: "Email", value: "editorial@luxe.com" },
                    { label: "Phone", value: "+1 (555) 000-1234" },
                    { label: "Member Since", value: "January 2024" },
                  ].map((field) => (
                    <div key={field.label}>
                      <p className="text-[10px] font-bold tracking-widest uppercase text-[#747878] dark:text-[#868381] mb-1">{field.label}</p>
                      <p className="text-sm text-[#1b1c1c] dark:text-white">{field.value}</p>
                    </div>
                  ))}
                </div>
                <button className="bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] px-8 py-3 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors">
                  Edit Profile
                </button>
              </div>
            )}

            {/* Orders */}
            {tab === "orders" && (
              <div className="space-y-4">
                <h2 className="font-display text-xl text-[#1b1c1c] dark:text-white mb-6">Order History</h2>
                {mockOrders.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-[#1d1b1a] rounded-2xl p-6 border border-[#c4c7c7]/30 dark:border-[#444748] hover:border-[#5340db]/40 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] dark:text-[#c6c0ff]">{order.id}</p>
                        <p className="text-sm text-[#444748] dark:text-[#868381]">{order.date} · {order.items} item{order.items > 1 ? "s" : ""}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                        <p className="font-semibold text-[#1b1c1c] dark:text-white">${order.total.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4 pt-4 border-t border-[#c4c7c7]/30 dark:border-[#444748]">
                      <button className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] hover:opacity-70 transition-opacity">
                        View Details
                      </button>
                      {order.status === "Shipped" && (
                        <button className="text-[11px] font-bold tracking-widest uppercase text-[#444748] dark:text-[#868381] hover:text-[#1b1c1c] dark:hover:text-white transition-colors">
                          Track Package
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Wishlist */}
            {tab === "wishlist" && (
              <div>
                <h2 className="font-display text-xl text-[#1b1c1c] dark:text-white mb-6">
                  Saved Pieces <span className="text-[#747878] text-base font-sans">({wishlistItems.length})</span>
                </h2>
                {wishlistItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 gap-4">
                    <div className="w-16 h-16 rounded-full bg-[#efeded] dark:bg-[#2a2a2a] flex items-center justify-center">
                      <Heart size={28} className="text-[#c4c7c7]" />
                    </div>
                    <p className="text-[#747878] dark:text-[#868381] text-center">No saved items yet.<br />Discover pieces you love.</p>
                    <Link href="/collections" className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] hover:opacity-70 transition-opacity">
                      Browse Collections
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {wishlistItems.map((item) => (
                      <div key={item.id} className="group bg-white dark:bg-[#1d1b1a] rounded-2xl overflow-hidden border border-[#c4c7c7]/30 dark:border-[#444748] hover:border-[#5340db]/40 transition-all">
                        <div className="relative aspect-[4/5] overflow-hidden">
                          <Image src={item.images[0]} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                        </div>
                        <div className="p-4 space-y-3">
                          <div>
                            <p className="text-[10px] font-bold tracking-widest uppercase text-[#5340db] mb-0.5">{item.brand}</p>
                            <Link href={`/products/${item.id}`} className="text-sm font-medium text-[#1b1c1c] dark:text-white hover:text-[#5340db] transition-colors">
                              {item.name}
                            </Link>
                            <p className="text-sm text-[#747878] dark:text-[#868381] mt-0.5">${item.price.toLocaleString()}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => { addItem(item, item.sizes[0], item.colors[0].name); openCart(); }}
                              className="flex-1 flex items-center justify-center gap-1.5 bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] py-2.5 rounded-lg text-[10px] font-bold tracking-widest uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors"
                            >
                              <ShoppingBag size={12} /> Add to Bag
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="p-2.5 rounded-lg border border-[#c4c7c7]/50 dark:border-[#444748] text-[#747878] hover:text-[#ba1a1a] hover:border-[#ba1a1a] transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-20 flex items-center justify-center"><div className="text-[#747878]">Loading...</div></div>}>
      <AccountContent />
    </Suspense>
  );
}
