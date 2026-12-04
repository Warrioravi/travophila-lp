"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, CircleCheck } from 'lucide-react';
import { services, industries } from './data';

const inputClass =
  'w-full px-5 py-4 bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-gray-500';

export default function ResearchEnquiry() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  // TODO: send the enquiry to your email / CRM / API route. It currently only shows a confirmation,
  // the same as the operator registration form on the homepage.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white relative transition-colors duration-300">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] max-w-full h-[400px] bg-emerald-600/5 dark:bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start bg-white dark:bg-black/40 rounded-[2rem] border border-zinc-200 dark:border-white/5 shadow-xl shadow-zinc-200/50 dark:shadow-none p-8 md:p-14">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-sm font-medium mb-6">
              <span className="text-emerald-600 dark:text-emerald-400">Get in touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-5 tracking-tight">
              Tell us the decision{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-600 dark:from-emerald-400 dark:to-blue-500">you&apos;re facing.</span>
            </h2>
            <p className="text-lg text-zinc-600 dark:text-gray-400 leading-relaxed">
              Share a few details and our research team will come back with a suggested scope, approach and timeline.
            </p>
            <ul className="mt-8 space-y-3 text-zinc-600 dark:text-gray-400">
              {['Free initial scoping call', 'Proposal tailored to your question', 'Strict confidentiality and NDA on request'].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <CircleCheck size={20} className="text-emerald-500 shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 p-8 rounded-3xl text-center"
            >
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-3">Enquiry Received!</h3>
              <p className="text-zinc-600 dark:text-gray-400">
                Thank you. Our research team will be in touch within 1–2 business days.
              </p>
            </motion.div>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" aria-label="Full name" className={inputClass} required />
                <input type="text" placeholder="Company Name" aria-label="Company name" className={inputClass} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="email" placeholder="Work Email" aria-label="Work email" className={inputClass} required />
                <input type="tel" placeholder="Phone" aria-label="Phone" className={inputClass} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <select aria-label="Service of interest" className={inputClass} defaultValue="">
                  <option value="" disabled>Service of interest</option>
                  {services.map((s) => <option key={s.title}>{s.title}</option>)}
                </select>
                <select aria-label="Industry" className={inputClass} defaultValue="">
                  <option value="" disabled>Industry</option>
                  {industries.map((i) => <option key={i.name}>{i.name}</option>)}
                  <option>Other</option>
                </select>
              </div>
              <textarea placeholder="What do you need to find out?" aria-label="Your question" rows={4} className={`${inputClass} resize-y`} />
              <button
                type="submit"
                className="w-full py-4 bg-zinc-900 text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-gray-200 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 text-lg group shadow-lg dark:shadow-none"
              >
                Request a Proposal <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
