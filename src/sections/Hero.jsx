import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, ShieldCheck, Mail, Bot, Terminal, Sparkles, Cpu } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/CustomIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onToast }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  const agentCodeSnippet = `// autonomous_agent.py - Multi-Agent Workflow Engine
from langgraph.graph import StateGraph, END
from mcp.server.fastmcp import FastMCP

class AgentState(TypedDict):
    task: str
    plan: list[str]
    tool_calls: list[dict]
    memory_context: str

# Model Context Protocol (MCP) Tool Binding
@mcp.tool()
async def execute_system_audit(target_dir: str) -> str:
    """Audits local code safety & dependency boundaries."""
    return await security_auditor.run_static_analysis(target_dir)

# Build Agentic Execution DAG
workflow = StateGraph(AgentState)
workflow.add_node("planner", plan_agent)
workflow.add_node("executor", tool_executor)
workflow.add_edge("planner", "executor")
app = workflow.compile()`;

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    onToast("Email copied to clipboard!");
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Dynamic Background Mesh Radial Glow */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Headline & Action CTAs */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start text-left z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Role Pill Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 font-mono text-[11px] text-primary font-medium tracking-wide uppercase mb-6"
          >
            <Bot className="h-3.5 w-3.5 animate-pulse" />
            <span>AI Engineer &bull; AI Agent Developer &bull; Systems</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight font-sans"
          >
            Engineering <span className="text-gradient">Autonomous AI Agents</span> &amp; High-Performance Systems.
          </motion.h1>

          {/* Bio Summary */}
          <motion.p 
            variants={itemVariants}
            className="mt-6 text-sm sm:text-base text-zinc-300 max-w-2xl font-sans font-normal leading-relaxed"
          >
            Hi, I'm <strong className="text-white font-semibold">{personalInfo.name}</strong>, a Computer Science undergraduate focused on building LLM agents, LangGraph state graphs, RAG search pipelines, and low-level C/C++ backend systems.
          </motion.p>

          {/* CTAs Bar */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 flex flex-wrap gap-3.5 items-center"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-2.5 text-xs font-bold text-zinc-950 transition-all duration-200 cursor-pointer shadow-lg shadow-primary/20 hover:scale-[1.02]"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#ai-showcase"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('ai-showcase')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 px-5 py-2.5 text-xs font-semibold text-primary transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Agent Showcase</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-colors duration-200 cursor-pointer"
              title="GitHub Profile"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-colors duration-200 cursor-pointer"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={copyEmail}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/60 hover:bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-colors duration-200 cursor-pointer"
              title="Copy Email"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </button>
          </motion.div>

          {/* Core Tech Stack Badges */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4 font-mono text-[10px] text-zinc-400 uppercase tracking-widest"
          >
            <span className="flex items-center gap-1.5 bg-zinc-900/80 px-2.5 py-1 rounded border border-white/5"><Bot className="h-3.5 w-3.5 text-primary" /> LangChain / LangGraph</span>
            <span className="flex items-center gap-1.5 bg-zinc-900/80 px-2.5 py-1 rounded border border-white/5"><Sparkles className="h-3.5 w-3.5 text-secondary" /> RAG &amp; Vector DBs</span>
            <span className="flex items-center gap-1.5 bg-zinc-900/80 px-2.5 py-1 rounded border border-white/5"><Cpu className="h-3.5 w-3.5 text-primary" /> C++ / Python / POSIX</span>
          </motion.div>
        </motion.div>

        {/* Right Column: Code Simulation Window */}
        <motion.div 
          className="lg:col-span-5 w-full z-10"
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, delay: 0.2 }}
        >
          <div className="relative rounded-xl border border-white/10 bg-zinc-950/90 shadow-2xl backdrop-blur-md overflow-hidden">
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-white/5 bg-zinc-950 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-[10px] text-zinc-400 flex items-center gap-1">
                <Bot className="h-3 w-3 text-primary" /> autonomous_agent.py
              </span>
              <span className="font-mono text-[9px] text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                ACTIVE GRAPH
              </span>
            </div>

            {/* Code view */}
            <div className="p-4 font-mono text-[11px] leading-relaxed text-zinc-300 overflow-x-auto select-none">
              <div className="mb-3 text-zinc-500 flex items-center justify-between border-b border-white/5 pb-2">
                <span>$ python -m agent.engine --mcp-server</span>
                <span className="text-[10px] text-green-400 font-bold bg-green-500/10 px-1.5 py-0.5 rounded">ONLINE</span>
              </div>
              
              <div className="text-left font-mono">
                {agentCodeSnippet.split('\n').map((line, idx) => (
                  <div key={idx} className="flex">
                    <span className="w-6 text-zinc-600 select-none text-right pr-3">{idx + 1}</span>
                    <span className="flex-1">
                      {line.startsWith('#') ? (
                        <span className="text-zinc-500">{line}</span>
                      ) : line.includes('from') || line.includes('import') || line.includes('class') || line.includes('def') || line.includes('async') ? (
                        <span className="text-violet-400">{line}</span>
                      ) : line.includes('@mcp.tool') || line.includes('StateGraph') ? (
                        <span className="text-primary font-semibold">{line}</span>
                      ) : (
                        line
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* simulated runtime output */}
              <div className="mt-4 border-t border-white/5 pt-3">
                <div className="text-zinc-500">$ agent --invoke "Audit system dependencies"</div>
                <div className="text-primary flex items-center gap-2 mt-1 font-semibold">
                  <span className="inline-block h-2 w-2 rounded-full bg-primary animate-ping" />
                  <span>[AGENTIC_STATE] Tool called: execute_system_audit() -&gt; Status: 200 OK</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
