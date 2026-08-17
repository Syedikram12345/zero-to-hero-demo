import React, { useState } from 'react';
import { Calendar, Clock, Users, User, Phone, MessageSquare, Send, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/config';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2 Guests',
    date: '',
    time: '19:00',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      guests: '2 Guests',
      date: '',
      time: '19:00',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-brand-dark relative overflow-hidden">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-brand-rose/10 rounded-full filter blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold text-xs sm:text-sm font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 inline-block mb-3">
            RESERVATIONS & ENQUIRIES
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            Let's Make It <span className="gradient-text-red">a Good One.</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-base sm:text-lg">
            Reserve a table, enquire about party bookings, or request special menu arrangements in Pulwama.
          </p>
        </div>

        {/* FORM CONTAINER */}
        <div className="max-w-3xl mx-auto rounded-3xl bg-brand-card border border-white/10 p-6 sm:p-10 shadow-2xl relative">
          
          {submitted ? (
            /* POLISHED SUCCESS STATE */
            <div className="py-12 text-center space-y-6 animate-fadeIn">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-2xl">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              
              <div className="space-y-2">
                <span className="bg-emerald-500/10 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                  DEMO ENQUIRY SENT SUCCESSFULLY
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                  Thank You, {formData.name || 'Guest'}!
                </h3>
                <p className="text-zinc-300 text-sm max-w-md mx-auto">
                  Your table enquiry for <strong className="text-brand-gold">{formData.guests}</strong> on <strong className="text-brand-gold">{formData.date || 'Requested Date'}</strong> has been simulated.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900 border border-white/10 text-xs text-zinc-400 max-w-md mx-auto space-y-1 text-left">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Contact Number:</span>
                  <span className="text-white font-mono">{formData.phone || 'Provided Number'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Preferred Time:</span>
                  <span className="text-white font-mono">{formData.time}</span>
                </div>
                {formData.message && (
                  <div className="flex justify-between border-t border-white/5 pt-1 mt-1">
                    <span className="text-zinc-500">Note:</span>
                    <span className="text-zinc-200">{formData.message}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 flex items-center justify-center gap-4">
                <button
                  onClick={handleReset}
                  className="px-6 py-3 rounded-xl bg-brand-rose hover:bg-red-600 text-white font-bold text-xs shadow-glow-red transition-all"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            /* INTERACTIVE FORM */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* NAME */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-brand-rose" /> Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Suhail Ahmad"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-rose transition-colors"
                  />
                </div>

                {/* PHONE */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-brand-rose" /> Phone / Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 9906X XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-rose transition-colors"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* GUESTS */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-brand-gold" /> Number of Guests
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-rose transition-colors"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests (Table)</option>
                    <option value="4 Guests">4 Guests (Family Table)</option>
                    <option value="6 Guests">6 Guests (Group)</option>
                    <option value="8+ Guests">8+ Guests (Party Request)</option>
                  </select>
                </div>

                {/* DATE */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-gold" /> Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-rose transition-colors"
                  />
                </div>

                {/* TIME */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-gold" /> Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-rose transition-colors"
                  />
                </div>

              </div>

              {/* MESSAGE */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-zinc-400" /> Special Instructions / Cravings
                </label>
                <textarea
                  rows="3"
                  placeholder="Mention any seating preference, anniversary/birthday celebration, or special food requests..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm focus:outline-none focus:border-brand-rose transition-colors"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-brand-rose via-red-600 to-amber-600 hover:from-red-600 hover:to-brand-rose text-white py-4 rounded-2xl font-extrabold text-base shadow-glow-red transition-all duration-300 hover:scale-[1.01] active:scale-95 border border-white/10 disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 animate-spin" /> Processing Enquiry...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" /> Send Table Enquiry
                    </span>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-center text-xs text-zinc-400 pt-2">
                <AlertCircle className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Frontend demonstration form — instantly confirms booking state without external database requirements.</span>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
