import React, { useEffect } from 'react';
import useScrollProgress from '../hooks/useScrollProgress';
import GridBackground from '../components/GridBackground';

/**
 * Application shell managing scroll progress, keyboard command shortcut, and root theme class.
 * Navigation, modals, and overlays are owned once by App.jsx to avoid duplicate mounts.
 */
export default function Layout({ children, currentTheme, setIsCommandOpen }) {
  const scrollProgress = useScrollProgress();

  // Sync active theme class on <html> so portals, scrollbars, and root tokens update consistently
  useEffect(() => {
    const root = document.documentElement;
    if (currentTheme === 'light') {
      root.classList.add('theme-light');
    } else {
      root.classList.remove('theme-light');
    }
  }, [currentTheme]);

  // Global keyboard shortcut (Ctrl+K / Cmd+K) for Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsCommandOpen]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-text-main selection:bg-primary-soft selection:text-primary">
      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 h-[2px] bg-primary z-50 origin-left transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      <GridBackground />
      {children}
    </div>
  );
}
