import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle2, GitBranch, Search, Eye, RotateCcw } from 'lucide-react';
import { GithubIcon as Github } from '../components/CustomIcons';
import { projects } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Projects({ onOpenCaseStudy }) {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Full-Stack & DB', 'Systems & Cyber', 'AI & Agents'];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProjects = projects.filter((p) => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const summaryText = (p.shortDescription || p.description || '').toLowerCase();
    const matchesSearch =
      normalizedQuery === '' ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.repoName.toLowerCase().includes(normalizedQuery) ||
      summaryText.includes(normalizedQuery) ||
      p.tags.some((t) => t.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesSearch;
  });

  const showFlagshipLayout = filter === 'All' && normalizedQuery === '';
  const flagship = showFlagshipLayout ? filteredProjects.find((p) => p.featured) : null;
  const secondaryProjects = flagship
    ? filteredProjects.filter((p) => p.id !== flagship.id)
    : filteredProjects;

  const getStatusClass = (status) => {
    if (status === 'Completed') return 'text-status-ok border-border-strong bg-subtle';
    return 'text-status-warn border-border-strong bg-subtle';
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24 border-t border-border-subtle scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Single-Row Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              01. Selected Work
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-text-main font-sans">
              Engineering Case Studies &amp; Repositories
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-muted max-w-2xl">
              Production coursework, systems exercises, and AI prototypes. Select any card to inspect the architecture breakdown.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex items-center">
              <label htmlFor="project-search" className="sr-only">
                Search projects or technologies
              </label>
              <Search className="absolute left-3 h-4 w-4 text-text-muted pointer-events-none" aria-hidden="true" />
              <input
                id="project-search"
                type="search"
                placeholder="Filter by name or stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-56 rounded-lg border border-border-strong bg-surface pl-9 pr-3 py-2 text-sm text-text-main placeholder:text-text-muted outline-none focus:border-primary min-h-[44px]"
              />
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1 bg-surface p-1 rounded-lg border border-border-subtle"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors min-h-[36px] ${
                    filter === cat
                      ? 'bg-primary text-primary-fg'
                      : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Flagship Spotlight Card (Breaks card uniformity per R-14) */}
        {flagship && (
          <SpotlightCard className="mb-8 p-6 sm:p-8 border-border-strong">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-primary bg-primary-soft px-2.5 py-1 rounded-md">
                    Flagship Project
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary bg-subtle border border-border-subtle px-2.5 py-1 rounded-md">
                    <GitBranch className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {flagship.repoName}
                  </span>
                  <span className={`font-mono text-xs px-2.5 py-1 rounded-md border ${getStatusClass(flagship.status)}`}>
                    {flagship.status}
                  </span>
                </div>

                <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-text-main tracking-tight">
                  {flagship.title}
                </h3>

                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {flagship.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {flagship.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs text-text-secondary bg-subtle border border-border-subtle px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(flagship)}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-4 py-2.5 text-sm font-semibold text-primary-fg transition-colors min-h-[44px]"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Read Case Study</span>
                  </button>

                  <a
                    href={flagship.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-subtle hover:border-primary px-4 py-2.5 text-sm font-medium text-text-main transition-colors min-h-[44px]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-border-subtle bg-subtle p-5 space-y-4">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-1.5">
                    Architecture Summary
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {flagship.architecture}
                  </p>
                </div>

                <div className="border-t border-border-subtle pt-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-text-muted font-semibold mb-2.5">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {flagship.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-text-secondary">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </SpotlightCard>
        )}

        {/* Supporting Projects Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 ${secondaryProjects.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'} gap-6`}
        >
          <AnimatePresence mode="popLayout">
            {secondaryProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.25 }}
              >
                <SpotlightCard className="flex flex-col h-full justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{project.repoName}</span>
                      </span>
                      <span className={`font-mono text-xs px-2.5 py-0.5 rounded-md border ${getStatusClass(project.status)}`}>
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-sans font-bold text-lg text-text-main tracking-tight mb-2.5">
                      {project.title}
                    </h3>

                    <p className="font-sans text-sm text-text-secondary leading-relaxed mb-5">
                      {project.shortDescription}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {project.features.slice(0, 2).map((feature, idx) => (
                        <li key={idx} className="flex gap-2 items-start text-xs text-text-muted leading-relaxed">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs text-text-secondary bg-subtle border border-border-subtle px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-border-subtle pt-4 gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary hover:underline min-h-[36px]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Case Study</span>
                      </button>

                      <div className="flex items-center gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text-secondary hover:text-text-main transition-colors"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>{project.repoVerified ? 'Repo' : 'GitHub Profile'}</span>
                        </a>

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Honest Empty State (R-27) */}
        {filteredProjects.length === 0 && (
          <div className="mt-6 rounded-xl border border-border-subtle bg-surface p-8 text-center space-y-3">
            <p className="text-sm text-text-secondary">
              No projects matched <span className="font-mono text-text-main">"{searchQuery}"</span> in {filter}.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-subtle px-4 py-2 text-xs font-semibold text-text-main hover:border-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
