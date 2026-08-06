import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle2, GitBranch, ChevronRight, X } from 'lucide-react';
import { GithubIcon as Github } from '../components/CustomIcons';
import { projects } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'Software Engineering', 'Systems & Algorithms', 'Systems & Cyber'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="text-left">
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary">03. Production Repositories</h2>
            <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
              Featured Software Engineering Case Studies
            </h3>
            <p className="mt-2 text-xs text-zinc-400 font-sans max-w-lg">
              Inspected directly from my verified public GitHub account (<strong className="text-zinc-200">@md-aktaruzzman-emon</strong>).
            </p>
          </div>

          {/* Filtering Bar */}
          <div className="flex flex-wrap gap-2 bg-zinc-950/70 p-1.5 rounded-xl border border-white/10 select-none self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-[11px] font-semibold tracking-wide cursor-pointer transition-all duration-200 ${
                  filter === cat
                    ? 'bg-primary text-zinc-950 shadow-md shadow-primary/25 font-bold'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid Container */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <SpotlightCard className="flex flex-col h-full justify-between p-6 rounded-xl border border-white/10 bg-zinc-950/60">
                  <div>
                    {/* Project Header (Repo & Status) */}
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-1.5">
                        <GitBranch className="h-3.5 w-3.5 text-primary" />
                        <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded uppercase tracking-wider">
                          {project.repoName}
                        </span>
                      </div>
                      <span className={`font-mono text-[9px] px-2 py-0.5 rounded-full font-semibold ${
                        project.status === 'Completed'
                          ? 'text-green-400 bg-green-500/10 border border-green-500/20'
                          : 'text-yellow-400 bg-yellow-500/10 border border-yellow-500/20'
                      }`}>
                        {project.status}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <h4 className="font-sans font-bold text-base text-zinc-100 tracking-wide mb-1">
                      {project.title}
                    </h4>
                    <div className="font-mono text-[11px] text-zinc-400 mb-3">
                      {project.tagline}
                    </div>

                    {/* Description */}
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Core Features List */}
                    <ul className="space-y-2 mb-6">
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex gap-2 items-start text-[11px] text-zinc-300 font-sans">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    {/* Technology Stack tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="font-mono text-[9px] text-zinc-300 bg-zinc-900 border border-white/10 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links & Case Study Trigger */}
                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-[10px] font-bold text-zinc-300 hover:text-primary transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        <span>Repository</span>
                      </a>

                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="flex items-center gap-1 font-mono text-[10px] font-semibold text-primary hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Case Details</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Case Study Modal */}
        <AnimatePresence>
          {activeModalProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-zinc-950 border border-white/15 max-w-2xl w-full rounded-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto space-y-6 text-left"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="font-mono text-xs text-primary font-bold">{activeModalProject.repoName}</span>
                    <h3 className="text-2xl font-bold text-white mt-1">{activeModalProject.title}</h3>
                  </div>
                  <button 
                    onClick={() => setActiveModalProject(null)}
                    className="text-zinc-400 hover:text-white p-2 rounded-lg bg-zinc-900 border border-white/10 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-zinc-300">
                  <div>
                    <strong className="text-white block mb-1 font-mono uppercase text-[11px]">Problem Solved:</strong>
                    <p className="bg-zinc-900/60 p-3 rounded-lg border border-white/5">{activeModalProject.problemSolved}</p>
                  </div>

                  <div>
                    <strong className="text-white block mb-1 font-mono uppercase text-[11px]">Key Architectural Features:</strong>
                    <ul className="space-y-2 bg-zinc-900/60 p-4 rounded-lg border border-white/5">
                      {activeModalProject.features.map((f, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <strong className="text-white block mb-1 font-mono uppercase text-[11px]">What I Learned:</strong>
                    <p className="bg-zinc-900/60 p-3 rounded-lg border border-white/5">{activeModalProject.whatILearned}</p>
                  </div>

                  <div>
                    <strong className="text-white block mb-1 font-mono uppercase text-[11px]">Future Roadmap:</strong>
                    <p className="bg-zinc-900/60 p-3 rounded-lg border border-white/5">{activeModalProject.futureImprovements}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                  <span className="font-mono text-[10px] text-zinc-500">
                    Live Demo: {activeModalProject.demo ? 'Available' : 'Not available'}
                  </span>
                  <a
                    href={activeModalProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-primary text-zinc-950 font-bold rounded-lg text-xs flex items-center gap-2"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
