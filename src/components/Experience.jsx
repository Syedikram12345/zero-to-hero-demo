import React from 'react';
import { Sparkles, Heart, Users, Calendar, Coffee } from 'lucide-react';
import { EXPERIENCES } from '../data/experienceData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-brand-dark relative overflow-hidden">
      
      {/* BACKGROUND DECORATIVE AMBIENCE */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-rose/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold text-xs sm:text-sm font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 inline-block mb-3">
            DINING ATMOSPHERE
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            More Than Just <span className="gradient-text-red">a Meal.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Created for life's best conversations, spontaneous hangouts, and warm gatherings in Pulwama.
          </p>
        </div>

        {/* EXPERIENCE CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="group rounded-3xl bg-brand-card border border-white/10 overflow-hidden flex flex-col sm:flex-row transition-all duration-300 hover:border-brand-rose/50 hover:shadow-2xl hover:scale-[1.01]"
            >
              {/* IMAGE SIDE */}
              <div className="sm:w-1/2 h-64 sm:h-auto relative overflow-hidden zoom-image-container shrink-0">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover zoom-image"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-brand-rose text-white text-xs font-black uppercase px-3 py-1 rounded-full shadow-lg tracking-wider">
                  {exp.badge}
                </span>
              </div>

              {/* CONTENT SIDE */}
              <div className="p-6 sm:p-8 sm:w-1/2 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                    {exp.tagline}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-white group-hover:text-brand-rose transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="text-xs font-bold text-brand-rose hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>Reserve For {exp.title}</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
