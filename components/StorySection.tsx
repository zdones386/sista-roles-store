const timeline = [
  { year: "2019", event: "Started with $200 and two heat lamps at a table" },
  { year: "2020–21", event: "Grew from table → tent → trailer" },
  { year: "2022–23", event: "Launched restaurant & $1.7M revenue, word-of-mouth only" },
  { year: "2024", event: "Partnership with Pinky Cole (Slutty Vegan confirmed)" },
  { year: "2026", event: "Scaling to Atlanta with DTC launch & 100+ varieties" },
];

export default function StorySection() {
  return (
    <section
      id="story"
      style={{ backgroundColor: "var(--brand-dark)" }}
      className="py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: story text */}
          <div>
            <p
              style={{ color: "var(--brand-green)" }}
              className="text-sm font-black uppercase tracking-widest mb-4"
            >
              Our Story
            </p>
            <h2
              style={{ color: "var(--brand-yellow)" }}
              className="text-4xl sm:text-5xl font-black leading-tight mb-6"
            >
              From $200 &amp;
              <br />Two Heat Lamps
              <br />
              <span style={{ color: "var(--brand-green)" }}>
                to $4M+ Revenue
              </span>
            </h2>
            <blockquote
              style={{ borderLeftColor: "var(--brand-green)" }}
              className="border-l-4 pl-5 mb-8"
            >
              <p className="text-white text-lg leading-relaxed italic">
                &ldquo;Sista Roles started in 2019 with $200 and two heat lamps. Six
                years later, we&apos;ve built a brand serving 100+ varieties of
                entree-sized egg rolls on a stick, from lamb chops to chicken
                alfredo to dessert. We&apos;ve generated over $4 million through
                word-of-mouth alone, and now we&apos;re scaling from Michigan to
                Atlanta with a mission to prove that great food brings
                communities together and every role matters.&rdquo;
              </p>
              <footer
                style={{ color: "var(--brand-yellow)" }}
                className="mt-3 font-black text-sm"
              >
                — Portia &amp; CJ Jackson, Founders
              </footer>
            </blockquote>

            {/* Key differentiators */}
            <div className="space-y-3">
              {[
                {
                  icon: "🌯",
                  text: "Egg Rolls On a Stick — entree-sized, handheld, crave-worthy",
                },
                {
                  icon: "🌍",
                  text: "100+ varieties from around the world",
                },
                {
                  icon: "🤝",
                  text: "Community-driven mission: every role has value",
                },
                {
                  icon: "📈",
                  text: "100% organic growth — zero paid marketing",
                },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <span className="text-2xl shrink-0">{item.icon}</span>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: timeline */}
          <div>
            <p
              style={{ color: "var(--brand-green)" }}
              className="text-sm font-black uppercase tracking-widest mb-6"
            >
              The Journey
            </p>
            <div className="relative pl-8 border-l-2 border-gray-600 space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className="relative">
                  <div
                    style={{ backgroundColor: "var(--brand-green)" }}
                    className="absolute -left-[2.35rem] w-4 h-4 rounded-full border-4 border-gray-800"
                  />
                  <div
                    style={{ color: "var(--brand-yellow)" }}
                    className="text-sm font-black mb-1"
                  >
                    {item.year}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item.event}
                  </p>
                </div>
              ))}
            </div>

            {/* Expansion roadmap */}
            <div
              style={{ borderColor: "var(--brand-green)" }}
              className="mt-10 border rounded-xl p-5"
            >
              <p
                style={{ color: "var(--brand-green)" }}
                className="text-xs font-black uppercase tracking-widest mb-3"
              >
                Expansion Roadmap
              </p>
              <div className="space-y-2 text-sm">
                {[
                  { q: "Q2 2026", desc: "Launch with core 8 varieties" },
                  { q: "Q3 2026", desc: "Add 4 new varieties" },
                  { q: "Q4 2026", desc: "4 seasonal/holiday flavors" },
                  { q: "Q1 2027", desc: "4 more based on customer feedback" },
                ].map((item) => (
                  <div key={item.q} className="flex gap-3">
                    <span
                      style={{ color: "var(--brand-yellow)" }}
                      className="font-black w-16 shrink-0"
                    >
                      {item.q}
                    </span>
                    <span className="text-gray-300">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
