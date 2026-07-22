"use client";
import { motion } from 'framer-motion';
import { ArrowRight, Plane } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-black text-black dark:text-white pt-20 transition-colors duration-300">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
      </div>
      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-sm font-medium mb-8">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400"></span>
            Reimagining the Travel Ecosystem
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Travel</span> is Here
          </h1>
          <p className="text-xl md:text-2xl text-zinc-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            Travophila is the ultimate marketplace connecting modern travelers with premium tour operators. Experience seamless bookings, AI-driven itineraries, and uncompromised quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black font-semibold text-lg hover:bg-zinc-800 dark:hover:bg-gray-200 transition-all flex items-center justify-center gap-2 shadow-lg dark:shadow-none"
            >
              Request Demo <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
