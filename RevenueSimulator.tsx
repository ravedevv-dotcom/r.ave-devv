import React, { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Minus, 
  Sparkles, 
  Workflow, 
  Coins, 
  Clock, 
  ArrowRight, 
  Calculator, 
  TrendingUp, 
  ShieldAlert, 
  Terminal
} from "lucide-react";
import { RevenueAdvisorResult } from "./types";

export default function RevenueSimulator() {
  const [industry, setIndustry] = useState("Professional Services");
  const [currentRevenue, setCurrentRevenue] = useState(75000);
  const [employeeHours, setEmployeeHours] = useState(12);
  const [teamSize, setTeamSize] = useState(8);
  const [bottleneck, setBottleneck] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<RevenueAdvisorResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Loading animations loop
  const loadingMessages = [
    "Synthesizing your industry patterns...",
    "Calculating operational friction indexes...",
    "Modeling potential agent workflow relays...",
    "Calibrating revenue acceleration parameters...",
    "Structuring neural architectural brief..."
  ];

  const handleRunAdvisor = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    // Rotate loading step
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
    }, 1800);

    try {
      const resp = await fetch("/api/revenue-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry,
          currentRevenue,
          employeeHours,
          teamSize,
          primaryBottleneck: bottleneck || "General office workload, email reply latency, and data tracking overhead"
        })
      });

      if (!resp.ok) {
        throw new Error("Analysis failed. Our neural pipelines might be heavily loaded.");
      }

      const data = await resp.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during strategic calculation.");
    } finally {
      clearInterval(interval);
      setLoading(false);
      setLoadingStep(0);
    }
  };

  const INDUSTRIES = [
    "Professional Services",
    "E-commerce",
    "SaaS / Software",
    "Real Estate",
    "Logistics & Logistics Partners",
    "Legal & Financial Consultancies",
    "HealthTech / Clinics",
    "Agency / Marketing"
  ];

  // Helper formatting
  const formatUSD = (val: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val);
  };

  // Preset configuration clicker
  const applyPreset = (indStr: string, revNum: number, hrsNum: number, teamNum: number, botStr: string) => {
    setIndustry(indStr);
    setCurrentRevenue(revNum);
    setEmployeeHours(hrsNum);
    setTeamSize(teamNum);
    setBottleneck(botStr);
  };

  return (
    <section id="revenue-audit-section" className="bg-gradient-to-b from-black to-[#0a0a0a] py-24 px-4 md:px-8 relative border-t border-neutral-900">
      {/* Visual background lights */}
      <div className="absolute right-10 bottom-10 w-80 h-80 bg-[#a67c52]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle background nodes pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#a67c52 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#a67c52] uppercase">Interactive Diagnosis Suite</span>
          <h2 className="text-3xl md:text-5xl font-light font-sans text-white mt-3 tracking-tight">
            Revenue & Efficiency Simulator
          </h2>
          <p className="text-neutral-400 mt-4 text-xs sm:text-sm font-sans tracking-wide leading-relaxed">
            Provide the basic dimensions of your current corporate engine. Our analytical diagnostics suite will synthesize custom automated solutions with predicted quarterly gains.
          </p>
        </div>

        {/* Presets Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 max-w-4xl mx-auto">
          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mr-1.5 matches-label">Corporate Archetypes:</span>
          <button 
            type="button" 
            onClick={() => applyPreset("E-commerce", 185000, 16, 12, "Customer ticket backlogs, supplier tracking latency & manual order email processing")}
            className="text-[10px] font-sans font-medium px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white hover:border-[#a67c52] hover:bg-neutral-900 transition-all cursor-pointer"
          >
            ⚡ Ecom ($185K, 12 Staff)
          </button>
          <button 
            type="button" 
            onClick={() => applyPreset("Professional Services", 65000, 10, 6, "Proposal preparation, pitch deck research, customer information copy-paste to CRM")}
            className="text-[10px] font-sans font-medium px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white hover:border-[#a67c52] hover:bg-neutral-900 transition-all cursor-pointer"
          >
            📋 Consulting ($65K, 6 Staff)
          </button>
          <button 
            type="button" 
            onClick={() => applyPreset("SaaS / Software", 280000, 14, 25, "Client onboarding check verification, weekly custom analytics report compiling manually")}
            className="text-[10px] font-sans font-medium px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white hover:border-[#a67c52] hover:bg-neutral-900 transition-all cursor-pointer"
          >
            💻 Tech / SaaS ($280K, 25 Staff)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Simulator Inputs Left Form (5 columns) */}
          <div className="lg:col-span-5 bg-neutral-900/15 border border-neutral-800/80 rounded-lg p-6 sm:p-8 backdrop-blur">
            <h3 className="text-base font-bold font-sans tracking-wide text-white flex items-center gap-2.5 mb-6 border-b border-neutral-800/60 pb-4">
              <Calculator className="w-5 h-5 text-[#a67c52]" />
              Operational Parameters
            </h3>

            <form onSubmit={handleRunAdvisor} className="space-y-6">
              {/* Industry SELECT */}
              <div>
                <label className="block text-[10px] font-mono font-medium text-neutral-400 uppercase tracking-widest mb-2.5">
                  Industry / Business Focus
                </label>
                <div className="relative">
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-neutral-800 text-neutral-200 py-3.5 px-4 rounded focus:outline-none focus:ring-1 focus:ring-[#a67c52] focus:border-[#a67c52] text-xs sm:text-sm font-sans"
                  >
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>{ind}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Monthly Revenue Slider / Input */}
              <div>
                <div className="flex justify-between items-center mb-2.5">
                  <label className="block text-[10px] font-mono font-medium text-neutral-400 uppercase tracking-widest">
                    Monthly Revenue Baseline
                  </label>
                  <span className="text-xs font-bold font-mono text-[#a67c52] bg-[#a67c52]/10 px-2 py-0.5 border border-[#a67c52]/20 rounded">
                    {formatUSD(currentRevenue)}
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="1000000"
                  step="5000"
                  value={currentRevenue}
                  onChange={(e) => setCurrentRevenue(Number(e.target.value))}
                  className="w-full accent-[#a67c52] cursor-pointer h-1 bg-neutral-850 rounded appearance-none"
                />
                <div className="flex justify-between text-[9px] font-mono text-neutral-600 mt-2">
                  <span>$5K</span>
                  <span>$250K</span>
                  <span>$500K</span>
                  <span>$1M</span>
                </div>
              </div>

              {/* Team Size Grid Stepper */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-medium text-neutral-400 uppercase tracking-widest mb-2.5">
                    Team Size
                  </label>
                  <div className="flex items-center justify-between bg-[#0a0a0a] border border-neutral-800 rounded p-1.5">
                    <button
                      type="button"
                      onClick={() => setTeamSize(Math.max(1, teamSize - 1))}
                      className="p-1.5 hover:bg-neutral-900 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-bold text-white">{teamSize}</span>
                    <button
                      type="button"
                      onClick={() => setTeamSize(Math.min(500, teamSize + 1))}
                      className="p-1.5 hover:bg-neutral-900 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-medium text-neutral-400 uppercase tracking-widest mb-2.5">
                    Manual Hrs / Wk
                  </label>
                  <div className="flex items-center justify-between bg-[#0a0a0a] border border-neutral-800 rounded p-1.5">
                    <button
                      type="button"
                      onClick={() => setEmployeeHours(Math.max(2, employeeHours - 1))}
                      className="p-1.5 hover:bg-neutral-900 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-xs font-bold text-white">{employeeHours}h</span>
                    <button
                      type="button"
                      onClick={() => setEmployeeHours(Math.min(45, employeeHours + 1))}
                      className="p-1.5 hover:bg-neutral-900 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Custom Bottleneck Textarea */}
              <div>
                <label className="block text-[10px] font-mono font-medium text-neutral-400 uppercase tracking-widest mb-2">
                  Primary Productivity Bottleneck
                </label>
                <textarea
                  value={bottleneck}
                  onChange={(e) => setBottleneck(e.target.value)}
                  placeholder="e.g. Spent hours writing manually personalized invoices, sending email followups, or moving copy-paste details..."
                  className="w-full bg-[#0a0a0a] border border-neutral-800 text-neutral-300 p-3 rounded text-xs font-sans focus:outline-none focus:ring-1 focus:ring-[#a67c52] focus:border-[#a67c52] h-20 resize-none placeholder-neutral-600 leading-relaxed"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                id="submit-advisor-audit"
                disabled={loading}
                className="w-full py-4 px-6 rounded bg-[#a67c52] border border-[#a67c52]/30 text-black font-bold tracking-widest hover:text-white hover:bg-transparent hover:border-[#a67c52] transition-all duration-300 text-[10px] font-mono uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Simulating Ecosystem..." : "Synthesize AI Strategy Proposal"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Results Display Panel Right (7 columns) */}
          <div className="lg:col-span-7 self-stretch flex flex-col justify-center min-h-[460px]">
            <AnimatePresence mode="wait">
              {/* Loading Overlay */}
              {loading && (
                <motion.div
                  key="loading-container"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-neutral-950/90 border border-neutral-900 rounded-lg p-8 flex flex-col items-center justify-center text-center h-full flex-grow relative overflow-hidden"
                >
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-[#a67c52]/70 animate-pulse" />
                  
                  {/* Glowing spinner */}
                  <div className="relative mb-8">
                    <div className="w-16 h-16 border-t border-r-2 border-b-2 border-l border-[#a67c52] border-b-transparent border-t-transparent rounded-full animate-spin" />
                    <Sparkles className="w-6 h-6 text-[#a67c52] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                  </div>

                  {/* Animated process labels */}
                  <span className="text-[10px] font-mono text-[#a67c52] uppercase tracking-[0.2em] mb-2 animate-pulse">
                    Agent Engine Matrix Constructing
                  </span>
                  
                  <motion.p
                    key={loadingStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-neutral-300 font-sans text-sm tracking-wide max-w-sm"
                  >
                    {loadingMessages[loadingStep]}
                  </motion.p>
                  
                  <p className="text-[9px] font-mono text-neutral-500 mt-4">
                    Orchestrated context: gemini-3.5-flash
                  </p>
                </motion.div>
              )}

              {/* Real Generated Results */}
              {!loading && result && (
                <motion.div
                  key="results-panel"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-neutral-950/80 border border-neutral-900 rounded-lg p-6 sm:p-8 flex-grow"
                >
                  {/* Results Indicator Badge */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-900 pb-5 mb-6">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#a67c52] bg-[#a67c52]/10 py-1 px-2.5 border border-[#a67c52]/20 rounded uppercase tracking-wider">
                        rave devv architecture report
                      </span>
                      <h4 className="text-xl font-light font-sans text-white mt-1.5">{industry} Optimization Roadmap</h4>
                    </div>

                    <div className="flex items-center gap-1.5 text-neutral-500 text-xs font-mono">
                      <Terminal className="w-3.5 h-3.5" />
                      RevAudit v1.4
                    </div>
                  </div>

                  {/* Top Key Metrics Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {/* revenue acceleration */}
                    <div className="bg-neutral-900/10 border border-neutral-800 p-4 rounded text-left relative overflow-hidden group hover:border-[#a67c52]/30 transition-colors">
                      <Coins className="w-4 h-4 text-[#a67c52] mb-2.5" />
                      <p className="text-neutral-500 text-[9px] font-mono uppercase tracking-widest">Revenue Increase (Est)</p>
                      <h5 className="text-xl sm:text-2xl font-bold font-mono text-white mt-1">
                        +{result.estimatedRevenueBoost}%
                      </h5>
                      <span className="text-[9px] font-sans text-neutral-500 block mt-1">
                        +{formatUSD((currentRevenue * result.estimatedRevenueBoost) / 100)} / mo post-deploy
                      </span>
                    </div>

                    {/* hours saved */}
                    <div className="bg-neutral-900/10 border border-neutral-800 p-4 rounded text-left relative overflow-hidden group hover:border-[#a67c52]/30 transition-colors">
                      <Clock className="w-4 h-4 text-[#a67c52] mb-2.5" />
                      <p className="text-neutral-500 text-[9px] font-mono uppercase tracking-widest">Weekly Time Recovered</p>
                      <h5 className="text-xl sm:text-2xl font-bold font-mono text-white mt-1">
                        {result.estimatedWeeklyHoursSaved}h
                      </h5>
                      <span className="text-[9px] font-sans text-neutral-500 block mt-1">
                        Reclaimed company-wide
                      </span>
                    </div>

                    {/* dollar savings */}
                    <div className="bg-neutral-900/10 border border-neutral-800 p-4 rounded text-left relative overflow-hidden group hover:border-[#a67c52]/30 transition-colors">
                      <Workflow className="w-4 h-4 text-[#a67c52] mb-2.5" />
                      <p className="text-neutral-500 text-[9px] font-mono uppercase tracking-widest">Manual Cost Rescued</p>
                      <h5 className="text-xl sm:text-2xl font-bold font-mono text-white mt-1">
                        {formatUSD(result.estimatedMonthlySavingsUSD)}
                      </h5>
                      <span className="text-[9px] font-sans text-neutral-500 block mt-1">
                        Preserved overhead / mo
                      </span>
                    </div>
                  </div>

                  {/* Animated Revenue Growth Bar Comparison */}
                  <div className="bg-neutral-900/20 border border-neutral-850 rounded-lg p-5 mb-8">
                    <p className="text-[10px] font-mono text-neutral-400 mb-3.5 uppercase tracking-wider flex items-center justify-between">
                      Monthly Business Growth Visualizer
                      <span className="text-[10px] font-sans text-[#a67c52] flex items-center gap-1 font-medium">
                        <TrendingUp className="w-3 h-3" />
                        Efficiency Leverage
                      </span>
                    </p>

                    <div className="space-y-4">
                      {/* Before */}
                      <div>
                        <div className="flex justify-between text-xs text-neutral-500 mb-1 font-sans">
                          <span>Current Monthly Baseline</span>
                          <span className="font-mono">{formatUSD(currentRevenue)}</span>
                        </div>
                        <div className="h-1.5 bg-neutral-900 rounded overflow-hidden">
                          <div className="h-full bg-neutral-700 rounded w-[65%]" />
                        </div>
                      </div>

                      {/* After */}
                      <div>
                        <div className="flex justify-between text-xs font-semibold text-neutral-200 mb-1 font-sans">
                          <span className="flex items-center gap-1.5">
                            Optimized with rave devv AI Stack
                            <span className="text-[9px] uppercase font-mono text-[#a67c52] bg-[#a67c52]/10 px-1.5 py-0.5 rounded border border-[#a67c52]/10">
                              +{(currentRevenue * result.estimatedRevenueBoost / 100 / currentRevenue * 100).toFixed(0)}% Boost
                            </span>
                          </span>
                          <span className="font-mono text-[#a67c52] font-semibold">
                            {formatUSD(currentRevenue + (currentRevenue * result.estimatedRevenueBoost) / 100)}
                          </span>
                        </div>
                        <div className="h-2 bg-neutral-900 rounded overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-neutral-800 to-[#a67c52] rounded w-[92%]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Proposed AI Agent Suite */}
                  <div className="mb-8">
                    <h5 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest mb-4">
                      Bespoke AI Orchestrator Suite Proposed
                    </h5>

                    <div className="space-y-3.5">
                      {result.proposedSolutions?.map((sol, index) => (
                        <div 
                          key={index} 
                          className="p-4 bg-neutral-900/10 border border-neutral-900 rounded flex flex-col sm:flex-row items-start justify-between gap-4 hover:border-neutral-800 transition-colors"
                        >
                          <div className="space-y-1">
                            <h6 className="text-xs sm:text-sm font-bold font-sans text-neutral-200">{sol.title}</h6>
                            <p className="text-xs text-neutral-400 font-sans leading-relaxed font-light">{sol.description}</p>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                            <span className={`text-[9px] font-mono font-bold tracking-wider py-0.5 px-2.5 rounded uppercase border ${
                              sol.impactLevel === "High" 
                                ? "bg-[#a67c52]/10 text-[#a67c52] border-[#a67c52]/20" 
                                : "bg-neutral-900 text-neutral-450 border-neutral-800"
                            }`}>
                              Impact: {sol.impactLevel}
                            </span>
                            <span className="text-[9px] font-mono text-neutral-555">
                              {sol.timeToDeployWeeks} {sol.timeToDeployWeeks === 1 ? 'Week' : 'Weeks'} Delivery
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Roadmap Timeline Milestones */}
                  <div className="mb-8 border-t border-neutral-900 pt-6">
                    <h5 className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest mb-4">
                      Strategic Timeline & Phases
                    </h5>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {result.implementationMilestones?.map((mil, idx) => (
                        <div key={idx} className="bg-neutral-900/5 p-4 border border-neutral-900 rounded-lg">
                          <p className="text-[9px] font-mono text-[#a67c52] font-semibold uppercase tracking-wider">{mil.phase}</p>
                          <h6 className="text-xs font-bold text-stone-105 mt-1 mb-2.5 tracking-tight">{mil.title}</h6>
                          <ul className="space-y-2">
                            {mil.actions?.map((act, aIdx) => (
                              <li key={aIdx} className="text-[10px] text-neutral-400 font-sans flex items-start gap-1 pb-1 border-b border-neutral-900 last:border-0 leading-normal">
                                <span className="text-[#a67c52] mt-0.5 shrink-0 font-bold">✔</span>
                                {act}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack Architecture brief */}
                  <div className="bg-black/95 border border-neutral-900 rounded p-4 font-mono">
                    <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 uppercase pb-2.5 border-b border-zinc-900 mb-3">
                      <Terminal className="w-3.5 h-3.5 text-[#a67c52] animate-pulse" />
                      Neural Stack Architecture Specification
                    </div>
                    <p className="text-[11px] text-neutral-300 leading-relaxed font-light tracking-wide italic">
                      "{result.aiArchitectureBrief}"
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Error state */}
              {!loading && error && (
                <motion.div
                  key="error-panel"
                  className="bg-neutral-900/10 border border-neutral-800 rounded-lg p-8 flex flex-col items-center justify-center text-center text-neutral-400 h-full flex-grow"
                >
                  <ShieldAlert className="w-10 h-10 text-rose-500/80 mb-4" />
                  <p className="text-xs sm:text-sm font-sans font-medium text-stone-300 mb-2">Simulation Engine Stalled</p>
                  <p className="text-xs font-sans text-neutral-550 max-w-sm">
                    {error} Check if your API secret key is configured properly.
                  </p>
                </motion.div>
              )}

              {/* Beautiful Empty State pre-generate */}
              {!loading && !result && !error && (
                <div className="border border-dashed border-neutral-800 rounded-lg p-8 h-full flex flex-col items-center justify-center text-center bg-neutral-900/5 flex-grow py-16">
                  <div className="p-4 bg-neutral-950 border border-neutral-800 text-[#a67c52] rounded mb-6">
                    <Workflow className="w-7 h-7" />
                  </div>
                  
                  <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest bg-neutral-900/60 py-1.5 px-4 rounded border border-neutral-800">
                    Neural Intelligence Gateway
                  </span>
                  
                  <h4 className="text-lg font-light font-sans text-stone-250 mt-4 tracking-tight">
                    Ready for Operational Diagnostics
                  </h4>
                  
                  <p className="text-neutral-500 text-xs font-sans max-w-sm mt-3 leading-relaxed tracking-wide px-4">
                    Fill out the parameters panel and trigger matrix generation to synthesize a custom intelligence stack recommendation dynamically via the Gemini model.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
