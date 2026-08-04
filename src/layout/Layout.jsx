import React, { useState, useEffect } from 'react';
import useScrollProgress from '../hooks/useScrollProgress';
import GridBackground from '../components/GridBackground';
import BackToTop from '../components/BackToTop';
import Toast from '../components/Toast';
import CommandPalette from '../components/CommandPalette';
import Navbar from '../sections/Navbar';

/**
 * Layout orchestrates the page shell. It binds scroll tracking, global loaders,
 * ambient grid overlays, floating utilities, toasts, and the command search bar.
 */
export default function Layout({ children }) {
  const scrollProgress = useScrollProgress();
  const [toastMessage, setToastMessage] = useState(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('emon-theme') || 'default');

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === 'default' ? 'terminal' : 'default';
    setTheme(nextTheme);
    localStorage.setItem('emon-theme', nextTheme);
    showToast(`Theme switched to ${nextTheme === 'default' ? 'Sky Blue' : 'Cyber Emerald'}!`);
  };

  // Global keyboard listener for search shortcut (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className={`relative min-h-screen overflow-hidden bg-background text-zinc-100 selection:bg-primary/20 selection:text-primary ${theme === 'terminal' ? 'theme-terminal' : ''}`}>
      {/* Scroll Progress Bar Indicator */}
      <div 
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-primary via-secondary to-pink-500 z-50 origin-left transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      {/* Grid Pattern and Ambient Lighting mesh */}
      <GridBackground />

      {/* Global Navigation Header with Theme Props */}
      <Navbar 
        onOpenCommand={() => setIsCommandOpen(true)} 
        currentTheme={theme} 
        onToggleTheme={handleToggleTheme}
      />

      {/* Layout Content Container */}
      <main className="relative z-10">
        {React.Children.map(children, child => {
          if (React.isValidElement(child)) {
            // Safely pass down toast triggering utility to sections
            return React.cloneElement(child, { onToast: showToast });
          }
          return child;
        })}
      </main>

      {/* Back to top scroll button */}
      <BackToTop />

      {/* Quick Search Command Palette */}
      <CommandPalette 
        isOpen={isCommandOpen} 
        onClose={() => setIsCommandOpen(false)} 
        onToast={showToast}
      />

      {/* System Toast Alerts */}
      <Toast 
        message={toastMessage} 
        onClose={() => setToastMessage(null)} 
      />
    </div>
  );
}
