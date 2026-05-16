"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#1d1b1a] border-t border-[#c4c7c7]/30">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-20 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-5">
          <Link href="/" className="font-display text-2xl font-semibold tracking-tighter text-[#1b1c1c] dark:text-white block">
            LUXE
          </Link>
          <p className="text-sm text-[#444748] dark:text-[#868381] leading-relaxed max-w-xs">
            Curating the world&apos;s finest garments and home essentials with an unwavering commitment to quality and timeless design.
          </p>
        </div>

        {/* Shopping */}
        <div>
          <h5 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#1b1c1c] dark:text-white mb-6">Shopping</h5>
          <ul className="space-y-3">
            {["Shop All", "Collections", "Ready-to-Wear", "Accessories", "Gift Cards"].map((item) => (
              <li key={item}>
                <Link
                  href="/collections"
                  className="text-sm text-[#444748] dark:text-[#868381] hover:text-[#5340db] dark:hover:text-[#c6c0ff] transition-colors duration-200"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Assistance */}
        <div>
          <h5 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#1b1c1c] dark:text-white mb-6">Assistance</h5>
          <ul className="space-y-3">
            {["Contact Us", "Shipping & Returns", "Size Guide", "Privacy Policy", "Terms of Service"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-sm text-[#444748] dark:text-[#868381] hover:text-[#5340db] dark:hover:text-[#c6c0ff] transition-colors duration-200"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h5 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#1b1c1c] dark:text-white mb-6">Newsletter</h5>
          <p className="text-sm text-[#444748] dark:text-[#868381] mb-4 leading-relaxed">
            Subscribe for exclusive access to new collections and private events.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-[#efeded] dark:bg-[#2a2a2a] text-[#1b1c1c] dark:text-white text-sm px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-[#5340db] placeholder-[#747878] transition-all"
            />
            <button
              type="submit"
              className="bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] px-4 py-3 rounded-lg text-[11px] font-bold tracking-widest uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors duration-300"
            >
              →
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-[#c4c7c7]/30 px-5 md:px-16 py-6 max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-[#747878] dark:text-[#868381]">
          © 2026 LUXE Editorial. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Instagram", "Pinterest", "X"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-xs text-[#747878] dark:text-[#868381] hover:text-[#5340db] dark:hover:text-[#c6c0ff] transition-colors tracking-widest uppercase"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
