import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Shield, GraduationCap, Bot } from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';

export default function About() {
  const features = [
    {
      icon: GraduationCap,
      title: "Computer Science Academics",
      description: "Focusing on core theoretical CS: Data Structures & Algorithms, Object-Oriented Programming, Database Systems, Computer Networks, and Operating Systems."
    },
    {
      icon: Bot,
      title: "AI & Agentic Engineering",
      description: "Interested in autonomous AI Agent architectures, RAG vector retrieval, Model Context Protocol (MCP), tool calling pipelines, and prompt engineering."
    },
    {
      icon: Cpu,
      title: "Low-Level Systems Programming",
      description: "Exploring Linux POSIX APIs, C/C++ memory management, system calls, network sockets, and compile-time optimization."
    },
    {
      icon: Shield,
      title: "Defensive Cybersecurity",
      description: "Practicing secure coding principles to audit memory bounds (preventing buffer overflows), analyze network packet behavior (Wireshark/Nmap), and study security standards."
    }
  ];

  return (
    <section id="about" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">01. Profile / Philosophy</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Bridging Low-Level Systems &amp; Modern AI Engineering
          </h3>
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Detailed Paragraph text */}
          <div className="lg:col-span-6 space-y-6 text-zinc-300 font-sans text-sm sm:text-base leading-relaxed">
            <p>
              I am a dedicated Computer Science undergraduate with a deep passion for how complex software operates—from low-level Linux system calls and memory boundaries to high-level autonomous AI Agents.
            </p>
            <p>
              My study is centered on writing clean, high-performance code in <strong className="text-white font-semibold">Python, C, C++, Java, and SQL</strong>. Rather than treating AI as a black box, I explore how Retrieval-Augmented Generation (RAG), vector stores, and Model Context Protocol (MCP) tool-calling pipelines can turn LLMs into reliable, automated software agents.
            </p>
            <p>
              Whether I am designing relational database schemas for applications like the <strong className="text-white font-semibold">DRRMS Disaster Relief System</strong> or optimizing algorithmic problem solutions in C++, I focus on security, clarity, and structural reliability.
            </p>
          </div>

          {/* Cards Panel */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <SpotlightCard className="flex flex-col h-full justify-between p-5 bg-zinc-950/40 border border-white/5 rounded-xl">
                    <div>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 mb-4">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="font-sans font-bold text-zinc-100 text-sm tracking-wide mb-2">{feature.title}</h4>
                      <p className="font-sans text-xs text-zinc-400 leading-relaxed">{feature.description}</p>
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
