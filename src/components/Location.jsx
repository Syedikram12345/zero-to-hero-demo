import React from 'react';
import { MapPin, Clock, PhoneCall, Navigation, ExternalLink, ShieldAlert } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/config';

export default function Location() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-brand-dark via-zinc-950 to-brand-dark relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-rose text-xs sm:text-sm font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-rose/10 border border-brand-rose/30 inline-block mb-3">
            LOCATION & HOURS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Come Say <span className="gradient-text-red">Hello.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Located centrally in Pulwama, Jammu & Kashmir. Drop by for lunch, tea, or a late dinner.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: ADDRESS & INFO CARDS */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* LOCATION CARD */}
            <div className="p-8 rounded-3xl bg-brand-card border border-white/10 space-y-6 shadow-xl relative">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-rose/20 border border-brand-rose/40 text-brand-rose flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Restaurant Location</span>
                  <h3 className="font-display font-extrabold text-2xl text-white mt-1">
                    Pulwama, Jammu & Kashmir
                  </h3>
                  <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
                    {RESTAURANT_INFO.displayAddress}
                  </p>
                </div>
              </div>

              {/* OPENING HOURS */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  <span>Opening Hours (Demo Schedule)</span>
                </div>
                <div className="space-y-2 text-xs sm:text-sm text-zinc-300">
                  {RESTAURANT_INFO.openingHours.map((h, i) => (
                    <div key={i} className="flex justify-between items-center py-1 border-b border-white/5">
                      <span className="text-zinc-400">{h.days}</span>
                      <span className="font-semibold text-white">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ACTION BUTTON */}
              <div className="pt-4">
                <a
                  href={`https://maps.google.com/?q=Pulwama+Jammu+Kashmir`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-rose to-red-600 hover:from-red-600 hover:to-brand-rose text-white py-3.5 rounded-2xl font-bold text-sm shadow-glow-red transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* DEMO NOTICE BADGE */}
            <div className="p-5 rounded-2xl bg-amber-950/30 border border-amber-500/20 text-xs text-amber-200/80 flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
              <span>
                <strong>Verified Address Placeholder:</strong> Official street address & landmark will replace this placeholder when verified by the owner.
              </span>
            </div>

          </div>

          {/* RIGHT: MAP CONCEPT VISUALIZATION */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-white/15 bg-zinc-900 relative shadow-2xl min-h-[380px] lg:min-h-full group">
            
            {/* Interactive Map Overlay Concept */}
            <iframe
              title="Zero to Hero Restaurant Pulwama Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105994.47547146522!2d74.8384213768007!3d33.87638848777174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e1f0e4b11f32a7%3A0x6b40bd5df7ffb2a0!2sPulwama!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full min-h-[380px] filter contrast-125 saturate-50 invert-[0.9] opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* FLOATING MAP MARKER OVERLAY */}
            <div className="absolute top-6 left-6 bg-zinc-950/90 backdrop-blur-md p-4 rounded-2xl border border-white/15 shadow-2xl flex items-center gap-3 pointer-events-none">
              <div className="w-10 h-10 rounded-xl bg-brand-rose flex items-center justify-center text-white font-bold shadow-glow-red animate-bounce">
                📍
              </div>
              <div>
                <h4 className="font-display font-extrabold text-white text-sm">ZERO TO HERO RESTAURANT</h4>
                <p className="text-xs text-brand-gold">Pulwama, J&K (Concept Pin)</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
