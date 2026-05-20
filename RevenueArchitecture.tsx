import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, 
  Database, 
  Workflow, 
  ShieldAlert, 
  RefreshCw, 
  Sparkles, 
  HelpCircle,
  ArrowRight,
  ChevronRight,
  Code2,
  GitBranch,
  Target,
  FileCheck,
  CheckCircle,
  TrendingUp,
  LineChart,
  Repeat,
  Compass
} from "lucide-react";

interface SystemBlueprint {
  id: string;
  name: string;
  shortTag: string;
  systemSummary: string;
  techStack: string[];
  steps: string[];
  result: string;
  metricLabel: string;
  metricVal: string;
}

export default function RevenueArchitecture() {
  const [activeTab, setActiveTab] = useState<string>("interceptor");

  const blueprints: SystemBlueprint[] = [
    {
      id: "interceptor",
      name: "The Speed-to-Lead 'Interceptor'",
      shortTag: "SYSTEM 01",
      systemSummary: "A 24/7 AI response engine that captures and qualifies warm leads the millisecond they appear.",
      techStack: ["Gumloop (Automation)", "Claude 3.5 Sonnet (Intelligence)", "Twilio/Vapi (Communication)"],
      steps: [
        "Lead fills a form (Typeform, Facebook Ads, or Web Form).",
        "Gumloop triggers an immediate AI 'Call' or 'Text' agent via Vapi or Twilio.",
        "The AI qualifies the lead dynamically: 'Do you have $10k to invest?' 'Are you the decision-maker?'",
        "If YES, the AI instantly sends a personalized Calendly link to book a priority call with your human sales team."
      ],
      result: "Response time code-drops from hours to under 30 seconds. Booking rates typically jump 300% on automated auto-qualification.",
      metricLabel: "Speed-to-Lead Lift",
      metricVal: "300% Avg."
    },
    {
      id: "reactivator",
      name: "The 'Dead Lead' Reactivator",
      shortTag: "SYSTEM 02",
      systemSummary: "A custom conversational engine that breathes fresh cash flow into thousands of neglected historical CRM leads.",
      techStack: ["GoHighLevel (CRM)", "Gumloop (AI Workflows)", "Claude 3.5 Sonnet"],
      steps: [
        "We export 1,000+ 'dead' or unresponsive leads directly from your database.",
        "The AI scans past conversation logs: 'This lead was interested in Solar in 2024 but said price was too high.'",
        "AI sends a personalized contextual message: 'Hey [Name], it's Alex from [Brand]. Last time we spoke, setup cost was the issue. We just launched a 0% financing program. Want to see if you qualify?'",
        "AI handles the dynamic back-and-forth dialogue autonomously and books them into calendars."
      ],
      result: "\"Found Money.\" Bypasses acquisition costs to turn a $0 abandoned CRM list into a $50k+ revenue spike in a single weekend.",
      metricLabel: "Weekend Revenue Lift",
      metricVal: "$50k+"
    },
    {
      id: "churn-killer",
      name: "The Churn-Killer (Retention Engine)",
      shortTag: "SYSTEM 03",
      systemSummary: "Sentiment-aware continuous interceptor that flags dissatisfied patterns and actively protects client accounts.",
      techStack: ["Slack / Email APIs", "Claude 3.5 Sonnet", "Gumloop Webhooks"],
      steps: [
        "AI constantly monitors incoming support channels, complaints, or client emails.",
        "It scans and detects 'Red Flag' sentiment language: 'Frustrated', 'Cancel', 'Doesn't work', 'Taking too long'.",
        "AI immediately fires a high-priority Slack/Email notification to your Customer Success Manager and drafts an optimal personalized recovery email for one-click manual approval.",
        "AI triggers an automated benefit flow (e.g., a custom temporary coupon or bonus month) to restore customer goodwill instantly."
      ],
      result: "Reduces user churn by 20% to 40% while preserving brand authority and maximizing long-term Customer Lifetime Value (LTV).",
      metricLabel: "Churn Abatement",
      metricVal: "20-40%"
    },
    {
      id: "predictor",
      name: "The Upsell 'Predictor'",
      shortTag: "SYSTEM 04",
      systemSummary: "Highly targeted behavior analyzer that identifies the psychological sweet spot for expansion revenue.",
      techStack: ["Purchase History JSON", "Claude 3.5 Sonnet", "Gumloop Triggers"],
      steps: [
        "AI continuously scans historical transaction tables and past behavioral trends.",
        "It maps cohort patterns: 'Customers who buy Tier A usually need Tier B 45 days later to sustain growth.'",
        "Precisely on Day 40, the AI deploys an automated personalized upgrade incentive: 'Hey [Name], hope Tier A is serving you. Most successful brands upgrade to Tier B now. Ready to see if you qualify?'",
        "Automates payment pathways dynamically without requesting extra customer details."
      ],
      result: "Boosts Average Order Value (AOV) by 15% to 25% with absolute zero additional digital ad spend.",
      metricLabel: "LTV Expansion",
      metricVal: "+15-25%"
    }
  ];

  const activeBlueprint = blueprints.find(bp => bp.id === activeTab) || blueprints[0];

  return (
    <section id="systems-architecture" className="bg-[#0c0c0c] py-24 px-4 md:px-8 border-t border-neutral-900 relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(166,124,82,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Block with custom welcoming narrative */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#a67c52] uppercase bg-[#a67c52]/10 py-1.5 px-3 rounded border border-[#a67c52]/10 inline-block">
              Proprietary Blueprint
            </span>
            <h2 className="text-3xl md:text-5xl font-light font-sans text-white mt-4 tracking-tight">
              The Guts of the <br />
              <span className="text-[#a67c52] italic font-serif">Revenue Machine</span>
            </h2>
            <p className="text-neutral-400 mt-4 text-xs sm:text-sm font-light leading-relaxed">
              When we partner with your brand, we do not deploy abstract mock concepts or empty consulting templates. We configure and hard-code these <strong className="text-white">four production engines</strong> directly into your tech stack.
            </p>
          </div>
          <div className="max-w-md mt-6 md:mt-0 p-5 rounded border border-neutral-800 bg-neutral-950/40">
            <h4 className="text-xs font-mono text-[#a67c52] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 animate-spin-slow" />
              Co-Development Invitation
            </h4>
            <p className="text-neutral-400 text-[11px] leading-relaxed font-light">
              As we open spaces for our inaugural cohort of brands, we focus entirely on transparent outcomes. We are building the ultimate showcase of backend leverage. Let us install these assets inside your framework risk-free today.
            </p>
          </div>
        </div>

        {/* Dynamic Dual-Layout System */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Navigation Tabs (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <p className="text-[10px] font-mono font-medium text-neutral-500 uppercase tracking-widest mb-2 pl-2">
              Select Core Architecture Asset:
            </p>
            {blueprints.map((bp) => {
              const isActive = bp.id === activeTab;
              return (
                <button
                  key={bp.id}
                  onClick={() => setActiveTab(bp.id)}
                  className={`w-full text-left p-5 rounded-lg border transition-all duration-300 relative group cursor-pointer ${
                    isActive
                      ? "bg-neutral-900 border-[#a67c52]/50 text-white shadow-lg shadow-[#a67c52]/5"
                      : "bg-neutral-950/50 border-neutral-900 text-neutral-400 hover:text-neutral-200 hover:border-neutral-800"
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-[#a67c52] rounded-r" />
                  )}
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase block">
                      {bp.shortTag}
                    </span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isActive ? 'translate-x-1 text-[#a67c52]' : 'text-neutral-600 group-hover:translate-x-0.5'}`} />
                  </div>
                  <h4 className="text-sm font-semibold tracking-tight font-sans">
                    {bp.name}
                  </h4>
                  <p className="text-[11px] text-neutral-500 mt-1.5 line-clamp-1 font-light font-sans group-hover:text-neutral-400 transition-colors">
                    {bp.systemSummary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Details Content Board (8 Columns) */}
          <div className="lg:col-span-8 bg-neutral-950 border border-neutral-850 rounded-lg p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Ambient gold glow */}
            <div className="absolute top-0 right-0 h-44 w-44 bg-[#a67c52]/5 blur-3xl pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBlueprint.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-900 pb-6">
                  <div>
                    <span className="text-[10px] font-mono text-[#a67c52] tracking-widest uppercase block mb-1">
                      {activeBlueprint.shortTag} • PRODUCTION BLUEPRINT
                    </span>
                    <h3 className="text-xl sm:text-2xl font-medium font-sans text-white tracking-tight">
                      {activeBlueprint.name}
                    </h3>
                  </div>
                  <div className="bg-[#a67c52]/10 border border-[#a67c52]/20 py-2.5 px-4 rounded text-right shrink-0">
                    <span className="text-[8px] font-mono text-[#a67c52] uppercase block tracking-widest">{activeBlueprint.metricLabel}</span>
                    <span className="text-sm font-bold font-mono text-white block mt-0.5">{activeBlueprint.metricVal}</span>
                  </div>
                </div>

                {/* Core System Summary */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-[#a67c52]" />
                    Functional Concept
                  </span>
                  <p className="text-neutral-300 text-sm font-light leading-relaxed">
                    {activeBlueprint.systemSummary}
                  </p>
                </div>

                {/* Tech Stack Badge Row */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                    Integrated Tech Stack Elements:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeBlueprint.techStack.map((tech, i) => (
                      <span 
                        key={i}
                        className="text-[11px] font-mono font-medium py-1.5 px-3 rounded bg-neutral-900 border border-neutral-800 text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Numbered Steps How it Works */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-1.5">
                    <GitBranch className="w-3.5 h-3.5 text-[#a67c52]" />
                    Operational Pipeline (Sequence)
                  </span>
                  
                  <div className="space-y-3.5 pl-1.5">
                    {activeBlueprint.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-4 group">
                        <div className="h-5 w-5 rounded bg-neutral-900 border border-neutral-800 text-[#a67c52] text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#a67c52]/40 transition-colors">
                          {idx + 1}
                        </div>
                        <p className="text-xs sm:text-sm text-neutral-400 font-sans font-light leading-relaxed tracking-wide group-hover:text-neutral-200 transition-colors">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Result Block */}
                <div className="pt-6 border-t border-neutral-900 bg-gradient-to-r from-neutral-900/10 to-transparent p-5 rounded border border-neutral-900">
                  <span className="text-[10px] font-mono text-[#a67c52] uppercase tracking-widest flex items-center gap-1.5 mb-2">
                    <Target className="w-3.5 h-3.5" />
                    Target Commercial Outcome
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-300 font-sans italic font-light leading-relaxed">
                    {activeBlueprint.result}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ================= THE MARTELL ANGLE: WHY THESE SYSTEMS WIN ================= */}
        <div className="mt-28 border-t border-neutral-900/60 pt-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-mono font-bold tracking-[0.3em] text-[#a67c52] uppercase block mb-1">THE STRATEGY MATRIX</span>
            <h3 className="text-3xl font-light font-sans text-white tracking-tight">
              Why These Systems <span className="text-[#a67c52] italic font-serif">Win Commercial Battles</span>
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm mt-3 font-sans leading-relaxed">
              We focus entirely on building functional digital Assets, not temporary, hand-patched scripts. 
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Reason 1 */}
            <div className="bg-neutral-950/40 border border-neutral-900/80 rounded-lg p-8 relative overflow-hidden group hover:border-[#a67c52]/30 transition-all duration-300">
              <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-[#a67c52]/2 to-transparent blur-xl pointer-events-none" />
              <div className="flex items-center gap-3.5 mb-5">
                <div className="h-10 w-10 bg-neutral-900 rounded border border-neutral-800 text-[#a67c52] flex items-center justify-center shrink-0">
                  <Repeat className="w-5 h-5 text-[#a67c52]" />
                </div>
                <div>
                  <h4 className="text-md font-semibold text-white font-sans tracking-tight">100% Repeatable Assets</h4>
                  <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest">Efficiency Multiplied</span>
                </div>
              </div>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                Once we build and perfect the custom Gumloop workflows, they become valuable proprietary resources. We refine them contextually, meaning they execute with zero variance or memory friction.
              </p>
            </div>

            {/* Reason 2 */}
            <div className="bg-neutral-950/40 border border-neutral-900/80 rounded-lg p-8 relative overflow-hidden group hover:border-[#a67c52]/30 transition-all duration-300">
              <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-[#a67c52]/2 to-transparent blur-xl pointer-events-none" />
              <div className="flex items-center gap-3.5 mb-5">
                <div className="h-10 w-10 bg-neutral-900 rounded border border-neutral-800 text-[#a67c52] flex items-center justify-center shrink-0">
                  <LineChart className="w-5 h-5 text-[#a67c52]" />
                </div>
                <div>
                  <h4 className="text-md font-semibold text-white font-sans tracking-tight">Granularly Measurable</h4>
                  <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest">Financial Clarity</span>
                </div>
              </div>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                No guessing metrics. Our custom intelligence stack maps directly back to leads closed, appointments booked, and churn events intercepted, showing exact financial attribution in real-time.
              </p>
            </div>

            {/* Reason 3 */}
            <div className="bg-neutral-950/40 border border-neutral-900/80 rounded-lg p-8 relative overflow-hidden group hover:border-[#a67c52]/30 transition-all duration-300">
              <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-[#a67c52]/2 to-transparent blur-xl pointer-events-none" />
              <div className="flex items-center gap-3.5 mb-5">
                <div className="h-10 w-10 bg-neutral-900 rounded border border-neutral-800 text-[#a67c52] flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5 text-[#a67c52]" />
                </div>
                <div>
                  <h4 className="text-md font-semibold text-white font-sans tracking-tight">Indefinitely Scalable</h4>
                  <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest">Persistent Operation</span>
                </div>
              </div>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                These neural systems execute 24/7/365 without exhaustion, manual error, or emotional distraction. They absorb massive scale instantly, whether you process 10 leads or 10,000.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
