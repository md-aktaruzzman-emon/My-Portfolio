import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, ArrowRight, Mail, Cpu, Terminal,
  Bot, Sparkles, User, MapPin, GraduationCap
} from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/CustomIcons';
import { personalInfo } from '../data/portfolioData';
import profilePhoto from '../assets/emon-profile.jpg';

export default function Hero({ onToast, onOpenResume }) {
  const [activeTab, setActiveTab] = useState('terminal'); // 'terminal' | 'portrait'

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1, y: 0,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  const codeString = `// agent_orchestrator.py - Autonomous Tool Execution
from langchain.agents import create_openai_tools_agent
from mcp_client import ModelContextProtocolClient

async function run_agentic_workflow(user_query: str):
    mcp = ModelContextProtocolClient("localhost:8000")
    tools = await mcp.discover_tools()
    
    # Initialize RAG vector store context
    context = await vector_db.similarity_search(user_query, k=5)
    
    # Execute autonomous tool calling loop
    response = await agent_executor.ainvoke({
        "input": user_query,
        "context": context,
        "tools": tools
    })
    return response.output`;

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    if (onToast) onToast("Email copied to clipboard!");
  };

  const stats = [
    { label: 'Year', value: '3rd' },
    { label: 'Languages', value: '5+' },
    { label: 'Semester', value: '1st' },
  ];

  const tags = ['Systems', 'Security', 'DSA', 'Databases'];

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Dynamic Background Glow */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-r from-primary/10 to-secondary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* ── Left Column: Hero Content ───────────────────────────── */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start text-left z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-[10px] text-primary font-semibold tracking-wide uppercase">
              <Bot className="h-3.5 w-3.5 text-primary" />
              <span>Software &amp; AI Engineer &bull; Systems &amp; Agents</span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-sans"
          >
            Engineering <span className="text-gradient">Intelligent Systems</span> &amp; AI Agents.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-sm sm:text-base text-zinc-300 max-w-xl font-sans font-normal leading-relaxed"
          >
            Hi, I'm <strong className="text-white font-semibold">{personalInfo.name}</strong>, a {personalInfo.subTitle}. I construct high-performance software pipelines, build relational database systems, and develop autonomous AI agent workflows (RAG, MCP, and Tool Calling).
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3 items-center">
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="group flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-all duration-200 cursor-pointer hover:shadow-lg hover:shadow-primary/30"
            >
              <span>View Projects</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 px-5 py-2.5 text-xs font-semibold text-primary transition-all cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              <span>Interactive Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-colors cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pl-1 border-l border-white/10">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer" title="GitHub Profile">
                <Github className="h-4 w-4" />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer" title="LinkedIn Profile">
                <Linkedin className="h-4 w-4" />
              </a>
              <button onClick={copyEmail}
                className="p-2.5 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer" title="Copy Email">
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Domain Tags */}
          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4 font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
            <span className="flex items-center gap-1.5"><Bot className="h-3.5 w-3.5 text-primary" /> AI Agents &amp; RAG</span>
            <span className="flex items-center gap-1.5"><Cpu className="h-3.5 w-3.5 text-primary" /> Systems C/C++</span>
            <span className="flex items-center gap-1.5"><Terminal className="h-3.5 w-3.5 text-primary" /> Linux &amp; SQL</span>
          </motion.div>
        </motion.div>

        {/* ── Right Column: Tabbed Card (Terminal / Portrait) ────── */}
        <motion.div
          className="lg:col-span-5 w-full z-10"
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, delay: 0.2 }}
        >
          {/* Tab Switcher */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/80 p-1">
              <button
                onClick={() => setActiveTab('terminal')}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-mono font-semibold transition-all ${
                  activeTab === 'terminal'
                    ? 'bg-zinc-800 text-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Terminal className="h-3 w-3" />
                <span>&gt;_ Terminal</span>
              </button>
              <button
                onClick={() => setActiveTab('portrait')}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-mono font-semibold transition-all ${
                  activeTab === 'portrait'
                    ? 'bg-primary text-zinc-950'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <User className="h-3 w-3" />
                <span>Portrait</span>
              </button>
            </div>
          </div>

          {/* Card Content (animated swap) */}
          <AnimatePresence mode="wait">

            {/* ── Terminal Code Card ── */}
            {activeTab === 'terminal' && (
              <motion.div
                key="terminal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-white/10 bg-zinc-950/90 shadow-2xl backdrop-blur-md overflow-hidden"
              >
                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-white/10 bg-zinc-950 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400">agentic_orchestrator.py</span>
                  <div className="w-10" />
                </div>

                {/* Code */}
                <div className="p-5 font-mono text-[11px] leading-relaxed text-zinc-300 overflow-x-auto select-none">
                  <div className="mb-4 text-zinc-500 flex items-center justify-between border-b border-white/5 pb-2">
                    <span>$ python agent_orchestrator.py --mcp</span>
                    <span className="text-[10px] text-green-400 font-bold bg-green-400/10 px-2 py-0.5 rounded">ONLINE</span>
                  </div>
                  <div className="text-left font-mono">
                    {codeString.split('\n').map((line, idx) => {
                      const highlightLine = (l) => {
                        if (l.startsWith('#') || l.startsWith('//')) return <span className="text-zinc-500">{l}</span>;
                        if (l.startsWith('from') || l.startsWith('import')) return <span className="text-pink-400">{l}</span>;
                        const keywords = ['async', 'function', 'return', 'await', 'def'];
                        const regex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'g');
                        const parts = l.split(regex);
                        return parts.map((part, i) =>
                          keywords.includes(part)
                            ? <span key={i} className="text-violet-400 font-semibold">{part}</span>
                            : <span key={i}>{part}</span>
                        );
                      };
                      return (
                        <div key={idx} className="flex">
                          <span className="flex-1">{highlightLine(line)}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <div className="text-zinc-500">$ agent.query("Execute database audit")</div>
                    <div className="text-primary flex items-center gap-1.5 mt-1 animate-pulse font-semibold">
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                      <span>[AGENTIC_MCP] Vector store tool invoked: 3 documents retrieved.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── Portrait Profile Card ── */}
            {activeTab === 'portrait' && (
              <motion.div
                key="portrait"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-primary/20 bg-zinc-950/90 shadow-2xl shadow-primary/10 backdrop-blur-md overflow-hidden p-6"
              >
                {/* Profile Photo */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-5">
                    <div className="h-36 w-36 rounded-2xl border-2 border-primary/30 overflow-hidden shadow-lg shadow-primary/20">
                      <img
                        src={profilePhoto}
                        alt="Md. Aktaruzzman Emon"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    {/* Online status dot */}
                    <span className="absolute bottom-2 right-2 h-4 w-4 rounded-full bg-green-500 border-2 border-zinc-950 shadow" />
                  </div>

                  {/* Name & Role */}
                  <h2 className="font-sans font-extrabold text-xl text-white tracking-tight">
                    Md. Aktaruzzman Emon
                  </h2>
                  <p className="font-mono text-xs text-primary mt-1">
                    Computer Science &amp; Engineering Student
                  </p>

                  {/* University badge */}
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900 px-4 py-1.5 font-mono text-[11px] text-zinc-300">
                    <GraduationCap className="h-3.5 w-3.5 text-primary" />
                    <span>UAP &bull; CSE</span>
                  </div>

                  {/* Location */}
                  <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                    <MapPin className="h-3 w-3" />
                    <span>Dhaka, Bangladesh</span>
                  </div>

                  {/* Stats Row */}
                  <div className="mt-5 grid grid-cols-3 gap-3 w-full">
                    {stats.map((s) => (
                      <div key={s.label} className="rounded-xl border border-white/5 bg-zinc-900/60 p-3 text-center">
                        <div className="font-sans font-bold text-lg text-white">{s.value}</div>
                        <div className="font-mono text-[9px] text-zinc-500 uppercase mt-0.5">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Specialization Tags */}
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-[10px] text-primary">
                        <Sparkles className="h-2.5 w-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Availability */}
                  <div className="mt-5 w-full rounded-xl border border-green-500/20 bg-green-500/5 py-2.5 font-mono text-[11px] text-green-400 flex items-center justify-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                    Open for Internships &amp; Projects
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
