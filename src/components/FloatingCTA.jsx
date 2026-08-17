import React, { useState } from 'react';
import { Phone, MessageCircle, Info, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/config';

export default function FloatingCTA() {
  const [toastMessage, setToastMessage] = useState(null);

  const handleCallClick = (e) => {
    e.preventDefault();
    setToastMessage(`Call Placeholder: ${RESTAURANT_INFO.phoneFormatted}. Can be connected directly to your official number!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleWhatsAppClick = (e) => {
    e.preventDefault();
    setToastMessage(`WhatsApp Placeholder: ${RESTAURANT_INFO.whatsapp}. Direct WhatsApp chat link will trigger for verified number.`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <aside aria-label="Quick Actions" className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* TOAST NOTICE FOR DEMO PLACEHOLDER */}
      {toastMessage && (
        <div className="bg-zinc-900 border border-brand-rose text-white text-xs p-3.5 rounded-2xl shadow-2xl max-w-xs animate-fadeIn relative flex items-start gap-2">
          <Info className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
          <div className="flex-1 pr-3">
            <span className="font-bold text-brand-rose block">Client Contact Demo</span>
            <span>{toastMessage}</span>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-zinc-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* FLOATING BUTTONS STACK */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        
        {/* WHATSAPP CTA */}
        <button
          onClick={handleWhatsAppClick}
          className="group relative flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl shadow-emerald-900/50 transition-all duration-300 hover:scale-110 active:scale-95 border border-emerald-400/40"
          title="Connect via WhatsApp (Placeholder)"
        >
          <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
          <span className="hidden sm:inline font-bold text-xs">WhatsApp Us</span>
          <span className="absolute right-full mr-3 hidden group-hover:block bg-zinc-900 text-white text-[11px] font-semibold py-1 px-3 rounded-lg shadow-xl whitespace-nowrap border border-white/10">
            WhatsApp Quick Chat (Demo)
          </span>
        </button>

        {/* CALL CTA */}
        <button
          onClick={handleCallClick}
          className="group relative flex items-center gap-2 bg-gradient-to-r from-brand-rose to-red-600 hover:from-red-600 hover:to-brand-rose text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-glow-red transition-all duration-300 hover:scale-110 active:scale-95 border border-white/20"
          title="Call Zero to Hero (Placeholder)"
        >
          <Phone className="w-5 h-5 fill-white text-red-600 animate-pulse" />
          <span className="hidden sm:inline font-bold text-xs">Call Restaurant</span>
          <span className="absolute right-full mr-3 hidden group-hover:block bg-zinc-900 text-white text-[11px] font-semibold py-1 px-3 rounded-lg shadow-xl whitespace-nowrap border border-white/10">
            Direct Phone Call (Demo)
          </span>
        </button>

      </div>
    </aside>
  );
}
