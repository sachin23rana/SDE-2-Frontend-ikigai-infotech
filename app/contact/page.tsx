"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Simulate API call to dummy endpoint
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify({
          title: formData.name,
          body: `Email: ${formData.email}\nPhone: ${formData.phone}\n\nMessage: ${formData.message}`,
          userId: 1,
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to submit");

      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError("Failed to send message. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fbf9f8] dark:bg-[#1b1c1c] pt-20">
      {/* Hero */}
      <section className="py-16 border-b border-[#e4e2e2] dark:border-[#2a2a2a]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          <Link href="/" className="text-[11px] font-bold tracking-widest uppercase text-[#5340db] hover:opacity-70 transition-opacity mb-8 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-[#1b1c1c] dark:text-white mb-3" style={{ fontFamily: "var(--font-playfair), serif", fontSize: "48px", fontWeight: 600 }}>
            Get In Touch
          </h1>
          <p className="text-[#747878] dark:text-[#868381] text-lg max-w-2xl">
            Have questions about our collections, shipping, or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white mb-3">Direct Contact</h3>
              <p className="text-[#747878] dark:text-[#868381] text-sm">Founder & Developer</p>
              <p className="text-[#1b1c1c] dark:text-white font-semibold mt-2">Sachin Rana</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Phone size={20} className="text-[#5340db] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white">Phone</p>
                  <a href="tel:+918521235575" className="text-[#5340db] hover:opacity-70 transition-opacity">
                    +91 8521 235 575
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail size={20} className="text-[#5340db] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white">Email</p>
                  <a href="mailto:sachinrana2304@gmail.com" className="text-[#5340db] hover:opacity-70 transition-opacity">
                    sachinrana2304@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-[#5340db] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white">Location</p>
                  <p className="text-[#747878] dark:text-[#868381]">India</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#e4e2e2] dark:border-[#2a2a2a]">
              <h4 className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white mb-3">Response Time</h4>
              <p className="text-sm text-[#747878] dark:text-[#868381]">We typically respond within 24 hours.</p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white block mb-3">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full bg-white dark:bg-[#2a2a2a] border border-[#e4e2e2] dark:border-[#444748] text-[#1b1c1c] dark:text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-[#5340db] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white block mb-3">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-white dark:bg-[#2a2a2a] border border-[#e4e2e2] dark:border-[#444748] text-[#1b1c1c] dark:text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-[#5340db] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white block mb-3">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXXXXXXX"
                  className="w-full bg-white dark:bg-[#2a2a2a] border border-[#e4e2e2] dark:border-[#444748] text-[#1b1c1c] dark:text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-[#5340db] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold tracking-widest uppercase text-[#1b1c1c] dark:text-white block mb-3">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us what's on your mind..."
                  rows={6}
                  className="w-full bg-white dark:bg-[#2a2a2a] border border-[#e4e2e2] dark:border-[#444748] text-[#1b1c1c] dark:text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-[#5340db] focus:border-transparent transition-all resize-none"
                />
              </div>

              {error && <p className="text-[#ba1a1a] text-sm">{error}</p>}
              {success && <p className="text-[#2d5a2d] text-sm">✓ Message sent successfully! We'll get back to you soon.</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1b1c1c] dark:bg-white text-white dark:text-[#1b1c1c] py-4 rounded-xl text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-[#5340db] dark:hover:bg-[#5340db] dark:hover:text-white transition-colors duration-300 disabled:opacity-50"
              >
                {loading ? "Sending..." : <><Send size={14} /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-[#1d1b1a] border-t border-[#e4e2e2] dark:border-[#2a2a2a]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-16">
          <h2 className="text-[#1b1c1c] dark:text-white mb-12" style={{ fontFamily: "var(--font-playfair), serif", fontSize: "36px", fontWeight: 600 }}>
            Frequently Asked
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { q: "How long do orders take?", a: "All orders ship within 2-4 business days via our preferred couriers." },
              { q: "What's your return policy?", a: "Hassle-free 30-day returns on all full-price items. Sale items are final." },
              { q: "Do you ship internationally?", a: "Yes, we ship worldwide with complimentary shipping on all orders." },
              { q: "How can I track my order?", a: "You'll receive tracking info via email as soon as your order ships." },
            ].map((faq, i) => (
              <div key={i} className="space-y-2">
                <h4 className="text-[#1b1c1c] dark:text-white font-semibold text-sm">{faq.q}</h4>
                <p className="text-[#747878] dark:text-[#868381] text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
