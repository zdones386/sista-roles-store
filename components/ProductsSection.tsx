import ProductCard, { type Product } from "./ProductCard";

const products: Product[] = [
  {
    id: 1,
    name: "Chicken Bacon Ranch Egg Roll",
    tier: "Core",
    price6pk: "$54.99",
    price12pk: "$84.99",
    wholesale24pk: "$132.00",
    badges: ["Frozen", "Bestseller"],
    description:
      "A crowd-pleasing classic loaded with savory chicken, crispy bacon, and creamy ranch, all wrapped in a signature 2-wrap egg roll.",
    emoji: "🌯",
  },
  {
    id: 2,
    name: "Cheeseburger Egg Roll",
    tier: "Core",
    price6pk: "$54.99",
    price12pk: "$84.99",
    wholesale24pk: "$132.00",
    badges: ["Frozen", "Fan Favorite"],
    description:
      "All the flavors of a juicy cheeseburger — seasoned beef, melted cheese, and all the fixings — stuffed into a crispy egg roll.",
    emoji: "🍔",
  },
  {
    id: 3,
    name: "Steak n Cheese Egg Roll",
    tier: "Premium",
    price6pk: "$59.99",
    price12pk: "$109.99",
    wholesale24pk: "$203.00",
    badges: ["Frozen", "Halal", "Premium"],
    description:
      "Tender steak and melted cheese wrapped in a crispy shell. Elevated flavors for an elevated experience. Halal-certified.",
    emoji: "🥩",
  },
  {
    id: 4,
    name: "Veggie Hibachi Egg Roll",
    tier: "Core",
    price6pk: "$54.99",
    price12pk: "$84.99",
    wholesale24pk: "$132.00",
    badges: ["Frozen", "100% Vegan", "Gluten Friendly"],
    description:
      "A fully plant-based hibachi experience packed with fresh vegetables and bold seasonings. 100% vegan and crave-worthy.",
    emoji: "🥦",
  },
  {
    id: 5,
    name: "Lamb Chopped Egg Roll",
    tier: "Premium",
    price6pk: "$59.99",
    price12pk: "$109.99",
    wholesale24pk: "$203.00",
    badges: ["Frozen", "Halal", "Premium"],
    description:
      "Seasoned chopped lamb in a crispy egg roll shell — a bold, unique flavor you won't find anywhere else. Halal-certified.",
    emoji: "🐑",
  },
  {
    id: 6,
    name: "Stuffed Salmon Egg Roll",
    tier: "Premium",
    price6pk: "$59.99",
    price12pk: "$109.99",
    wholesale24pk: "$203.00",
    badges: ["Frozen", "Halal", "Seafood"],
    description:
      "Flaky, seasoned salmon packed into a crispy egg roll — a premium offering for seafood lovers. Halal-certified.",
    emoji: "🐟",
  },
  {
    id: 7,
    name: "Chicken Broccoli Alfredo Egg Roll",
    tier: "Core",
    price6pk: "$54.99",
    price12pk: "$84.99",
    wholesale24pk: "$132.00",
    badges: ["Frozen", "Halal", "Comfort Food"],
    description:
      "Creamy chicken broccoli alfredo wrapped in a crispy shell. Comfort food reinvented in handheld form. Halal-certified.",
    emoji: "🍝",
  },
  {
    id: 8,
    name: "Peach Cobbler Egg Roll",
    tier: "Core - Dessert",
    price6pk: "$54.99",
    price12pk: "$84.99",
    wholesale24pk: "$132.00",
    badges: ["Frozen", "Dessert", "Sweet"],
    description:
      "Southern-style peach cobbler filling wrapped in a crispy egg roll shell. The perfect sweet ending to any meal.",
    emoji: "🍑",
  },
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p
            style={{ color: "var(--brand-green)" }}
            className="text-sm font-black uppercase tracking-widest mb-2"
          >
            The Menu
          </p>
          <h2
            style={{ color: "var(--brand-dark)" }}
            className="text-4xl sm:text-5xl font-black mb-4"
          >
            Every Role. Every Flavor.
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
            8 launch varieties — 6 savory, 1 vegan, 1 dessert. All products are
            Halal-certified except Variety #1. Entree-sized 2-wrap format, the
            signature that started it all.
          </p>
        </div>

        {/* Filter legend */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { label: "Core $54.99/6pk", color: "var(--brand-dark)" },
            { label: "Premium $59.99/6pk", color: "var(--brand-green)" },
            { label: "Halal Certified", color: "#7C3AED" },
            { label: "100% Vegan", color: "#059669" },
          ].map((item) => (
            <span
              key={item.label}
              style={{ borderColor: item.color, color: item.color }}
              className="text-xs font-bold border-2 px-3 py-1 rounded-full"
            >
              {item.label}
            </span>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          ✈️ Ships frozen nationwide — Continental US. Pre-order available now
          with weekly fulfillment windows (Sun–Wed order, ship following week).
        </p>
      </div>
    </section>
  );
}
