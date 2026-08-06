import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, CheckCircle2 } from 'lucide-react';
import { certifications } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">06. Credentials &amp; Certifications</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Specialized Skills &amp; Practice Verifications
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-sans max-w-xl">
            Verified technical competencies across AI engineering, systems programming, and database architectures.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <SpotlightCard key={cert.id} className="flex flex-col justify-between p-6 rounded-xl border border-white/10 bg-zinc-950/60">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[9px] font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full">
                    {cert.status}
                  </span>
                </div>

                <h4 className="font-sans font-bold text-sm text-white tracking-wide mb-1">
                  {cert.title}
                </h4>
                <div className="font-sans text-xs text-zinc-400 mb-4">
                  {cert.issuer} &bull; <span className="font-mono">{cert.date}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((s, idx) => (
                    <span key={idx} className="font-mono text-[9px] text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between font-mono text-xs text-zinc-300 hover:text-primary transition-colors"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>

      </div>
    </section>
  );
}
