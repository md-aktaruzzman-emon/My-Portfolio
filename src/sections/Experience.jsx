import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, BookOpen, Users } from 'lucide-react';
import { experienceMock } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Experience() {
  const getIcon = (role) => {
    if (role.includes('Open Source')) return Terminal;
    if (role.includes('Academic')) return BookOpen;
    return Users;
  };

  return (
    <section id="experience" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">06. Experience / Background</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Technical Practice & Academic History
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            Focusing on active software practice, open source development, and collaborative coursework.
          </p>
        </div>

        {/* List of Experience */}
        <div className="space-y-8">
          {experienceMock.map((item, idx) => {
            const Icon = getIcon(item.role);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <SpotlightCard className="border border-white/5 bg-zinc-950/40 p-6 sm:p-8 rounded-xl">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left Column: Role Title, Entity, Date */}
                    <div className="lg:col-span-4 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15 shrink-0">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h4 className="font-sans font-bold text-sm text-zinc-100 tracking-wide">
                          {item.role}
                        </h4>
                      </div>
                      <div className="font-mono text-[10px] text-primary uppercase tracking-widest pl-12">
                        {item.entity}
                      </div>
                      <div className="font-mono text-[9px] text-zinc-500 pl-12">
                        {item.period}
                      </div>
                    </div>

                    {/* Right Column: Accomplishments/Points */}
                    <div className="lg:col-span-8">
                      <ul className="space-y-3.5 pl-4 lg:pl-0 border-l lg:border-l-0 border-white/5">
                        {item.points.map((point, ptIdx) => (
                          <li key={ptIdx} className="relative font-sans text-xs text-zinc-400 leading-relaxed list-disc marker:text-primary/40">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
