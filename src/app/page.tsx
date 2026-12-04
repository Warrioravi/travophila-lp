import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import TravophilaAssured from "@/components/TravophilaAssured";
import TravoAI from "@/components/TravoAI";
import OperatorRegistration from "@/components/OperatorRegistration";
import Footer from "@/components/Footer";
import MarketResearchHighlight from "@/components/market-research/MarketResearchHighlight";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black selection:bg-emerald-500/30 transition-colors duration-300">
      <Navbar />
      <Hero />
      <MarketResearchHighlight />
      <Features />
      <TravophilaAssured />
      <TravoAI />
      <OperatorRegistration />
      <Footer />
    </main>
  );
}
