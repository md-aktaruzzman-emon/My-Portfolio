import React from 'react';
import { Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="no-print relative border-t border-border-subtle bg-surface py-8 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="space-y-1">
          <div className="flex items-center justify-center sm:justify-start gap-2 font-mono text-sm font-semibold text-text-main">
            <Terminal className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>emon.dev</span>
          </div>
          <p className="font-sans text-xs text-text-muted">
            &copy; {currentYear} {personalInfo.name}. {personalInfo.university}.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-text-muted">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-text-secondary hover:text-primary transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
