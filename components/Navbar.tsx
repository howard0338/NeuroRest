import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md border-b border-silver-200 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="h-10 w-auto flex items-center justify-center">
            <img 
              src="https://i.postimg.cc/3wHNPDSm/tu-pian1.jpg" 
              alt="NeuroRest Logo" 
              className="h-full w-auto object-contain"
            />
          </div>
          <span className="text-xl font-bold tracking-wider text-silver-900 uppercase">NeuroRest</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#technology" className="text-sm text-silver-600 hover:text-silver-900 transition-colors">Technology</a>
          <a href="#science" className="text-sm text-silver-600 hover:text-silver-900 transition-colors">Science</a>
          <a href="#team" className="text-sm text-silver-600 hover:text-silver-900 transition-colors">Team</a>
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Button variant="primary" className="!py-2 !px-5 text-xs">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-silver-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-silver-200 p-6 md:hidden shadow-xl animate-fade-in-down">
          <div className="flex flex-col gap-4">
            <a href="#technology" className="text-silver-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Technology</a>
            <a href="#science" className="text-silver-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Science</a>
            <a href="#team" className="text-silver-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Team</a>
            <Button fullWidth onClick={() => setIsMobileMenuOpen(false)}>Get Started</Button>
          </div>
        </div>
      )}
    </nav>
  );
};