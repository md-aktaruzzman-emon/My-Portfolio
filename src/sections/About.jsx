import React, { useState } from 'react';
import { GraduationCap, Briefcase, Compass, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { personalInfo, educationData, experienceData, engineeringFocus } from '../data/portfolioData';

export default function About() {
  const [activeTab, setActiveTab] = useState('education');

  const tabs = [
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'experience', label: 'Practice & Labs', icon: Briefcase },
    { id: 'focus', label: 'Current Focus', icon: Compass }
  ];

  return (
    <section id="about" className="relative py-20 sm:py-24 border-t border-border-subtle scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Editorial Bio */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                03. Background &amp; Credentials
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-text-main font-sans">
                Bridging Low-Level Systems &amp; Practical AI
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
              <p>
                I am a {personalInfo.yearSemester} Computer Science &amp; Engineering undergraduate at the{' '}
                <strong className="text-text-main font-semibold">{personalInfo.university}</strong> in{' '}
                {personalInfo.location}.
              </p>
              <p>
                My academic and independent projects focus on understanding software end-to-end: writing bounds-checked C and C++ utilities, normalizing relational SQL databases, and building Python agent pipelines with RAG and Model Context Protocol (MCP).
              </p>
              <p>
                Rather than treating abstractions as black boxes, I prioritize data integrity, readable codebases, and verifiable behavior across every project.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Tabbed History (Consolidates Education, Practice & Focus) */}
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Background details"
              className="inline-flex flex-wrap gap-1.5 rounded-lg border border-border-subtle bg-surface p-1 mb-6"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors min-h-[40px] ${
                      isActive
                        ? 'bg-primary text-primary-fg font-semibold'
                        : 'text-text-muted hover:text-text-main'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {activeTab === 'education' && (
              <div role="tabpanel" className="space-y-4">
                {educationData.map((edu) => (
                  <article
                    key={edu.degree}
                    className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <h3 className="font-sans font-bold text-lg text-text-main">
                          {edu.degree}
                        </h3>
                        <p className="font-mono text-xs text-primary font-medium mt-0.5">
                          {edu.institution}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3 font-mono text-xs text-text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {edu.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {edu.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-text-secondary leading-relaxed">
                      {edu.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-subtle px-2.5 py-1 font-mono text-xs text-text-secondary"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                          {course}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {activeTab === 'experience' && (
              <div role="tabpanel" className="space-y-4">
                {experienceData.map((item) => (
                  <article
                    key={item.role}
                    className="rounded-xl border border-border-subtle bg-surface p-6 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="font-sans font-bold text-lg text-text-main">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-text-muted">{item.period}</span>
                    </div>
                    <p className="font-mono text-xs text-primary font-medium">{item.entity}</p>
                    <ul className="space-y-2 pt-1">
                      {item.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}

            {activeTab === 'focus' && (
              <div role="tabpanel" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {engineeringFocus.map((item) => (
                  <article
                    key={item.area}
                    className="rounded-xl border border-border-subtle bg-surface p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-primary bg-primary-soft px-2 py-0.5 rounded">
                        {item.status}
                      </span>
                    </div>
                    <h3 className="font-sans font-bold text-base text-text-main">
                      {item.area}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
