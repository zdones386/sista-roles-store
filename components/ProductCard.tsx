type Product = {
  id: number;
  name: string;
  tier: "Core" | "Premium" | "Core - Dessert";
  price6pk: string;
  price12pk: string;
  wholesale24pk: string;
  badges: string[];
  description: string;
  emoji: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const isPremium = product.tier === "Premium";
  const isDessert = product.tier === "Core - Dessert";

  return (
    <div
      style={{
        borderColor: isPremium ? "var(--brand-green)" : "var(--brand-dark)",
        borderWidth: isPremium ? "3px" : "2px",
        backgroundColor: isPremium
          ? "var(--brand-yellow-light)"
          : "#fff",
      }}
      className="rounded-2xl border overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Image placeholder */}
      <div
        style={{
          backgroundColor: isDessert
            ? "#FDE68A"
            : isPremium
            ? "#DCFCE7"
            : "var(--brand-yellow)",
        }}
        className="h-44 flex items-center justify-center text-7xl"
      >
        {product.emoji}
      </div>

      {/* Card content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3
            style={{ color: "var(--brand-dark)" }}
            className="font-black text-base leading-snug"
          >
            {product.name}
          </h3>
          {isPremium && (
            <span
              style={{
                backgroundColor: "var(--brand-green)",
                color: "#fff",
              }}
              className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0"
            >
              PREMIUM
            </span>
          )}
        </div>

        <p className="text-sm text-gray-600 mb-3 leading-relaxed">
          {product.description}
        </p>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.badges.map((badge) => (
            <span
              key={badge}
              style={{
                backgroundColor: "var(--brand-yellow)",
                color: "var(--brand-dark)",
              }}
              className="text-xs font-bold px-2 py-0.5 rounded-full border border-current"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-auto space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div
              style={{ backgroundColor: "var(--brand-dark)", color: "#fff" }}
              className="rounded-xl p-3 text-center"
            >
              <div className="text-lg font-black">{product.price6pk}</div>
              <div className="text-xs opacity-70 font-semibold">6-Pack DTC</div>
            </div>
            <div
              style={{
                backgroundColor: "var(--brand-green)",
                color: "#fff",
              }}
              className="rounded-xl p-3 text-center"
            >
              <div className="text-lg font-black">{product.price12pk}</div>
              <div className="text-xs opacity-80 font-semibold">12-Pack DTC</div>
            </div>
          </div>
          <div className="text-center text-xs text-gray-500 font-medium">
            Wholesale (24pk): {product.wholesale24pk}
          </div>
        </div>

        {/* CTA */}
        <button
          style={{
            backgroundColor: isPremium ? "var(--brand-green)" : "var(--brand-dark)",
            color: "#fff",
          }}
          className="mt-4 w-full py-3 rounded-full font-black text-sm uppercase tracking-wide hover:opacity-90 transition-opacity"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export type { Product };
