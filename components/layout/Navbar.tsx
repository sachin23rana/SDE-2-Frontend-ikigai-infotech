"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ShoppingBag, Heart, Search, User, Menu, X, Sun, Moon } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { useWishlistStore } from "@/lib/store/wishlistStore";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("luxe-theme");
    if (saved === "dark") setDark(true);
  }, []);
  const [searchQuery, setSearchQuery] = useState("");

  const { totalItems, openCart } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("luxe-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("luxe-theme", "light");
    }
  }, [dark]);

  const navLinks = [
    { href: "/collections", label: "Collections" },
    { href: "/collections?category=Ready-to-Wear", label: "Ready-to-Wear" },
    { href: "/collections?category=Accessories", label: "Accessories" },
    { href: "/collections?badge=editorial", label: "Editorials" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const textClass =
    isHome && !scrolled
      ? "text-white"
      : "text-[#1b1c1c] dark:text-[#f2f0f0]";

  const navBg =
    scrolled || !isHome
      ? "bg-[#fbf9f8]/90 dark:bg-[#1b1c1c]/90 backdrop-blur-xl border-b border-[#c4c7c7]/30 shadow-sm"
      : "bg-transparent";

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${navBg}`}
      >
        <div className="flex justify-between items-center px-5 md:px-16 h-20 max-w-[1440px] mx-auto">
          {/* Logo */}
          <Link
            href="/"
            className={`font-display text-2xl font-semibold tracking-tighter transition-colors duration-300 ${textClass}`}
          >
            LUXE
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide opacity-70 hover:opacity-100 transition-opacity duration-300 ${textClass}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className={`flex items-center space-x-5 ${textClass}`}>
            <button
              onClick={() => setSearchOpen(true)}
              className="hover:opacity-70 transition-opacity"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link href="/account?tab=wishlist" className="relative hover:opacity-70 transition-opacity">
              <Heart size={20} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#5340db] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              className="relative hover:opacity-70 transition-opacity"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {totalItems() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#5340db] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalItems()}
                </span>
              )}
            </button>
            <Link href="/account" className="hover:opacity-70 transition-opacity hidden md:block">
              <User size={20} />
            </Link>
            <button
              onClick={() => setDark(!dark)}
              className="hover:opacity-70 transition-opacity hidden md:block"
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden hover:opacity-70 transition-opacity"
              aria-label="Menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-[#fbf9f8] dark:bg-[#1b1c1c] flex flex-col animate-fade-in">
          <div className="flex items-center justify-between px-5 h-20 border-b border-[#c4c7c7]/30">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="font-display text-2xl font-semibold tracking-tighter text-[#1b1c1c] dark:text-white"
            >
              LUXE
            </Link>
            <button onClick={() => setMobileOpen(false)} className="text-[#1b1c1c] dark:text-white">
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-6 px-5 pt-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-3xl font-medium text-[#1b1c1c] dark:text-white hover:text-[#5340db] dark:hover:text-[#c6c0ff] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-[#c4c7c7]/30 pt-6 flex flex-col gap-4">
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#444748] dark:text-[#c4c7c7] hover:text-[#5340db]"
              >
                Account
              </Link>
              <button
                onClick={() => { setDark(!dark); }}
                className="text-base font-medium text-[#444748] dark:text-[#c4c7c7] hover:text-[#5340db] text-left"
              >
                {dark ? "Light Mode" : "Dark Mode"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] bg-black/80 flex items-start justify-center pt-32 animate-fade-in">
          <div className="w-full max-w-2xl px-5">
            <form onSubmit={handleSearch} className="relative">
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pieces, brands, materials..."
                className="w-full bg-white text-[#1b1c1c] text-xl px-6 py-5 rounded-xl outline-none placeholder-[#747878] pr-16"
              />
              <button
                type="submit"
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[#5340db]"
              >
                <Search size={22} />
              </button>
            </form>
            <button
              onClick={() => setSearchOpen(false)}
              className="mt-6 text-white/60 text-sm tracking-widest uppercase hover:text-white transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
