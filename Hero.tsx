import { motion } from "motion/react";
import { ArrowRight, Sparkles, TrendingUp, Clock, Cpu } from "lucide-react";

interface HeroProps {
  onStartAudit: () => void;
  onOpenChat: () => void;
}

export default function Hero({ onStartAudit, onOpenChat }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0a0a0a] py-24 px-4 md:px-8">
      {/* Decorative High-End Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(166,124,82,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(63,63,70,0.12),transparent_60%)]" />
      
      {/* Structural Minimal Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Subtle Textured Background Overlay from Elegant Dark Theme */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#a67c52 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}></div>

      {/* Floating abstract glowing bronze ring / elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#a67c52]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto text-center z-10">
        {/* Subtle executive badge with premium brand focus */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-[#a67c52]/30 rounded-full bg-[#a67c52]/5 backdrop-blur text-[10px] uppercase tracking-[0.3em] text-[#a67c52] font-semibold"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#a67c52] animate-pulse" />
          The AI Revenue Architecture Agency
        </motion.div>

        {/* Display Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-light tracking-tight text-white leading-[1.1] mb-8"
        >
          We Build <span className="italic font-serif text-[#a67c52]">AI Revenue Engines</span> <br />
          for Your Brand.
        </motion.h1>

        {/* Persuasive subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-neutral-400 font-sans leading-relaxed tracking-wide mb-12 px-6 border-l-2 border-[#a67c52]/40 pl-6 text-left sm:text-center sm:border-l-0 sm:pl-0"
        >
          Stop losing <strong className="text-white">30% of your profit</strong> to slow lead response and unrecovered churn. We implement <strong className="text-[#a67c52] font-semibold">custom AI sales infrastructure</strong> that plugs your revenue leaks in 48 hours.
        </motion.p>

        {/* CTA Pair with custom Book a Demo and See the Math */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 w-full max-w-4xl mx-auto"
        >
          <motion.button
            id="cta-revenue-audit"
            onClick={onStartAudit}
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: "#bc9064",
              boxShadow: "0px 0px 20px rgba(166,124,82,0.3)"
            }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-7 py-4 rounded bg-[#a67c52] border border-[#a67c52]/40 text-black font-bold tracking-wider transition-all duration-300 text-xs uppercase flex items-center justify-center gap-2 cursor-pointer font-sans"
          >
            Book a Revenue Audit
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          
          <motion.button
            id="cta-book-demo"
            onClick={onOpenChat}
            whileHover={{ 
              scale: 1.05, 
              borderColor: "#a67c52",
              backgroundColor: "rgba(166, 124, 82, 0.12)",
              boxShadow: "0px 0px 20px rgba(166,124,82,0.15)"
            }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-7 py-4 rounded bg-[#0e0e0e]/90 border border-neutral-800 text-white font-semibold tracking-wider transition-all duration-300 text-xs uppercase flex items-center justify-center gap-2 cursor-pointer font-sans"
          >
            <Sparkles className="w-4 h-4 text-[#a67c52] animate-pulse" />
            Book a Demo
          </motion.button>

          <motion.button
            id="cta-interactive-consultation"
            onClick={onStartAudit}
            whileHover={{ scale: 1.05, color: "#ffffff" }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto px-5 py-4 rounded bg-transparent text-neutral-400 font-medium tracking-wider transition-all duration-300 text-xs uppercase flex items-center justify-center gap-2 cursor-pointer font-sans"
          >
            See the Math
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a67c52]/80 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a67c52]"></span>
            </span>
          </motion.button>
        </motion.div>

        {/* High-level trust factors */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="mt-24 border-t border-neutral-800/50 pt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left max-w-4xl mx-auto px-6 text-neutral-400"
        >
          <div className="flex items-start gap-3.5">
            <div className="p-2 py-2.5 rounded bg-neutral-950 border border-neutral-900 text-[#a67c52]">
              <TrendingUp className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold tracking-wide mb-1.5 font-sans">Maximize Margins</h3>
              <p className="text-xs text-neutral-500 font-sans leading-relaxed">Automating conversions, smart retention loops, and pricing structures natively.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2 py-2.5 rounded bg-zinc-950 border border-zinc-900 text-[#a67c52]">
              <Clock className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold tracking-wide mb-1.5 font-sans">Retrieve 12+ hrs/Wk</h3>
              <p className="text-xs text-neutral-500 font-sans leading-relaxed">Eliminate manual routing, custom drafting, spreadsheet sync, and inbox triaging.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2 py-2.5 rounded bg-zinc-950 border border-zinc-900 text-[#a67c52]">
              <Cpu className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold tracking-wide mb-1.5 font-sans">Agentic Autonomy</h3>
              <p className="text-xs text-neutral-500 font-sans leading-relaxed">Deploy stateful generative agents capable of making decisions with business CRM context.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
