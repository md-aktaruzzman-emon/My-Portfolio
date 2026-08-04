import React from 'react';
import { motion } from 'framer-motion';
import { workflowSteps } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Workflow() {
  return (
    <section id="workflow" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">05. Methodology / Operations</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            How I Build Software: Engineering Workflow
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            I approach development systematically—treating security, performance, and version hygiene as core architecture.
          </p>
        </div>

        {/* Workflow steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {workflowSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Horizontal flow line connector between cards on large screens */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-12 left-[105%] w-1/4 h-[1px] bg-gradient-to-r from-primary/20 to-transparent z-0 pointer-events-none" />
                )}

                <SpotlightCard className="flex flex-col h-full bg-zinc-950/40 border border-white/5 p-6 rounded-xl relative z-10 hover:border-primary/20 transition-all">
                  {/* Step badge counter */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-600">0{idx + 1}</span>
                  </div>

                  {/* Step Title */}
                  <h4 className="font-sans font-bold text-sm text-zinc-200 tracking-wide mb-3">
                    {step.title}
                  </h4>

                  {/* Step Description */}
                  <p className="font-sans text-[11px] text-zinc-400 leading-relaxed">
                    {step.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
