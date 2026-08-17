import React, { useState } from "react";
import {
  Utensils,
  Sparkles,
  Flame,
  CheckCircle,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

export default function FoodShowcase() {
  const [activeTab, setActiveTab] = useState(0);

  const showcaseItems = [
    {
      title: "Royal Dum Biryani",
      subtitle: "Slow-cooked saffron perfection",
      description:
        "Layered with hand-ground spices, fragrant long-grain basmati, tender meat cut, and caramelized onions. Prepared using traditional dum cooking.",
      image:
        "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80",
      highlight: "Signature Dish",
      stats: "Slow Cooked 4 hrs",
    },
    {
      title: "Woodfired Gourmet Pizzas",
      subtitle: "Crispy crust & melted mozzarella",
      description:
        "Baked at high heat with fresh tangy tomato reduction, artisanal cheese blends, fresh herbs, and premium toppings.",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
      highlight: "Youth Craving",
      stats: "Stone Oven Baked",
    },
    {
      title: "Kashmiri Mutton Seekh",
      subtitle: "Charcoal roasted juicy skewers",
      description:
        "Infused with authentic Kashmiri spices, mint, garlic, and slow-grilled over fiery charcoal embers for smoky perfection.",
      image:
        "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1200&q=80",
      highlight: "Smoky Grills",
      stats: "Fresh Charcoal Roast",
    },
  ];

  const current = showcaseItems[activeTab];

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-brand-dark via-zinc-950 to-brand-dark relative overflow-hidden">
      {/* BACKGROUND DECORATIVE PATTERN */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: CINEMATIC IMAGE SHOWCASE */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/15 zoom-image-container group">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-[380px] sm:h-[480px] object-cover zoom-image transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* OVERLAY BADGE */}
              <div className="absolute top-6 left-6">
                <span className="bg-brand-rose text-white text-xs font-black uppercase px-4 py-1.5 rounded-full shadow-glow-red tracking-wider flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-300 fill-amber-300" />
                  {current.highlight}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                <div>
                  <h4 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    {current.title}
                  </h4>
                  <p className="text-zinc-300 text-xs sm:text-sm">
                    {current.subtitle}
                  </p>
                </div>
                <span className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-xs font-bold text-brand-gold">
                  {current.stats}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTENT & MARKETING COPY */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-brand-rose text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-rose/10 border border-brand-rose/30 inline-block">
                CINEMATIC SHOWCASE
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
                Made for <span className="gradient-text-red">cravings.</span>
              </h2>
              <p className="text-zinc-400 text-base leading-relaxed">
                At Zero to Hero Restaurant, every plate is crafted to look
                stunning and taste extraordinary. We fuse time-honored Kashmiri
                flavors with modern fast-food favorites.
              </p>
            </div>

            {/* TAB SELECTORS */}
            <div className="space-y-3 pt-2">
              {showcaseItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`w-full p-4 rounded-2xl text-left transition-all duration-300 border flex items-center justify-between ${
                    activeTab === index
                      ? "bg-zinc-900 border-brand-rose shadow-glow-red scale-[1.02]"
                      : "bg-zinc-900/50 border-white/5 hover:bg-zinc-900 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-3 h-3 rounded-full ${activeTab === index ? "bg-brand-rose shadow-glow-red" : "bg-zinc-600"}`}
                    />
                    <div>
                      <h4
                        className={`font-display font-bold text-base ${activeTab === index ? "text-white" : "text-zinc-300"}`}
                      >
                        {item.title}
                      </h4>
                      <p className="text-xs text-zinc-500">{item.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 ${activeTab === index ? "text-brand-rose" : "text-zinc-600"}`}
                  />
                </button>
              ))}
            </div>

            {/* CTA BUTTON */}
            <div className="pt-4">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-rose to-red-600 hover:from-red-600 hover:to-brand-rose text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-glow-red transition-all hover:scale-105"
              >
                <span>Explore Our Food</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
