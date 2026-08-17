import React from 'react';
import { Flame, Users, Sparkles, Utensils } from 'lucide-react';
import { FEATURES } from '../data/featuresData';

const iconMap = {
  Flame,
  Users,
  Sparkles,
  Utensils,
};

export default function Features() {
  return (
    <section className="py-20 lg:py-28 bg-brand-dark relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold text-xs sm:text-sm font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 inline-block mb-3">
            REASON TO VISIT
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Why <span className="gradient-text-red">Zero to Hero?</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            What sets the Zero to Hero dining experience apart in Pulwama.
          </p>
        </div>

        {/* 4 FEATURE CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((item) => {
            const IconComponent = iconMap[item.iconName] || Sparkles;
            return (
              <div
                key={item.number}
                className="group relative p-8 rounded-3xl bg-brand-card border border-white/10 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-brand-rose/50 hover:shadow-2xl hover:-translate-y-2"
              >
                {/* LARGE BACKGROUND NUMBER */}
                <span className="absolute top-4 right-6 font-display font-black text-6xl text-white/5 group-hover:text-brand-rose/10 transition-colors pointer-events-none">
                  {item.number}
                </span>

                <div className="space-y-6 relative z-10">
                  {/* ICON BADGE */}
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-brand-rose group-hover:bg-gradient-to-br group-hover:from-brand-rose group-hover:to-red-600 group-hover:text-white transition-all duration-300 shadow-lg">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <div>
                    <span className="text-xs font-bold text-brand-gold tracking-widest uppercase block mb-1">
                      {item.subtitle}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-white group-hover:text-brand-rose transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-zinc-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* BOTTOM ACCENT BAR */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-500 font-mono">
                  <span>CONCEPT 0{item.number}</span>
                  <span className="w-2 h-2 rounded-full bg-brand-rose group-hover:scale-150 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
