import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillsCategories } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categoriesList = ['All', ...skillsCategories.map(c => c.category)];

  const filteredCategories = selectedCategory === 'All' 
    ? skillsCategories 
    : skillsCategories.filter(c => c.category === selectedCategory);

  return (
    <section id="skills" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="text-left">
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary">02. Stack &amp; Technical Capabilities</h2>
            <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
              Categorized Technical Skill Matrix
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-sans max-w-xl">
              Organized by specialized engineering domains across AI agents, systems, databases, and software toolchains.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 bg-zinc-950/70 p-1.5 rounded-xl border border-white/10 select-none self-start lg:self-auto">
            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-zinc-950 shadow-md shadow-primary/25 font-bold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, catIdx) => {
            const Icon = category.icon;
            return (
              <SpotlightCard 
                key={catIdx}
                className="flex flex-col h-full border border-white/10 bg-zinc-950/60 p-6 rounded-xl"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-white tracking-wide">{category.category}</h4>
                    <p className="font-sans text-[11px] text-zinc-400 leading-snug">{category.description}</p>
                  </div>
                </div>

                {/* Skills list inside category */}
                <div className="space-y-4 flex-1">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="space-y-1.5">
                      {/* Name and Level Label */}
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="font-sans font-semibold text-zinc-200">{skill.name}</span>
                        <span className="font-mono text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">{skill.level}</span>
                      </div>
                      
                      {/* Description */}
                      <p className="font-sans text-[11px] text-zinc-400 leading-relaxed">
                        {skill.desc}
                      </p>

                      {/* Progress Bar (Optional) */}
                      {skill.progress && (
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden mt-1">
                          <motion.div 
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: skillIdx * 0.05 }}
                          />
                        </div>
                      )}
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
