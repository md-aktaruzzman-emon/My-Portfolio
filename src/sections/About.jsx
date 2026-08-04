import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Shield, GraduationCap } from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';

export default function About() {
  const features = [
    {
      icon: GraduationCap,
      title: "Computer Science Academics",
      description: "Focusing on core CS theory: Advanced OOP, Data Structures & Algorithms, Operating Systems, Database Systems, and Network Architecture."
    },
    {
      icon: Cpu,
      title: "Low-Level Systems Focus",
      description: "Interested in process orchestration, memory management, compile-time optimization (CMake/GCC), and interacting directly with kernel layers."
    },
    {
      icon: Shield,
      title: "Defensive Cybersecurity",
      description: "Learning secure software principles to audit applications, detect memory vulnerabilities (buffer overflows, injection), and study packet behavior."
    }
  ];

  return (
    <section id="about" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">01. Profile / Philosophy</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Bridging High-Level Architecture & Low-Level Hardware
          </h3>
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Detailed Paragraph text */}
          <div className="lg:col-span-6 space-y-6 text-zinc-400 font-sans text-sm sm:text-base leading-relaxed">
            <p>
              I am a dedicated Computer Science undergraduate with a deep fascination for how computer systems function beneath the surface. Rather than relying solely on high-level abstractions, I strive to understand memory allocators, compilation processes, and networking protocols.
            </p>
            <p>
              My study is split between building efficient software in <strong className="text-zinc-200 font-medium">C, C++, and Java</strong> and analyzing systems security. I believe the most secure software is written with a defense-in-depth mindset, preventing memory leaks, race conditions, and boundary vulnerabilities before they run.
            </p>
            <p>
              Currently, I am diving deep into <strong className="text-zinc-200 font-medium">Linux kernel APIs, network packet auditing, and database architecture</strong>. I am building a portfolio of applications that solve low-level challenges and automate system testing under rigorous environments.
            </p>
          </div>

          {/* Cards Panel */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <SpotlightCard className="flex gap-5 items-start p-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-zinc-100 text-sm tracking-wide">{feature.title}</h4>
                      <p className="mt-2 font-sans text-xs text-zinc-400 leading-relaxed">{feature.description}</p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
