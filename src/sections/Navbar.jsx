import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Search, Palette, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onOpenCommand, currentTheme, onToggleTheme, onOpenResume }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { href: '#about', label: 'About', id: 'about' },
    { href: '#skills', label: 'Skills', id: 'skills' },
    { href: '#projects', label: 'Projects', id: 'projects' },
    { href: '#github-stats', label: 'Metrics', id: 'github-stats' },
    { href: '#experience', label: 'Experience', id: 'experience' },
    { href: '#education', label: 'Education', id: 'education' },
    { href: '#certifications', label: 'Certs', id: 'certifications' },
    { href: '#achievements', label: 'Honors', id: 'achievements' },
    { href: '#learning', label: 'Learning', id: 'learning' },
    { href: '#resume', label: 'Resume', id: 'resume' },
    { href: '#contact', label: 'Contact', id: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section intersection detection for active state
      const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean);
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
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
          ? 'glass-nav py-3' 
          : 'bg-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo / Brand signature */}
          <a 
            href="#hero" 
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight text-white hover:text-primary transition-colors shrink-0"
          >
            <Terminal className="h-4 w-4 text-primary" />
            <span>emon.dev</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`font-sans text-xs font-medium tracking-wide transition-colors relative py-1 ${
                    isActive ? 'text-primary font-semibold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Interactive Resume Modal Button */}
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 px-3 py-1.5 text-xs font-semibold text-primary transition-all cursor-pointer"
              title="View Interactive Resume"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </button>

            {/* Theme Toggle Trigger */}
            <button
              onClick={onToggleTheme}
              className="flex items-center justify-center rounded-lg border border-white/10 bg-zinc-950/80 hover:bg-zinc-900 p-2 text-zinc-400 hover:text-primary transition-all cursor-pointer"
              title="Switch Visual Theme (Default vs Cyber Emerald)"
              aria-label="Toggle visual theme"
            >
              <Palette className="h-3.5 w-3.5" />
            </button>

            {/* Command Trigger */}
            <button
              onClick={onOpenCommand}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/80 hover:bg-zinc-900 px-3 py-1.5 text-zinc-400 hover:text-zinc-100 transition-all cursor-pointer text-xs"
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
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenResume}
              className="p-2 text-primary hover:text-white cursor-pointer"
              aria-label="View Resume"
            >
              <FileText className="h-4 w-4" />
            </button>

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
            className="lg:hidden border-b border-white/10 bg-zinc-950/95 backdrop-blur-xl"
          >
            <div className="px-4 pt-3 pb-6 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-xs font-medium tracking-wide text-zinc-300 hover:text-white py-1.5 transition-colors border-b border-white/5"
                >
                  {link.label}
                </a>
              ))}
              
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => { setIsMobileMenuOpen(false); onOpenResume(); }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary/10 py-2 text-xs text-primary font-semibold"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </button>

                <button
                  onClick={() => { setIsMobileMenuOpen(false); onOpenCommand(); }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-zinc-900 py-2 text-xs text-zinc-300 font-semibold"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
