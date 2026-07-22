"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function OperatorRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="register" className="py-24 bg-white dark:bg-black text-zinc-900 dark:text-white relative transition-colors duration-300">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-600/5 dark:bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-sm font-medium mb-8">
            <span className="text-emerald-600 dark:text-emerald-400">For Tour Operators</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Partner With <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-600 dark:from-emerald-400 dark:to-blue-500">Travophila</span></h2>
          <p className="text-xl text-zinc-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Are you a premium tour operator looking to reach a global audience? Register your interest for the Travophila demo and be among the first to access our next-generation platform.
          </p>
          
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 p-8 rounded-3xl"
            >
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-3">Request Received!</h3>
              <p className="text-zinc-600 dark:text-gray-400">
                Thank you for your interest. We've received your details and our team will be in touch shortly to schedule your demo.
              </p>
            </motion.div>
          ) : (
            <form className="max-w-md mx-auto space-y-5" onSubmit={handleSubmit}>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Company Name" 
                  className="w-full px-5 py-4 bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-gray-500"
                  required
                />
              </div>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Business Email" 
                  className="w-full px-5 py-4 bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-gray-500"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-zinc-900 text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-gray-200 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 text-lg group shadow-lg dark:shadow-none"
              >
                Request Demo Access <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
          <p className="text-sm text-zinc-500 mt-8">
            We review every application carefully. Expect a response within 24-48 hours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
