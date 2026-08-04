import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { learningJourney } from '../data/portfolioData';

export default function LearningJourney() {
  return (
    <section id="journey" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">04. Education / Specialization</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            My Learning Journey & Current Research
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            A chronological mapping of my academic focus, systems programming research, and security training.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-white/10 pl-6 sm:pl-10 space-y-12 ml-4">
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
                    <h4 className="font-sans font-bold text-sm text-zinc-200 tracking-wide">
                      {step.title}
                    </h4>
                  </div>
                  <p className="mt-3 font-sans text-xs text-zinc-400 leading-relaxed">
                    {step.focus}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
