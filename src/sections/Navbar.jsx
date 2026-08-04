import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Search, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenCommand, currentTheme, onToggleTheme }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#journey', label: 'Journey' },
    { href: '#workflow', label: 'Workflow' },
    { href: '#contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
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
      const offset = 80; // height of navbar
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
          ? 'glass-nav py-3' 
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Console signature */}
          <a 
            href="#hero" 
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-white hover:text-primary transition-colors animate-pulse"
          >
            <Terminal className="h-4 w-4 text-primary" />
            <span>emon.dev</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-xs font-medium tracking-wide text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle Trigger */}
            <button
              onClick={onToggleTheme}
              className="flex items-center justify-center rounded-lg border border-white/5 bg-zinc-950/60 hover:bg-zinc-900 p-2 text-zinc-400 hover:text-primary transition-all cursor-pointer"
              title="Switch Visual Accent"
              aria-label="Toggle visual theme"
            >
              <Palette className="h-3.5 w-3.5" />
            </button>

            {/* Command Trigger */}
            <button
              onClick={onOpenCommand}
              className="flex items-center gap-2 rounded-lg border border-white/5 bg-zinc-950/60 hover:bg-zinc-900 px-3 py-1.5 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer text-xs"
              title="Open Command Palette"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="rounded border border-white/15 bg-zinc-900 px-1 py-0.5 font-mono text-[9px] text-zinc-500 uppercase tracking-tight">
                Ctrl K
              </kbd>
            </button>
          </div>

          {/* Mobile hamburger & search actions */}
          <div className="flex md:hidden items-center gap-2">
            {/* Mobile Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 text-zinc-400 hover:text-primary cursor-pointer"
              aria-label="Switch Theme"
            >
              <Palette className="h-4.5 w-4.5" />
            </button>

            {/* Mobile search button */}
            <button
              onClick={onOpenCommand}
              className="p-2 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              aria-label="Open search"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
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
            className="md:hidden border-b border-white/5 bg-zinc-950/95 backdrop-blur-xl"
          >
            <div className="px-4 pt-3 pb-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm font-medium tracking-wide text-zinc-400 hover:text-white py-1.5 transition-colors border-b border-white/5"
                >
                  {link.label}
                </a>
              ))}
              {/* Mobile Quick Action Link */}
              <button
                onClick={() => { setIsMobileMenuOpen(false); onOpenCommand(); }}
                className="mt-2 w-full flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-zinc-900/60 py-2.5 text-xs text-zinc-300 font-semibold"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Command Palette</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
