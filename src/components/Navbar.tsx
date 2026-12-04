"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Mountain, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { href: '/#features', label: 'Features' },
  { href: '/#assured', label: 'Assured' },
  { href: '/#travoai', label: 'TravoAI' },
  { href: '/market-research', label: 'Market Research' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const joinWaitlist = () => {
    setMenuOpen(false);
    const register = document.getElementById('register');
    if (register) register.scrollIntoView({ behavior: 'smooth' });
    else router.push('/#register');
  };

  const linkClass = (href: string) =>
    `transition-colors ${pathname === href ? 'text-black dark:text-white' : 'hover:text-black dark:hover:text-white'}`;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${menuOpen ? 'bg-white dark:bg-black border-b border-zinc-200 dark:border-white/5 py-4' : scrolled ? 'bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-zinc-200 dark:border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 cursor-pointer group">
          <Mountain className="text-emerald-500 group-hover:text-emerald-400 transition-colors" size={28} strokeWidth={2.5} />
          <span className="text-2xl font-black tracking-tighter text-zinc-900 dark:text-white">
            travoph<span className="text-emerald-500">i</span>la
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-gray-300">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={pathname === l.href ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
          <button 
            onClick={joinWaitlist}
            className="px-6 py-2.5 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-full hover:bg-zinc-800 dark:hover:bg-gray-200 transition-colors font-semibold shadow-md shadow-zinc-200 dark:shadow-none"
          >
            Join Waitlist
          </button>
        </div>
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="p-2 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden container mx-auto px-4 pt-4 pb-2 flex flex-col gap-4 text-base font-medium text-zinc-600 dark:text-gray-300">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
          <button
            onClick={joinWaitlist}
            className="mt-2 px-6 py-3 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-full font-semibold"
          >
            Join Waitlist
          </button>
        </div>
      )}
    </nav>
  );
}
