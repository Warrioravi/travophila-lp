"use client";
import { motion } from 'framer-motion';
import { Map, Briefcase, Settings, Users, ShieldCheck, HeartHandshake } from 'lucide-react';

const userFeatures = [
  { icon: Map, title: "Book Tour Packages", desc: "Discover and book handpicked tour packages from verified operators worldwide." },
  { icon: HeartHandshake, title: "Custom Tour Requests", desc: "Tailor your dream vacation with personalized itineraries built just for you." },
  { icon: Briefcase, title: "Corporate Travel", desc: "Streamlined booking and management for corporate teams and retreats." }
];

const operatorFeatures = [
  { icon: Settings, title: "End-to-End Controls", desc: "Manage listings, availability, and bookings all from a single powerful dashboard." },
  { icon: Users, title: "Global Reach", desc: "Connect with thousands of eager travelers looking for unique experiences." },
  { icon: ShieldCheck, title: "Verified Platform", desc: "Build trust through our vetted operator network and secure payment gateways." }
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white relative transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Empowering <span className="text-emerald-500 dark:text-emerald-400">Travelers</span> & <span className="text-blue-600 dark:text-blue-400">Operators</span></h2>
          <p className="text-zinc-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">A unified ecosystem designed to make travel booking seamless, transparent, and absolutely extraordinary.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* User Features */}
          <div className="bg-white dark:bg-black/40 p-8 rounded-3xl border border-zinc-200 dark:border-white/5 shadow-xl shadow-zinc-200/50 dark:shadow-none transition-colors">
            <h3 className="text-2xl font-semibold mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4">For Travelers</h3>
            <div className="space-y-8">
              {userFeatures.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="flex gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:bg-emerald-200 dark:group-hover:bg-emerald-900/50 group-hover:scale-110 transition-all border border-emerald-200 dark:border-emerald-900/30">
                    <f.icon size={26} />
                  </div>
                  <div>
                    <h4 className="text-xl font-medium mb-2">{f.title}</h4>
                    <p className="text-zinc-600 dark:text-gray-400 leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Operator Features */}
          <div className="bg-white dark:bg-black/40 p-8 rounded-3xl border border-zinc-200 dark:border-white/5 shadow-xl shadow-zinc-200/50 dark:shadow-none transition-colors">
            <h3 className="text-2xl font-semibold mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4">For Tour Operators</h3>
            <div className="space-y-8">
              {operatorFeatures.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="flex gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 group-hover:scale-110 transition-all border border-blue-200 dark:border-blue-900/30">
                    <f.icon size={26} />
                  </div>
                  <div>
                    <h4 className="text-xl font-medium mb-2">{f.title}</h4>
                    <p className="text-zinc-600 dark:text-gray-400 leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
