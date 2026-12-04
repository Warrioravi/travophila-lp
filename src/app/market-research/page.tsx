import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudies from "@/components/market-research/CaseStudies";
import ResearchEnquiry from "@/components/market-research/ResearchEnquiry";
import { services, industries, steps, engagementModels, accentStyles } from "@/components/market-research/data";

export const metadata: Metadata = {
  title: "Market Research & Consulting | Travophila",
  description:
    "Market sizing, feasibility studies, competitive intelligence, pricing and procurement, consumer research and transaction support, with specialist depth in leather, aerospace and metals.",
};

const gradient =
  "text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-600 dark:from-emerald-400 dark:to-blue-500";

const jumpLinks = [
  ["#services", "Services"],
  ["#industries", "Industries"],
  ["#approach", "Approach"],
  ["#case-studies", "Case Studies"],
  ["#contact", "Contact"],
];

export default function MarketResearchPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black selection:bg-emerald-500/30 transition-colors duration-300">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white dark:bg-black text-black dark:text-white pt-40 pb-24 transition-colors duration-300">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-[100px]" />
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
        </div>
        <div className="container mx-auto px-4 z-10 relative text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-sm font-medium mb-8">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400"></span>
            Market Research &amp; Consulting
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Decisions Built on{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Evidence</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            We help manufacturers, investors and growing brands size markets, test feasibility, understand competitors and customers, and enter new geographies with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="px-10 py-4 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black font-semibold text-lg hover:bg-zinc-800 dark:hover:bg-gray-200 transition-all flex items-center justify-center gap-2 shadow-lg dark:shadow-none"
            >
              Discuss Your Project <ArrowRight size={20} />
            </a>
            <a
              href="#case-studies"
              className="px-10 py-4 rounded-full bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 font-semibold text-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
            >
              View Case Studies
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 mt-14">
            {jumpLinks.map(([href, label]) => (
              <a key={href} href={href} className="px-4 py-2 rounded-full text-sm font-medium text-zinc-600 dark:text-gray-400 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-900 hover:text-zinc-900 dark:hover:border-white dark:hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 py-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Research &amp; <span className={gradient}>Advisory Services</span>
            </h2>
            <p className="text-zinc-600 dark:text-gray-400 text-lg">
              Six practice areas covering the full life of a business decision, from spotting an opportunity to building the plant and winning customers.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <article key={s.title} className="group bg-white dark:bg-black/40 p-8 rounded-3xl border border-zinc-200 dark:border-white/5 shadow-xl shadow-zinc-200/50 dark:shadow-none transition-all hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${accentStyles[s.accent]}`}>
                  <s.icon size={26} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-zinc-600 dark:text-gray-400 mb-5 leading-relaxed">{s.summary}</p>
                <ul className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-zinc-600 dark:text-gray-400">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="scroll-mt-20 py-24 bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Industries{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 dark:from-blue-400 dark:to-teal-500">We Cover</span>
            </h2>
            <p className="text-zinc-600 dark:text-gray-400 text-lg">
              Specialist depth in industrial and export-led sectors, with research capability across the wider economy.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map((ind) =>
              ind.focus ? (
                <div key={ind.name} className="p-6 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-black">
                  <span className="text-xs font-semibold uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500 dark:from-emerald-600 dark:to-blue-600">
                    Focus sector
                  </span>
                  <h3 className="text-lg font-semibold mt-2 mb-1">{ind.name}</h3>
                  <p className="text-sm text-zinc-400 dark:text-zinc-600">{ind.desc}</p>
                </div>
              ) : (
                <div key={ind.name} className="p-6 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/5">
                  <h3 className="text-lg font-semibold mb-1">{ind.name}</h3>
                  <p className="text-sm text-zinc-500 dark:text-gray-400">{ind.desc}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="scroll-mt-20 py-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              How We <span className={gradient}>Work</span>
            </h2>
            <p className="text-zinc-600 dark:text-gray-400 text-lg">
              Every engagement starts with the decision you need to make and works backwards to the evidence required.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {steps.map((s, i) => (
              <div key={s.title} className="bg-white dark:bg-black/40 p-7 rounded-3xl border border-zinc-200 dark:border-white/5">
                <div className={`text-3xl font-black tracking-tighter mb-3 ${gradient}`}>0{i + 1}</div>
                <h3 className="font-semibold mb-1.5">{s.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CaseStudies />

      {/* Engagement models */}
      <section id="engagement" className="scroll-mt-20 py-24 bg-white dark:bg-black text-zinc-900 dark:text-white border-t border-zinc-100 dark:border-zinc-900 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Flexible <span className={gradient}>Engagement Models</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {engagementModels.map((m) => (
              <div key={m.title} className="bg-white dark:bg-zinc-950 p-8 rounded-3xl border border-zinc-200 dark:border-white/5 shadow-xl shadow-zinc-200/50 dark:shadow-none">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${accentStyles[m.accent]}`}>
                  <m.icon size={26} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{m.title}</h3>
                <p className="text-zinc-600 dark:text-gray-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ResearchEnquiry />
      <Footer />
    </main>
  );
}
