import React from 'react';
import { motion } from 'framer-motion';
import { skillsCategories } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">02. Stack / Competencies</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Technical Toolchain & Knowledge Map
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-2xl font-sans leading-relaxed">
            Organized across 8 specialized domains spanning AI Agent Development, Systems Programming, Databases, and Software Engineering.
          </p>
        </div>

        {/* Categories Grid (2 Columns on Desktop, 8 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillsCategories.map((category, catIdx) => {
            const Icon = category.icon;
            return (
              <SpotlightCard 
                key={catIdx}
                className="flex flex-col h-full border border-white/5 bg-zinc-950/40 p-6 sm:p-8 rounded-xl"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-base text-zinc-100 tracking-wide">{category.title}</h4>
                    {category.description && (
                      <p className="font-sans text-[11px] text-zinc-500 mt-0.5 leading-snug">{category.description}</p>
                    )}
                  </div>
                </div>

                {/* Skills list inside category */}
                <div className="space-y-5 flex-1">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="space-y-1.5">
                      {/* Name and Level Label */}
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="font-sans font-semibold text-zinc-200">{skill.name}</span>
                        <span className="font-mono text-[10px] text-primary">{skill.level}</span>
                      </div>
                      
                      {/* Progress Bar (Animated) */}
                      <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.progress}%` }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.8, ease: "easeOut", delay: skillIdx * 0.04 }}
                        />
                      </div>

                      {/* Brief description */}
                      <p className="font-sans text-[11px] text-zinc-400 leading-normal">
                        {skill.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
