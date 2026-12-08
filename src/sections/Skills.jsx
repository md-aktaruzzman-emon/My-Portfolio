import React from 'react';
import { capabilityDomains } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 border-t border-border-subtle scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
            02. Technical Stack
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-text-main font-sans">
            Core Engineering Capabilities
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-muted leading-relaxed">
            Technologies and systems grouped by how I apply them in coursework, repositories, and prototypes.
          </p>
        </div>

        {/* Clean 2x2 Capability Matrix (No arbitrary percentage bars per R-17) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilityDomains.map((domain) => {
            const Icon = domain.icon;
            return (
              <div
                key={domain.title}
                className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3.5 pb-5 mb-5 border-b border-border-subtle">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary shrink-0">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg text-text-main">
                        {domain.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-muted mt-1 leading-relaxed">
                        {domain.summary}
                      </p>
                    </div>
                  </div>

                  <dl className="space-y-4">
                    {domain.items.map((item) => (
                      <div key={item.name} className="space-y-1">
                        <div className="flex items-center justify-between gap-3">
                          <dt className="font-sans text-sm font-semibold text-text-main">
                            {item.name}
                          </dt>
                          <dd className="font-mono text-xs text-primary bg-primary-soft px-2 py-0.5 rounded">
                            {item.tier}
                          </dd>
                        </div>
                        <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
