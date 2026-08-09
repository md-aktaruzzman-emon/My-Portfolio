import React from 'react';
import { Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#09090b]/80 py-10 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left select-none">
        
        {/* Logo / copyright */}
        <div className="space-y-1">
          <div className="flex items-center justify-center md:justify-start gap-2 font-mono text-xs font-semibold text-zinc-300">
            <Terminal className="h-3.5 w-3.5 text-primary" />
            <span>emon.dev</span>
          </div>
          <p className="font-sans text-[10px] text-zinc-500">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>

        {/* GitHub & LinkedIn links & technical metadata */}
        <div className="font-mono text-[9px] text-zinc-500 space-y-1 md:text-right">
          <div>
            GitHub: <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-primary transition-colors">{personalInfo.githubUsername}</a>
            <span className="mx-1.5 text-zinc-700">&bull;</span>
            LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-primary transition-colors">mdaktaruzzmanemon</a>
          </div>
          <div>Built with React 19 &amp; Tailwind CSS v4</div>
        </div>

      </div>
    </footer>
  );
}
