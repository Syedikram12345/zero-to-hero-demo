import React from 'react';
import { Utensils, HeartHandshake, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Utensils,
      title: "Great Food",
      description: "Gourmet recipes made with authentic Kashmiri spices, fresh local ingredients, and passion in every bite.",
      color: "text-brand-rose",
      bgColor: "bg-brand-rose/10",
      borderColor: "border-brand-rose/30",
    },
    {
      icon: Sparkles,
      title: "Good Vibes",
      description: "A trendy, comfortable space crafted for youth hangouts, family dinners, and celebratory moments.",
      color: "text-brand-gold",
      bgColor: "bg-brand-gold/10",
      borderColor: "border-brand-gold/30",
    },
    {
      icon: HeartHandshake,
      title: "Memorable Moments",
      description: "Warm Kashmiri hospitality that turns everyday lunches and weekend dinners into lasting memories.",
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-gradient-to-b from-brand-dark via-zinc-950 to-brand-dark relative overflow-hidden">
      
      {/* BACKGROUND DECORATIVE GLOW */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-rose/10 rounded-full filter blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-rose text-xs sm:text-sm font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-rose/10 border border-brand-rose/30 inline-block mb-3">
            OUR STORY & IDENTITY
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            From Zero to <span className="gradient-text-red">Hero.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">
            Good food brings people together. <strong className="text-zinc-200">Zero to Hero Restaurant</strong> in Pulwama is created to be the ultimate destination to enjoy extraordinary food, warm company, and electric atmosphere.
          </p>
        </div>

        {/* MAIN SPLIT CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: IMAGE COMPOSITION */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 zoom-image-container group">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                alt="Zero to Hero Restaurant Ambiance"
                className="w-full h-[400px] sm:h-[500px] object-cover zoom-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              
              {/* FLOATING OVERLAY CARD */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-white/15">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-rose/20 flex items-center justify-center border border-brand-rose/40 text-brand-rose">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-lg">Pulwama's Dining Destination</h4>
                    <p className="text-zinc-300 text-xs sm:text-sm">Modern aesthetics combined with authentic Kashmiri warmth.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* DECORATIVE CORNER BADGE */}
            <div className="absolute -top-6 -left-6 hidden sm:flex items-center justify-center w-24 h-24 rounded-2xl bg-brand-dark border border-brand-gold/40 shadow-glow-gold rotate-6">
              <div className="text-center">
                <span className="block font-display font-black text-xl text-brand-gold">100%</span>
                <span className="block text-[10px] font-bold text-zinc-300 uppercase tracking-tighter">Fresh Taste</span>
              </div>
            </div>
          </div>

          {/* RIGHT: STORY & HIGHLIGHT CARDS */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                More than a meal — an unforgettable food experience.
              </h3>
              <p className="text-zinc-300 text-base leading-relaxed">
                Whether you're stopping by for a quick lunch, catching up with friends over hot Zafrani Kahwa, or celebrating a family milestone, Zero to Hero delivers a culinary standard that elevates Pulwama's dining landscape.
              </p>
            </div>

            {/* THREE VISUAL HIGHLIGHTS */}
            <div className="space-y-4 pt-2">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl bg-brand-card border ${item.borderColor} flex items-start gap-4 transition-all duration-300 hover:scale-[1.02] hover:bg-zinc-900`}
                >
                  <div className={`p-3 rounded-xl ${item.bgColor} ${item.color} shrink-0`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-lg flex items-center gap-2">
                      <span>{item.title}</span>
                      <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                    </h4>
                    <p className="mt-1 text-zinc-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CONCEPT DEMO DISCLAIMER NOTE */}
            <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/20 text-xs text-amber-200/80 flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
              <span>
                <strong>Sales Presentation Concept:</strong> Storytelling copy above is sample marketing text for demonstration. Restaurant owner's official story & history can be inserted here.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
