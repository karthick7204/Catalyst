'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Terminal,
  Globe,
  Laptop,
  GitPullRequest,
  CheckCircle2,
  Layers,
  Zap,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  Search,
  Sliders,
  CheckSquare,
  AlertCircle,
  Eye,
  GitCommit,
  Sparkles,
  Inbox
} from 'lucide-react';

type UserGuideTab =
  | 'linear-workflow'
  | 'web-dashboard'
  | 'desktop-app'
  | 'cli-workflow'
  | 'github-pr'
  | 'queue-hygiene';

export function DocsSection() {
  const [activeTab, setActiveTab] = useState<UserGuideTab>('linear-workflow');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const navItems: { id: UserGuideTab; title: string; subtitle: string; icon: any; step: string }[] = [
    {
      id: 'linear-workflow',
      title: '1. Filing a Bug in Linear',
      subtitle: 'How to trigger the AI agent',
      icon: Layers,
      step: 'Step 1'
    },
    {
      id: 'web-dashboard',
      title: '2. Web Dashboard Walkthrough',
      subtitle: 'Triage, inspect diffs & approve',
      icon: Globe,
      step: 'Step 2'
    },
    {
      id: 'desktop-app',
      title: '3. Desktop Client Guide',
      subtitle: 'Push alerts & background triage',
      icon: Laptop,
      step: 'Step 3'
    },
    {
      id: 'cli-workflow',
      title: '4. Terminal CLI Manual',
      subtitle: 'Triage & fix from your shell',
      icon: Terminal,
      step: 'Step 4'
    },
    {
      id: 'github-pr',
      title: '5. Reviewing the GitHub PR',
      subtitle: 'Merged branches & Linear sync',
      icon: GitPullRequest,
      step: 'Step 5'
    },
    {
      id: 'queue-hygiene',
      title: '6. Queue & Retry Controls',
      subtitle: 'Deduplication, clear & filters',
      icon: Sliders,
      step: 'Step 6'
    },
  ];

  return (
    <section id="docs" className="py-24 border-t border-warm-border dark:border-[#192233] bg-warm-surface/50 dark:bg-[#070b13] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold tracking-widest text-amber-600 dark:text-amber-400 uppercase mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>User Guide &amp; How-To Manual</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-warm-text dark:text-white tracking-tight">
              How to Use Catalyst &amp; PatchCraft
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-xs sm:text-sm text-warm-muted dark:text-slate-400 max-w-md">
            A practical, step-by-step developer manual: how to trigger the agent from Linear, inspect live code diffs, approve PRs, and operate the CLI.
          </p>
        </div>

        {/* 2-Column Documentation Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Topic Navigation */}
          <div className="lg:col-span-4 space-y-1.5 bg-warm-panel/70 dark:bg-[#0c121e] border border-warm-border dark:border-[#1a2333] p-2.5 rounded-2xl shadow-sm">
            <div className="px-3 py-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-warm-muted dark:text-slate-400">
              User Guide Topics
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition ${
                    isActive
                      ? 'bg-warm-surface dark:bg-[#151f30] text-warm-text dark:text-white border border-warm-border dark:border-amber-500/30 shadow-sm'
                      : 'text-warm-muted dark:text-slate-400 hover:bg-warm-surface/50 dark:hover:bg-[#101726] hover:text-warm-text dark:hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                          : 'bg-warm-border/50 dark:bg-slate-800 text-warm-subtle dark:text-slate-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold leading-tight flex items-center space-x-2">
                        <span>{item.title}</span>
                      </div>
                      <div className="text-[11px] text-warm-subtle dark:text-slate-400 mt-0.5 font-normal">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      : 'text-warm-subtle dark:text-slate-500'
                  }`}>
                    {item.step}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Topic Content Guide */}
          <div className="lg:col-span-8 bg-warm-surface dark:bg-[#0c121e] border border-warm-border dark:border-[#1a2333] rounded-2xl p-6 sm:p-8 text-xs shadow-sm min-h-[580px]">
            {/* GUIDE 1: LINEAR WORKFLOW */}
            {activeTab === 'linear-workflow' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-3">
                    <Layers className="w-3 h-3" />
                    <span>How to Trigger the Autonomous Agent</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Step 1: File a Ticket in Linear
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    You do not need to open a terminal or run scripts to start an AI repair. Simply file a normal issue in Linear, and Catalyst automatically goes to work.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-3">
                    <h4 className="font-bold text-warm-text dark:text-slate-100 flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-mono text-[10px]">A</span>
                      <span>What to write in the Linear issue:</span>
                    </h4>
                    <div className="p-3 bg-warm-surface dark:bg-[#0b101c] rounded-lg border border-warm-border dark:border-slate-800 text-[11px] font-mono space-y-1.5 text-warm-text dark:text-slate-300">
                      <div><strong className="text-amber-600 dark:text-amber-400">Title:</strong> Fix discount code calculation causing NaN on checkout</div>
                      <div><strong className="text-amber-600 dark:text-amber-400">Repository:</strong> github.com/karthick7204/catalyst-demo-repo</div>
                      <div><strong className="text-amber-600 dark:text-amber-400">Description:</strong> When users apply code &apos;SAVE20&apos; with an empty cart, checkout total returns NaN. Expected: total should stay 0.00.</div>
                      <div><strong className="text-amber-600 dark:text-amber-400">Labels:</strong> <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400 text-[10px]">ai-fix</span> or <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 text-[10px]">bug</span></div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-3">
                    <h4 className="font-bold text-warm-text dark:text-slate-100 flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-mono text-[10px]">B</span>
                      <span>What happens immediately in Linear:</span>
                    </h4>
                    <ul className="list-disc list-inside space-y-1.5 text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      <li>Catalyst catches the ticket webhook and acknowledges receipt within 50ms.</li>
                      <li>It posts an automated comment: <em>&ldquo;🤖 Catalyst picked up this issue. Reproducing in isolated sandbox...&rdquo;</em></li>
                      <li>It attaches a direct link to the <strong>PatchCraft Triage Workspace</strong>.</li>
                      <li>Once verified by tests, Catalyst posts: <em>&ldquo;✅ Patch verified with 100% test pass. Review &amp; approve to open GitHub PR.&rdquo;</em></li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* GUIDE 2: WEB DASHBOARD */}
            {activeTab === 'web-dashboard' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 mb-3">
                    <Globe className="w-3 h-3" />
                    <span>Browser-Based Developer Interface</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Step 2: Using the PatchCraft Web Dashboard
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    Open <code className="px-1.5 py-0.5 rounded bg-warm-panel dark:bg-slate-800 font-mono text-[11px] text-amber-500">http://localhost:3001/dashboard</code> to review, inspect, and approve AI-generated bug fixes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c]">
                    <div className="font-bold text-warm-text dark:text-slate-200 mb-1 flex items-center space-x-1.5">
                      <Inbox className="w-3.5 h-3.5 text-sky-500" />
                      <span>1. Active Triages</span>
                    </div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Browse incoming Linear tickets. Filter by <strong>Review Required</strong>, <strong>Fixing</strong>, or <strong>Merged</strong>. Click any card to inspect.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c]">
                    <div className="font-bold text-warm-text dark:text-slate-200 mb-1 flex items-center space-x-1.5">
                      <Eye className="w-3.5 h-3.5 text-amber-500" />
                      <span>2. Split &amp; Unified Diffs</span>
                    </div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Toggle between Unified diff and Side-by-Side Split diff with syntax highlighting, green additions, and red deletions.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c]">
                    <div className="font-bold text-warm-text dark:text-slate-200 mb-1 flex items-center space-x-1.5">
                      <CheckSquare className="w-3.5 h-3.5 text-emerald-500" />
                      <span>3. One-Click Approval</span>
                    </div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Click the green <strong>Approve &amp; Open PR</strong> button. A confirmation modal will appear, then push to GitHub automatically.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                  <h4 className="font-bold text-warm-text dark:text-slate-200">Checking the Test Suite Verification</h4>
                  <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                    Under the code diff in the central workspace, check the <strong>Verification Suite</strong> card:
                  </p>
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-mono text-[11px] flex items-center justify-between">
                    <span>✓ cart.test.ts &mdash; 4 passed, 0 failed (100% test pass)</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20">Exit Code: 0</span>
                  </div>
                </div>
              </div>
            )}

            {/* GUIDE 3: DESKTOP APP */}
            {activeTab === 'desktop-app' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 mb-3">
                    <Laptop className="w-3 h-3" />
                    <span>Native Mac &amp; Windows Desktop Client</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Step 3: Using the Native Desktop App
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    For developers who prefer not to leave browser tabs open all day, Catalyst includes a standalone desktop client for macOS (.dmg) and Windows (.exe).
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-1.5">
                    <div className="font-bold text-warm-text dark:text-slate-200 flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                      <span>Native Desktop Push Notifications</span>
                    </div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Whenever an agent successfully generates a verified fix in the background, your OS displays a system notification: <em>&ldquo;Patch ready for DEMO-42: Click to review diff.&rdquo;</em>
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-1.5">
                    <div className="font-bold text-warm-text dark:text-slate-200 flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                      <span>Keyboard Shortcuts</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mt-1 text-warm-muted dark:text-slate-300">
                      <div className="p-2 rounded bg-warm-surface dark:bg-[#0b101c] border border-warm-border dark:border-slate-800">
                        <kbd className="font-bold text-amber-500">Cmd / Ctrl + Enter</kbd> &mdash; Approve &amp; Open PR
                      </div>
                      <div className="p-2 rounded bg-warm-surface dark:bg-[#0b101c] border border-warm-border dark:border-slate-800">
                        <kbd className="font-bold text-amber-500">Tab / S</kbd> &mdash; Toggle Split / Unified Diff
                      </div>
                      <div className="p-2 rounded bg-warm-surface dark:bg-[#0b101c] border border-warm-border dark:border-slate-800">
                        <kbd className="font-bold text-amber-500">J / K</kbd> &mdash; Navigate queue items
                      </div>
                      <div className="p-2 rounded bg-warm-surface dark:bg-[#0b101c] border border-warm-border dark:border-slate-800">
                        <kbd className="font-bold text-amber-500">R</kbd> &mdash; Refresh active queue
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* GUIDE 4: CLI MANUAL */}
            {activeTab === 'cli-workflow' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-3">
                    <Terminal className="w-3 h-3" />
                    <span>Terminal-First Workflow</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Step 4: Using the Catalyst CLI in Terminal
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    If you live in Neovim, VS Code terminal, or tmux, you can manage the entire repair loop using the <code className="font-mono text-warm-text dark:text-slate-200">catalyst</code> command.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* CLI 1 */}
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-warm-text dark:text-slate-100">
                        1. Fix a ticket on demand:
                      </div>
                      <button
                        onClick={() => copyToClipboard('catalyst fix DEMO-42 --repo karthick7204/catalyst-demo-repo', 'u-cli-1')}
                        className="text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                      >
                        {copiedKey === 'u-cli-1' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <pre className="p-3 rounded-lg bg-warm-surface dark:bg-[#0b101c] font-mono text-[11px] text-amber-600 dark:text-amber-400 overflow-x-auto">
catalyst fix DEMO-42 --repo karthick7204/catalyst-demo-repo
                    </pre>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px]">
                      Tells Catalyst to immediately clone the repo, reproduce the Linear issue, write the fix, and output the diff without waiting for webhooks.
                    </p>
                  </div>

                  {/* CLI 2 */}
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-warm-text dark:text-slate-100">
                        2. Launch interactive terminal triage TUI:
                      </div>
                      <button
                        onClick={() => copyToClipboard('catalyst triage', 'u-cli-2')}
                        className="text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                      >
                        {copiedKey === 'u-cli-2' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <pre className="p-3 rounded-lg bg-warm-surface dark:bg-[#0b101c] font-mono text-[11px] text-sky-600 dark:text-sky-400 overflow-x-auto">
catalyst triage
                    </pre>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px]">
                      Opens a full terminal dashboard showing all tickets in review. Use arrow keys to view diffs and press <strong>[Enter]</strong> to approve.
                    </p>
                  </div>

                  {/* CLI 3 */}
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-warm-text dark:text-slate-100">
                        3. Quick approval from shell:
                      </div>
                      <button
                        onClick={() => copyToClipboard('catalyst approve DEMO-42', 'u-cli-3')}
                        className="text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                      >
                        {copiedKey === 'u-cli-3' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <pre className="p-3 rounded-lg bg-warm-surface dark:bg-[#0b101c] font-mono text-[11px] text-emerald-600 dark:text-emerald-400 overflow-x-auto">
catalyst approve DEMO-42
                    </pre>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px]">
                      Approves the verified patch and directly pushes the GitHub Pull Request without opening any browser.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* GUIDE 5: GITHUB PR */}
            {activeTab === 'github-pr' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-3">
                    <GitPullRequest className="w-3 h-3" />
                    <span>GitHub Integration &amp; Merging</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Step 5: Reviewing &amp; Merging on GitHub
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    Once you approve a patch in the dashboard or CLI, Catalyst automatically creates a GitHub Pull Request with full context.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <h4 className="font-bold text-warm-text dark:text-slate-200">What the Pull Request Contains:</h4>
                    <ul className="list-disc list-inside space-y-1.5 text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      <li><strong>Dedicated Git Branch:</strong> <code className="font-mono text-warm-text dark:text-slate-200">catalyst/fix-DEMO-42</code></li>
                      <li><strong>Automated Root Cause Summary:</strong> Explains exactly which line was causing the failure and why.</li>
                      <li><strong>Passing Test Output:</strong> Captures the terminal logs showing all test suites passing.</li>
                      <li><strong>Linear Issue Link:</strong> Backlinks directly to ticket <code className="font-mono">DEMO-42</code>.</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <h4 className="font-bold text-warm-text dark:text-slate-200">Merging &amp; Ticket Auto-Close:</h4>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Simply merge the Pull Request on GitHub as you would with any human teammate. Once merged:
                    </p>
                    <div className="p-3 rounded-lg bg-warm-surface dark:bg-[#0b101c] border border-warm-border dark:border-slate-800 text-[11px] text-warm-text dark:text-slate-300 flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Linear issue state is automatically updated to <strong>Done / Closed</strong>.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* GUIDE 6: QUEUE HYGIENE */}
            {activeTab === 'queue-hygiene' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 mb-3">
                    <Sliders className="w-3 h-3" />
                    <span>Triage Queue Hygiene</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Step 6: Managing Your Queue &amp; Retries
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    Keep your triage workspace clean when working through dozens of tickets.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <h4 className="font-bold text-warm-text dark:text-slate-200 flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      <span>1. Latest Only vs All Runs Toggle</span>
                    </h4>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      If an issue took multiple attempts, click the <strong>&ldquo;Latest Only&rdquo;</strong> pill in the queue header. This automatically deduplicates by issue ID so you only see the latest active state per ticket, hiding older failed attempts.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <h4 className="font-bold text-warm-text dark:text-slate-200 flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      <span>2. Purging Failed Debug Runs</span>
                    </h4>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Whenever failed runs exist in your queue, a red <strong>Clear (X)</strong> button appears in the filter tabs row. Click it to delete all failed test runs from the database in one click.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <h4 className="font-bold text-warm-text dark:text-slate-200 flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                      <span>3. What to do if a fix fails:</span>
                    </h4>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Click the failed ticket card to view the error logs. Often the test failed due to missing environment variables or incomplete reproduction instructions. Add more details to the Linear ticket description and re-trigger with <code className="font-mono">catalyst fix</code>.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
