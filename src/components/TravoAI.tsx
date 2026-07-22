"use client";
import { motion } from 'framer-motion';
import { Cpu, Zap, Compass } from 'lucide-react';

export default function TravoAI() {
  return (
    <section className="py-24 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* Background Tech Grid */}
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
           className="dark:hidden absolute inset-0 z-0 opacity-10"
      >
      </div>
      <div className="absolute inset-0 z-0 opacity-[0.03] hidden dark:block" 
           style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-sm font-semibold tracking-wide mb-6 uppercase">
              Coming Soon
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 dark:from-blue-400 dark:to-teal-500">TravoAI</span>
            </h2>
            <p className="text-xl text-zinc-600 dark:text-gray-400 mb-10 leading-relaxed">
              The next generation of travel planning. TravoAI uses advanced machine learning to craft hyper-personalized itineraries, predict travel trends, and provide 24/7 intelligent support.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="mt-1 p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg text-blue-600 dark:text-blue-400">
                  <Cpu size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1">Smart Itinerary Generation</h4>
                  <p className="text-zinc-600 dark:text-gray-400">Build complete, context-aware travel plans in seconds based on your unique preferences.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg text-blue-600 dark:text-blue-400">
                  <Zap size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1">Dynamic Price Optimization</h4>
                  <p className="text-zinc-600 dark:text-gray-400">Our models predict the best times to book, ensuring you always get optimal value.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 p-2 bg-blue-100 dark:bg-blue-950/50 rounded-lg text-blue-600 dark:text-blue-400">
                  <Compass size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1">Hyper-Local Recommendations</h4>
                  <p className="text-zinc-600 dark:text-gray-400">Discover hidden gems and authentic experiences that match your exact travel style.</p>
                </div>
              </li>
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-teal-600 rounded-full blur-[100px] opacity-20 animate-pulse"></div>
              <div className="absolute inset-8 bg-zinc-50 dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-white/5 flex items-center justify-center relative overflow-hidden shadow-2xl transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-black/5 dark:from-white/5 to-transparent"></div>
                <div className="text-center z-10">
                  <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl mx-auto flex items-center justify-center rotate-12 mb-8 shadow-[0_0_50px_rgba(59,130,246,0.4)] hover:rotate-0 transition-transform duration-500">
                    <Cpu className="w-14 h-14 text-white" />
                  </div>
                  <div className="font-mono text-blue-600 dark:text-blue-400 text-lg tracking-widest bg-white/50 dark:bg-black/50 px-4 py-2 rounded-lg border border-blue-200 dark:border-blue-900/50">
                    INITIALIZING_AI
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
