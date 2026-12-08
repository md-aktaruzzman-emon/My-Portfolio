import React from 'react';
import { FileText, Printer, Eye, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ResumeSection({ onOpenResume, onPrintResume }) {
  return (
    <section id="resume" className="no-print relative py-20 sm:py-24 border-t border-border-subtle scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
            05. Curriculum Vitae
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-text-main font-sans">
            Resume Preview &amp; Print Export
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-muted max-w-2xl">
            Inspect my formatted CV in the browser or export a clean A4 PDF directly via your browser print dialog.
          </p>
        </div>

        <div className="rounded-xl border border-border-strong bg-surface p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-soft text-primary shrink-0">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-xl text-text-main">
                    {personalInfo.name}
                  </h3>
                  <p className="font-mono text-xs text-primary">{personalInfo.subTitle}</p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                {personalInfo.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-secondary">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>UAP CSE ({personalInfo.yearSemester})</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>C / C++, Python, SQL &amp; JavaScript</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Public GitHub Repositories</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Available for Internships</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 rounded-xl border border-border-subtle bg-subtle p-6">
              <button
                type="button"
                onClick={onOpenResume}
                className="flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-3 text-sm font-semibold text-primary-fg transition-colors min-h-[44px]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Open Interactive CV</span>
              </button>

              <button
                type="button"
                onClick={onPrintResume}
                className="flex items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface hover:border-primary px-5 py-3 text-sm font-semibold text-text-main transition-colors min-h-[44px]"
              >
                <Printer className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Save / Print Resume (PDF)</span>
              </button>

              <p className="font-mono text-xs text-text-muted text-center pt-1">
                Formatted for A4 PDF export
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
