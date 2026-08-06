import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Database, Shield, Terminal, Sparkles } from 'lucide-react';
import SpotlightCard from '../components/SpotlightCard';

export default function About() {
  const highlights = [
    {
      icon: Bot,
      title: "Autonomous AI Agents & RAG",
      description: "Architecting stateful AI workflows using LangChain, LangGraph, vector search engines (ChromaDB/FAISS), and Model Context Protocol (MCP) integrations."
    },
    {
      icon: Cpu,
      title: "Systems Programming & POSIX",
      description: "Building low-level software in C/C++, exploring memory allocation, compiler flags (CMake/GCC), Linux POSIX system calls, and thread synchronization."
    },
    {
      icon: Database,
      title: "Database Engineering & SQL",
      description: "Designing relational schemas (3NF), optimizing transactional ACID rules, writing complex join queries, and building production data management backends."
    }
  ];

  return (
    <section id="about" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">01. Profile &amp; Technical Mission</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Bridging Software Engineering, Low-Level Systems &amp; Autonomous AI
          </h3>
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative text */}
          <div className="lg:col-span-6 space-y-6 text-zinc-300 font-sans text-sm sm:text-base leading-relaxed">
            <p>
              I am a Computer Science undergraduate driven by a desire to understand how software works from the lowest hardware layers up to autonomous intelligence stacks. Rather than treating APIs as black boxes, I study how OS kernels schedule processes, how relational databases maintain transaction consistency, and how Large Language Models execute multi-step reasoning loops.
            </p>
            <p>
              My development focus spans two complementary pillars: <strong className="text-white font-semibold">Software &amp; Systems Engineering</strong> (in C, C++, Python, and SQL) and <strong className="text-white font-semibold">AI Agent Architecture</strong> (using LangChain, LangGraph, RAG, and MCP). I enjoy building software that is resilient, performant, and clean.
            </p>
            <p>
              Currently, I am seeking <strong className="text-primary font-semibold">Software Engineering, AI Engineering, and AI Agent Development Internships</strong> where I can contribute to production systems, solve non-trivial engineering problems, and work alongside high-caliber development teams.
            </p>
          </div>

          {/* Cards Panel */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            {highlights.map((highlight, idx) => {
              const Icon = highlight.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <SpotlightCard className="flex gap-5 items-start p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-zinc-100 text-sm tracking-wide">{highlight.title}</h4>
                      <p className="mt-2 font-sans text-xs text-zinc-400 leading-relaxed">{highlight.description}</p>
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
