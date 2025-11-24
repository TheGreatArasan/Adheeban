import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import Store from './components/Store';
import { 
  Hero, 
  ServicesSection, 
  PortfolioSection, 
  FounderAndFooter 
} from './components/Sections';
import LoyaltyProgram from './components/LoyaltyProgram';
import AIChatbot from './components/AIChatbot';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Store', href: '#store' },
    { name: 'Services', href: '#services' },
    { name: 'Rewards', href: '#loyalty' },
    { name: 'Projects', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl ${scrolled ? 'bg-ait-blue text-white' : 'bg-white text-ait-dark'}`}>
              A
            </div>
            <span className={`font-bold text-lg tracking-tight ${scrolled ? 'text-ait-dark' : 'text-white'}`}>
              ADHEEBAN<span className="text-ait-blue font-light">TECH</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium hover:text-ait-blue transition-colors ${scrolled ? 'text-slate-600' : 'text-slate-300'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#store" 
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                scrolled 
                  ? 'bg-ait-dark text-white hover:bg-slate-800' 
                  : 'bg-white text-ait-dark hover:bg-slate-100'
              }`}
            >
              <ShoppingBag size={16} />
              Shop Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-ait-blue"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} className={scrolled ? 'text-ait-dark' : 'text-white'} /> : <Menu size={28} className={scrolled ? 'text-ait-dark' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-6 py-3 text-slate-700 hover:bg-slate-50 hover:text-ait-blue font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content Sections */}
      <main>
        <Hero />
        <Store />
        <ServicesSection />
        <LoyaltyProgram />
        <PortfolioSection />
        <FounderAndFooter />
      </main>

      {/* AI Chatbot Overlay */}
      <AIChatbot />
    </div>
  );
};

export default App;