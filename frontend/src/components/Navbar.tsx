'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Bell, HelpCircle, ChevronDown, Sun, Moon, LogOut, User as UserIcon, Shield } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  repoName: string;
}

export function Navbar({ repoName }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const isDark = theme === 'dark';
  const [showUserMenu, setShowUserMenu] = useState(false);

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : user?.email ? user.email.charAt(0).toUpperCase() : 'U';

  return (
    <nav className="h-14 border-b border-warm-border bg-warm-surface px-4 flex items-center justify-between text-xs sticky top-0 z-40 transition-colors duration-150">
      {/* Left: Logo & Repo Dropdown */}
      <div className="flex items-center space-x-3">
        <Link href="/" className="flex items-center space-x-2 font-bold text-sm tracking-tight text-warm-text pr-3 border-r border-warm-border hover:opacity-80 transition" title="Go to Landing Page">
          <div className="w-6 h-6 rounded bg-[#2a2420] dark:bg-amber-400 text-[#f8f5ee] dark:text-[#0b0f17] flex items-center justify-center text-xs font-black transition-colors">
            P
          </div>
          <span>PatchCraft</span>
        </Link>

        {/* Repo selector pill */}
        <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-warm-panel border border-warm-border rounded font-mono text-[11px] text-warm-text font-medium cursor-pointer hover:bg-warm-border/40 transition">
          <span>{repoName}</span>
          <ChevronDown className="w-3 h-3 text-warm-muted" />
        </div>

        {/* Integration status */}
        <div className="hidden md:flex items-center space-x-1.5 text-warm-muted pl-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span className="text-[11px]">Linear &amp; GitHub connected</span>
        </div>
      </div>

      {/* Center: Search Box */}
      <div className="hidden lg:flex items-center max-w-sm w-full mx-4">
        <div className="w-full flex items-center justify-between bg-warm-panel border border-warm-border rounded px-3 py-1.5 text-warm-muted text-[11px]">
          <div className="flex items-center space-x-2">
            <Search className="w-3.5 h-3.5 text-warm-subtle" />
            <span>Filter issues, commits, or files...</span>
          </div>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-warm-surface border border-warm-border rounded text-warm-subtle font-mono">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Actions, Theme Toggle & User Avatar */}
      <div className="flex items-center space-x-2.5">
        {/* Dark / Light Mode Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded border border-warm-border bg-warm-panel hover:bg-warm-border/60 text-warm-text transition flex items-center space-x-1.5"
          title={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
          aria-label="Toggle theme"
        >
          {isDark ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[11px] font-medium hidden sm:inline text-warm-text">Light</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-stone-700" />
              <span className="text-[11px] font-medium hidden sm:inline text-warm-text">Dark</span>
            </>
          )}
        </button>

        <button className="text-warm-muted hover:text-warm-text p-1 transition" title="Notifications">
          <Bell className="w-4 h-4" />
        </button>

        <button className="text-warm-muted hover:text-warm-text p-1 transition" title="Help">
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* User Authentication Status */}
        <div className="relative flex items-center pl-2 border-l border-warm-border">
          {user ? (
            <div>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 p-1 rounded-lg hover:bg-warm-panel transition"
              >
                <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 overflow-hidden flex items-center justify-center font-bold text-xs">
                  {userInitial}
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="font-semibold text-[11px] text-warm-text leading-tight">{user.name}</span>
                  <span className="text-[9px] text-warm-muted font-mono leading-none">{user.role}</span>
                </div>
                <ChevronDown className="w-3 h-3 text-warm-muted" />
              </button>

              {/* User Menu Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-warm-surface border border-warm-border rounded-xl shadow-lg py-2 z-50 text-xs">
                  <div className="px-3 py-2 border-b border-warm-border">
                    <p className="font-bold text-warm-text truncate">{user.name}</p>
                    <p className="text-[11px] text-warm-muted font-mono truncate">{user.email}</p>
                    <div className="mt-1.5 flex items-center space-x-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">
                      <Shield className="w-3 h-3" />
                      <span>JWT Session Active</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-warm-panel transition flex items-center space-x-2 mt-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                href="/login"
                className="px-2.5 py-1 text-warm-muted hover:text-warm-text font-medium transition"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-2.5 py-1 bg-primaryBtn-bg hover:bg-primaryBtn-hover text-primaryBtn-text font-semibold rounded transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

