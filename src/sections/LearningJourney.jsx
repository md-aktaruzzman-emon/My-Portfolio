import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Sparkles, Brain, Cpu, Server } from 'lucide-react';
import { learningJourney, currentlyLearning } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function LearningJourney() {
  return (
    <section id="learning" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">05. Active Learning / Research</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Currently Learning &amp; Technical Roadmap
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            A real-time mapping of my active learning focus across AI Agent architectures, systems scalability, and data models.
          </p>
        </div>

        {/* Currently Learning Cards Grid */}
        <div className="mb-20">
          <h4 className="font-mono text-xs text-zinc-300 font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Active Learning Focus Areas</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentlyLearning.map((item, idx) => (
              <SpotlightCard key={idx} className="bg-zinc-950/40 border border-white/5 p-6 rounded-xl space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded uppercase">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs font-semibold text-zinc-300">{item.progress}% Mastered</span>
                </div>

                <h5 className="font-sans font-bold text-sm text-zinc-100 tracking-wide">
                  {item.topic}
                </h5>

                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                  />
                </div>

                <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Chronological Learning Path Timeline */}
        <div>
          <h4 className="font-mono text-xs text-zinc-300 font-bold uppercase tracking-wider mb-8 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-primary" />
            <span>Chronological Research Timeline</span>
          </h4>

          <div className="relative border-l border-white/10 pl-6 sm:pl-10 space-y-8 ml-4">
            {learningJourney.map((step, idx) => {
              const isOngoing = step.period === 'Ongoing';
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Timeline Node Point indicator */}
                  <span className={`absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border ${
                    isOngoing 
                      ? 'bg-primary/10 border-primary text-primary shadow-md shadow-primary/20' 
                      : 'bg-zinc-950 border-white/10 text-zinc-500'
                  }`}>
                    {isOngoing ? (
                      <BookOpen className="h-2.5 w-2.5" />
                    ) : (
                      <GraduationCap className="h-2.5 w-2.5" />
                    )}
                  </span>

                  {/* Content Box */}
                  <div className="rounded-xl border border-white/5 bg-zinc-950/30 p-6 backdrop-blur-sm hover:border-white/10 transition-colors">
                    <div className="flex flex-wrap items-baseline gap-3 mb-2">
                      <span className={`font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isOngoing 
                          ? 'text-primary bg-primary/5' 
                          : 'text-zinc-500 bg-zinc-500/5'
                      }`}>
                        {step.period}
                      </span>
                      <h5 className="font-sans font-bold text-sm text-zinc-200 tracking-wide">
                        {step.title}
                      </h5>
                    </div>
                    <p className="mt-2 font-sans text-xs text-zinc-400 leading-relaxed">
                      {step.focus}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
