'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Terminal,
  ShieldCheck,
  Cpu,
  Server,
  Key,
  Copy,
  Check,
  ExternalLink,
  Code2,
  GitBranch,
  Layers,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Database,
  ArrowRight
} from 'lucide-react';

type DocTab = 'quickstart' | 'linear' | 'sandbox' | 'agent' | 'cli' | 'api' | 'env';

export function DocsSection() {
  const [activeTab, setActiveTab] = useState<DocTab>('quickstart');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const navItems: { id: DocTab; title: string; subtitle: string; icon: any; badge?: string }[] = [
    {
      id: 'quickstart',
      title: 'Quickstart & Setup',
      subtitle: 'Spin up full stack in 60s',
      icon: Zap,
      badge: 'Start'
    },
    {
      id: 'linear',
      title: 'Linear & Webhooks',
      subtitle: 'HMAC signature & triggers',
      icon: Layers,
    },
    {
      id: 'sandbox',
      title: 'Docker Sandbox',
      subtitle: 'Isolated build & test env',
      icon: ShieldCheck,
      badge: 'Security'
    },
    {
      id: 'agent',
      title: 'Gemini Agent Loop',
      subtitle: 'Autonomous code repair',
      icon: Cpu,
    },
    {
      id: 'cli',
      title: 'Catalyst CLI Manual',
      subtitle: 'Commands & interactive TUI',
      icon: Terminal,
      badge: 'v1.0'
    },
    {
      id: 'api',
      title: 'REST API Reference',
      subtitle: 'Endpoints & JSON schema',
      icon: Server,
    },
    {
      id: 'env',
      title: 'Configuration & Keys',
      subtitle: 'Environment variables',
      icon: Key,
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
              <span>Developer Documentation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-warm-text dark:text-white tracking-tight">
              Architecture &amp; Integration Guide
            </h2>
          </div>
          <p className="mt-3 md:mt-0 text-xs sm:text-sm text-warm-muted dark:text-slate-400 max-w-md">
            Complete documentation for self-hosting Catalyst, hooking into Linear webhooks, provisioning Docker sandboxes, and invoking the CLI.
          </p>
        </div>

        {/* 2-Column Documentation Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Docs Sidebar Nav */}
          <div className="lg:col-span-4 space-y-1.5 bg-warm-panel/70 dark:bg-[#0c121e] border border-warm-border dark:border-[#1a2333] p-2.5 rounded-2xl shadow-sm">
            <div className="px-3 py-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-warm-muted dark:text-slate-400">
              Documentation Topics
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
                        {item.badge && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-semibold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-warm-subtle dark:text-slate-400 mt-0.5 font-normal">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isActive ? 'text-amber-500 translate-x-0.5' : 'text-warm-border dark:text-slate-700'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Docs Content Viewer */}
          <div className="lg:col-span-8 bg-warm-surface dark:bg-[#0c121e] border border-warm-border dark:border-[#1a2333] rounded-2xl p-6 sm:p-8 text-xs shadow-sm min-h-[580px]">
            {/* TAB 1: QUICKSTART */}
            {activeTab === 'quickstart' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-3">
                    <Zap className="w-3 h-3" />
                    <span>Getting Started in 60 Seconds</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Self-Hosting Catalyst Fullstack
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    Catalyst runs as a distributed autonomous service: a Fastify API server, a BullMQ queue processor, PostgreSQL for audit logs, and an isolated Docker daemon for containerized sandbox test execution.
                  </p>
                </div>

                {/* Step 1 */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 font-bold text-warm-text dark:text-slate-100">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-mono text-[10px]">1</span>
                    <span>Clone Repository &amp; Install Dependencies</span>
                  </div>
                  <div className="relative group">
                    <pre className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] font-mono text-[11px] text-warm-text dark:text-slate-200 overflow-x-auto">
{`git clone https://github.com/karthick7204/Catalyst.git
cd Catalyst
npm install`}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(`git clone https://github.com/karthick7204/Catalyst.git\ncd Catalyst\nnpm install`, 'qs-clone')}
                      className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-warm-surface dark:bg-slate-800 border border-warm-border dark:border-slate-700 text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                      title="Copy snippet"
                    >
                      {copiedKey === 'qs-clone' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 font-bold text-warm-text dark:text-slate-100">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-mono text-[10px]">2</span>
                    <span>Configure Environment Variables</span>
                  </div>
                  <p className="text-warm-muted dark:text-slate-400 text-[11px]">
                    Create your local <code className="px-1 py-0.5 rounded bg-warm-panel dark:bg-slate-800 font-mono text-[10px]">backend/.env</code> file from the template:
                  </p>
                  <div className="relative group">
                    <pre className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] font-mono text-[11px] text-warm-text dark:text-slate-200 overflow-x-auto">
{`cp backend/.env.example backend/.env

# Required Keys:
# GEMINI_API_KEY=your_gemini_api_key
# GITHUB_TOKEN=ghp_your_github_token
# LINEAR_API_KEY=lin_api_your_key
# LINEAR_WEBHOOK_SECRET=your_webhook_hmac_secret
# DATABASE_URL=postgresql://postgres:password@localhost:5432/catalyst
# REDIS_URL=redis://localhost:6379`}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(`cp backend/.env.example backend/.env`, 'qs-env')}
                      className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-warm-surface dark:bg-slate-800 border border-warm-border dark:border-slate-700 text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                    >
                      {copiedKey === 'qs-env' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 font-bold text-warm-text dark:text-slate-100">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-mono text-[10px]">3</span>
                    <span>Initialize Database &amp; Start All Services</span>
                  </div>
                  <div className="relative group">
                    <pre className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] font-mono text-[11px] text-warm-text dark:text-slate-200 overflow-x-auto">
{`# Run database migrations
npm run db:push --prefix backend

# Launch backend (3000), worker, and Next.js frontend (3001) concurrently
npm run dev:all`}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(`npm run db:push --prefix backend\nnpm run dev:all`, 'qs-run')}
                      className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-warm-surface dark:bg-slate-800 border border-warm-border dark:border-slate-700 text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                    >
                      {copiedKey === 'qs-run' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div className="text-[11px] leading-relaxed">
                    <span className="font-bold">Ready!</span> Visit{' '}
                    <code className="font-mono bg-amber-500/20 px-1 py-0.5 rounded">http://localhost:3001/dashboard</code>{' '}
                    to access the PatchCraft live triage workspace.
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: LINEAR & WEBHOOKS */}
            {activeTab === 'linear' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 mb-3">
                    <Layers className="w-3 h-3" />
                    <span>Linear Ingestion Engine</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Connecting Real Linear Webhooks
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    Catalyst listens on <code className="font-mono text-warm-text dark:text-slate-200">/webhooks/linear</code>. Incoming events are verified cryptographically via HMAC-SHA256 signatures before being queued for autonomous repair.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-warm-text dark:text-slate-200">Configuring Linear Settings</h4>
                  <ol className="list-decimal list-inside space-y-2 text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                    <li>Go to <strong>Linear Workspace Settings &rarr; API &rarr; Webhooks &rarr; New Webhook</strong>.</li>
                    <li>
                      Set <strong>Webhook URL</strong> to your public Catalyst endpoint, e.g.:
                      <div className="mt-1 font-mono p-2 rounded bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] text-warm-text dark:text-slate-200">
                        https://your-domain.com/webhooks/linear
                      </div>
                    </li>
                    <li>
                      Enable Event Types: <strong>Issues</strong> (create, update) and <strong>Issue comments</strong>.
                    </li>
                    <li>Copy the <strong>Webhook Secret Signing Key</strong> into your <code className="font-mono">backend/.env</code> as <code className="font-mono">LINEAR_WEBHOOK_SECRET</code>.</li>
                  </ol>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-warm-text dark:text-slate-200">HMAC-SHA256 Signature Verification</h4>
                  <p className="text-warm-muted dark:text-slate-400 text-[11px]">
                    Every webhook payload is compared against the <code className="font-mono text-warm-text dark:text-slate-300">linear-signature</code> header using constant-time comparison to prevent timing attacks:
                  </p>
                  <pre className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] font-mono text-[11px] text-warm-text dark:text-slate-200 overflow-x-auto">
{`const hmac = crypto.createHmac('sha256', process.env.LINEAR_WEBHOOK_SECRET!);
const digest = hmac.update(rawBody).digest('hex');

if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest))) {
  return reply.status(401).send({ error: 'Invalid webhook signature' });
}`}
                  </pre>
                </div>

                <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-700 dark:text-sky-300 text-[11px] leading-relaxed flex items-start space-x-2">
                  <Zap className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                  <div>
                    <strong>Pro-Tip for Local Development:</strong> Use Cloudflare Tunnels (<code className="font-mono">cloudflared tunnel --url http://localhost:3000</code>) or Ngrok to route live Linear events directly to your local development machine.
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: DOCKER SANDBOX */}
            {activeTab === 'sandbox' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-3">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Isolated Execution Boundary</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Docker Sandbox Architecture
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    Autonomous agents write code, execute test suites, and install dependencies. To protect host infrastructure, all execution occurs within strictly isolated, non-root Docker sandboxes with bounded memory and read-only host mounts.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c]">
                    <div className="font-bold text-warm-text dark:text-slate-200 mb-1">Non-Root User</div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Containers run as unprivileged UID <code className="font-mono">1001</code> to prevent root escape or host socket hijacking.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c]">
                    <div className="font-bold text-warm-text dark:text-slate-200 mb-1">Memory Ceilings</div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Hard-capped at 1024MB RAM and 1 CPU core to prevent runaway infinite loops or resource exhaustion.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c]">
                    <div className="font-bold text-warm-text dark:text-slate-200 mb-1">Ephemeral Lifecycle</div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px] leading-relaxed">
                      Containers are destroyed immediately upon patch extraction, guaranteeing zero state leakage.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-warm-text dark:text-slate-200">Sandbox Test Execution Command</h4>
                  <pre className="p-3.5 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] font-mono text-[11px] text-warm-text dark:text-slate-200 overflow-x-auto">
{`docker run --rm \\
  --network none \\
  --memory 1024m \\
  --cpus 1.0 \\
  --user 1001:1001 \\
  -v /tmp/catalyst/DEMO-42:/workspace:rw \\
  catalyst-sandbox:node20 \\
  npm test`}
                  </pre>
                </div>
              </div>
            )}

            {/* TAB 4: GEMINI AGENT */}
            {activeTab === 'agent' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 mb-3">
                    <Cpu className="w-3 h-3" />
                    <span>Gemini 3.1 Reasoning Architecture</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    The Autonomous Repair Loop
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    Catalyst leverages Google DeepMind&apos;s Gemini 3.1 Flash-Lite model with native function calling and Thought Signatures to autonomously analyze, reproduce, and fix software defects.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-warm-text dark:text-slate-200">The 4-Step Cognitive Loop</h4>
                  <div className="space-y-2 text-[11px]">
                    <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-start space-x-3">
                      <span className="font-mono font-bold text-purple-500 text-xs">Step 1</span>
                      <div>
                        <strong className="text-warm-text dark:text-slate-200">Issue Analysis &amp; File Discovery:</strong>
                        <span className="text-warm-muted dark:text-slate-400 ml-1">
                          Agent inspects the Linear title, description, and stack trace, invoking <code className="font-mono">grep_codebase</code> and <code className="font-mono">read_file</code> to locate the offending logic.
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-start space-x-3">
                      <span className="font-mono font-bold text-purple-500 text-xs">Step 2</span>
                      <div>
                        <strong className="text-warm-text dark:text-slate-200">Reproduction Harness:</strong>
                        <span className="text-warm-muted dark:text-slate-400 ml-1">
                          Synthesizes a minimal test case asserting the expected behavior, confirming the test fails on unmodified code.
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-start space-x-3">
                      <span className="font-mono font-bold text-purple-500 text-xs">Step 3</span>
                      <div>
                        <strong className="text-warm-text dark:text-slate-200">Targeted Patch Application:</strong>
                        <span className="text-warm-muted dark:text-slate-400 ml-1">
                          Generates unified diffs using <code className="font-mono">apply_diff</code> to modify only relevant lines without bloated refactors.
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-start space-x-3">
                      <span className="font-mono font-bold text-purple-500 text-xs">Step 4</span>
                      <div>
                        <strong className="text-warm-text dark:text-slate-200">Verification &amp; HITL Gate:</strong>
                        <span className="text-warm-muted dark:text-slate-400 ml-1">
                          Executes full regression suite in the Docker container. Once 100% tests pass, it packages the patch into an awaiting review state for human approval.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: CLI MANUAL */}
            {activeTab === 'cli' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-3">
                    <Terminal className="w-3 h-3" />
                    <span>Catalyst CLI Commands</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    CLI Command Reference
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    The <code className="font-mono text-warm-text dark:text-slate-200">catalyst</code> terminal utility allows developers to trigger, inspect, review, and approve patches directly from their developer shell.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Command 1 */}
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <div className="flex items-center justify-between">
                      <code className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                        catalyst fix &lt;issue-id&gt; [options]
                      </code>
                      <button
                        onClick={() => copyToClipboard('catalyst fix DEMO-42 --repo karthick7204/catalyst-demo-repo', 'cli-fix')}
                        className="text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                      >
                        {copiedKey === 'cli-fix' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px]">
                      Clones target repository, analyzes Linear ticket description, reproduces the bug, and generates a verified diff.
                    </p>
                    <div className="font-mono text-[10px] text-warm-subtle dark:text-slate-500">
                      Options: <span className="text-warm-muted dark:text-slate-400">--repo &lt;owner/repo&gt;, --auto-approve, --verbose</span>
                    </div>
                  </div>

                  {/* Command 2 */}
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <div className="flex items-center justify-between">
                      <code className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400">
                        catalyst triage [options]
                      </code>
                      <button
                        onClick={() => copyToClipboard('catalyst triage --interactive', 'cli-triage')}
                        className="text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                      >
                        {copiedKey === 'cli-triage' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px]">
                      Opens an interactive terminal TUI displaying active repair queues, live streaming test logs, and side-by-side diff previews.
                    </p>
                  </div>

                  {/* Command 3 */}
                  <div className="p-4 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] space-y-2">
                    <div className="flex items-center justify-between">
                      <code className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        catalyst approve &lt;job-id&gt;
                      </code>
                      <button
                        onClick={() => copyToClipboard('catalyst approve job_cm4abc123', 'cli-approve')}
                        className="text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white transition"
                      >
                        {copiedKey === 'cli-approve' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <p className="text-warm-muted dark:text-slate-400 text-[11px]">
                      Approves the candidate patch, pushes branch to remote repository, and opens GitHub Pull Request.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: REST API */}
            {activeTab === 'api' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 mb-3">
                    <Server className="w-3 h-3" />
                    <span>Fastify HTTP Service</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    REST API Specification
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    Catalyst exposes a clean REST API running on port <code className="font-mono text-warm-text dark:text-slate-200">3000</code> for webhook ingestion, job queries, and human approval gates.
                  </p>
                </div>

                <div className="space-y-3 font-mono text-[11px]">
                  <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-1.5 py-0.5 rounded font-bold text-[10px] bg-sky-500/20 text-sky-400">POST</span>
                      <span className="text-warm-text dark:text-slate-200 font-semibold">/webhooks/linear</span>
                    </div>
                    <span className="text-warm-subtle dark:text-slate-400 font-sans text-[11px]">Ingests Linear webhook event</span>
                  </div>

                  <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-1.5 py-0.5 rounded font-bold text-[10px] bg-emerald-500/20 text-emerald-400">GET</span>
                      <span className="text-warm-text dark:text-slate-200 font-semibold">/api/jobs</span>
                    </div>
                    <span className="text-warm-subtle dark:text-slate-400 font-sans text-[11px]">List jobs with audit logs</span>
                  </div>

                  <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-1.5 py-0.5 rounded font-bold text-[10px] bg-emerald-500/20 text-emerald-400">GET</span>
                      <span className="text-warm-text dark:text-slate-200 font-semibold">/api/jobs/:id</span>
                    </div>
                    <span className="text-warm-subtle dark:text-slate-400 font-sans text-[11px]">Fetch single job + diff</span>
                  </div>

                  <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-1.5 py-0.5 rounded font-bold text-[10px] bg-amber-500/20 text-amber-400">POST</span>
                      <span className="text-warm-text dark:text-slate-200 font-semibold">/api/jobs/:id/approve</span>
                    </div>
                    <span className="text-warm-subtle dark:text-slate-400 font-sans text-[11px]">Approve patch &rarr; push PR</span>
                  </div>

                  <div className="p-3 rounded-xl bg-warm-panel dark:bg-[#070b13] border border-warm-border dark:border-[#1e2a3c] flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="px-1.5 py-0.5 rounded font-bold text-[10px] bg-rose-500/20 text-rose-400">DELETE</span>
                      <span className="text-warm-text dark:text-slate-200 font-semibold">/api/jobs/failed</span>
                    </div>
                    <span className="text-warm-subtle dark:text-slate-400 font-sans text-[11px]">Purge failed test run debris</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 7: ENVIRONMENT */}
            {activeTab === 'env' && (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-3">
                    <Key className="w-3 h-3" />
                    <span>Configuration &amp; Security</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-warm-text dark:text-white">
                    Environment Variables Matrix
                  </h3>
                  <p className="text-warm-muted dark:text-slate-400 mt-1 leading-relaxed">
                    All sensitive API credentials and connection URIs should be declared in <code className="font-mono text-warm-text dark:text-slate-200">backend/.env</code>.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-[11px] border border-warm-border dark:border-[#1e2a3c] rounded-xl overflow-hidden">
                    <thead className="bg-warm-panel dark:bg-[#070b13] text-warm-text dark:text-slate-300 border-b border-warm-border dark:border-[#1e2a3c]">
                      <tr>
                        <th className="p-3">Variable</th>
                        <th className="p-3">Required</th>
                        <th className="p-3">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-warm-border dark:divide-[#1e2a3c] text-warm-muted dark:text-slate-400">
                      <tr>
                        <td className="p-3 text-amber-600 dark:text-amber-400 font-bold">GEMINI_API_KEY</td>
                        <td className="p-3 text-emerald-500">Yes</td>
                        <td className="p-3 font-sans">Google DeepMind Gemini API key for autonomous reasoning.</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-amber-600 dark:text-amber-400 font-bold">GITHUB_TOKEN</td>
                        <td className="p-3 text-emerald-500">Yes</td>
                        <td className="p-3 font-sans">GitHub Personal Access Token or GitHub App token with <code className="font-mono">repo</code> permissions.</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-amber-600 dark:text-amber-400 font-bold">LINEAR_API_KEY</td>
                        <td className="p-3 text-emerald-500">Yes</td>
                        <td className="p-3 font-sans">Linear personal API key to post review links and update issue state.</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-amber-600 dark:text-amber-400 font-bold">LINEAR_WEBHOOK_SECRET</td>
                        <td className="p-3 text-emerald-500">Yes</td>
                        <td className="p-3 font-sans">Secret string from Linear Webhook settings used for HMAC verification.</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-amber-600 dark:text-amber-400 font-bold">DATABASE_URL</td>
                        <td className="p-3 text-emerald-500">Yes</td>
                        <td className="p-3 font-sans">PostgreSQL connection URI (e.g. <code className="font-mono">postgresql://...</code>).</td>
                      </tr>
                      <tr>
                        <td className="p-3 text-amber-600 dark:text-amber-400 font-bold">REDIS_URL</td>
                        <td className="p-3 text-emerald-500">Yes</td>
                        <td className="p-3 font-sans">Redis URI used by BullMQ worker queue (<code className="font-mono">redis://localhost:6379</code>).</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
