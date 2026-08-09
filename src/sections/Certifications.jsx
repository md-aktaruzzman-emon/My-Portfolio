import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ExternalLink, Award, Calendar } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">10. Credentials / Certifications</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Specialized Training & Verifications
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            Continuous technical verifications across database architecture, systems programming, and AI engineering.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <SpotlightCard className="flex flex-col justify-between h-full bg-zinc-950/40 border border-white/5 p-6 rounded-xl">
                <div>
                  {/* Badge & Date */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                      <Award className="h-4.5 w-4.5" />
                    </div>
                    <span className="flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                      <Calendar className="h-3 w-3" />
                      <span>{cert.date}</span>
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <h4 className="font-sans font-bold text-sm text-zinc-100 tracking-wide mb-1">
                    {cert.title}
                  </h4>
                  <p className="font-mono text-[11px] text-primary mb-4">
                    {cert.issuer}
                  </p>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="font-mono text-[9px] text-zinc-400 bg-zinc-900 border border-white/5 px-2 py-0.5 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Credential link */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="flex items-center gap-1 font-mono text-[9px] text-green-400 font-semibold">
                    <ShieldCheck className="h-3 w-3" /> Verified Status
                  </span>
                  {cert.credentialUrl !== '#' && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 font-mono text-[10px] text-zinc-400 hover:text-white transition-colors"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
