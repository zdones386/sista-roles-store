"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top announcement bar */}
      <div
        style={{ backgroundColor: "var(--brand-dark)" }}
        className="text-center py-2 px-4 text-sm font-semibold"
      >
        <span style={{ color: "var(--brand-yellow)" }}>Order Online Now</span>
        <span className="text-white mx-3">|</span>
        <a
          href="tel:3139147874"
          style={{ color: "var(--brand-yellow)" }}
          className="hover:underline"
        >
          (313) 914-7874
        </a>
      </div>

      {/* Main navbar */}
      <nav
        style={{ backgroundColor: "var(--brand-charcoal)" }}
        className="sticky top-0 z-50 shadow-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="#home" className="flex items-center gap-2">
              <div className="flex flex-col leading-tight">
                <span
                  style={{ color: "var(--brand-yellow)" }}
                  className="font-black text-xl tracking-tight"
                >
                  Sista Roles
                </span>
                <span
                  style={{ color: "var(--brand-green)" }}
                  className="text-xs font-bold uppercase tracking-widest"
                >
                  Street Eats
                </span>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { label: "About", href: "#about" },
                { label: "Menu", href: "#products" },
                { label: "Bundles", href: "#bundles" },
                { label: "Our Story", href: "#story" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{ color: "var(--brand-yellow)" }}
                  className="font-bold text-sm hover:opacity-80 transition-opacity"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#products"
                style={{
                  backgroundColor: "var(--brand-green)",
                  color: "#fff",
                }}
                className="px-5 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Order Now
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <span
                style={{ backgroundColor: "var(--brand-yellow)" }}
                className="block w-6 h-0.5"
              />
              <span
                style={{ backgroundColor: "var(--brand-yellow)" }}
                className="block w-6 h-0.5"
              />
              <span
                style={{ backgroundColor: "var(--brand-yellow)" }}
                className="block w-6 h-0.5"
              />
            </button>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-3">
              {[
                { label: "About", href: "#about" },
                { label: "Menu", href: "#products" },
                { label: "Bundles", href: "#bundles" },
                { label: "Our Story", href: "#story" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{ color: "var(--brand-yellow)" }}
                  className="font-bold text-base py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#products"
                style={{ backgroundColor: "var(--brand-green)", color: "#fff" }}
                className="px-5 py-2 rounded-full font-bold text-sm text-center w-fit"
                onClick={() => setMenuOpen(false)}
              >
                Order Now
              </a>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
