export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: "var(--brand-charcoal)" }}
      className="py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex flex-col mb-3">
              <span
                style={{ color: "var(--brand-yellow)" }}
                className="font-black text-2xl"
              >
                Sista Roles
              </span>
              <span
                style={{ color: "var(--brand-green)" }}
                className="text-sm font-bold uppercase tracking-widest"
              >
                Street Eats
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Bold flavors that celebrate community and resilience. Every role
              matters. 100+ egg roll varieties on a stick.
            </p>
            <p
              style={{ color: "var(--brand-yellow)" }}
              className="font-black text-xl mt-4"
            >
              &ldquo;Get Yo Role On!&rdquo;
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p
              style={{ color: "var(--brand-green)" }}
              className="text-xs font-black uppercase tracking-widest mb-4"
            >
              Quick Links
            </p>
            <ul className="space-y-2">
              {[
                { label: "Shop All", href: "#products" },
                { label: "Bundles", href: "#bundles" },
                { label: "Our Story", href: "#story" },
                { label: "Wholesale", href: "#contact" },
                { label: "B2B Partners", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{ color: "var(--brand-green)" }}
              className="text-xs font-black uppercase tracking-widest mb-4"
            >
              Contact
            </p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="tel:3139147874" className="hover:text-white transition-colors">
                  (313) 914-7874
                </a>
              </li>
              <li>Atlanta, GA</li>
              <li>
                <a
                  href="https://instagram.com/sistarolesstreeteat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  @sistarolesstreeteat
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com/sistaroles.cuisigne"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Facebook / Sista Roles
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{ borderColor: "#4B5563" }}
          className="border-t pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-gray-500 text-xs">
            © 2026 Sista Roles Street Eats. Founded by Portia & CJ Jackson.
            All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <span>Halal Certified</span>
            <span>·</span>
            <span>Ships Nationwide</span>
            <span>·</span>
            <span>100% Organic Growth</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
