"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cartStore";
import { ChevronRight, Lock } from "lucide-react";

type Step = "shipping" | "payment" | "review";

const STEPS: Step[] = ["shipping", "payment", "review"];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>("shipping");

  const [shipping, setShipping] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "United States",
  });
  const [payment, setPayment] = useState({
    cardName: "", cardNumber: "", expiry: "", cvv: "",
  });

  const handleShippingNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePaymentNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("review");
  };

  const handlePlaceOrder = () => {
    clearCart();
    router.push("/order-confirmation");
  };

  const tax = subtotal() * 0.08;
  const total = subtotal() + tax;

  if (items.length === 0 && step === "shipping") {
    return (
      <div className="min-h-screen pt-20 bg-[#fbf9f8] dark:bg-[#1b1c1c] flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="font-display text-2xl text-[#1b1c1c] dark:text-white">Your bag is empty</h2>
          <Link href="/collections" className="inline-block bg-[#1b1c1c] text-white px-8 py-3 rounded-lg text-[11px] font-bold tracking-widest uppercase hover:bg-[#5340db] transition-colors">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbf9f8] dark:bg-[#1b1c1c] pt-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-16 py-12">
        {/* Header */}
        <Link href="/" className="font-display text-2xl font-semibold text-[#1b1c1c] dark:text-white block text-center mb-10">
          LUXE
        </Link>

        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 cursor-pointer ${step === s || STEPS.indexOf(step) > i ? "" : "opacity-40"}`}
                onClick={() => STEPS.indexOf(step) > i && setStep(s)}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold ${step === s ? "bg-[#5340db] text-white" : STEPS.indexOf(step) > i ? "bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c]" : "bg-[#e4e2e2] dark:bg-[#2a2a2a] text-[#747878]"}`}>
                  {i + 1}
                </div>
                <span className={`text-[11px] font-bold tracking-widest uppercase hidden sm:block ${step === s ? "text-[#1b1c1c] dark:text-white" : "text-[#747878] dark:text-[#868381]"}`}>
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && <ChevronRight size={14} className="text-[#c4c7c7]" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
          {/* Left: Forms */}
          <div>
            {/* Shipping */}
            {step === "shipping" && (
              <form onSubmit={handleShippingNext} className="space-y-6">
                <h2 className="font-display text-xl text-[#1b1c1c] dark:text-white">Shipping Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <LuxeInput label="First Name" value={shipping.firstName} onChange={(v) => setShipping({ ...shipping, firstName: v })} required />
                  <LuxeInput label="Last Name" value={shipping.lastName} onChange={(v) => setShipping({ ...shipping, lastName: v })} required />
                </div>
                <LuxeInput label="Email" type="email" value={shipping.email} onChange={(v) => setShipping({ ...shipping, email: v })} required />
                <LuxeInput label="Phone" type="tel" value={shipping.phone} onChange={(v) => setShipping({ ...shipping, phone: v })} required />
                <LuxeInput label="Address" value={shipping.address} onChange={(v) => setShipping({ ...shipping, address: v })} required />
                <div className="grid grid-cols-3 gap-4">
                  <LuxeInput label="City" value={shipping.city} onChange={(v) => setShipping({ ...shipping, city: v })} required />
                  <LuxeInput label="State" value={shipping.state} onChange={(v) => setShipping({ ...shipping, state: v })} required />
                  <LuxeInput label="ZIP" value={shipping.zip} onChange={(v) => setShipping({ ...shipping, zip: v })} required />
                </div>
                <button type="submit" className="w-full bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors duration-300">
                  Continue to Payment
                </button>
              </form>
            )}

            {/* Payment */}
            {step === "payment" && (
              <form onSubmit={handlePaymentNext} className="space-y-6">
                <h2 className="font-display text-xl text-[#1b1c1c] dark:text-white">Payment Details</h2>
                <div className="flex items-center gap-2 text-xs text-[#5340db] dark:text-[#c6c0ff] mb-2">
                  <Lock size={12} /> <span>Your payment information is secure and encrypted</span>
                </div>
                <LuxeInput label="Name on Card" value={payment.cardName} onChange={(v) => setPayment({ ...payment, cardName: v })} required />
                <LuxeInput label="Card Number" placeholder="1234 5678 9012 3456" value={payment.cardNumber} onChange={(v) => setPayment({ ...payment, cardNumber: v })} required />
                <div className="grid grid-cols-2 gap-4">
                  <LuxeInput label="Expiry (MM/YY)" placeholder="MM/YY" value={payment.expiry} onChange={(v) => setPayment({ ...payment, expiry: v })} required />
                  <LuxeInput label="CVV" placeholder="•••" type="password" value={payment.cvv} onChange={(v) => setPayment({ ...payment, cvv: v })} required />
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep("shipping")} className="flex-1 border border-[#c4c7c7]/50 dark:border-[#444748] text-[#444748] dark:text-[#868381] py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:border-[#1b1c1c] dark:hover:border-white transition-colors">
                    Back
                  </button>
                  <button type="submit" className="flex-1 bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors duration-300">
                    Review Order
                  </button>
                </div>
              </form>
            )}

            {/* Review */}
            {step === "review" && (
              <div className="space-y-6">
                <h2 className="font-display text-xl text-[#1b1c1c] dark:text-white">Review Your Order</h2>
                <div className="bg-white dark:bg-[#1d1b1a] rounded-xl p-6 space-y-4 border border-[#c4c7c7]/30 dark:border-[#444748]">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white">Shipping to</span>
                    <button onClick={() => setStep("shipping")} className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] hover:opacity-70">Edit</button>
                  </div>
                  <p className="text-sm text-[#444748] dark:text-[#868381]">
                    {shipping.firstName} {shipping.lastName}<br />
                    {shipping.address}, {shipping.city}, {shipping.state} {shipping.zip}
                  </p>
                  <div className="border-t border-[#c4c7c7]/30 dark:border-[#444748] pt-4 flex justify-between items-center">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white">Payment</span>
                    <button onClick={() => setStep("payment")} className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] hover:opacity-70">Edit</button>
                  </div>
                  <p className="text-sm text-[#444748] dark:text-[#868381]">•••• •••• •••• {payment.cardNumber.slice(-4) || "****"}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep("payment")} className="flex-1 border border-[#c4c7c7]/50 dark:border-[#444748] text-[#444748] dark:text-[#868381] py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:border-[#1b1c1c] transition-colors">
                    Back
                  </button>
                  <button onClick={handlePlaceOrder} className="flex-1 bg-[#5340db] text-white py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase hover:bg-[#3d22c6] transition-colors duration-300">
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="bg-white dark:bg-[#1d1b1a] rounded-2xl p-8 border border-[#c4c7c7]/30 dark:border-[#444748] h-fit sticky top-28">
            <h3 className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4">
                  <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-[#f5f3f3] dark:bg-[#2a2a2a] flex-shrink-0">
                    <Image src={item.images[0]} alt={item.name} fill className="object-cover" sizes="64px" />
                    <span className="absolute -top-1 -right-1 bg-[#5340db] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#1b1c1c] dark:text-white leading-tight">{item.name}</p>
                    <p className="text-xs text-[#747878] dark:text-[#868381] mt-0.5">{item.selectedSize} · {item.selectedColor}</p>
                    <p className="text-sm font-semibold text-[#1b1c1c] dark:text-white mt-1">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2.5 border-t border-[#c4c7c7]/30 dark:border-[#444748] pt-5">
              <div className="flex justify-between text-sm text-[#444748] dark:text-[#868381]">
                <span>Subtotal</span>
                <span>${subtotal().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-[#444748] dark:text-[#868381]">
                <span>Shipping</span>
                <span className="text-[#5340db] font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between text-sm text-[#444748] dark:text-[#868381]">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-[#1b1c1c] dark:text-white text-base pt-3 border-t border-[#c4c7c7]/30 dark:border-[#444748]">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LuxeInput({ label, value, onChange, type = "text", required, placeholder }: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#444748] dark:text-[#868381] mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full bg-[#f5f3f3] dark:bg-[#2a2a2a] text-[#1b1c1c] dark:text-white text-sm px-4 py-3.5 rounded-xl outline-none focus:ring-2 focus:ring-[#5340db] placeholder-[#c4c7c7] dark:placeholder-[#444748] transition-all border border-transparent focus:border-[#5340db]"
      />
    </div>
  );
}
