import { motion } from "motion/react";
import { 
  Zap, 
  UserX, 
  Database, 
  Workflow, 
  ShieldAlert, 
  RefreshCw, 
  Hourglass, 
  ArrowUpRight,
  Sparkles,
  ShieldCheck
} from "lucide-react";

interface BentoServicesProps {
  onOpenChat: () => void;
}

export default function BentoServices({ onOpenChat }: BentoServicesProps) {
  const leaks = [
    {
      id: "leak-1",
      icon: <Zap className="w-6 h-6 text-red-500" />,
      tag: "Leak 01",
      title: "The Speed-to-Lead Gap",
      metric: "78% Lost Priority",
      description: "78% of customers buy from the first business that responds. If your team takes 5 minutes, you've already lost.",
      accent: "from-red-950/20 to-transparent",
    },
    {
      id: "leak-2",
      icon: <UserX className="w-6 h-6 text-red-500" />,
      tag: "Leak 02",
      title: "The Silent Churn",
      metric: "Thousands Lost",
      description: "You're spending thousands to acquire customers only to lose them because of poor backend follow-up.",
      accent: "from-orange-950/20 to-transparent",
    },
    {
      id: "leak-3",
      icon: <Database className="w-6 h-6 text-red-500" />,
      tag: "Leak 03",
      title: "The Dead Database",
      metric: "Found Money Link",
      description: "You have thousands of old leads sitting in your CRM. That is 'Found Money' waiting to be reactivated.",
      accent: "from-amber-950/20 to-transparent",
    }
  ];

  const engines = [
    {
      id: "engine-1",
      icon: <Workflow className="w-6 h-6 text-[#a67c52]" />,
      tag: "Core Engine A",
      title: "The Lead-to-Cash Bridge",
      benefit: "Response: <30 seconds",
      description: "Autonomous AI agents that instantly call, text, text-back, and schedule premium meetings with your warm leads in less than 30 seconds, 24/7.",
      accent: "from-[#a67c52]/10 to-transparent"
    },
    {
      id: "engine-2",
      icon: <ShieldAlert className="w-6 h-6 text-[#a67c52]" />,
      tag: "Core Engine B",
      title: "The Churn-Killer Engine",
      benefit: "Automated Re-engagement",
      description: "Sentiment-aware AI that monitors passive accounts, proactively pinpoints at-risk signals, and automatically triggers custom 'Save' sequences to maintain revenue.",
      accent: "from-[#a67c52]/10 to-transparent"
    },
    {
      id: "engine-3",
      icon: <RefreshCw className="w-6 h-6 text-[#a67c52]" />,
      tag: "Core Engine C",
      title: "The Database Reactivator",
      benefit: "Inactive List to Appointments",
      description: "AI-driven conversational email & SMS campaigns designed to seamlessly reactivate cold historical databases, turning silent leads into active sales appointments on autopilot.",
      accent: "from-[#a67c52]/10 to-transparent"
    }
  ];

  return (
    <section id="services-grid" className="bg-[#0b0b0b] py-24 px-4 md:px-8 border-t border-neutral-900 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* ================= SECTION 2: THE LEAKS ================= */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-lg">
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-red-500 uppercase">Audit Phase: Vulnerabilities</span>
              <h2 className="text-3xl md:text-5xl font-light font-sans text-white mt-3 tracking-tight">
                Where Your Profit Leaks <br />
                <span className="text-red-500/80 italic font-serif">Every Single Day.</span>
              </h2>
            </div>
            <p className="max-w-md text-neutral-400 text-sm mt-4 md:mt-0 font-sans tracking-wide leading-relaxed border-l border-neutral-800 pl-4 py-1">
              High-performing $1M+ brands lose up to 30% of baseline revenue through silent inefficiencies. If your manual sales bridge has even a three-minute gap, performance collapses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {leaks.map((leak, index) => (
              <motion.div
                key={leak.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-lg border border-red-950/30 bg-neutral-950/20 p-8 hover:border-red-900/60 hover:bg-neutral-950/40 transition-all duration-300"
              >
                {/* Visual red leak bleed */}
                <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-red-950/10 to-transparent blur-xl group-hover:from-red-950/20 transition-all duration-300 pointer-events-none" />

                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 bg-neutral-950 rounded border border-red-950/20 group-hover:border-red-900/45 transition-colors duration-300">
                    {leak.icon}
                  </div>
                  <span className="text-[10px] font-mono font-medium py-1 px-2.5 rounded bg-red-950/10 border border-red-950/25 text-red-400 uppercase tracking-widest">
                    {leak.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-sans text-stone-250 group-hover:text-white transition-colors duration-200 mb-3">
                  {leak.title}
                </h3>
                
                <p className="text-neutral-400 text-xs sm:text-sm font-sans font-light leading-relaxed tracking-wide mb-8">
                  {leak.description}
                </p>

                <div className="border-t border-neutral-900 pt-5 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                    Vulnerability Level:
                  </span>
                  <span className="text-xs font-bold font-mono text-red-500 uppercase bg-red-950/5 py-1 px-2.5 rounded border border-red-950/10">
                    High Risk
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= SECTION 3: THE SOLUTIONS ================= */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pt-8 border-t border-neutral-900/40">
            <div className="max-w-lg">
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#a67c52] uppercase">Core Architecture</span>
              <h2 className="text-3xl md:text-5xl font-light font-sans text-white mt-3 tracking-tight">
                The <span className="text-[#a67c52] italic font-serif">rave devv</span> AI Stack.
              </h2>
            </div>
            <p className="max-w-md text-neutral-400 text-sm mt-4 md:mt-0 font-sans tracking-wide leading-relaxed border-l border-neutral-800 pl-4 py-1">
              We present our services as a highly productized machine. We don't write generic scripts; we implement stateful automated assets configured to drive conversions continuously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {engines.map((engine, index) => (
              <motion.div
                key={engine.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-lg border border-neutral-800/80 bg-neutral-900/20 p-8 hover:border-[#a67c52]/40 hover:bg-neutral-900/40 transition-all duration-300"
              >
                {/* Card visual accent glow */}
                <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-[#a67c52]/5 to-transparent blur-xl group-hover:from-[#a67c52]/10 transition-all duration-300 pointer-events-none" />
                
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3.5 bg-neutral-950 rounded border border-neutral-800 group-hover:border-[#a67c52]/40 transition-colors duration-300">
                    {engine.icon}
                  </div>
                  <span className="text-[10px] font-mono font-medium py-1 px-2.5 rounded bg-neutral-950/80 border border-neutral-800/80 text-neutral-400 group-hover:text-[#a67c52] group-hover:border-[#a67c52]/20 transition-colors duration-300 uppercase tracking-widest">
                    {engine.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-sans text-stone-250 group-hover:text-white transition-colors duration-200 mb-3">
                  {engine.title}
                </h3>
                
                <p className="text-neutral-400 text-xs sm:text-sm font-sans font-light leading-relaxed tracking-wide mb-8">
                  {engine.description}
                </p>

                <div className="border-t border-neutral-800/60 pt-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-[#a67c52] animate-pulse" />
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest group-hover:text-neutral-300 transition-colors duration-200">
                      Target Capacity:
                    </span>
                  </div>
                  <span className="text-xs font-bold font-mono text-[#a67c52] group-hover:text-[#a67c52]/90 bg-[#a67c52]/5 py-1 px-2.5 rounded border border-[#a67c52]/10">
                    {engine.benefit}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Highlight quote */}
        <div className="mt-16 bg-neutral-950/40 border border-neutral-800/60 rounded-lg p-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute h-[1px] w-24 bg-gradient-to-r from-[#a67c52]/50 to-transparent top-0 left-10" />
          <div className="flex items-center gap-4">
            <div className="p-3 bg-neutral-950 rounded border border-neutral-900 text-[#a67c52] hidden sm:block">
              <Hourglass className="w-5 h-5" />
            </div>
            <div>
              <p className="text-neutral-300 text-sm font-sans tracking-wide">
                Need a bespoke configuration for complex legacy setups or custom models?
              </p>
              <p className="text-neutral-500 text-xs mt-1 font-mono font-light">
                We design specialized agent networks, APIs, and direct database endpoints quickly.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenChat}
            className="w-full sm:w-auto text-center px-5 py-2.5 bg-neutral-900 border border-neutral-800 rounded-lg text-[10px] font-mono font-bold tracking-widest text-[#a67c52] hover:text-white hover:border-[#a67c52]/50 hover:bg-neutral-950 transition-all duration-300 flex items-center justify-center gap-2 uppercase cursor-pointer"
          >
            Custom Architecture Request
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
