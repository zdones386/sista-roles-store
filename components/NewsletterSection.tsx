"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      id="contact"
      style={{ backgroundColor: "var(--brand-yellow)" }}
      className="py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: swag-shop style callout */}
          <div
            style={{ backgroundColor: "var(--brand-dark)" }}
            className="rounded-2xl p-8 text-center"
          >
            <div className="text-6xl mb-4">👕</div>
            <h3
              style={{ color: "var(--brand-yellow)" }}
              className="text-3xl font-black mb-2"
            >
              EVERYBODY
              <br />
              GET YO ROLE ON!
            </h3>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Follow us on social media and tag us in your egg roll moments.
              Community is everything.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://instagram.com/sistarolesstreeteat"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: "var(--brand-green)",
                  color: "#fff",
                  border: "3px solid var(--brand-yellow)",
                }}
                className="px-6 py-3 rounded-full font-black text-sm uppercase tracking-wide hover:opacity-90 transition-opacity"
              >
                Instagram @sistarolesstreeteat
              </a>
              <a
                href="https://facebook.com/sistaroles.cuisigne"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: "transparent",
                  color: "var(--brand-yellow)",
                  border: "2px solid var(--brand-yellow)",
                }}
                className="px-6 py-3 rounded-full font-black text-sm uppercase tracking-wide hover:bg-white/10 transition-colors"
              >
                Facebook / Sista Roles
              </a>
            </div>
          </div>

          {/* Right: newsletter */}
          <div>
            <p
              style={{ color: "var(--brand-green-dark)" }}
              className="text-sm font-black uppercase tracking-widest mb-3"
            >
              Stay in the loop
            </p>
            <h2
              style={{ color: "var(--brand-dark)" }}
              className="text-4xl sm:text-5xl font-black leading-tight mb-4"
            >
              Sign up for
              <br />updates
            </h2>
            <p
              style={{ color: "var(--brand-dark)" }}
              className="text-base mb-8 leading-relaxed"
            >
              Be the first to know about new flavors, launch dates, local
              Atlanta pop-ups, and exclusive deals. Weekly order windows open
              Sun–Wed.
            </p>

            {submitted ? (
              <div
                style={{
                  backgroundColor: "var(--brand-green)",
                  color: "#fff",
                }}
                className="rounded-2xl p-6 text-center font-black text-lg"
              >
                You&apos;re in! We&apos;ll be in touch soon. 🎉
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="email"
                    style={{ color: "var(--brand-dark)" }}
                    className="block text-sm font-bold mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    style={{ borderColor: "var(--brand-dark)" }}
                    className="w-full border-b-2 bg-transparent py-2 text-base outline-none placeholder:text-gray-500 focus:border-green-600"
                  />
                </div>
                <button
                  type="submit"
                  style={{ backgroundColor: "var(--brand-green)", color: "#fff" }}
                  className="w-full py-4 rounded-full font-black text-base uppercase tracking-wide hover:opacity-90 transition-opacity"
                >
                  Subscribe
                </button>
              </form>
            )}

            {/* Pre-order note */}
            <div
              style={{ borderColor: "var(--brand-green-dark)" }}
              className="mt-6 border rounded-xl p-4"
            >
              <p
                style={{ color: "var(--brand-green-dark)" }}
                className="text-xs font-black uppercase mb-1"
              >
                Pre-Order Model
              </p>
              <p
                style={{ color: "var(--brand-dark)" }}
                className="text-sm leading-relaxed"
              >
                Orders placed Sun–Wed ship the following week. Frozen,
                insulated packaging with dry ice. Continental US delivery.
                Production launch: May 1, 2026.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
