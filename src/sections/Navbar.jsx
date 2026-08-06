import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Search, Palette, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenCommand, currentTheme, onToggleTheme }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#ai-showcase', label: 'AI Agents', badge: 'AI' },
    { href: '#experience', label: 'Experience' },
    { href: '#education', label: 'Education' },
    { href: '#certifications', label: 'Certs' },
    { href: '#achievements', label: 'Awards' },
    { href: '#learning', label: 'Learning' },
    { href: '#contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section highlight calculation
      const sections = navLinks.map(link => link.href.replace('#', ''));
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'glass-nav py-2.5 shadow-xl shadow-black/20' 
          : 'bg-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand signature */}
          <a 
            href="#hero" 
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-white hover:text-primary transition-colors group"
          >
            <div className="h-7 w-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
              <Bot className="h-4 w-4" />
            </div>
            <span className="font-bold">emon<span className="text-primary">.ai</span></span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative font-sans text-xs font-medium px-2.5 py-1.5 rounded-md transition-all flex items-center gap-1 ${
                    isActive 
                      ? 'text-white bg-white/10 font-semibold' 
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="font-mono text-[9px] px-1 py-0.2 rounded bg-primary/20 text-primary border border-primary/30">
                      {link.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Theme Toggle Trigger */}
            <button
              onClick={onToggleTheme}
              className="flex items-center justify-center rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 p-2 text-zinc-400 hover:text-primary transition-all cursor-pointer"
              title="Switch Visual Accent (Default Dark vs Cyber Emerald)"
              aria-label="Toggle visual theme"
            >
              <Palette className="h-4 w-4" />
            </button>

            {/* Command Trigger */}
            <button
              onClick={onOpenCommand}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 px-3 py-1.5 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer text-xs"
              title="Open Command Palette (Ctrl + K)"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="rounded border border-white/15 bg-zinc-900 px-1 py-0.5 font-mono text-[9px] text-zinc-500 uppercase tracking-tight">
                Ctrl K
              </kbd>
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="p-2 text-zinc-400 hover:text-primary cursor-pointer"
              aria-label="Switch Theme"
            >
              <Palette className="h-4 w-4" />
            </button>

            <button
              onClick={onOpenCommand}
              className="p-2 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              aria-label="Open search"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-b border-white/10 bg-zinc-950/95 backdrop-blur-xl"
          >
            <div className="px-4 pt-3 pb-6 flex flex-col gap-2 max-h-[80vh] overflow-y-auto">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm font-medium text-zinc-300 hover:text-white py-2 px-3 rounded-lg hover:bg-white/5 flex items-center justify-between border-b border-white/5"
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">
                      {link.badge}
                    </span>
                  )}
                </a>
              ))}
              <button
                onClick={() => { setIsMobileMenuOpen(false); onOpenCommand(); }}
                className="mt-3 w-full flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-zinc-900/80 py-2.5 text-xs text-zinc-300 font-semibold"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Command Search (Ctrl + K)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
