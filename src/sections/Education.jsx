import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { educationTimeline } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Education() {
  return (
    <section id="education" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">05. Academic Foundations</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Education &amp; Core Computer Science Coursework
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-sans max-w-xl">
            Formal undergraduate education in Computer Science &amp; Engineering, focusing on software algorithms, operating systems, and database architecture.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="space-y-8">
          {educationTimeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SpotlightCard className="p-8 rounded-2xl border border-white/10 bg-zinc-950/60">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Metadata Column */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-primary font-bold uppercase tracking-wider bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full">
                        {item.status}
                      </span>
                      <h4 className="font-sans font-bold text-lg text-white mt-2">
                        {item.degree}
                      </h4>
                      <div className="font-sans text-sm font-semibold text-zinc-300 mt-1">
                        {item.institution}
                      </div>
                    </div>

                    <div className="space-y-2 font-mono text-xs text-zinc-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Coursework Column */}
                  <div className="lg:col-span-7 space-y-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
                    <div className="font-mono text-xs text-primary font-bold uppercase tracking-wider flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      <span>Key Computer Science Coursework:</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.keyCoursework.map((course, cIdx) => (
                        <div key={cIdx} className="flex items-center gap-2 font-sans text-xs text-zinc-300 bg-zinc-900/60 p-2.5 rounded-lg border border-white/5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span>{course}</span>
                        </div>
                      ))}
                    </div>

                    <p className="font-sans text-xs text-zinc-400 leading-relaxed pt-2">
                      {item.achievements}
                    </p>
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
