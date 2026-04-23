export default function Hero() {
  return (
    <section
      id="home"
      style={{ backgroundColor: "var(--brand-yellow)" }}
      className="relative overflow-hidden"
    >
      {/* Watermark pattern layer */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none flex flex-wrap gap-12 p-8 overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="text-2xl font-black uppercase whitespace-nowrap"
            style={{
              color: "var(--brand-green-dark)",
              transform: `rotate(-15deg)`,
            }}
          >
            {
              [
                "Get Yo Role On",
                "Egg Rolls On a Stick",
                "Every Role Matters",
                "Street Eats",
                "Believe In You",
              ][i % 5]
            }
          </span>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <div className="max-w-3xl">
          <p
            style={{ color: "var(--brand-green-dark)" }}
            className="text-sm font-black uppercase tracking-widest mb-4"
          >
            Bold Flavors. Real Community. Every Role Matters.
          </p>
          <h1
            style={{ color: "var(--brand-dark)" }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6"
          >
            Get Yo
            <br />
            <span style={{ color: "var(--brand-green-dark)" }}>Role On!</span>
          </h1>
          <p
            style={{ color: "var(--brand-dark)" }}
            className="text-lg sm:text-xl font-medium mb-8 max-w-xl leading-relaxed"
          >
            Entree-sized egg rolls on a stick — over 100 varieties from lamb
            chops to chicken alfredo to dessert. Built from $200 and two heat
            lamps. Now shipping nationwide.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              style={{
                backgroundColor: "var(--brand-green)",
                color: "#fff",
                border: "3px solid var(--brand-dark)",
              }}
              className="px-8 py-4 rounded-full font-black text-base uppercase tracking-wide hover:opacity-90 transition-opacity shadow-lg"
            >
              Shop Now
            </a>
            <a
              href="#bundles"
              style={{
                backgroundColor: "transparent",
                color: "var(--brand-dark)",
                border: "3px solid var(--brand-dark)",
              }}
              className="px-8 py-4 rounded-full font-black text-base uppercase tracking-wide hover:bg-black/5 transition-colors"
            >
              See Bundles
            </a>
          </div>

          {/* Social proof stats */}
          <div className="mt-12 flex flex-wrap gap-8">
            {[
              { stat: "$1.7M+", label: "Revenue (Word of Mouth Only)" },
              { stat: "100+", label: "Egg Roll Varieties" },
              { stat: "6 Years", label: "In Business" },
              { stat: "Halal", label: "Certified Products" },
            ].map((item) => (
              <div key={item.label}>
                <div
                  style={{ color: "var(--brand-green-dark)" }}
                  className="text-2xl font-black"
                >
                  {item.stat}
                </div>
                <div
                  style={{ color: "var(--brand-dark)" }}
                  className="text-xs font-semibold mt-0.5"
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
