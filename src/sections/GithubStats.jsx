import React from 'react';
import { motion } from 'framer-motion';
import { GitCommit, GitPullRequest, Code2, FolderGit2 } from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';

export default function GithubStats() {
  // Generate mock data for the 7x26 contribution board
  // We represent days of the week (7) and weeks (26)
  const rows = 7;
  const cols = 26;
  const contributionGrid = Array.from({ length: rows }, () => 
    Array.from({ length: cols }, () => {
      const val = Math.random();
      if (val < 0.3) return 0; // No commits
      if (val < 0.6) return 1; // Light green
      if (val < 0.85) return 2; // Mid green
      return 3; // Dark green
    })
  );

  const stats = [
    { label: 'Commits (2026)', value: '412', icon: GitCommit },
    { label: 'Repos Audited', value: '14', icon: FolderGit2 },
    { label: 'PRs Merged', value: '18', icon: GitPullRequest },
    { label: 'Languages used', value: '5', icon: Code2 }
  ];

  const getColorClass = (level) => {
    switch (level) {
      case 1: return 'bg-emerald-950/40 border border-emerald-500/10';
      case 2: return 'bg-emerald-800/40 border border-emerald-500/20';
      case 3: return 'bg-emerald-500/40 border border-emerald-400/30';
      default: return 'bg-zinc-900/60 border border-white/5';
    }
  };

  return (
    <section id="github-stats" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">07. Contributions / Metrics</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Open Source Activity & Commit Board
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            Simulated visualization of active research and open source repository commits in the systems area.
          </p>
        </div>

        {/* Stats and Graph Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Stats Cards */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <SpotlightCard key={idx} className="flex flex-col justify-between p-4 bg-zinc-950/40 border border-white/5 rounded-xl">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider">{stat.label}</span>
                    <Icon className="h-4 w-4 text-primary/80" />
                  </div>
                  <span className="font-sans font-bold text-2xl text-zinc-100">{stat.value}</span>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Right Column: Grid Board */}
          <div className="lg:col-span-8">
            <SpotlightCard className="flex flex-col h-full justify-between bg-zinc-950/40 border border-white/5 p-6 rounded-xl overflow-x-auto">
              <div>
                <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-xs text-zinc-300 font-semibold">emon-portfolio / contribution-feed</span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">Active branch: main</span>
                </div>

                {/* Grid Graph */}
                <div className="flex flex-col gap-1.5 min-w-[500px]">
                  {contributionGrid.map((row, rowIdx) => (
                    <div key={rowIdx} className="flex gap-1.5">
                      {row.map((level, colIdx) => (
                        <motion.div
                          key={colIdx}
                          whileHover={{ scale: 1.2, zIndex: 10 }}
                          className={`h-4 w-4 rounded-[3px] transition-colors duration-200 cursor-pointer ${getColorClass(level)}`}
                          title={`Activity level: ${level}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend bar */}
              <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5 font-mono text-[9px] text-zinc-500 min-w-[500px]">
                <span>1 year of practice commits mapped</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <span className="h-3 w-3 rounded bg-zinc-900 border border-white/5" />
                  <span className="h-3 w-3 rounded bg-emerald-950/40 border border-emerald-500/10" />
                  <span className="h-3 w-3 rounded bg-emerald-800/40 border border-emerald-500/20" />
                  <span className="h-3 w-3 rounded bg-emerald-500/40 border border-emerald-400/30" />
                  <span>More</span>
                </div>
              </div>
            </SpotlightCard>
          </div>

        </div>

      </div>
    </section>
  );
}
