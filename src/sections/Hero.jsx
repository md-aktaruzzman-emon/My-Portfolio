import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, ShieldCheck, Mail, Cpu, Terminal, Bot, Sparkles } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/CustomIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onToast, onOpenResume }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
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

  return (
    <section 
      id="hero" 
      className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Dynamic Background Glow */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-r from-primary/10 to-secondary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Hero Content */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start text-left z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Avatar & Status Badge */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <div className="relative flex-shrink-0">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.name}
                className="h-12 w-12 rounded-full border-2 border-primary/40 object-cover shadow-lg shadow-primary/20"
              />
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-zinc-950 animate-pulse" />
            </div>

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

          {/* Comprehensive CTAs */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 flex flex-wrap gap-3 items-center"
          >
            {/* View Projects */}
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-all duration-200 cursor-pointer hover:shadow-lg hover:shadow-primary/30"
            >
              <span>View Projects</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* View Resume Trigger */}
            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 px-5 py-2.5 text-xs font-semibold text-primary transition-all cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              <span>Interactive Resume</span>
            </button>

            {/* Contact Me */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-colors cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>Contact</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pl-1 border-l border-white/10">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="GitHub Profile (@md-aktaruzzman-emon)"
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="LinkedIn Profile"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <button
                onClick={copyEmail}
                className="p-2.5 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="Copy Email Address"
              >
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Domain Tags */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4 font-mono text-[10px] text-zinc-400 uppercase tracking-wider"
          >
            <span className="flex items-center gap-1.5"><Bot className="h-3.5 w-3.5 text-primary" /> AI Agents &amp; RAG</span>
            <span className="flex items-center gap-1.5"><Cpu className="h-3.5 w-3.5 text-primary" /> Systems C/C++</span>
            <span className="flex items-center gap-1.5"><Terminal className="h-3.5 w-3.5 text-primary" /> Linux &amp; SQL</span>
          </motion.div>
        </motion.div>

        {/* Right Column: Code Simulation Terminal */}
        <motion.div 
          className="lg:col-span-5 w-full z-10"
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, delay: 0.2 }}
        >
          <div className="relative rounded-xl border border-white/10 bg-zinc-950/90 shadow-2xl backdrop-blur-md overflow-hidden">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-zinc-950 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-[10px] text-zinc-400">agentic_orchestrator.py</span>
              <div className="w-10" />
            </div>

            {/* Code view */}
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
                    
                    return parts.map((part, i) => {
                      if (keywords.includes(part)) {
                        return <span key={i} className="text-violet-400 font-semibold">{part}</span>;
                      }
                      return <span key={i}>{part}</span>;
                    });
                  };

                  return (
                    <div key={idx} className="code-editor-line flex" data-line={idx + 1}>
                      <span className="flex-1">
                        {highlightLine(line)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Simulated Agent Output */}
              <div className="mt-4 border-t border-white/10 pt-3">
                <div className="text-zinc-500">$ agent.query("Execute database audit")</div>
                <div className="text-primary flex items-center gap-1.5 mt-1 animate-pulse font-semibold">
                  <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>[AGENTIC_MCP] Vector store tool invoked: 3 documents retrieved.</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
