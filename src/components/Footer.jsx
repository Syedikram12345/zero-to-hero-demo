import React from 'react';
import { Utensils, Instagram, MapPin, Phone, Mail, Sparkles, Heart, ArrowUp } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/config';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-white/10 text-zinc-400 relative overflow-hidden pt-16 pb-12">
      
      {/* GLOW EFFECT */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-brand-rose to-transparent opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* BRAND COLUMN */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-rose flex items-center justify-center text-white shadow-glow-red">
                <Utensils className="w-5 h-5" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-black text-2xl tracking-tighter text-white uppercase">
                  ZERO TO HERO
                </span>
                <span className="font-display font-bold text-xs tracking-widest text-brand-gold uppercase">
                  RESTAURANT <span className="text-brand-rose">• PULWAMA</span>
                </span>
              </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
              {RESTAURANT_INFO.tagline} Delivering premium gourmet Kashmiri specialties, sizzlers, hand-crafted fast food, and signature hot drinks in Pulwama.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-rose/10 border border-brand-rose/30 text-brand-rose text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" /> SALES PRESENTATION DEMO CONCEPT
              </span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white text-base uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-brand-rose transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-brand-rose transition-colors">About Story</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-brand-rose transition-colors">Menu Catalog</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-brand-rose transition-colors">Instagram Gallery</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-brand-rose transition-colors">Dining Experience</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brand-rose transition-colors">Table Enquiry</a>
              </li>
            </ul>
          </div>

          {/* LOCATION & SOCIAL */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-white text-base uppercase tracking-wider">
              Location & Contact
            </h4>

            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-rose shrink-0 mt-1" />
                <span>{RESTAURANT_INFO.displayAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Phone: {RESTAURANT_INFO.phoneFormatted}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-purple-400 shrink-0" />
                <a
                  href={RESTAURANT_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-300 hover:text-white font-medium underline decoration-purple-500/50"
                >
                  {RESTAURANT_INFO.instagramHandle}
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-brand-rose text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/10 transition-colors"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT & DEMO NOTICE */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Zero to Hero Restaurant, Pulwama. Website Concept & Design.
          </p>

          <p className="flex items-center justify-center gap-1 text-zinc-400">
            Designed for <strong className="text-white font-bold">Zero to Hero Restaurant</strong> • Sales Concept Presentation
          </p>
        </div>

      </div>
    </footer>
  );
}
