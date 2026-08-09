import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, X, ExternalLink, Terminal, Code2, 
  FileText, Shield, Bot, GraduationCap, Award, Mail
} from 'lucide-react';
import { projects, personalInfo, skillsCategories, educationData, certificationsData } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onOpenCaseStudy, onOpenResume, onToast }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Command palette items list
  const searchItems = [
    // Navigation Anchors
    { id: 'nav-about', title: 'About Me & Philosophy', category: 'Navigation', icon: Terminal, action: () => scrollToSection('about') },
    { id: 'nav-skills', title: 'Skills & Technical Toolchain (8 Domains)', category: 'Navigation', icon: Code2, action: () => scrollToSection('skills') },
    { id: 'nav-projects', title: 'GitHub Projects & Case Studies', category: 'Navigation', icon: Terminal, action: () => scrollToSection('projects') },
    { id: 'nav-experience', title: 'Practice & Academic Experience', category: 'Navigation', icon: Terminal, action: () => scrollToSection('experience') },
    { id: 'nav-education', title: 'Education & CS Degree Timeline', category: 'Navigation', icon: GraduationCap, action: () => scrollToSection('education') },
    { id: 'nav-certifications', title: 'Certifications & Credentials', category: 'Navigation', icon: Award, action: () => scrollToSection('certifications') },
    { id: 'nav-achievements', title: 'Honors & Milestones', category: 'Navigation', icon: Award, action: () => scrollToSection('achievements') },
    { id: 'nav-learning', title: 'Active Research & Learning Roadmap', category: 'Navigation', icon: Bot, action: () => scrollToSection('learning') },
    { id: 'nav-resume', title: 'Interactive Resume & CV', category: 'Navigation', icon: FileText, action: () => { onClose(); onOpenResume(); } },
    { id: 'nav-contact', title: 'Contact Information', category: 'Navigation', icon: Mail, action: () => scrollToSection('contact') },

    // Special Actions
    { id: 'action-resume', title: 'View Developer Resume Modal', category: 'Actions', icon: FileText, action: () => { onClose(); onOpenResume(); } },
    { id: 'action-email', title: 'Copy Email (mdaktaruzzman1156@gmail.com)', category: 'Actions', icon: Mail, action: () => { copyEmail(); onClose(); } },
    { id: 'action-github', title: 'Open GitHub Profile (@md-aktaruzzman-emon)', category: 'Actions', icon: ExternalLink, action: () => window.open(personalInfo.github, '_blank') },
    { id: 'action-linkedin', title: 'Open LinkedIn Profile', category: 'Actions', icon: ExternalLink, action: () => window.open(personalInfo.linkedin, '_blank') },

    // Projects
    ...projects.map(p => ({
      id: `proj-${p.id}`,
      title: `${p.title} (${p.repoName})`,
      category: 'Projects',
      icon: Terminal,
      action: () => { onClose(); onOpenCaseStudy(p); }
    }))
  ];

  const scrollToSection = (id) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    if (onToast) onToast("Email copied to clipboard!");
  };

  const filteredItems = searchItems.filter(item => 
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
        setSelectedIndex(prev => (prev + 1) % (filteredItems.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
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
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        />

        {/* Command Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="relative w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-zinc-950/95 shadow-2xl backdrop-blur-xl z-10"
        >
          {/* Input Header */}
          <div className="flex items-center border-b border-white/10 px-4 py-3">
            <Search className="h-4 w-4 text-zinc-400 shrink-0 mr-3" />
            <input
              type="text"
              autoFocus
              placeholder="Search sections, projects, skills, or resume..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent font-sans text-xs text-zinc-100 placeholder-zinc-500 outline-none"
            />
            <button 
              onClick={onClose}
              className="rounded p-1 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto p-2 font-sans no-scrollbar">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => {
                const Icon = item.icon;
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={item.id}
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs transition-colors cursor-pointer text-left ${
                      isSelected ? 'bg-primary/10 text-primary border border-primary/20' : 'text-zinc-300 hover:bg-zinc-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-zinc-400" />
                      <span className="font-medium">{item.title}</span>
                    </div>
                    <span className="font-mono text-[9px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded uppercase">
                      {item.category}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="py-8 text-center text-xs text-zinc-500 font-mono">
                No matching results found for "{query}".
              </div>
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 font-mono text-[9px] text-zinc-500 bg-zinc-950">
            <span>Use &uarr; &darr; to navigate</span>
            <span>&crarr; to select</span>
            <span>ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
