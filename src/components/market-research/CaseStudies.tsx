"use client";
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { caseStudies } from './data';

export default function CaseStudies() {
  const [active, setActive] = useState(caseStudies[0].id);
  const study = caseStudies.find((c) => c.id === active) ?? caseStudies[0];

  return (
    <section id="case-studies" className="scroll-mt-20 py-24 bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Case{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 dark:from-blue-400 dark:to-teal-500">Studies</span>
          </h2>
          <p className="text-zinc-600 dark:text-gray-400 text-lg">
            India market assessments in our focus sectors: how we size a market, map its players and find where the opportunity lies.
          </p>
        </div>

        <div role="tablist" aria-label="Case studies" className="flex w-fit mx-auto gap-1 p-1.5 mb-10 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
          {caseStudies.map((c) => (
            <button
              key={c.id}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={active === c.id}
              aria-controls={`panel-${c.id}`}
              onClick={() => setActive(c.id)}
              className={`px-5 sm:px-7 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all ${
                active === c.id
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-black shadow-md'
                  : 'text-zinc-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {c.tab}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={study.id}
            id={`panel-${study.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${study.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid lg:grid-cols-[1.15fr_1fr] rounded-[2rem] overflow-hidden bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/5 shadow-xl shadow-zinc-200/50 dark:shadow-none"
          >
            <div className="p-8 md:p-11">
              <span className="inline-flex px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 mb-5">
                {study.badge}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">{study.title}</h3>
              <p className="text-zinc-500 mb-2">{study.client}</p>

              <h4 className="text-xs font-semibold uppercase tracking-widest mt-7 mb-2.5">The challenge</h4>
              <p className="text-zinc-600 dark:text-gray-400 leading-relaxed">{study.challenge}</p>

              <h4 className="text-xs font-semibold uppercase tracking-widest mt-7 mb-2.5">Our approach</h4>
              <ul className="list-disc pl-5 space-y-2 marker:text-emerald-500 text-zinc-600 dark:text-gray-400 leading-relaxed">
                {study.approach.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>

            <div className="p-8 md:p-11 bg-zinc-50 dark:bg-black/40 border-t lg:border-t-0 lg:border-l border-zinc-200 dark:border-white/5">
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-4">Outcomes delivered</h4>
              <div className="space-y-3.5">
                {study.outcomes.map((o) => (
                  <div key={o.title} className="flex gap-4 items-start p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/5">
                    <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400">
                      <o.icon size={19} />
                    </div>
                    <div>
                      <div className="font-semibold">{o.title}</div>
                      <div className="text-sm text-zinc-500 dark:text-gray-400">{o.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>

        <p className="text-center text-sm text-zinc-500 mt-6 max-w-3xl mx-auto">
          Case studies are illustrative examples of typical engagements. Client details have been generalised, and outcomes describe the deliverables and kind of impact such projects are designed to achieve.
        </p>
      </div>
    </section>
  );
}
