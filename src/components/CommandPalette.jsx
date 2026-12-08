import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ExternalLink, Terminal, Code2, FileText, GraduationCap, Mail } from 'lucide-react';
import { projects, personalInfo } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onOpenCaseStudy, onOpenResume, onToast }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollToSection = (id) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    if (onToast) onToast('Email address copied to clipboard.');
  };

  const searchItems = [
    { id: 'nav-projects', title: 'Selected Engineering Projects', category: 'Section', icon: Terminal, action: () => scrollToSection('projects') },
    { id: 'nav-skills', title: 'Technical Stack & Capabilities', category: 'Section', icon: Code2, action: () => scrollToSection('skills') },
    { id: 'nav-about', title: 'Background, UAP Education & Practice', category: 'Section', icon: GraduationCap, action: () => scrollToSection('about') },
    { id: 'nav-github', title: 'Live GitHub Activity', category: 'Section', icon: Terminal, action: () => scrollToSection('github-stats') },
    { id: 'nav-resume', title: 'Resume & Print Export', category: 'Section', icon: FileText, action: () => scrollToSection('resume') },
    { id: 'nav-contact', title: 'Contact & Direct Channels', category: 'Section', icon: Mail, action: () => scrollToSection('contact') },
    { id: 'action-resume', title: 'Open Interactive CV Modal', category: 'Action', icon: FileText, action: () => { onClose(); onOpenResume(); } },
    { id: 'action-email', title: `Copy Email (${personalInfo.email})`, category: 'Action', icon: Mail, action: () => { copyEmail(); onClose(); } },
    { id: 'action-github', title: `Open GitHub (@${personalInfo.githubUsername})`, category: 'Action', icon: ExternalLink, action: () => window.open(personalInfo.github, '_blank', 'noopener,noreferrer') },
    { id: 'action-linkedin', title: 'Open LinkedIn Profile', category: 'Action', icon: ExternalLink, action: () => window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer') },
    ...projects.map((p) => ({
      id: `proj-${p.id}`,
      title: `${p.title} (${p.repoName})`,
      category: 'Case Study',
      icon: Terminal,
      action: () => {
        onClose();
        onOpenCaseStudy(p);
      }
    }))
  ];

  const filteredItems = searchItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + (filteredItems.length || 1)) % (filteredItems.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredItems, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation and search"
        className="no-print fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -8 }}
          transition={{ duration: 0.16 }}
          className="relative w-full max-w-xl overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl z-10"
        >
          <div className="flex items-center border-b border-border-subtle px-4 py-3">
            <Search className="h-4 w-4 text-text-muted shrink-0 mr-3" aria-hidden="true" />
            <label htmlFor="command-palette-input" className="sr-only">
              Search sections, projects, or actions
            </label>
            <input
              id="command-palette-input"
              type="text"
              autoFocus
              placeholder="Jump to section, project case study, or action..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent font-sans text-sm text-text-main placeholder:text-text-muted outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-md text-text-muted hover:text-text-main"
              aria-label="Close command palette"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-80 overflow-y-auto p-2 font-sans no-scrollbar">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => {
                const Icon = item.icon;
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${
                      isSelected
                        ? 'bg-primary-soft text-primary font-medium'
                        : 'text-text-secondary hover:bg-subtle'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.title}</span>
                    </span>
                    <span className="font-mono text-xs text-text-muted bg-subtle px-2 py-0.5 rounded shrink-0 ml-2">
                      {item.category}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="py-8 text-center text-sm text-text-muted font-mono">
                No matching items for "{query}".
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-border-subtle px-4 py-2 font-mono text-xs text-text-muted bg-subtle">
            <span>Up/Down to navigate</span>
            <span>Enter to select</span>
            <span>ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
