'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { Search, User, LogOut, Menu, X, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-[#09090b]/80 border-b border-zinc-800" data-testid="navbar-container">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl md:text-2xl font-black tracking-tighter uppercase font-heading text-brand-primary neon-glow">
              NongkiStore
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium uppercase tracking-widest text-zinc-400 hover:text-brand-primary transition-colors">
              Homepage
            </Link>
            <Link href="/items" className="text-sm font-medium uppercase tracking-widest text-zinc-400 hover:text-brand-primary transition-colors">
              Items
            </Link>
            <Link href="/items?cat=sheckles" className="text-sm font-medium uppercase tracking-widest text-zinc-400 hover:text-brand-primary transition-colors">
              Sheckles
            </Link>
          </div>

          {/* Search + Auth */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 lg:w-64 bg-[#121215] border border-zinc-800 rounded-none pl-9 pr-4 py-2 text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-brand-primary/50 transition-colors font-mono"
                data-testid="navbar-search-input"
              />
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-zinc-400 font-mono truncate max-w-[120px]">{user.email}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 border border-zinc-700 text-zinc-300 text-sm font-medium uppercase tracking-wider hover:border-red-500/50 hover:text-red-400 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-black text-sm font-bold uppercase tracking-wider hover:brightness-110 transition-all"
                data-testid="navbar-login-button"
              >
                <User className="w-4 h-4" />
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-zinc-400 hover:text-white p-2"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-[#09090b]/95 backdrop-blur-xl">
          <div className="px-6 py-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#121215] border border-zinc-800 rounded-none pl-9 pr-4 py-2 text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-brand-primary/50"
              />
            </div>
            <Link href="/" className="block text-sm font-medium uppercase tracking-widest text-zinc-400 hover:text-brand-primary transition-colors" onClick={() => setMobileOpen(false)}>
              Homepage
            </Link>
            <Link href="/items" className="block text-sm font-medium uppercase tracking-widest text-zinc-400 hover:text-brand-primary transition-colors" onClick={() => setMobileOpen(false)}>
              Items
            </Link>
            <Link href="/items?cat=sheckles" className="block text-sm font-medium uppercase tracking-widest text-zinc-400 hover:text-brand-primary transition-colors" onClick={() => setMobileOpen(false)}>
              Sheckles
            </Link>
            {user ? (
              <div className="space-y-2">
                <span className="block text-sm text-zinc-400 font-mono">{user.email}</span>
                <button
                  onClick={() => { handleLogout(); setMobileOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-zinc-700 text-zinc-300 text-sm font-medium uppercase tracking-wider hover:border-red-500/50 hover:text-red-400 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="block w-full text-center px-4 py-2 bg-brand-primary text-black text-sm font-bold uppercase tracking-wider hover:brightness-110 transition-all"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
