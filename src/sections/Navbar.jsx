import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Search, Sun, Moon, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects', id: 'projects' },
  { href: '#skills', label: 'Skills', id: 'skills' },
  { href: '#about', label: 'Background', id: 'about' },
  { href: '#github-stats', label: 'GitHub', id: 'github-stats' },
  { href: '#resume', label: 'Resume', id: 'resume' },
  { href: '#contact', label: 'Contact', id: 'contact' }
];

export default function Navbar({ onOpenCommand, currentTheme, onToggleTheme, onOpenResume }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const scrollPosition = window.scrollY + 120;

      if (window.scrollY < 180) {
        setActiveSection('hero');
        return;
      }

      const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const isLight = currentTheme === 'light';

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled ? 'glass-nav py-3' : 'bg-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight text-text-main hover:text-primary transition-colors shrink-0 min-h-[44px]"
          >
            <Terminal className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>emon.dev</span>
          </a>

          {/* Desktop Navigation (6 clean anchors, fits 1024px+ without overflow) */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative py-2 font-sans text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive ? 'text-primary font-semibold' : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      className="absolute bottom-0.5 left-0 right-0 h-[2px] bg-primary rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface hover:border-primary px-3.5 py-2 text-xs font-semibold text-text-main transition-colors min-h-[40px]"
            >
              <FileText className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>CV</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center justify-center rounded-lg border border-border-strong bg-surface hover:border-primary px-3 py-2 text-text-secondary hover:text-primary transition-colors min-h-[40px] min-w-[40px]"
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Switch to Dark Precision Mode' : 'Switch to Light Editorial Mode'}
            >
              {isLight ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              className="flex items-center gap-2 rounded-lg border border-border-strong bg-surface hover:border-primary px-3 py-2 text-xs text-text-secondary hover:text-text-main transition-colors min-h-[40px]"
              aria-label="Open quick command search"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search</span>
              <kbd className="rounded border border-border-subtle bg-subtle px-1.5 py-0.5 font-mono text-[11px] text-text-muted">
                Ctrl K
              </kbd>
            </button>
          </div>

          {/* Mobile Controls (44px+ tap targets per R-03) */}
          <div className="flex lg:hidden items-center gap-1">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-text-secondary hover:text-primary"
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {isLight ? <Moon className="h-5 w-5" aria-hidden="true" /> : <Sun className="h-5 w-5" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-text-secondary hover:text-text-main"
              aria-label="Open search"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-text-main hover:text-primary"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-b border-border-subtle bg-surface"
          >
            <nav aria-label="Mobile navigation" className="px-4 pt-2 pb-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm font-medium text-text-secondary hover:text-primary py-3 px-2 border-b border-border-subtle transition-colors min-h-[44px] flex items-center"
                >
                  {link.label}
                </a>
              ))}

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-fg py-2.5 text-sm font-semibold min-h-[44px]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Open CV</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
