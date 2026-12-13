import React, { useEffect, useState } from 'react';
import { FiMenu, FiX, FiZap } from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const links = [
  ['home', 'होम'],
  ['services', 'मरम्मत की प्रक्रिया'],
  ['products', 'उपकरण'],
  ['about', 'दुकान के बारे में'],
  ['contact', 'संपर्क']
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const current = links.find(([id]) => {
        const element = document.getElementById(id);
        if (!element) return false;
        const bounds = element.getBoundingClientRect();
        return bounds.top <= 120 && bounds.bottom >= 120;
      });
      if (current) setActiveSection(current[0]);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-lg backdrop-blur-md' : 'bg-slate-950/30'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className={`flex items-center gap-2 text-lg font-bold ${
              scrolled ? 'text-slate-900' : 'text-white'
            }`}
            aria-label="Vishwakarma Electric — होम"
          >
            <SafeIcon icon={FiZap} className="text-2xl text-blue-500" />
            Vishwakarma Electric
          </button>
          <div className="hidden items-center gap-7 md:flex">
            {links.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className={`text-sm font-semibold transition ${
                  activeSection === id
                    ? 'text-blue-600'
                    : scrolled
                      ? 'text-slate-600 hover:text-blue-600'
                      : 'text-white/90 hover:text-blue-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className={`rounded-xl p-2 md:hidden ${scrolled ? 'text-slate-800' : 'text-white'}`}
            aria-label={isOpen ? 'मेन्यू बंद करें' : 'मेन्यू खोलें'}
            aria-expanded={isOpen}
          >
            <SafeIcon icon={isOpen ? FiX : FiMenu} className="text-2xl" />
          </button>
        </div>
        {isOpen && (
          <div className="mb-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl md:hidden">
            {links.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="block w-full rounded-xl px-4 py-3 text-left font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
