const proofPoints = [
  {
    icon: "💰",
    stat: "$1.7M",
    detail: "Revenue in one year — all word of mouth",
  },
  {
    icon: "📅",
    stat: "6 Years",
    detail: "In business since 2019",
  },
  {
    icon: "📈",
    stat: "100%",
    detail: "Organic growth — zero paid marketing",
  },
  {
    icon: "🌯",
    stat: "100+",
    detail: "Egg roll varieties developed",
  },
  {
    icon: "✅",
    stat: "Halal",
    detail: "Certified on all products (except bacon variety)",
  },
  {
    icon: "🤝",
    stat: "B2B",
    detail: "Partnership with Slutty Vegan / Pinky Cole",
  },
];

const taglines = [
  { text: '"Get Yo Role On"', desc: "Playful, emphasizes the ROLES concept" },
  {
    text: '"Every Role. Every Flavor. Every Story."',
    desc: "Comprehensive, connects all brand elements",
  },
  {
    text: '"Where Every Bite Has a Story."',
    desc: "Storytelling focus, warm and inviting",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p
            style={{ color: "var(--brand-green)" }}
            className="text-sm font-black uppercase tracking-widest mb-2"
          >
            Why Sista Roles
          </p>
          <h2
            style={{ color: "var(--brand-dark)" }}
            className="text-4xl sm:text-5xl font-black mb-4"
          >
            The Brand Behind
            <br />
            <span style={{ color: "var(--brand-green-dark)" }}>
              the Roll
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
            &ldquo;Sista Roles&rdquo; means everyone&apos;s role is valued — built on
            resilience, community, and the belief that great food brings people
            together.
          </p>
        </div>

        {/* Proof points */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {proofPoints.map((item) => (
            <div
              key={item.stat}
              style={{ borderColor: "#E5E7EB" }}
              className="border rounded-2xl p-5 text-center hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <div
                style={{ color: "var(--brand-green-dark)" }}
                className="text-xl font-black mb-1"
              >
                {item.stat}
              </div>
              <div className="text-xs text-gray-500 leading-snug">
                {item.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Brand promise + taglines */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div
            style={{ backgroundColor: "var(--brand-yellow)" }}
            className="rounded-2xl p-8"
          >
            <p
              style={{ color: "var(--brand-green-dark)" }}
              className="text-xs font-black uppercase tracking-widest mb-3"
            >
              Core Brand Promise
            </p>
            <p
              style={{ color: "var(--brand-dark)" }}
              className="text-xl font-bold leading-relaxed"
            >
              Bold flavors that celebrate community and resilience, proving that
              great food brings people together and every role matters.
            </p>

            <div className="mt-6 space-y-3">
              {[
                "Egg Rolls On a Stick — convenient, entree-sized, crave-worthy",
                "100+ varieties from around the world",
                "Community-driven: everyone&apos;s role has value",
              ].map((point) => (
                <div key={point} className="flex gap-3 items-start">
                  <span
                    style={{ color: "var(--brand-green)" }}
                    className="font-black text-lg leading-none mt-0.5"
                  >
                    ✓
                  </span>
                  <p
                    style={{ color: "var(--brand-dark)" }}
                    className="text-sm"
                    dangerouslySetInnerHTML={{ __html: point }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p
              style={{ color: "var(--brand-green)" }}
              className="text-xs font-black uppercase tracking-widest mb-4"
            >
              Brand Taglines
            </p>
            <div className="space-y-4">
              {taglines.map((t, i) => (
                <div
                  key={i}
                  style={{
                    borderLeftColor:
                      i === 0 ? "var(--brand-green)" : "#D1D5DB",
                  }}
                  className="border-l-4 pl-4"
                >
                  <p
                    style={{ color: "var(--brand-dark)" }}
                    className={`font-black text-base ${i === 0 ? "text-lg" : ""}`}
                  >
                    {t.text}
                  </p>
                  <p className="text-gray-500 text-sm">{t.desc}</p>
                  {i === 0 && (
                    <span
                      style={{
                        backgroundColor: "var(--brand-green)",
                        color: "#fff",
                      }}
                      className="text-xs font-bold px-2 py-0.5 rounded-full inline-block mt-1"
                    >
                      WORKSHOP FINALIST #1
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Sizing decision note */}
            <div
              style={{ borderColor: "var(--brand-green)", backgroundColor: "#F0FDF4" }}
              className="mt-8 border rounded-xl p-5"
            >
              <p
                style={{ color: "var(--brand-green-dark)" }}
                className="text-xs font-black uppercase tracking-widest mb-2"
              >
                Signature Format
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong>2-Wrap format maintained</strong> at 6oz — our
                signature large format. Entree-sized, premium, and
                unmistakable. Not your average egg roll.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
