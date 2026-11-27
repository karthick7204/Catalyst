'use client';

import React, { useState } from 'react';
import { TaskJob } from '../types/job';
import { GitCommit, Search, RefreshCw, Trash2 } from 'lucide-react';

interface QueueSidebarProps {
  jobs: TaskJob[];
  selectedJobId: string | null;
  onSelectJob: (id: string) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

function getDiffStats(diffText?: string | null): { additions: number; deletions: number } {
  if (!diffText) return { additions: 0, deletions: 0 };
  let additions = 0;
  let deletions = 0;
  const lines = diffText.split('\n');
  for (const line of lines) {
    if (line.startsWith('+') && !line.startsWith('+++')) additions++;
    if (line.startsWith('-') && !line.startsWith('---')) deletions++;
  }
  return { additions, deletions };
}

export function QueueSidebar({
  jobs,
  selectedJobId,
  onSelectJob,
  onRefresh,
  isRefreshing,
}: QueueSidebarProps) {
  const [filterTab, setFilterTab] = useState<'all' | 'review' | 'fixing' | 'merged'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isClearing, setIsClearing] = useState(false);
  const [showLatestOnly, setShowLatestOnly] = useState(true);

  // Group or deduplicate: when showLatestOnly is true, only show the most recent run per linearIssueIdentifier
  const displayableJobs = React.useMemo(() => {
    if (!showLatestOnly) return jobs;
    const seen = new Set<string>();
    const deduplicated: TaskJob[] = [];
    for (const job of jobs) {
      const key = job.linearIssueIdentifier || job.id;
      if (!seen.has(key)) {
        seen.add(key);
        deduplicated.push(job);
      }
    }
    return deduplicated;
  }, [jobs, showLatestOnly]);

  const reviewCount = displayableJobs.filter((j) => j.status === 'AWAITING_APPROVAL').length;
  const fixingCount = displayableJobs.filter((j) => ['CLONING', 'ANALYZING', 'FIXING', 'QUEUED'].includes(j.status)).length;
  const mergedCount = displayableJobs.filter((j) => ['PR_CREATED', 'APPROVED'].includes(j.status)).length;
  const failedCount = jobs.filter((j) => j.status === 'FAILED').length;

  const handleClearFailed = async () => {
    if (!confirm(`Are you sure you want to delete all ${failedCount} failed debug test run(s) from the database?`)) return;
    setIsClearing(true);
    try {
      await fetch('/api/jobs/failed', { method: 'DELETE' });
      onRefresh();
    } catch (err) {
      console.error('Failed to clear failed jobs', err);
    } finally {
      setIsClearing(false);
    }
  };

