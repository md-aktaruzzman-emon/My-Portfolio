import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Education() {
  return (
    <section id="education" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">09. Academics / Education</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Academic Foundation & Degree
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            Formal Computer Science & Engineering training, core theoretical topics, and academic progress.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="space-y-8">
          {educationData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <SpotlightCard className="border border-white/5 bg-zinc-950/40 p-6 sm:p-8 rounded-xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Degree & Institution */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-sans font-extrabold text-base text-zinc-100 tracking-tight">
                          {item.degree}
                        </h4>
                        <p className="font-mono text-xs text-primary mt-0.5">{item.institution}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] text-zinc-500 pt-2">
                      <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-zinc-600" /> {item.period}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-zinc-600" /> {item.location}</span>
                    </div>
                  </div>

                  {/* Right Column: Coursework & Description */}
                  <div className="lg:col-span-7 space-y-4">
                    <p className="font-sans text-xs text-zinc-300 leading-relaxed">
                      {item.description}
                    </p>

                    <div>
                      <h5 className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider mb-2 font-semibold">
                        Core Computer Science Coursework:
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {item.coursework.map((course, cIdx) => (
                          <span
                            key={cIdx}
                            className="font-mono text-[10px] text-zinc-300 bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-md flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="h-3 w-3 text-primary" />
                            <span>{course}</span>
                          </span>
                        ))}
                      </div>
                    </div>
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
