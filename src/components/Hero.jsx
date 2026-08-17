import React from 'react';
import { Utensils, MapPin, ChevronDown, Sparkles, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/config';

export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const elem = document.querySelector(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-brand-dark">
      
      {/* BACKGROUND IMAGE WITH VIGNETTE OVERLAY */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=2000&q=85"
          alt="Zero to Hero Restaurant Dining"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-subtle filter brightness-75 contrast-110"
        />
        {/* Layered Gradient Grids for Cinematic Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-transparent to-brand-dark/90" />
        <div className="absolute inset-0 bg-radial-gradient opacity-30 pointer-events-none" />
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* TOP BRAND BADGE */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-rose/20 border border-brand-rose/40 text-brand-cream text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md mb-6 shadow-glow-red">
          <Sparkles className="w-4 h-4 text-brand-gold animate-spin" style={{ animationDuration: '6s' }} />
          <span>MODERN DINING IN PULWAMA</span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-rose animate-ping" />
        </div>

        {/* HERO TITLE - ZERO TO HERO */}
        <h1 className="font-display font-black tracking-tighter text-white uppercase text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none drop-shadow-2xl">
          ZERO <span className="gradient-text-red">TO HERO</span>
        </h1>

        {/* MAIN HEADLINE */}
        <p className="mt-4 font-display font-extrabold text-2xl sm:text-4xl md:text-5xl text-brand-cream tracking-tight">
          Good Food. <span className="gradient-text-gold">Great Vibes.</span>
        </p>

        {/* SUPPORTING MARKETING COPY */}
        <p className="mt-4 max-w-2xl text-base sm:text-lg md:text-xl text-zinc-300 font-normal leading-relaxed">
          {RESTAURANT_INFO.subTagline} Serving gourmet grills, signature Kashmiri specialties, sizzling fast food, and artisanal teas in the heart of Pulwama.
        </p>

        {/* RATING & HIGHLIGHT TEASER */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-zinc-300">
          <div className="flex items-center gap-1 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-white ml-1">4.9 / 5.0</span>
            <span className="text-zinc-400">(Customer Favorite)</span>
          </div>

          <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-brand-rose" />
            <span className="font-medium text-zinc-200">Pulwama, Jammu & Kashmir</span>
          </div>
        </div>

        {/* CTA BUTTONS */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href="#menu"
            onClick={(e) => handleScrollTo(e, '#menu')}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-brand-rose via-red-600 to-amber-600 hover:from-red-600 hover:to-brand-rose text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-glow-red transition-all duration-300 hover:scale-105 active:scale-95 border border-white/20"
          >
            <Utensils className="w-5 h-5" />
            <span>Explore Menu</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-zinc-900/80 hover:bg-zinc-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg border border-white/15 hover:border-brand-rose transition-all duration-300 backdrop-blur-md"
          >
            <MapPin className="w-5 h-5 text-brand-gold" />
            <span>Visit Us</span>
          </a>
        </div>

      </div>

      {/* SUBTLE SCROLL DOWN INDICATOR */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer">
        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, '#about')}
          className="flex flex-col items-center gap-1 group"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400 group-hover:text-brand-rose transition-colors">
            Scroll To Discover
          </span>
          <ChevronDown className="w-6 h-6 animate-bounce text-brand-rose" />
        </a>
      </div>
    </section>
  );
}
