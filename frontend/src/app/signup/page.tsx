'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Lock, Mail, User, ArrowRight, Sun, Moon, AlertCircle, ShieldCheck } from 'lucide-react';

export default function SignupPage() {
  const { signup } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in all required fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await signup(email.trim(), password, name.trim());
      if (res.success) {
        router.push('/dashboard');
      } else {
        setError(res.error || 'Registration failed');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'developer.google@catalyst.dev',
          name: 'Google Engineer'
        })
      });
      const data = await res.json();
      if (data.success && data.token) {
        localStorage.setItem('catalyst_token', data.token);
        localStorage.setItem('catalyst_user', JSON.stringify(data.user));
        router.push('/dashboard');
      } else {
        setError(data.error || 'Google Sign-Up failed');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to authenticate with Google');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-warm-bg dark:bg-[#080c14] text-warm-text dark:text-slate-100 flex flex-col justify-between p-4 sm:p-6 transition-colors duration-150">
      {/* Top Header */}
      <header className="flex items-center justify-between max-w-5xl mx-auto w-full py-2">
        <Link href="/" className="flex items-center space-x-2.5 font-bold text-sm tracking-tight group">
          <div className="w-7 h-7 rounded-lg bg-[#2a2420] dark:bg-amber-400 text-[#f8f5ee] dark:text-[#0b0f17] flex items-center justify-center font-black text-xs shadow-sm transition-transform group-hover:scale-105">
            P
          </div>
          <div className="flex flex-col">
            <span className="leading-none text-base">PatchCraft</span>
            <span className="text-[10px] text-warm-muted dark:text-slate-400 font-mono tracking-tight font-normal">Powered by Catalyst</span>
          </div>
        </Link>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg border border-warm-border dark:border-[#1e2a3c] bg-warm-panel dark:bg-[#121927] hover:bg-warm-border/50 text-warm-text dark:text-slate-300 transition"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-700" />}
        </button>
      </header>

      {/* Main Signup Card */}
      <div className="flex-1 flex items-center justify-center py-10">
        <div className="max-w-md w-full bg-warm-surface dark:bg-[#0c121e] border border-warm-border dark:border-[#1a2333] rounded-2xl p-8 shadow-sm">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 mb-3 border border-amber-500/20">
              <User className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-warm-text dark:text-white">
              Create an Account
            </h1>
            <p className="text-xs text-warm-muted dark:text-slate-400 mt-1">
              Set up your developer workspace with JWT authentication
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Continue with Google */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-xl border border-warm-border dark:border-[#1e2a3c] bg-warm-panel dark:bg-[#111927] hover:bg-warm-border/50 text-warm-text dark:text-slate-100 font-medium text-xs transition flex items-center justify-center space-x-2.5 shadow-sm mb-5 disabled:opacity-60"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative mb-5 text-center text-xs text-warm-subtle dark:text-slate-500">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-warm-border dark:border-[#1e2a3c]"></div>
            </div>
            <span className="relative px-3 bg-warm-surface dark:bg-[#0c121e] text-[11px] font-mono">
              or register with email
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-warm-muted dark:text-slate-400 mb-1.5 font-mono">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-warm-subtle dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Karthick Raman"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-warm-panel dark:bg-[#111927] border border-warm-border dark:border-[#1e2a3c] text-xs text-warm-text dark:text-white placeholder:text-warm-subtle dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-warm-muted dark:text-slate-400 mb-1.5 font-mono">
                Work Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-warm-subtle dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@acme.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-warm-panel dark:bg-[#111927] border border-warm-border dark:border-[#1e2a3c] text-xs text-warm-text dark:text-white placeholder:text-warm-subtle dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-warm-muted dark:text-slate-400 mb-1.5 font-mono">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-warm-subtle dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-warm-panel dark:bg-[#111927] border border-warm-border dark:border-[#1e2a3c] text-xs text-warm-text dark:text-white placeholder:text-warm-subtle dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-warm-muted dark:text-slate-400 mb-1.5 font-mono">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-warm-subtle dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat your password"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-warm-panel dark:bg-[#111927] border border-warm-border dark:border-[#1e2a3c] text-xs text-warm-text dark:text-white placeholder:text-warm-subtle dark:placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-primaryBtn-bg hover:bg-primaryBtn-hover text-primaryBtn-text font-semibold text-xs transition flex items-center justify-center space-x-2 shadow-sm disabled:opacity-60 mt-2"
            >
              <span>{isSubmitting ? 'Creating account...' : 'Create Account & Sign In'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <p className="text-center text-xs text-warm-muted dark:text-slate-400 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-amber-600 dark:text-amber-400 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-[11px] text-warm-subtle dark:text-slate-500 py-2 font-mono">
        Catalyst &bull; JWT Signed Session Security &bull; HMAC SHA-256 Webhooks
      </footer>
    </div>
  );
}
