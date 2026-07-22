"use client";
import { useState, useEffect } from 'react';
import { Mountain } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-zinc-200 dark:border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer group">
          <Mountain className="text-emerald-500 group-hover:text-emerald-400 transition-colors" size={28} strokeWidth={2.5} />
          <span className="text-2xl font-black tracking-tighter text-zinc-900 dark:text-white">
            travoph<span className="text-emerald-500">i</span>la
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-gray-300">
          <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Assured</a>
          <a href="#" className="hover:text-black dark:hover:text-white transition-colors">TravoAI</a>
          <ThemeToggle />
          <button 
            onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-2.5 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-full hover:bg-zinc-800 dark:hover:bg-gray-200 transition-colors font-semibold shadow-md shadow-zinc-200 dark:shadow-none"
          >
            Join Waitlist
          </button>
        </div>
      </div>
    </nav>
  );
}
