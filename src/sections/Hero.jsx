import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, ShieldCheck, Mail, Cpu, Terminal } from 'lucide-react';
import { GithubIcon as Github } from '../components/CustomIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onToast }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const codeString = `// sentinel_sys.c - Secure packet interceptor
#include <stdio.h>
#include <sys/socket.h>
#include <netinet/ip.h>

void process_packet(uint8_t *buf, int len) {
    struct iphdr *ip = (struct iphdr *)(buf + 14);
    
    // Mitigate potential buffer overflow
    if (len > IP_MAXPACKET || len < sizeof(struct iphdr)) {
        log_security_alert("SYS_BOUNDS_VIOLATION");
        return;
    }

    if (ip->protocol == IPPROTO_TCP) {
        audit_tcp_stream(buf, len);
    }
}`;

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    onToast("Email copied to clipboard!");
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Glow using dynamic theme classes */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-r from-primary/5 to-secondary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Typography & CTAs */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start text-left z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Status Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-3 py-1 font-mono text-[10px] text-primary font-medium tracking-wide uppercase mb-6"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Systems programming & Defensive Security</span>
          </motion.div>

          {/* Large Title */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight font-sans"
          >
            Building robust <span className="text-gradient">systems</span>.<br />
            Securing the digital core.
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="mt-6 text-sm sm:text-base text-zinc-400 max-w-xl font-sans font-normal leading-relaxed"
          >
            Hi, I'm <strong className="text-zinc-200 font-semibold">{personalInfo.name}</strong>, a {personalInfo.subTitle}. I construct high-performance software pipelines and study defensive architectures from the compiler to the protocol layer.
          </motion.p>

          {/* Buttons/CTAs */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 flex flex-wrap gap-4 items-center"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-all duration-200 cursor-pointer hover:shadow-lg hover:shadow-primary/30"
            >
              <span>Initialize Contact</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/40 hover:bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-colors duration-200 cursor-pointer"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Profile</span>
            </a>

            <button
              onClick={copyEmail}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/40 hover:bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-zinc-300 transition-colors duration-200 cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>Copy Email</span>
            </button>
          </motion.div>

          {/* Secondary Subtitle */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 flex items-center gap-6 font-mono text-[10px] text-zinc-500 uppercase tracking-widest"
          >
            <span className="flex items-center gap-1.5"><Cpu className="h-3.5 w-3.5 text-zinc-600" /> C / C++</span>
            <span className="flex items-center gap-1.5"><Terminal className="h-3.5 w-3.5 text-zinc-600" /> Linux API</span>
          </motion.div>
        </motion.div>

        {/* Right Column: Code Simulation Terminal Mockup */}
        <motion.div 
          className="lg:col-span-5 w-full z-10"
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, delay: 0.3 }}
        >
          <div className="relative rounded-xl border border-white/10 bg-zinc-950/80 shadow-2xl backdrop-blur-md overflow-hidden">
            {/* Terminal Window Header bar */}
            <div className="flex items-center justify-between border-b border-white/5 bg-zinc-950 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-[10px] text-zinc-500">GCC Compiler v14.1.0</span>
              <div className="w-10" />
            </div>

            {/* Code simulation view */}
            <div className="p-5 font-mono text-[11px] leading-relaxed text-zinc-300 overflow-x-auto select-none">
              <div className="mb-4 text-zinc-500 flex items-center justify-between border-b border-white/5 pb-2">
                <span>$ gcc -Wall -O3 sentinel_sys.c -o sentinel</span>
                <span className="text-[10px] text-green-500 font-bold bg-green-500/10 px-1.5 py-0.5 rounded">SUCCESS</span>
              </div>
              
              <div className="text-left font-mono">
                {codeString.split('\n').map((line, idx) => {
                  const highlightLine = (l) => {
                    if (l.startsWith('//')) return <span className="text-zinc-500">{l}</span>;
                    if (l.startsWith('#')) return <span className="text-pink-400">{l}</span>;
                    
                    const keywords = ['void', 'if', 'return', 'struct', 'int', 'char', 'uint8_t', 'sizeof'];
                    const regex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'g');
                    const parts = l.split(regex);
                    
                    return parts.map((part, i) => {
                      if (keywords.includes(part)) {
                        return <span key={i} className="text-violet-400">{part}</span>;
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

              {/* simulated output */}
              <div className="mt-4 border-t border-white/5 pt-3">
                <div className="text-zinc-500">$ ./sentinel --daemon</div>
                <div className="text-primary flex items-center gap-1.5 mt-1 animate-pulse">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>[SENTINEL_SYS] Listening on raw interface eth0...</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
