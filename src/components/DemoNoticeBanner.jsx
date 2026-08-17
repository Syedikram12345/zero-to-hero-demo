import React, { useState } from 'react';
import { Info, X, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/config';

export default function DemoNoticeBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-red-950 via-zinc-900 to-amber-950 border-b border-red-800/40 text-xs sm:text-sm py-2 px-4 text-brand-cream relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="bg-brand-rose text-white text-[10px] sm:text-xs font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider flex items-center gap-1 shadow-glow-red">
            <Sparkles className="w-3 h-3" /> DEMO CONCEPT
          </span>
          <p className="text-zinc-200 hidden md:inline">
            This is a modern sales presentation website designed for <strong className="text-white font-bold">{RESTAURANT_INFO.fullName}</strong> in Pulwama.
          </p>
          <p className="text-zinc-200 md:hidden text-xs">
            Sales Demo Concept for {RESTAURANT_INFO.fullName}, Pulwama.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] text-amber-300/90 hidden lg:inline font-medium">
            💡 Sample Content - Easily replaced with official menu & contacts
          </span>
          <button
            onClick={() => setDismissed(true)}
            className="p-1 hover:bg-white/10 rounded-md transition-colors text-zinc-400 hover:text-white"
            title="Dismiss demo banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
