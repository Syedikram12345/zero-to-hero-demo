import React, { useState, useEffect } from 'react';
import DemoNoticeBanner from './components/DemoNoticeBanner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import FoodShowcase from './components/FoodShowcase';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Experience from './components/Experience';
import Location from './components/Location';
import Reservation from './components/Reservation';
import SocialInstagram from './components/SocialInstagram';
import FloatingCTA from './components/FloatingCTA';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'menu', 'gallery', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark text-brand-cream selection:bg-brand-rose selection:text-white font-body">
      {/* Top Sales Demo Notice Banner */}
      <DemoNoticeBanner />

      {/* Sticky Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Menu />
        <FoodShowcase />
        <Features />
        <Gallery />
        <Experience />
        <Location />
        <Reservation />
        <SocialInstagram />
      </main>

      {/* Floating Action Buttons for WhatsApp & Calls */}
      <FloatingCTA />

      {/* Premium Dark Footer */}
      <Footer />
    </div>
  );
}
