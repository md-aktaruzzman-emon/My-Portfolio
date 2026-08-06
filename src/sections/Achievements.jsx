import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ShieldCheck, GitBranch, Database, Bot } from 'lucide-react';
import { achievements } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">07. Honors &amp; Milestones</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Key Engineering Achievements
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-sans max-w-xl">
            Demonstrated results across database design, open-source C++ repositories, and agentic AI systems.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SpotlightCard key={idx} className="flex flex-col justify-between p-6 rounded-xl border border-white/10 bg-zinc-950/60">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-extrabold text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-md">
                      {item.metric}
                    </span>
                  </div>

                  <h4 className="font-sans font-bold text-base text-white tracking-wide mb-2">
                    {item.title}
                  </h4>

                  <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
