"use client";
import { motion } from 'framer-motion';
import { Shield, Sparkles, HandCoins } from 'lucide-react';

export default function TravophilaAssured() {
  return (
    <section id="assured" className="scroll-mt-20 py-24 relative overflow-hidden bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-300">
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, #10b981 0%, transparent 50%)' }}></div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto text-center bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800/80 p-10 md:p-16 rounded-[2.5rem] shadow-2xl dark:shadow-2xl relative overflow-hidden transition-colors"
        >
          {/* Glassmorphism shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/5 dark:from-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
          
          <div className="inline-flex items-center justify-center p-4 bg-emerald-100 dark:bg-emerald-950/50 rounded-2xl mb-8 border border-emerald-200 dark:border-emerald-900/50 ring-1 ring-emerald-500/20">
            <Shield className="text-emerald-600 dark:text-emerald-400 w-10 h-10" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Travophila <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-600 dark:from-emerald-400 dark:to-blue-500">Assured</span>
          </h2>
          <p className="text-xl text-zinc-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience complete peace of mind. Travophila Assured packages are handled end-to-end by our expert team, guaranteeing the best value and absolute reliability.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-500/30 transition-all hover:-translate-y-1">
              <Sparkles className="w-8 h-8 text-emerald-500 dark:text-emerald-400 mb-6" />
              <h3 className="font-semibold text-xl mb-3 text-zinc-900 dark:text-white">End-to-End Care</h3>
              <p className="text-zinc-600 dark:text-gray-400 leading-relaxed">From the moment you book until you return home safely, our team is there to assist you.</p>
            </div>
            <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-500/30 transition-all hover:-translate-y-1">
              <HandCoins className="w-8 h-8 text-emerald-500 dark:text-emerald-400 mb-6" />
              <h3 className="font-semibold text-xl mb-3 text-zinc-900 dark:text-white">Best Value Guarantee</h3>
              <p className="text-zinc-600 dark:text-gray-400 leading-relaxed">We ensure you get the absolute best price for premium, hand-crafted experiences.</p>
            </div>
            <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 dark:hover:border-emerald-500/30 transition-all hover:-translate-y-1">
              <Shield className="w-8 h-8 text-emerald-500 dark:text-emerald-400 mb-6" />
              <h3 className="font-semibold text-xl mb-3 text-zinc-900 dark:text-white">100% Refund Policy</h3>
              <p className="text-zinc-600 dark:text-gray-400 leading-relaxed">If any issues arise that we can't completely resolve, you get your money back. No questions asked.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
