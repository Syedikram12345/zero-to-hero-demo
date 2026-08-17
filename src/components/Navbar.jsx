import React, { useState, useEffect } from 'react';
import { Menu, X, Utensils, PhoneCall, Sparkles, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/config';

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-2xl shadow-black/80 border-b border-white/10'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-rose via-red-600 to-amber-500 p-0.5 flex items-center justify-center shadow-glow-red transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-brand-dark rounded-[10px] flex items-center justify-center">
                <Utensils className="w-5 h-5 text-brand-rose group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>

            <div className="flex flex-col leading-none">
              <span className="font-display font-black text-xl sm:text-2xl tracking-tighter text-white uppercase group-hover:text-brand-rose transition-colors">
                ZERO
              </span>
              <span className="font-display font-extrabold text-xs sm:text-sm tracking-widest text-brand-gold uppercase -mt-0.5">
                TO HERO <span className="text-brand-rose">.</span>
              </span>
            </div>
          </a>

          {/* DESKTOP NAV LINKS */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 glass-panel-light px-4 py-1.5 rounded-full border border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeSection === link.href.substring(1)
                    ? 'bg-brand-rose text-white shadow-glow-red font-semibold'
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* RIGHT CTA BUTTON & MOBILE TRIGGER */}
          <div className="flex items-center gap-3">
            <a
              href="#menu"
              onClick={(e) => handleNavClick(e, '#menu')}
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-brand-rose to-red-600 hover:from-red-600 hover:to-brand-rose text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-glow-red transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span>View Menu</span>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-zinc-900/90 text-white border border-white/10 hover:border-brand-rose transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-brand-rose" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-white/10 mt-3 px-4 pt-4 pb-6 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-3 rounded-xl text-base font-semibold transition-all flex items-center justify-between ${
                  activeSection === link.href.substring(1)
                    ? 'bg-brand-rose text-white shadow-glow-red'
                    : 'text-zinc-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                <span className="text-xs text-zinc-500">→</span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 space-y-2">
            <a
              href="#menu"
              onClick={(e) => handleNavClick(e, '#menu')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-rose to-red-600 text-white py-3 rounded-xl font-bold text-center shadow-glow-red"
            >
              <Utensils className="w-4 h-4" />
              <span>Explore Full Menu</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full flex items-center justify-center gap-2 bg-zinc-800/80 text-zinc-200 py-2.5 rounded-xl font-medium text-sm text-center border border-white/10"
            >
              <MapPin className="w-4 h-4 text-brand-gold" />
              <span>Pulwama, J&K (Location & Enquiry)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
