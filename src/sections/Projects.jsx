import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle2, GitBranch, Search, Eye } from 'lucide-react';
import { GithubIcon as Github } from '../components/CustomIcons';
import { projects } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Projects({ onOpenCaseStudy }) {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'AI & Agents', 'Systems & Cyber', 'Full-Stack & DB'];

  const filteredProjects = projects.filter(p => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const matchesSearch = searchQuery === '' || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header, Search, and Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="text-left">
            <h2 className="text-xs font-mono uppercase tracking-widest text-primary">03. Project Case Studies</h2>
            <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
              Featured GitHub &amp; Engineering Projects
            </h3>
            <p className="mt-2 text-xs text-zinc-400 font-sans max-w-lg">
              Click any project to open the full technical case study (problem solved, architecture, and challenges).
            </p>
          </div>

          {/* Filtering & Search Bar */}
          <div className="flex flex-col sm:flex-row gap-3 self-start md:self-auto w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex items-center">
              <Search className="absolute left-3 h-3.5 w-3.5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search projects or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-56 rounded-lg border border-white/10 bg-zinc-950/80 pl-9 pr-4 py-1.5 font-sans text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 bg-zinc-950/60 p-1 rounded-lg border border-white/5 select-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1 rounded-md text-[11px] font-semibold tracking-wide cursor-pointer transition-all duration-200 ${
                    filter === cat
                      ? 'bg-primary text-zinc-950 shadow-md shadow-primary/25'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid Container */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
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
                <SpotlightCard className="flex flex-col h-full justify-between p-6 sm:p-8">
                  <div>
                    {/* Project Header (Category and Status) */}
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <GitBranch className="h-3.5 w-3.5 text-primary" />
                        <span className="font-mono text-[10px] font-bold text-primary bg-primary/5 border border-primary/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {project.repoName}
                        </span>
                      </div>
                      <span className={`font-mono text-[9px] px-2.5 py-0.5 rounded-full font-semibold ${
                        project.status === 'Completed'
                          ? 'text-green-400 bg-green-400/5 border border-green-400/10'
                          : 'text-yellow-400 bg-yellow-400/5 border border-yellow-400/10'
                      }`}>
                        {project.status}
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="font-sans font-extrabold text-xl text-zinc-100 tracking-tight mb-3">
                      {project.title}
                    </h4>

                    {/* Description */}
                    <p className="font-sans text-xs text-zinc-300 leading-relaxed mb-6">
                      {project.shortDescription || project.description}
                    </p>

                    {/* Core Features List */}
                    <ul className="space-y-2 mb-6">
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-[11px] text-zinc-400 font-sans">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span className="leading-normal">{feature}</span>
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

                    {/* Action Bar: Case Study trigger & Code Link */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-4">
                      {/* Case Study Trigger Button */}
                      <button
                        onClick={() => onOpenCaseStudy(project)}
                        className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Case Study Deep-Dive</span>
                      </button>

                      <div className="flex items-center gap-4">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-zinc-400 hover:text-white transition-colors"
                        >
                          <Github className="h-4 w-4" />
                          <span>Code</span>
                        </a>

                        {project.demo ? (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-primary hover:underline transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Demo</span>
                          </a>
                        ) : (
                          <span className="font-mono text-[9px] text-zinc-600">
                            Demo: N/A
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="py-12 text-center text-zinc-500 font-mono text-xs">
            No matching projects found for "{searchQuery}".
          </div>
        )}

      </div>
    </section>
  );
}
