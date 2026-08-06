import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Bot, Brain, Network, Cpu } from 'lucide-react';
import { currentLearning } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Learning() {
  return (
    <section id="learning" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#09090b]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 font-mono text-[10px] text-secondary font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Continuous Innovation &amp; Research</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Active Research &amp; Current Learning Focus
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-sans max-w-xl">
            Staying ahead of the curve in Agentic AI, Model Context Protocol (MCP), Retrieval-Augmented Generation (RAG), and low-level systems architectures.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentLearning.map((item, idx) => (
            <SpotlightCard key={idx} className="p-6 rounded-xl border border-white/10 bg-zinc-950/60 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-[10px] font-bold text-secondary bg-secondary/10 border border-secondary/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    {item.progress}% Mastery Target
                  </span>
                </div>

                <h4 className="font-sans font-bold text-base text-white tracking-wide mb-2">
                  {item.topic}
                </h4>

                <p className="font-sans text-xs text-zinc-400 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                />
              </div>
            </SpotlightCard>
          ))}
        </div>

      </div>
    </section>
  );
}
