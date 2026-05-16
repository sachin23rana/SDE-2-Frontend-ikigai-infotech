"use client";
import Link from "next/link";
import { CheckCircle, Package } from "lucide-react";

const ORDER_ID = `LX-${Math.floor(10000 + Math.random() * 90000)}`;

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-[#fbf9f8] dark:bg-[#1b1c1c] pt-20 flex items-center justify-center px-5">
      <div className="max-w-xl w-full text-center space-y-8">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-[#e4dfff] dark:bg-[#2a1f6b] flex items-center justify-center">
            <CheckCircle size={48} className="text-[#5340db]" />
          </div>
        </div>

        {/* Title */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#5340db] dark:text-[#c6c0ff] mb-3">
            Order Confirmed
          </p>
          <h1
            className="text-[#1b1c1c] dark:text-white mb-4"
            style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 600 }}
          >
            Thank You for Your Order
          </h1>
          <p className="text-sm text-[#444748] dark:text-[#868381] leading-relaxed">
            Your order has been received and is being prepared with care. You will receive a confirmation email shortly.
          </p>
        </div>

        {/* Order ID */}
        <div className="bg-white dark:bg-[#1d1b1a] rounded-2xl p-8 border border-[#c4c7c7]/30 dark:border-[#444748] space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-[#747878] dark:text-[#868381]">Order Number</span>
            <span className="font-semibold text-[#1b1c1c] dark:text-white">{ORDER_ID}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-[#747878] dark:text-[#868381]">Estimated Delivery</span>
            <span className="font-semibold text-[#1b1c1c] dark:text-white">2–4 Business Days</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-[#747878] dark:text-[#868381]">Shipping</span>
            <span className="text-[#5340db] font-semibold">Complimentary</span>
          </div>
        </div>

        {/* Status Steps */}
        <div className="flex items-center justify-between bg-white dark:bg-[#1d1b1a] rounded-2xl p-6 border border-[#c4c7c7]/30 dark:border-[#444748]">
          {["Order Placed", "Processing", "Shipped", "Delivered"].map((status, i) => (
            <div key={status} className="flex flex-col items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-[#5340db] text-white" : "bg-[#efeded] dark:bg-[#2a2a2a] text-[#747878]"}`}>
                {i === 0 ? <Package size={14} /> : i + 1}
              </div>
              <span className={`text-[9px] font-bold tracking-widest uppercase text-center ${i === 0 ? "text-[#5340db]" : "text-[#c4c7c7] dark:text-[#444748]"}`}>
                {status}
              </span>
              {i < 3 && (
                <div className="absolute" />
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/account?tab=orders"
            className="flex-1 border border-[#c4c7c7]/50 dark:border-[#444748] text-[#444748] dark:text-[#868381] py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:border-[#1b1c1c] dark:hover:border-white hover:text-[#1b1c1c] dark:hover:text-white transition-colors text-center"
          >
            Track Order
          </Link>
          <Link
            href="/collections"
            className="flex-1 bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors text-center"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
