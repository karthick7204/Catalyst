'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Globe,
  Download,
  Terminal,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  Cpu,
  GitPullRequest,
  Layers,
  Zap,
  Sun,
  Moon,
  Monitor,
  Code2,
  CheckCircle2,
  Sparkles,
  GitBranch,
  Play,
  Github,
  Laptop
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { DocsSection } from '../components/DocsSection';

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const isDark = theme === 'dark';

  const [copiedCli, setCopiedCli] = useState(false);
  const [activeCliTab, setActiveCliTab] = useState<'install' | 'fix' | 'triage'>('install');

  const cliCommands = {
    install: 'curl -fsSL https://catalyst.dev/install.sh | sh',
    fix: 'catalyst fix DEMO-42 --repo karthick7204/catalyst-demo-repo',
    triage: 'catalyst triage --queue linear --interactive'
  };

  const handleCopyCli = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <div className="min-h-screen bg-warm-bg dark:bg-[#080c14] text-warm-text dark:text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-900 transition-colors duration-150">
      {/* 1. Header / Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-surface/85 dark:bg-[#0b101c]/85 border-b border-warm-border dark:border-[#192233] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between text-xs">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2.5 font-bold text-sm tracking-tight text-warm-text dark:text-slate-100 group">
            <div className="w-7 h-7 rounded-lg bg-[#2a2420] dark:bg-amber-400 text-[#f8f5ee] dark:text-[#0b0f17] flex items-center justify-center font-black text-xs shadow-sm transition-transform group-hover:scale-105">
              P
            </div>
            <div className="flex flex-col">
              <span className="leading-none text-base">PatchCraft</span>
              <span className="text-[10px] text-warm-muted dark:text-slate-400 font-mono tracking-tight font-normal">Powered by Catalyst</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 font-medium text-warm-muted dark:text-slate-400">
            <a href="#platforms" className="hover:text-warm-text dark:hover:text-white transition">3 Formats</a>
            <a href="#how-it-works" className="hover:text-warm-text dark:hover:text-white transition">How it Works</a>
            <a href="#docs" className="hover:text-warm-text dark:hover:text-white transition">Documentation</a>
            <a href="#cli" className="hover:text-warm-text dark:hover:text-white transition">CLI</a>
            <a href="#features" className="hover:text-warm-text dark:hover:text-white transition">Features</a>
            <a
              href="https://github.com/karthick7204/Catalyst"
              target="_blank"
              rel="noreferrer"
              className="hover:text-warm-text dark:hover:text-white transition flex items-center space-x-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-warm-border dark:border-[#1e2a3c] bg-warm-panel dark:bg-[#121927] hover:bg-warm-border/50 text-warm-text dark:text-slate-300 transition"
              title={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-700" />}
            </button>

            {/* Auth Buttons */}
            {user ? (
              <div className="flex items-center space-x-2">
                <span className="text-[11px] font-medium text-warm-muted dark:text-slate-400 hidden sm:inline">
                  Hi, {user.name}
                </span>
                <Link
                  href="/dashboard"
                  className="px-4 py-2 rounded-lg bg-primaryBtn-bg hover:bg-primaryBtn-hover text-primaryBtn-text font-semibold text-xs shadow-sm flex items-center space-x-1.5 transition"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  href="/login"
                  className="px-3 py-2 text-warm-muted dark:text-slate-400 hover:text-warm-text dark:hover:text-white font-medium text-xs transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/dashboard"
                  className="px-4 py-2 rounded-lg bg-primaryBtn-bg hover:bg-primaryBtn-hover text-primaryBtn-text font-semibold text-xs shadow-sm flex items-center space-x-1.5 transition"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Launch App</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/10 via-sky-500/10 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Release Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-warm-panel dark:bg-[#131d2e] border border-warm-border dark:border-[#223149] text-warm-text dark:text-slate-300 text-[11px] font-mono mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Catalyst v1.0 • Autonomous AI Engineering Agent</span>
            <span className="text-warm-subtle dark:text-slate-500">|</span>
            <span className="text-amber-600 dark:text-amber-400 font-semibold">Self-Hostable</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-warm-text dark:text-white leading-[1.1] mb-6">
            The Autonomous AI Engineer <br />
            <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 dark:from-amber-300 dark:via-amber-400 dark:to-yellow-200 bg-clip-text text-transparent">
              Available Everywhere You Build.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-warm-muted dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            Catalyst listens for Linear bug tickets, clones target repositories into isolated sandboxes, crafts verified code patches, reproduces test suites, and opens production-ready GitHub PRs with human approval.
          </p>

          {/* 3 Formats Quick Selector Callout (Like Google Antigravity) */}
          <div className="max-w-3xl mx-auto p-2 bg-warm-panel/80 dark:bg-[#101726]/80 border border-warm-border dark:border-[#1e2a3c] rounded-2xl shadow-xl backdrop-blur-sm grid grid-cols-1 sm:grid-cols-3 gap-2 text-left mb-12">
            {/* Format 1: Web App */}
            <Link
              href="/dashboard"
              className="p-4 rounded-xl bg-warm-surface dark:bg-[#141d2f] hover:border-amber-500/50 border border-warm-border dark:border-[#233149] transition group shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                    <Globe className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold">
                    Live
                  </span>
                </div>
                <h3 className="font-bold text-sm text-warm-text dark:text-slate-100 group-hover:text-amber-500 transition">
                  Web Dashboard
                </h3>
                <p className="text-[11px] text-warm-muted dark:text-slate-400 mt-1 leading-snug">
                  Triage queue, side-by-side diffs, and 1-click approvals in any browser.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-warm-border/50 dark:border-[#233149] text-[11px] font-bold text-warm-text dark:text-slate-200 flex items-center space-x-1 group-hover:translate-x-0.5 transition">
                <span>Launch App</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </Link>

            {/* Format 2: Desktop App */}
            <a
              href="#download"
              className="p-4 rounded-xl bg-warm-surface dark:bg-[#141d2f] hover:border-amber-500/50 border border-warm-border dark:border-[#233149] transition group shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-500 flex items-center justify-center">
                    <Monitor className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-warm-panel dark:bg-[#1b263b] text-warm-muted dark:text-slate-300">
                    macOS / Win
                  </span>
                </div>
                <h3 className="font-bold text-sm text-warm-text dark:text-slate-100 group-hover:text-sky-500 transition">
                  Desktop Client
                </h3>
                <p className="text-[11px] text-warm-muted dark:text-slate-400 mt-1 leading-snug">
                  Native OS app with offline support, local sandbox runner, and dock notifications.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-warm-border/50 dark:border-[#233149] text-[11px] font-bold text-warm-text dark:text-slate-200 flex items-center space-x-1 group-hover:translate-x-0.5 transition">
                <span>Download App</span>
                <Download className="w-3 h-3" />
              </div>
            </a>

            {/* Format 3: CLI */}
            <a
              href="#cli"
              className="p-4 rounded-xl bg-warm-surface dark:bg-[#141d2f] hover:border-amber-500/50 border border-warm-border dark:border-[#233149] transition group shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-warm-panel dark:bg-[#1b263b] text-warm-muted dark:text-slate-300">
                    v1.0.0
                  </span>
                </div>
                <h3 className="font-bold text-sm text-warm-text dark:text-slate-100 group-hover:text-emerald-500 transition">
                  Catalyst CLI
                </h3>
                <p className="text-[11px] text-warm-muted dark:text-slate-400 mt-1 leading-snug">
                  Headless agent runner for CI/CD pipelines, git hooks, and terminal triage.
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-warm-border/50 dark:border-[#233149] text-[11px] font-bold text-warm-text dark:text-slate-200 flex items-center space-x-1 group-hover:translate-x-0.5 transition">
                <span>View Commands</span>
                <Code2 className="w-3 h-3" />
              </div>
            </a>
          </div>

          {/* Interactive Shell One-Liner */}
          <div className="inline-flex items-center space-x-3 p-2 bg-[#121824] dark:bg-[#070b12] border border-[#233045] rounded-xl text-xs font-mono shadow-md max-w-lg w-full justify-between">
            <div className="flex items-center space-x-2 text-stone-300 truncate pl-2">
              <span className="text-amber-400 select-none">$</span>
              <span className="truncate">brew install catalyst-ai/tap/catalyst</span>
            </div>
            <button
              onClick={() => handleCopyCli('brew install catalyst-ai/tap/catalyst')}
              className="px-3 py-1.5 rounded-lg bg-[#1f2c42] hover:bg-[#2b3d5b] text-stone-200 hover:text-white transition flex items-center space-x-1.5 shrink-0 text-[11px]"
            >
              {copiedCli ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-stone-400" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 3. The 3 Modalities (Deep Dive Section) */}
      <section id="platforms" className="py-20 border-t border-warm-border dark:border-[#192233] bg-warm-panel/40 dark:bg-[#0a0f1a]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-amber-600 dark:text-amber-400 uppercase mb-3">
              One Agent Engine • Three Native Interfaces
            </h2>
            <p className="text-3xl font-extrabold text-warm-text dark:text-white tracking-tight">
              Work where your engineering team is most productive.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 1. Web App Card */}
            <div className="bg-warm-surface dark:bg-[#0e1524] border border-warm-border dark:border-[#1d293d] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-warm-text dark:text-white mb-2">
                  1. PatchCraft Web App
                </h3>
                <p className="text-xs text-warm-muted dark:text-slate-300 leading-relaxed mb-4">
                  Full collaborative review environment designed for engineering leads, teams, and QA testers.
                </p>
                <ul className="space-y-2 text-xs text-warm-muted dark:text-slate-300 mb-6 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Real-time Linear &amp; GitHub synchronizer</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Split (Side-by-Side) and Unified code diff viewer</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Automated Root Cause &amp; Test Suite execution report</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>One-click PR push with Linear comment dispatch</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/dashboard"
                className="w-full py-2.5 rounded-xl bg-[#1f1b18] dark:bg-amber-400 text-stone-100 dark:text-[#0b0f17] font-bold text-xs flex items-center justify-center space-x-2 shadow hover:opacity-90 transition"
              >
                <span>Launch Web Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 2. Downloadable Desktop App Card */}
            <div id="download" className="bg-warm-surface dark:bg-[#0e1524] border border-warm-border dark:border-[#1d293d] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center mb-4">
                  <Laptop className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-warm-text dark:text-white mb-2">
                  2. Native Desktop App
                </h3>
                <p className="text-xs text-warm-muted dark:text-slate-300 leading-relaxed mb-4">
                  Standalone desktop application engineered for local developer sandboxes and zero-latency inspection.
                </p>
                <ul className="space-y-2 text-xs text-warm-muted dark:text-slate-300 mb-6 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                    <span>Runs isolated Docker workspaces on your local machine</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                    <span>Native macOS/Windows dock notifications on ticket fix</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                    <span>Offline queue caching &amp; instant commit exploration</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                    <span>Direct IDE launch: Open patch directly in VS Code / Cursor</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => alert('Catalyst Desktop installer download: macOS Universal binary (.dmg)')}
                  className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download for macOS (.dmg)</span>
                </button>
                <div className="flex items-center justify-between text-[11px] text-warm-subtle dark:text-slate-400 font-mono px-1">
                  <span>Apple Silicon &amp; Intel</span>
                  <button onClick={() => alert('Windows installer (.exe) download started')} className="hover:text-warm-text dark:hover:text-white transition">
                    Windows (.exe)
                  </button>
                  <span>•</span>
                  <button onClick={() => alert('Linux AppImage download started')} className="hover:text-warm-text dark:hover:text-white transition">
                    Linux
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Catalyst CLI Card */}
            <div id="cli" className="bg-warm-surface dark:bg-[#0e1524] border border-warm-border dark:border-[#1d293d] rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4">
                  <Terminal className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-warm-text dark:text-slate-100 mb-2">
                  3. Catalyst CLI
                </h3>
                <p className="text-xs text-warm-muted dark:text-slate-300 leading-relaxed mb-4">
                  Lightweight terminal executable for engineers, CI/CD pipelines, and automated git pre-commit gates.
                </p>
                <ul className="space-y-2 text-xs text-warm-muted dark:text-slate-300 mb-6 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Headless agent: <code className="font-mono text-emerald-600 dark:text-emerald-400">catalyst fix &lt;id&gt;</code></span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Interactive terminal triage queue: <code className="font-mono text-emerald-600 dark:text-emerald-400">catalyst triage</code></span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>GitHub Actions integration with automated PR checks</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Zero daemon dependency: runs anywhere node / curl is available</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#121824] dark:bg-[#070b12] border border-[#1e2a3c] rounded-xl p-3 font-mono text-[11px] text-stone-300 flex items-center justify-between">
                <span className="truncate text-amber-300">$ npm i -g @catalyst/cli</span>
                <button
                  onClick={() => handleCopyCli('npm i -g @catalyst/cli')}
                  className="text-stone-400 hover:text-white p-1"
                  title="Copy command"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Terminal Interactive Showcase */}
      <section className="py-20 border-t border-warm-border dark:border-[#192233] bg-warm-bg dark:bg-[#080c14]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl font-bold text-warm-text dark:text-white tracking-tight mb-2">
              Built for the Developer Terminal
            </h2>
            <p className="text-xs text-warm-muted dark:text-slate-400">
              Run Catalyst directly in your development shell, or automate bug fixes directly in your CI runners.
            </p>
          </div>

          <div className="bg-[#0f1420] border border-[#233045] rounded-2xl overflow-hidden shadow-2xl font-mono text-xs">
            {/* Terminal Window Header */}
            <div className="px-4 py-3 bg-[#0a0e17] border-b border-[#233045] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] text-slate-400 font-sans ml-2">catalyst-agent — zsh</span>
              </div>

              {/* Tabs */}
              <div className="flex items-center space-x-1 bg-[#131b2c] p-0.5 rounded-lg text-[11px]">
                <button
                  onClick={() => setActiveCliTab('install')}
                  className={`px-2.5 py-1 rounded transition ${activeCliTab === 'install' ? 'bg-[#202d47] text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  Install
                </button>
                <button
                  onClick={() => setActiveCliTab('fix')}
                  className={`px-2.5 py-1 rounded transition ${activeCliTab === 'fix' ? 'bg-[#202d47] text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  Fix Ticket
                </button>
                <button
                  onClick={() => setActiveCliTab('triage')}
                  className={`px-2.5 py-1 rounded transition ${activeCliTab === 'triage' ? 'bg-[#202d47] text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  Triage Queue
                </button>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="p-5 text-slate-300 leading-relaxed min-h-[220px]">
              {activeCliTab === 'install' && (
                <div className="space-y-2">
                  <p className="text-slate-400"># Install via Homebrew (recommended for macOS)</p>
                  <p className="text-amber-300">$ brew install catalyst-ai/tap/catalyst</p>
                  <p className="text-slate-400 pt-2"># Or install globally via npm</p>
                  <p className="text-amber-300">$ npm install -g @catalyst/cli</p>
                  <p className="text-slate-400 pt-2"># Check version and verify authentication</p>
                  <p className="text-amber-300">$ catalyst --version</p>
                  <p className="text-emerald-400">catalyst v1.0.0 (darwin-arm64) • Linear &amp; GitHub connected</p>
                </div>
              )}

              {activeCliTab === 'fix' && (
                <div className="space-y-2">
                  <p className="text-amber-300">$ catalyst fix DEMO-42 --auto-test</p>
                  <p className="text-slate-400">[1/5] Cloning target repo: karthick7204/catalyst-demo-repo...</p>
                  <p className="text-slate-400">[2/5] Running reproduction suite: 2 failed asserts detected.</p>
                  <p className="text-slate-400">[3/5] Gemini 3.1 Flash-Lite synthesizing defensive fix...</p>
                  <p className="text-emerald-400">[4/5] src/discount.js patched. All 3 unit tests passed (148ms).</p>
                  <p className="text-sky-400">[5/5] Ready for review! Paused at AWAITING_APPROVAL.</p>
                  <p className="text-slate-300">Run <span className="text-amber-300 underline">catalyst approve DEMO-42</span> to commit and open GitHub PR.</p>
                </div>
              )}

              {activeCliTab === 'triage' && (
                <div className="space-y-2">
                  <p className="text-amber-300">$ catalyst triage --status review</p>
                  <p className="text-slate-300 font-bold">Active Review Queue (1 ticket awaiting approval):</p>
                  <div className="border border-slate-700/60 p-2.5 rounded-lg bg-[#141b29] text-[11px] space-y-1">
                    <div className="flex justify-between font-bold text-slate-100">
                      <span>DEMO-43: Fix discount code validation NaN</span>
                      <span className="text-amber-400">Needs Review</span>
                    </div>
                    <p className="text-slate-400">Repo: karthick7204/catalyst-demo-repo • Diff: +3 -2</p>
                    <p className="text-emerald-400">✓ CI Tests Verified (tests/discount.spec.js)</p>
                  </div>
                </div>
              )}
            </div>

            {/* Terminal Footer */}
            <div className="px-4 py-2 bg-[#0a0e17] border-t border-[#233045] flex items-center justify-between text-[11px] text-slate-500">
              <span>Exit code: 0</span>
              <button
                onClick={() => handleCopyCli(cliCommands[activeCliTab])}
                className="hover:text-slate-300 flex items-center space-x-1"
              >
                <Copy className="w-3 h-3" />
                <span>Copy Command</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works (The 5-Stage Agentic Pipeline) */}
      <section id="how-it-works" className="py-20 border-t border-warm-border dark:border-[#192233] bg-warm-panel/40 dark:bg-[#0a0f1a]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-amber-600 dark:text-amber-400 uppercase mb-3">
              Workflow Architecture
            </h2>
            <p className="text-3xl font-extrabold text-warm-text dark:text-white tracking-tight">
              From Linear Bug to Tested Pull Request
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-xs">
            <div className="p-4 bg-warm-surface dark:bg-[#0f1623] border border-warm-border dark:border-[#1d293d] rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-lg font-black font-mono text-amber-500">01</span>
                <h4 className="font-bold text-warm-text dark:text-white mt-1 mb-2">Linear Ingest</h4>
                <p className="text-warm-muted dark:text-slate-400 leading-relaxed text-[11px]">
                  Catches ticket webhooks, verifies HMAC signature, and extracts issue description &amp; target repo.
                </p>
              </div>
              <span className="mt-4 pt-2 border-t border-warm-border/50 dark:border-slate-800 font-mono text-[10px] text-warm-subtle">
                Webhook HMAC 256
              </span>
            </div>

            <div className="p-4 bg-warm-surface dark:bg-[#0f1623] border border-warm-border dark:border-[#1d293d] rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-lg font-black font-mono text-sky-500">02</span>
                <h4 className="font-bold text-warm-text dark:text-white mt-1 mb-2">Sandbox Clone</h4>
                <p className="text-warm-muted dark:text-slate-400 leading-relaxed text-[11px]">
                  Clones repository into an isolated filesystem sandbox and runs existing tests to reproduce the failure.
                </p>
              </div>
              <span className="mt-4 pt-2 border-t border-warm-border/50 dark:border-slate-800 font-mono text-[10px] text-warm-subtle">
                Isolated Workspace
              </span>
            </div>

            <div className="p-4 bg-warm-surface dark:bg-[#0f1623] border border-warm-border dark:border-[#1d293d] rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-lg font-black font-mono text-emerald-500">03</span>
                <h4 className="font-bold text-warm-text dark:text-white mt-1 mb-2">AI Code Repair</h4>
                <p className="text-warm-muted dark:text-slate-400 leading-relaxed text-[11px]">
                  Gemini 3.1 Flash-Lite reasons with Thought Signatures, greps codebase, edits files, and re-tests.
                </p>
              </div>
              <span className="mt-4 pt-2 border-t border-warm-border/50 dark:border-slate-800 font-mono text-[10px] text-warm-subtle">
                MCP Code Tools
              </span>
            </div>

            <div className="p-4 bg-warm-surface dark:bg-[#0f1623] border border-warm-border dark:border-[#1d293d] rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-lg font-black font-mono text-purple-500">04</span>
                <h4 className="font-bold text-warm-text dark:text-white mt-1 mb-2">HITL Gate</h4>
                <p className="text-warm-muted dark:text-slate-400 leading-relaxed text-[11px]">
                  Pauses before push. Posts tokenized review link to Linear and notifies developers on the dashboard.
                </p>
              </div>
              <span className="mt-4 pt-2 border-t border-warm-border/50 dark:border-slate-800 font-mono text-[10px] text-warm-subtle">
                Human Approval
              </span>
            </div>

            <div className="p-4 bg-warm-surface dark:bg-[#0f1623] border border-warm-border dark:border-[#1d293d] rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-lg font-black font-mono text-rose-500">05</span>
                <h4 className="font-bold text-warm-text dark:text-white mt-1 mb-2">GitHub PR</h4>
                <p className="text-warm-muted dark:text-slate-400 leading-relaxed text-[11px]">
                  On approval, commits changes, pushes branch, opens GitHub PR, and updates Linear issue to In Review.
                </p>
              </div>
              <span className="mt-4 pt-2 border-t border-warm-border/50 dark:border-slate-800 font-mono text-[10px] text-warm-subtle">
                Octokit GitHub API
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive Developer Documentation Section (Antigravity-Style Docs) */}
      <DocsSection />

      {/* 7. Footer */}
      <footer className="border-t border-warm-border dark:border-[#192233] py-12 bg-warm-surface dark:bg-[#070b12] text-xs text-warm-muted dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded bg-[#2a2420] dark:bg-amber-400 text-[#f8f5ee] dark:text-[#0b0f17] flex items-center justify-center font-black text-[10px]">
              P
            </div>
            <span className="font-bold text-warm-text dark:text-slate-100">PatchCraft / Catalyst</span>
            <span className="text-warm-subtle dark:text-slate-600">|</span>
            <span>Open Source Autonomous AI Engineering Agent</span>
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/dashboard" className="hover:text-warm-text dark:hover:text-white transition">
              Launch Dashboard
            </Link>
            <a href="#docs" className="hover:text-warm-text dark:hover:text-white transition">
              Documentation
            </a>
            <a href="#download" className="hover:text-warm-text dark:hover:text-white transition">
              Downloads
            </a>
            <a href="#cli" className="hover:text-warm-text dark:hover:text-white transition">
              CLI Reference
            </a>
            <a
              href="https://github.com/karthick7204/Catalyst"
              target="_blank"
              rel="noreferrer"
              className="hover:text-warm-text dark:hover:text-white transition flex items-center space-x-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