  const handleDeleteJob = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
      onRefresh();
    } catch (err) {
      console.error('Failed to delete job', err);
    }
  };

  const filteredJobs = displayableJobs.filter((job) => {
    // Tab filter
    if (filterTab === 'review' && job.status !== 'AWAITING_APPROVAL') return false;
    if (filterTab === 'fixing' && !['CLONING', 'ANALYZING', 'FIXING', 'QUEUED'].includes(job.status)) return false;
    if (filterTab === 'merged' && !['PR_CREATED', 'APPROVED'].includes(job.status)) return false;

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = job.linearIssueIdentifier.toLowerCase().includes(q);
      const matchTitle = job.linearIssueTitle.toLowerCase().includes(q);
      const matchRepo = job.githubRepo.toLowerCase().includes(q);
      return matchId || matchTitle || matchRepo;
    }

    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'AWAITING_APPROVAL':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-badge-reviewBg text-badge-reviewText border border-badge-reviewBorder dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            <span>Review Required</span>
          </span>
        );
      case 'PR_CREATED':
      case 'APPROVED':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-badge-mergedBg text-badge-mergedText border border-badge-mergedBorder dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>PR Created</span>
          </span>
        );
      case 'FIXING':
      case 'CLONING':
      case 'ANALYZING':
      case 'QUEUED':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-badge-fixingBg text-badge-fixingText border border-badge-fixingBorder dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse"></span>
            <span>Fixing</span>
          </span>
        );
      case 'FAILED':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-badge-failedBg text-badge-failedText border border-badge-failedBorder dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30">
            Failed
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-warm-panel dark:bg-slate-800 border border-warm-border dark:border-slate-700 text-warm-muted dark:text-slate-300">
            {status}
          </span>
        );
    }
  };

  return (
    <aside className="w-80 bg-warm-panel dark:bg-[#0c121e] border-r border-warm-border dark:border-[#1a2333] flex flex-col justify-between shrink-0 text-xs transition-colors duration-150">
      <div>
        {/* Top Header */}
        <div className="p-3.5 border-b border-warm-border dark:border-[#1a2333] flex items-center justify-between">
          <div className="flex items-center space-x-2 font-bold text-warm-text dark:text-slate-100">
            <span>Active Triages</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowLatestOnly(!showLatestOnly)}
              className={`px-2 py-0.5 rounded font-mono text-[10px] font-semibold border transition ${
                showLatestOnly
                  ? 'bg-primaryBtn-bg/10 text-primaryBtn-bg border-primaryBtn-bg/30 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30'
                  : 'bg-warm-surface dark:bg-slate-800 border-warm-border dark:border-slate-700 text-warm-muted dark:text-slate-400'
              }`}
              title={showLatestOnly ? 'Showing latest run per issue (click to show all history)' : 'Showing all historical runs (click to deduplicate)'}
            >
              {showLatestOnly ? 'Latest Only' : 'All Runs'}
            </button>
            <span className="px-2 py-0.5 rounded font-mono text-[11px] font-semibold bg-warm-surface dark:bg-slate-800 border border-warm-border dark:border-slate-700 text-warm-muted dark:text-slate-300">
              {displayableJobs.length} {showLatestOnly ? 'Issues' : 'Runs'}
            </span>
            <button
              onClick={onRefresh}
              className="text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white p-1 transition"
              title="Refresh queue"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Filter Input */}
        <div className="p-2.5 border-b border-warm-border dark:border-[#1a2333]">
          <div className="flex items-center justify-between bg-warm-surface dark:bg-[#111927] border border-warm-border dark:border-slate-700 rounded px-2.5 py-1 text-warm-muted dark:text-slate-300 text-[11px]">
            <div className="flex items-center space-x-1.5 w-full">
              <Search className="w-3 h-3 text-warm-subtle dark:text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Filter by ID, repo, title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-warm-text dark:text-slate-100 placeholder:text-warm-subtle dark:placeholder:text-slate-500 w-full text-[11px]"
              />
            </div>
            <kbd className="px-1 text-[10px] bg-warm-panel dark:bg-slate-800 border border-warm-border dark:border-slate-700 rounded text-warm-subtle dark:text-slate-400 font-mono">
              /
            </kbd>
          </div>

          {/* Filter Tabs & Clear Failed */}
          <div className="flex items-center justify-between mt-2 pt-1 border-t border-warm-border/60 dark:border-slate-800 text-[11px] font-medium">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setFilterTab('all')}
                className={`px-2 py-0.5 rounded transition ${
                  filterTab === 'all'
                    ? 'bg-primaryBtn-bg text-primaryBtn-text font-semibold shadow-sm'
                    : 'text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white'
                }`}
              >
                All ({displayableJobs.length})
              </button>
              <button
                onClick={() => setFilterTab('review')}
                className={`px-2 py-0.5 rounded transition ${
                  filterTab === 'review'
                    ? 'bg-primaryBtn-bg text-primaryBtn-text font-semibold shadow-sm'
                    : 'text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white'
                }`}
              >
                Review ({reviewCount})
              </button>
              <button
                onClick={() => setFilterTab('fixing')}
                className={`px-2 py-0.5 rounded transition ${
                  filterTab === 'fixing'
                    ? 'bg-primaryBtn-bg text-primaryBtn-text font-semibold shadow-sm'
                    : 'text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white'
                }`}
              >
                Fixing ({fixingCount})
              </button>
              <button
                onClick={() => setFilterTab('merged')}
                className={`px-2 py-0.5 rounded transition ${
                  filterTab === 'merged'
                    ? 'bg-primaryBtn-bg text-primaryBtn-text font-semibold shadow-sm'
                    : 'text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white'
                }`}
              >
                Merged ({mergedCount})
              </button>
            </div>

            {failedCount > 0 && (
              <button
                onClick={handleClearFailed}
                disabled={isClearing}
                className="text-[10px] text-rose-500 hover:text-rose-400 flex items-center space-x-1 transition font-medium"
                title="Clear all failed test debug runs"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear ({failedCount})</span>
              </button>
            )}
          </div>
        </div>

        {/* Card List */}
        <div className="overflow-y-auto max-h-[calc(100vh-210px)] p-2 space-y-2">
          {filteredJobs.length === 0 && (
            <div className="p-8 text-center text-warm-muted dark:text-slate-400 text-[11px]">
              <div className="w-8 h-8 rounded-full bg-warm-border/40 dark:bg-slate-800 mx-auto flex items-center justify-center mb-2 text-warm-subtle dark:text-slate-400">
                ✓
              </div>
              <p className="font-semibold text-warm-text dark:text-slate-200">Queue Empty</p>
              <p className="text-[10px] text-warm-subtle dark:text-slate-400 mt-0.5">No matching tickets in queue.</p>
            </div>
          )}

          {filteredJobs.map((job) => {
            const isSelected = job.id === selectedJobId;
            const stats = getDiffStats(job.diffContent);
            const isJobFailed = job.status === 'FAILED';

            return (
              <div
                key={job.id}
                onClick={() => onSelectJob(job.id)}
                className={`p-3 rounded-lg border transition cursor-pointer text-left group relative ${
                  isSelected
                    ? 'bg-warm-surface dark:bg-[#162032] border-primaryBtn-bg shadow-sm ring-1 ring-primaryBtn-bg/30'
                    : 'bg-warm-surface dark:bg-[#111927] border-warm-border dark:border-[#1e2a3c] hover:bg-warm-panel dark:hover:bg-[#172235] hover:border-warm-borderDark dark:hover:border-slate-700'
                }`}
              >
                {/* ID & Status */}
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center space-x-1.5 font-mono text-[11px] font-bold text-warm-text dark:text-slate-100">
                    <span className="px-1.5 py-0.5 bg-warm-panel dark:bg-[#1d293d] border border-warm-border dark:border-slate-700 rounded text-warm-text dark:text-slate-200">
                      {job.linearIssueIdentifier}
                    </span>
                    <span className="text-[10px] text-warm-subtle dark:text-slate-400 font-normal">v3</span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {getStatusBadge(job.status)}
                    {isJobFailed && (
                      <button
                        onClick={(e) => handleDeleteJob(job.id, e)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-400 transition"
                        title="Remove failed ticket"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h4 className="text-[12px] font-medium text-warm-text dark:text-slate-100 line-clamp-2 leading-snug mb-2">
                  {job.linearIssueTitle}
                </h4>

                {/* Metadata Row */}
                <div className="flex items-center justify-between text-[10px] text-warm-muted dark:text-slate-400 pt-1 border-t border-warm-border/50 dark:border-[#1e2a3c]">
                  <span className="flex items-center space-x-1 truncate max-w-[170px]">
                    <GitCommit className="w-3 h-3 text-warm-subtle dark:text-slate-400 shrink-0" />
                    <span className="truncate text-warm-muted dark:text-slate-300">{job.githubRepo}</span>
                  </span>

                  <span className="px-1.5 py-0.5 bg-warm-panel dark:bg-[#1d293d] border border-warm-border dark:border-slate-700 rounded font-mono text-warm-muted dark:text-slate-300">
                    +{stats.additions} -{stats.deletions}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Footer Status */}
      <div className="p-3 border-t border-warm-border dark:border-[#1a2333] bg-warm-surface/60 dark:bg-[#0c121e] flex items-center justify-between text-[10px] text-warm-muted dark:text-slate-400 font-mono">
        <span className="text-warm-muted dark:text-slate-400">Worker PID: 4091</span>
        <span className="flex items-center space-x-1 text-emerald-500 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span>Daemon Healthy</span>
        </span>
      </div>
    </aside>
  );
}
