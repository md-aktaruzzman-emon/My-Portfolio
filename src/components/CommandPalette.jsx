import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, CornerDownLeft, FileText, Mail, Compass, Sparkles, Bot, GraduationCap, Award, Trophy, BookOpen } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './CustomIcons';
import { personalInfo } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onToast }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const commands = [
    { id: 'hero', title: 'Scroll to Top (Hero)', category: 'Navigation', icon: Compass, action: () => scrollToSection('hero') },
    { id: 'about', title: 'Go to About Section', category: 'Navigation', icon: Compass, action: () => scrollToSection('about') },
    { id: 'skills', title: 'Go to Skills Showcase', category: 'Navigation', icon: Compass, action: () => scrollToSection('skills') },
    { id: 'ai-showcase', title: 'Go to AI Agent Showcase', category: 'Navigation', icon: Bot, action: () => scrollToSection('ai-showcase') },
    { id: 'projects', title: 'Go to Projects Case Studies', category: 'Navigation', icon: Compass, action: () => scrollToSection('projects') },
    { id: 'experience', title: 'Go to Experience & Practice', category: 'Navigation', icon: Compass, action: () => scrollToSection('experience') },
    { id: 'education', title: 'Go to Education Timeline', category: 'Navigation', icon: GraduationCap, action: () => scrollToSection('education') },
    { id: 'certifications', title: 'Go to Certifications', category: 'Navigation', icon: Award, action: () => scrollToSection('certifications') },
    { id: 'achievements', title: 'Go to Achievements', category: 'Navigation', icon: Trophy, action: () => scrollToSection('achievements') },
    { id: 'learning', title: 'Go to Current Learning & Research', category: 'Navigation', icon: BookOpen, action: () => scrollToSection('learning') },
    { id: 'resume', title: 'Go to Resume Section', category: 'Navigation', icon: FileText, action: () => scrollToSection('resume') },
    { id: 'contact', title: 'Go to Contact Section', category: 'Navigation', icon: Mail, action: () => scrollToSection('contact') },
    { id: 'copy-email', title: 'Copy Email to Clipboard', category: 'Utility', icon: Mail, action: () => copyEmail() },
    { id: 'github', title: 'Open GitHub Profile', category: 'External', icon: Github, action: () => window.open(personalInfo.github, '_blank') },
    { id: 'linkedin', title: 'Open LinkedIn Profile', category: 'External', icon: Linkedin, action: () => window.open(personalInfo.linkedin, '_blank') }
  ];

  const filteredCommands = commands.filter(cmd => 
    cmd.title.toLowerCase().includes(query.toLowerCase()) || 
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    onClose();
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    if (onToast) onToast('Email address copied to clipboard!');
    onClose();
  };

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + (filteredCommands.length || 1)) % (filteredCommands.length || 1));
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.children[selectedIndex];
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 select-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-zinc-950/95 shadow-2xl shadow-primary/10 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search sections, AI projects, skills, or actions..."
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
                className="w-full bg-transparent font-sans text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 outline-none"
              />
              <span className="rounded-md border border-white/10 bg-zinc-900 px-1.5 py-0.5 font-mono text-[9px] text-zinc-400 uppercase">
                ESC
              </span>
            </div>

            <div 
              ref={listRef} 
              className="max-h-[320px] overflow-y-auto p-2 no-scrollbar"
            >
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, index) => {
                  const Icon = cmd.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={() => cmd.action()}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 transition-colors duration-150 ${
                        isSelected ? 'bg-white/10 text-primary' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`h-4 w-4 ${isSelected ? 'text-primary' : 'text-zinc-500'}`} />
                        <span className="font-sans text-xs font-medium tracking-wide">{cmd.title}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                        <span className="text-[9px] uppercase tracking-wider">{cmd.category}</span>
                        {isSelected && <CornerDownLeft className="h-3 w-3 text-primary" />}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Terminal className="h-8 w-8 text-zinc-700 animate-pulse" />
                  <p className="mt-2 font-mono text-[11px] text-zinc-500">No matching commands found.</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-zinc-900/40 px-4 py-2 font-mono text-[9px] text-zinc-500">
              <div className="flex items-center gap-1.5">
                <span>Use</span>
                <kbd className="rounded bg-zinc-900 border border-white/10 px-1">↑↓</kbd>
                <span>to navigate</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span>Press</span>
                <kbd className="rounded bg-zinc-900 border border-white/10 px-1">Enter</kbd>
                <span>to select</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
