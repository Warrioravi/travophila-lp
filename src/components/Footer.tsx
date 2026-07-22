import { Mountain } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 dark:bg-black text-zinc-500 dark:text-zinc-400 py-16 border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <Mountain className="text-emerald-500" size={24} strokeWidth={2.5} />
            <span className="text-xl font-black tracking-tighter text-zinc-900 dark:text-white">
              travoph<span className="text-emerald-500">i</span>la
            </span>
          </div>
          <p className="text-sm mt-4 text-zinc-500 max-w-sm">
            Redefining the global travel marketplace with premium experiences and intelligent planning.
          </p>
        </div>
        <div className="flex gap-8 text-sm font-medium">
          <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact Support</a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-900/50 text-center text-sm text-zinc-400 dark:text-zinc-600">
        © {new Date().getFullYear()} Travophila. All rights reserved.
      </div>
    </footer>
  );
}
