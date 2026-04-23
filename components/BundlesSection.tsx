const bundles = [
  {
    name: "The Try Me Pack",
    subtitle: "Sample the variety, discover your favorites.",
    contents: "1 of each core roll = 8pk total",
    price: "$74.99",
    savings: "$5 off individual",
    targetCustomer: "First-time buyers & gift-givers",
    tag: "GATEWAY BUNDLE",
    tagColor: "var(--brand-green)",
    highlighted: false,
    emoji: "🎁",
    items: [
      "Chicken Bacon Ranch",
      "Cheeseburger",
      "Veggie Hibachi",
      "Chicken Broccoli Alfredo",
      "Peach Cobbler",
      "+ 3 more core rolls",
    ],
  },
  {
    name: "The Role Squad",
    subtitle: "Mix and match for everyone.",
    contents: "2 of each of 4 core rolls = 8pk",
    price: "$69.99",
    savings: "$10 off individual",
    targetCustomer: "Families & regular customers",
    tag: "BEST VALUE",
    tagColor: "var(--brand-dark)",
    highlighted: true,
    emoji: "👨‍👩‍👧‍👦",
    items: [
      "2× Chicken Bacon Ranch",
      "2× Cheeseburger",
      "2× Veggie Hibachi",
      "2× Chicken Broccoli Alfredo",
    ],
  },
  {
    name: "The Boss Pack",
    subtitle: "Elevated selection.",
    contents: "2 of each premium roll = 6pk (includes desserts)",
    price: "$64.99",
    savings: "Premium pricing",
    targetCustomer: "Premium buyers & special occasions",
    tag: "PREMIUM",
    tagColor: "#7C3AED",
    highlighted: false,
    emoji: "👑",
    items: [
      "2× Steak n Cheese",
      "2× Lamb Chopped",
      "2× Stuffed Salmon",
    ],
  },
];

export default function BundlesSection() {
  return (
    <section
      id="bundles"
      style={{ backgroundColor: "var(--brand-yellow-light)" }}
      className="py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p
            style={{ color: "var(--brand-green)" }}
            className="text-sm font-black uppercase tracking-widest mb-2"
          >
            Bundle Up & Save
          </p>
          <h2
            style={{ color: "var(--brand-dark)" }}
            className="text-4xl sm:text-5xl font-black mb-4"
          >
            Pick Your Pack
          </h2>
          <p className="text-gray-700 max-w-xl mx-auto text-base leading-relaxed">
            Three bundles designed to drive trial and bring everyone to the
            table. Perfect for first-timers and regulars alike.
          </p>
        </div>

        {/* Bundles grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bundles.map((bundle) => (
            <div
              key={bundle.name}
              style={{
                borderColor: bundle.highlighted
                  ? "var(--brand-dark)"
                  : "#D1D5DB",
                borderWidth: bundle.highlighted ? "3px" : "2px",
                backgroundColor: bundle.highlighted
                  ? "var(--brand-dark)"
                  : "#fff",
              }}
              className="rounded-2xl border overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-shadow"
            >
              {/* Tag */}
              <div
                style={{ backgroundColor: bundle.tagColor }}
                className="text-white text-xs font-black uppercase tracking-widest text-center py-2"
              >
                {bundle.tag}
              </div>

              <div className="p-7 flex flex-col flex-1">
                {/* Emoji + name */}
                <div className="text-5xl mb-4">{bundle.emoji}</div>
                <h3
                  style={{
                    color: bundle.highlighted ? "var(--brand-yellow)" : "var(--brand-dark)",
                  }}
                  className="text-2xl font-black mb-1"
                >
                  {bundle.name}
                </h3>
                <p
                  style={{
                    color: bundle.highlighted ? "#D1D5DB" : "var(--brand-green-dark)",
                  }}
                  className="text-sm font-semibold italic mb-4"
                >
                  &ldquo;{bundle.subtitle}&rdquo;
                </p>

                {/* Items */}
                <ul className="space-y-1.5 mb-6 flex-1">
                  {bundle.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        color: bundle.highlighted ? "#E5E7EB" : "#374151",
                      }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span
                        style={{ color: "var(--brand-green)" }}
                        className="font-black"
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Contents note */}
                <p
                  style={{
                    color: bundle.highlighted ? "#9CA3AF" : "#6B7280",
                  }}
                  className="text-xs mb-4"
                >
                  {bundle.contents}
                </p>

                {/* Price */}
                <div className="mb-4">
                  <div
                    style={{
                      color: bundle.highlighted
                        ? "var(--brand-yellow)"
                        : "var(--brand-green-dark)",
                    }}
                    className="text-4xl font-black"
                  >
                    {bundle.price}
                  </div>
                  <div
                    style={{
                      color: bundle.highlighted ? "#9CA3AF" : "#6B7280",
                    }}
                    className="text-xs font-semibold mt-0.5"
                  >
                    {bundle.savings} · {bundle.targetCustomer}
                  </div>
                </div>

                {/* CTA */}
                <button
                  style={{
                    backgroundColor: bundle.highlighted
                      ? "var(--brand-green)"
                      : "var(--brand-dark)",
                    color: "#fff",
                  }}
                  className="w-full py-3.5 rounded-full font-black text-sm uppercase tracking-wide hover:opacity-90 transition-opacity"
                >
                  Add Bundle to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
