import React from 'react';
import { Instagram, Sparkles, ExternalLink, Flame } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/config';

export default function SocialInstagram() {
  return (
    <section className="py-16 bg-gradient-to-r from-zinc-950 via-red-950/40 to-zinc-950 border-y border-white/10 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-zinc-900/80 p-8 sm:p-12 rounded-3xl border border-white/10 backdrop-blur-md shadow-2xl">
          
          <div className="space-y-4 max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/40">
              <Instagram className="w-3.5 h-3.5" />
              <span>JOIN OUR COMMUNITY</span>
            </div>
            
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Follow <span className="gradient-text-red">Zero to Hero</span> on Instagram
            </h2>
            
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              Stay updated with daily specials, behind-the-scenes grill action, customer stories, and exclusive discount announcements.
            </p>
            
            <div className="pt-1 flex items-center justify-center lg:justify-start gap-4 text-xs text-brand-gold font-mono">
              <span>Handle: {RESTAURANT_INFO.instagramHandle}</span>
              <span>•</span>
              <span>Pulwama Food Culture</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href={RESTAURANT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-purple-600 via-rose-600 to-amber-600 hover:from-amber-600 hover:to-purple-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-glow-red transition-all duration-300 hover:scale-105"
            >
              <Instagram className="w-5 h-5" />
              <span>Follow Zero to Hero</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
