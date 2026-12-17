import React, { useState } from 'react';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { useDabba } from '../context/DabbaContext';
import type { PageRoute } from '../types/dabba';

export function Navbar() {
  const { route, navigate, cartCount, user, setLoginModalOpen } = useDabba();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleHowItWorks = () => {
    setMobileOpen(false);
    if (route !== 'home') {
      navigate('home');
      window.setTimeout(() => {
        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const go = (target: PageRoute) => {
    setMobileOpen(false);
    navigate(target);
  };

  const navLinks: Array<{ label: string; action: () => void; active: boolean }> = [
    { label: 'Home', action: () => go('home'), active: route === 'home' },
    { label: 'Our Menu', action: () => go('menu'), active: route === 'menu' },
    { label: 'How It Works', action: handleHowItWorks, active: false },
    { label: 'Subscription Plans', action: () => go('plans'), active: route === 'plans' },
    { label: 'Our Story', action: () => go('story'), active: route === 'story' },
    { label: 'Contact', action: () => go('contact'), active: route === 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF6EE]/95 border-b border-[#1F1A16]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => go('home')}
          className="inline-flex items-center gap-2.5 text-[#1F1A16] whitespace-nowrap shrink-0 cursor-pointer group"
        >
          <svg
            viewBox="0 0 28 28"
            className="w-6 h-6 text-[#A62B21] transition-transform duration-200 group-hover:-translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M8 7 C8 4, 20 4, 20 7" strokeLinecap="round" />
            <rect x="6" y="7" width="16" height="5" rx="1.5" />
            <rect x="6" y="13" width="16" height="5" rx="1.5" />
            <rect x="6" y="19" width="16" height="5" rx="1.5" />
            <line x1="4" y1="9" x2="4" y2="23" strokeLinecap="round" />
            <line x1="24" y1="9" x2="24" y2="23" strokeLinecap="round" />
          </svg>
          <span className="font-display text-xl font-bold tracking-tight">DABBA</span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                item.active
                  ? 'text-[#A62B21]'
                  : 'text-[#5C5147] hover:text-[#1F1A16]'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A62B21] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Login & Cart Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setLoginModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#5C5147] hover:text-[#1F1A16] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-4 h-4" />
            <span>{user ? user.name.split(' ')[0] : 'Login'}</span>
          </button>

          <button
            onClick={() => go('cart')}
            aria-label={`Open cart with ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1F1A16] text-[#FAF6EE] text-sm font-medium hover:bg-[#352D26] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#E09F1F]" />
            <span>Cart</span>
            <span className="tabular-nums font-mono text-xs bg-[#FAF6EE]/15 px-1.5 py-0.5 rounded-md">
              {cartCount}
            </span>
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg text-[#1F1A16] hover:bg-[#F1EADF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1F1A16]/10 bg-[#FAF6EE] px-6 py-5 space-y-2 animate-page-enter">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className={`block w-full text-left py-2.5 text-base font-medium border-b border-[#1F1A16]/8 cursor-pointer ${
                item.active ? 'text-[#A62B21]' : 'text-[#1F1A16]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              setLoginModalOpen(true);
            }}
            className="flex items-center gap-2 w-full py-3 text-base font-medium text-[#5C5147] cursor-pointer"
          >
            <User className="w-4 h-4" />
            <span>{user ? `${user.name} (Account)` : 'Login / Sign Up'}</span>
          </button>
        </div>
      )}
    </header>
  );
}
