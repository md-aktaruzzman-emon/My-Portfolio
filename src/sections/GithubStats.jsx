import React, { useState, useEffect, useCallback } from 'react';
import { GitBranch, Star, ExternalLink, RefreshCw, AlertCircle, FolderGit2 } from 'lucide-react';
import { GithubIcon as Github } from '../components/CustomIcons';
import { personalInfo } from '../data/portfolioData';

export default function GithubStats() {
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchGitHubData = useCallback(async () => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${personalInfo.githubUsername}`),
        fetch(`https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=6`)
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API returned ${userRes.status} / ${reposRes.status}`);
      }

      const userData = await userRes.json();
      const reposData = await reposRes.json();
      setProfile(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);
      setStatus('ready');
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to reach GitHub API right now.');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    fetchGitHubData();
  }, [fetchGitHubData]);

  const topLanguages = Array.from(
    new Set(repos.map((r) => r.language).filter(Boolean))
  );

  return (
    <section id="github-stats" className="relative py-20 sm:py-24 border-t border-border-subtle scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              04. Live GitHub Activity
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-text-main font-sans">
              Public Repositories &amp; Open Source
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-muted max-w-2xl">
              Live data pulled directly from <span className="font-mono text-text-secondary">api.github.com/users/{personalInfo.githubUsername}</span>.
            </p>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface hover:border-primary px-4 py-2.5 text-sm font-medium text-text-main transition-colors self-start sm:self-auto min-h-[44px]"
          >
            <Github className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Open GitHub Profile</span>
            <ExternalLink className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
          </a>
        </div>

        {/* Loading State (R-27) */}
        {status === 'loading' && (
          <div className="rounded-xl border border-border-subtle bg-surface p-8 space-y-4" role="status">
            <div className="flex items-center gap-3 text-sm font-mono text-text-secondary">
              <RefreshCw className="h-4 w-4 animate-spin text-primary" aria-hidden="true" />
              <span>Loading live profile and repositories for @{personalInfo.githubUsername}...</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="h-28 rounded-lg border border-border-subtle bg-subtle p-4 animate-pulse" />
              ))}
            </div>
          </div>
        )}

        {/* Error / Rate-Limit State (R-27) */}
        {status === 'error' && (
          <div className="rounded-xl border border-border-strong bg-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-status-warn shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-text-main">
                  Live GitHub feed temporarily unavailable
                </h3>
                <p className="text-xs sm:text-sm text-text-muted mt-1">
                  {errorMsg}. You can still inspect all repositories directly on GitHub.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={fetchGitHubData}
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-subtle hover:border-primary px-4 py-2.5 text-xs font-semibold text-text-main shrink-0 min-h-[44px]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry Fetch</span>
            </button>
          </div>
        )}

        {/* Ready State */}
        {status === 'ready' && profile && (
          <div className="space-y-6">
            {/* Real Verified Profile Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-xl border border-border-subtle bg-surface p-5">
                <div className="text-xs font-mono text-text-muted uppercase">Public Repos</div>
                <div className="text-2xl font-bold text-text-main mt-1 tabular-nums">
                  {profile.public_repos ?? 0}
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface p-5">
                <div className="text-xs font-mono text-text-muted uppercase">Followers</div>
                <div className="text-2xl font-bold text-text-main mt-1 tabular-nums">
                  {profile.followers ?? 0}
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface p-5">
                <div className="text-xs font-mono text-text-muted uppercase">Following</div>
                <div className="text-2xl font-bold text-text-main mt-1 tabular-nums">
                  {profile.following ?? 0}
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface p-5">
                <div className="text-xs font-mono text-text-muted uppercase">Languages Detected</div>
                <div className="text-sm font-semibold text-text-main mt-2 truncate">
                  {topLanguages.length > 0 ? topLanguages.join(', ') : 'Multiple'}
                </div>
              </div>
            </div>

            {/* Empty Repos State */}
            {repos.length === 0 ? (
              <div className="rounded-xl border border-border-subtle bg-surface p-8 text-center text-sm text-text-muted">
                No public repositories returned for @{personalInfo.githubUsername}.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-border-subtle bg-surface hover:border-primary p-5 flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary truncate">
                          <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{repo.name}</span>
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 text-text-muted group-hover:text-primary shrink-0" aria-hidden="true" />
                      </div>
                      <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 leading-relaxed">
                        {repo.description || 'Public GitHub repository.'}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between text-xs font-mono text-text-muted">
                      <span>{repo.language || 'Code'}</span>
                      <span className="inline-flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.forks_count}
                        </span>
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
