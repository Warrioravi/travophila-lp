"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { services, accentStyles } from './data';

/** Homepage section introducing the Market Research service. */
export default function MarketResearchHighlight() {
  return (
    <section id="market-research" className="scroll-mt-20 py-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white relative transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-sm font-medium mb-6">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400"></span>
            New · Market Research &amp; Consulting
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Decisions Built on{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-600 dark:from-emerald-400 dark:to-blue-500">Evidence</span>
          </h2>
          <p className="text-zinc-600 dark:text-gray-400 text-lg leading-relaxed">
            Beyond travel, Travophila helps manufacturers, investors and growing brands size markets, test feasibility and enter new geographies with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-black/40 p-8 rounded-3xl border border-zinc-200 dark:border-white/5 shadow-xl shadow-zinc-200/50 dark:shadow-none transition-all hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${accentStyles[s.accent]}`}>
                <s.icon size={26} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-zinc-600 dark:text-gray-400 leading-relaxed">{s.short}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/market-research"
            className="px-10 py-4 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black font-semibold text-lg hover:bg-zinc-800 dark:hover:bg-gray-200 transition-all flex items-center justify-center gap-2 shadow-lg dark:shadow-none"
          >
            Explore Market Research <ArrowRight size={20} />
          </Link>
          <div className="flex flex-wrap justify-center gap-2 text-sm font-medium">
            {['Leather', 'Aerospace', 'Metals'].map((s) => (
              <span key={s} className="px-3 py-1.5 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black">{s}</span>
            ))}
            <span className="px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-gray-300">+ 9 more industries</span>
          </div>
        </div>
      </div>
    </section>
  );
}
