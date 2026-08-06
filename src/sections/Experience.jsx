import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Bot, Database, Terminal, Users, Calendar } from 'lucide-react';
import { experienceTimeline } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">04. Technical &amp; Leadership Practice</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Experience &amp; Community Contributions
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-sans max-w-xl">
            Hands-on technical leadership, independent AI research, academic database projects, and open-source contributions.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {experienceTimeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <SpotlightCard className="border border-white/10 bg-zinc-950/60 p-6 sm:p-8 rounded-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column */}
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full uppercase">
                        {item.type}
                      </span>
                    </div>
                    <h4 className="font-sans font-bold text-base text-white tracking-wide">
                      {item.role}
                    </h4>
                    <div className="font-mono text-xs text-primary font-semibold">
                      {item.organization}
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-400 pt-1">
                      <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Right Column: Points */}
                  <div className="lg:col-span-8">
                    <ul className="space-y-3 pl-4 lg:pl-0 border-l lg:border-l-0 border-white/10">
                      {item.points.map((point, ptIdx) => (
                        <li key={ptIdx} className="font-sans text-xs text-zinc-300 leading-relaxed list-disc marker:text-primary">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
