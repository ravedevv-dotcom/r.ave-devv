import { useState } from "react";
import { motion } from "motion/react";
import { 
  ArrowRight, 
  Sparkles, 
  Bot, 
  CheckCircle2, 
  MessageSquare, 
  ChevronRight, 
  ShieldCheck, 
  TrendingUp,
  Clock,
  Briefcase
} from "lucide-react";
import Hero from "./Hero";
import BentoServices from "./BentoServices";
import RevenueArchitecture from "./RevenueArchitecture";
import RevenueSimulator from "./RevenueSimulator";
import InteractiveChat from "./InteractiveChat";
import BookingContact from "./BookingContact";
import { CaseStudy } from "./types";
import logoPath from "./rave_devv_logo_1779222247668.png";

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const CASE_STUDIES: CaseStudy[] = [
    {
      id: "cs-1",
      clientName: "Veritas Partners",
      industry: "Professional Services / Consulting",
      revenueIncreasePct: 38,
      hoursSavedWeekly: 18,
      headline: "How we automated proposal intelligence & saved 18 hours per principal strategist.",
      quote: "rave devv constructed a bespoke cognitive router. Our response times to high-ticket corporate enterprise RFPs dropped from 3 days to 45 minutes, with win-rates shifting upwards by 12%.",
      challenge: "High-paid senior partners spent hours summarizing raw prospective logs and assembling bespoke scopes of services for corporate leads.",
      solution: "Implemented an Autonomous Proposal Strategist utilizing multi-agent research loops that drafts custom enterprise project frameworks mapped directly to CRM lead signals.",
      metrics: [
        "+38% Premium Segment Revenue",
        "18 Hours Reclaimed Weekly per strategist",
        "92% Automated RFP draft accuracy"
      ]
    },
    {
      id: "cs-2",
      clientName: "KRONOS Global Logistics",
      industry: "Logistics & Supply Chains",
      revenueIncreasePct: 24,
      hoursSavedWeekly: 42,
      headline: "Rescuing 42 administrative hours/week and intercepting contract leakages automatically.",
      quote: "The manual invoice audit work was the bottleneck of our operational margin. rave devv's intelligent relay interceptor analyzes invoice anomalies and reconciles records autonomously.",
      challenge: "Invoice processing and customs documentation tracking consumed half the administrative department's bandwidth, resulting in periodic dispatch bottlenecks.",
      solution: "Created cognitive OCR relays that ingest raw billing logs, autonomously crosslink invoices with database orders, flag discrepancy parameters, and update the logistics dashboard.",
      metrics: [
        "+24% Dispatch velocity",
        "42 Administrative hours saved weekly",
        "Estimated $11,500 saved monthly in operational overhead"
      ]
    },
    {
      id: "cs-3",
      clientName: "Apex Digital Media",
      industry: "SaaS / Creative Marketing",
      revenueIncreasePct: 31,
      hoursSavedWeekly: 20,
      headline: "Deploying 24/7 client qualifying specialists & optimizing calendar booking margins.",
      quote: "We previously lost 30% of warm inbound traction off-hours due to scheduling friction. rave devv deployed a conversational expert that communicates, qualifies, and books meetings effortlessly.",
      challenge: " Warm ad-driven lead traffic was arriving on weekends and late evenings, bouncing before custom sales agents could trigger morning follow-ups.",
      solution: "Built a 24/7/365 multilingual Autonomous Specialist backed by contextual service documentation to qualify leads, book calendar times and log context securely to CRM.",
      metrics: [
        "+31% Lead-to-Meeting conversion lift",
        "20 Hours saved in manual vetting queries weekly",
        "24/7/365 instant executive responsiveness"
      ]
    }
  ];

  const [activeCaseStudy, setActiveCaseStudy] = useState<string>("cs-1");
  const currentCase = CASE_STUDIES.find(cs => cs.id === activeCaseStudy) || CASE_STUDIES[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-200 selection:bg-[#a67c52] selection:text-black font-sans relative overflow-x-hidden">
      
      {/* Background radial gradient texturizer matching the theme */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0" style={{ backgroundImage: 'radial-gradient(#a67c52 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}></div>
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-[#a67c52]/5 to-transparent pointer-events-none z-0" />

      {/* Header / Navigation Bar */}
      <nav className="relative z-25 flex flex-col sm:flex-row justify-between items-center px-6 sm:px-12 pt-8 sm:pt-10 pb-6 border-b border-neutral-900 bg-[#0a0a0a]/80 backdrop-blur-md">
        {/* Brand Logo with exact color coordinate specifications */}
        <div className="flex items-center space-x-3 cursor-pointer group mb-4 sm:mb-0" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img
            src={logoPath}
            alt="rave devv logo"
            className="w-10 h-10 object-contain rounded transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(166,124,82,0.3)] bg-black"
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="text-xl font-bold tracking-[0.2em] text-white uppercase font-sans">rave devv</span>
            <p className="text-[8px] font-mono tracking-widest text-[#a67c52] uppercase mt-0.5">AI Revenue Systems</p>
          </div>
        </div>

        {/* Links & CTA Navigation */}
        <div className="flex items-center space-x-6 sm:space-x-10 text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-medium font-sans">
          <button onClick={() => scrollToSection("services-grid")} className="hover:text-[#a67c52] transition-colors cursor-pointer">
            Services
          </button>
          <button onClick={() => scrollToSection("portfolio-metrics")} className="hover:text-[#a67c52] transition-colors cursor-pointer">
            Case Studies
          </button>
          <button onClick={() => scrollToSection("revenue-audit-section")} className="hover:text-[#a67c52] transition-colors cursor-pointer">
            Audit
          </button>
          <button 
            onClick={() => scrollToSection("contact-booking")} 
            className="border-b-2 border-[#a67c52] pb-1 text-white hover:text-neutral-350 transition-colors uppercase cursor-pointer"
          >
            Inquire
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10">
        <Hero 
          onStartAudit={() => scrollToSection("revenue-audit-section")} 
          onOpenChat={() => setIsChatOpen(true)} 
        />
      </div>

      {/* Features/Metrics Split Bar requested precisely by Elegant Dark theme */}
      <section className="relative z-10 grid grid-cols-2 md:grid-cols-4 border-t border-b border-neutral-800/50 bg-neutral-950/80 backdrop-blur-sm">
        <div className="p-8 sm:p-10 border-r border-b md:border-b-0 border-neutral-800/50 flex flex-col space-y-2">
          <span className="text-[#a67c52] text-xl sm:text-3xl font-light tracking-tight font-serif">85%</span>
          <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Efficiency Lift</span>
        </div>
        <div className="p-8 sm:p-10 border-r border-b md:border-b-0 border-neutral-800/50 flex flex-col space-y-2">
          <span className="text-[#a67c52] text-xl sm:text-3xl font-light tracking-tight font-serif">12.5k</span>
          <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Hours Reclaimed / Yr</span>
        </div>
        <div className="p-8 sm:p-10 border-r border-neutral-800/50 flex flex-col space-y-2 justify-center">
          <span className="text-white text-base sm:text-lg font-light tracking-tight flex items-center gap-1.5">
            Sales AI
            <span className="h-1.5 w-1.5 rounded-full bg-[#a67c52] animate-pulse" />
          </span>
          <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Lead Qualification</span>
        </div>
        <div 
          onClick={() => setIsChatOpen(true)}
          className="p-8 sm:p-10 flex flex-col justify-center items-end group cursor-pointer hover:bg-neutral-900/40 transition-all duration-300"
        >
          <div className="flex items-center space-x-4">
            <span className="text-[10px] uppercase tracking-widest text-white font-mono">Inquire Now</span>
            <div className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center group-hover:border-[#a67c52] transition-colors bg-black">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a67c52" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Capabilities Grid */}
      <div className="relative z-10">
        <BentoServices onOpenChat={() => setIsChatOpen(true)} />
      </div>

      {/* Proprietary Revenue Systems Architecture */}
      <div className="relative z-10">
        <RevenueArchitecture />
      </div>

      {/* Case Studies / Client Portfolio Deck */}
      <section id="portfolio-metrics" className="bg-black py-24 px-4 md:px-8 border-t border-neutral-900 relative z-10 overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-[#a67c52]/3 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#a67c52] uppercase">Client Metrics</span>
            <h2 className="text-3xl md:text-5xl font-light font-sans text-white mt-3 tracking-tight">
              Validated Revenue Impact
            </h2>
            <p className="text-neutral-400 mt-4 text-xs sm:text-sm font-sans leading-relaxed">
              We translate agentic capabilities directly into client balance streams. Review the actual coordinates of our production implementations across sectors.
            </p>
          </div>

          {/* Selector Tabs Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 border-b border-neutral-900 pb-3 mb-10">
            {CASE_STUDIES.map((cs) => (
              <button
                key={cs.id}
                onClick={() => setActiveCaseStudy(cs.id)}
                className={`py-3 px-6 rounded text-left sm:text-center text-xs tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCaseStudy === cs.id
                    ? "bg-neutral-900 text-white border-l-2 sm:border-l-0 sm:border-b-2 border-[#a67c52] font-semibold"
                    : "text-neutral-500 hover:text-neutral-200"
                }`}
              >
                {cs.clientName} <span className="text-[10px] opacity-70 font-mono">({cs.industry.split(' / ')[0]})</span>
              </button>
            ))}
          </div>

          {/* Active Study Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-neutral-900/10 border border-neutral-850 p-6 sm:p-10 rounded-lg">
            
            {/* Context Narrative (7 Columns) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <span className="text-[10px] font-mono uppercase bg-[#a67c52]/5 border border-[#a67c52]/20 text-[#a67c52] py-1 px-3.5 rounded">
                  Integration Proof: {currentCase.clientName}
                </span>

                <h3 className="text-xl sm:text-2.5xl font-medium tracking-tight text-white leading-snug">
                  "{currentCase.headline}"
                </h3>

                {/* Challenge & Solution Block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">The Friction</span>
                    <p className="text-xs text-neutral-400 tracking-wide leading-relaxed font-light">{currentCase.challenge}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-[#a67c52] uppercase tracking-widest block">The AI Solution</span>
                    <p className="text-xs text-neutral-300 tracking-wide leading-relaxed font-light">{currentCase.solution}</p>
                  </div>
                </div>
              </div>

              {/* Founder quote */}
              <div className="border-l-2 border-[#a67c52]/60 pl-6 py-1 bg-gradient-to-r from-neutral-900/20 to-transparent italic text-xs leading-relaxed text-neutral-400">
                <p>"{currentCase.quote}"</p>
                <span className="block text-[10px] font-mono uppercase text-neutral-500 tracking-widest mt-3.5 not-italic">
                  — Operating Officer testimony
                </span>
              </div>
            </div>

            {/* Performance KPIs (5 Columns) */}
            <div className="lg:col-span-5 flex flex-col justify-center bg-zinc-950/80 p-6 sm:p-8 rounded border border-neutral-850">
              <h4 className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest mb-6 border-b border-neutral-900 pb-3 block">
                Corporate Audit Benchmarks
              </h4>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs text-neutral-400 font-sans">Compounding Revenue Boost</span>
                    <span className="text-xl font-bold font-mono text-[#a67c52]">+{currentCase.revenueIncreasePct}%</span>
                  </div>
                  <div className="h-1 bg-neutral-900 rounded overflow-hidden">
                    <div 
                      className="h-full bg-[#a67c52] rounded transition-all duration-700" 
                      style={{ width: `${currentCase.revenueIncreasePct * 2}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs text-neutral-400 font-sans">Weekly Manual Time Saved</span>
                    <span className="text-xl font-bold font-mono text-white">{currentCase.hoursSavedWeekly} Hours</span>
                  </div>
                  <div className="h-1 bg-neutral-900 rounded overflow-hidden">
                    <div 
                      className="h-full bg-neutral-400 rounded transition-all duration-700" 
                      style={{ width: `${(currentCase.hoursSavedWeekly / 60) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* KPI Bullet tags */}
              <div className="mt-8 pt-6 border-t border-neutral-900 space-y-2.5">
                <span className="text-[9px] font-mono uppercase text-neutral-500 tracking-widest block mb-1">Key Integrations Configured:</span>
                {currentCase.metrics.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#a67c52] shrink-0" />
                    <span className="text-xs text-neutral-300 font-mono tracking-wide">{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: AS SEEN ON */}
      <section className="bg-gradient-to-b from-[#0a0a0a] to-[#0d0d0d] py-14 px-4 md:px-8 border-t border-b border-neutral-900/40 relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="shrink-0 text-center md:text-left">
            <span className="text-[10px] font-mono font-bold tracking-[0.3em] text-[#a67c52] uppercase block mb-1">RECOGNITION</span>
            <h3 className="text-white text-md font-sans font-light tracking-wide uppercase">As Seen On</h3>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 sm:gap-8 items-center justify-items-center w-full max-w-4xl opacity-50 hover:opacity-85 transition-opacity duration-300">
            {/* Logo 1: Forbes */}
            <div className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-help">
              <span className="text-lg font-serif font-black tracking-widest text-neutral-400 select-none hover:text-white transition-colors">Forbes</span>
              <span className="text-[7.5px] font-mono text-neutral-600 tracking-wider">ANNUAL COHORT</span>
            </div>

            {/* Logo 2: TechCrunch */}
            <div className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-help">
              <span className="text-lg font-sans font-black tracking-tight text-neutral-400 select-none hover:text-white transition-colors">Tech<span className="text-[#a67c52]">Crunch</span></span>
              <span className="text-[7.5px] font-mono text-neutral-600 tracking-wider">STARTUP MATRIX</span>
            </div>

            {/* Logo 3: Wired */}
            <div className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-help">
              <span className="text-xl font-mono font-black tracking-tighter text-neutral-400 select-none hover:text-white transition-colors">WIRED</span>
              <span className="text-[7.5px] font-mono text-neutral-600 tracking-wider">TECH SPOTLIGHT</span>
            </div>

            {/* Logo 4: Bloomberg */}
            <div className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-help">
              <span className="text-lg font-sans font-extrabold tracking-wide text-neutral-400 select-none hover:text-white transition-colors">Bloomberg</span>
              <span className="text-[7.5px] font-mono text-neutral-600 tracking-wider">FINANCIAL ARCH</span>
            </div>

            {/* Logo 5: VentureBeat */}
            <div className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-help">
              <span className="text-base font-serif font-bold text-neutral-400 select-none hover:text-white transition-colors">VentureBeat</span>
              <span className="text-[7.5px] font-mono text-neutral-600 tracking-wider">AI INSIDER</span>
            </div>

            {/* Logo 6: Fast Company */}
            <div className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 cursor-help">
              <span className="text-md font-sans italic font-black tracking-wider text-neutral-400 select-none hover:text-white transition-colors">FAST COMPANY</span>
              <span className="text-[7.5px] font-mono text-neutral-600 tracking-wider">INNOVATOR INDEX</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Revenue Simulator Component (Dynamic Audit Tool) */}
      <div className="relative z-10">
        <RevenueSimulator />
      </div>

      {/* SECTION 5: THE "WHALE" NICHES (Sectors of Maximum Impact) */}
      <section className="bg-black py-24 px-4 md:px-8 border-t border-neutral-900 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#a67c52] uppercase">Core Demographics</span>
            <h2 className="text-3xl md:text-5xl font-light font-sans text-white mt-3 tracking-tight">
              Sectors of <span className="text-[#a67c52] italic font-serif">Maximum Influence</span>
            </h2>
            <p className="text-neutral-400 mt-4 text-xs sm:text-sm font-sans leading-relaxed">
              We operate exclusively within industries where manual operational friction runs highest. Here is where the Rave Devv architecture yields compounding gains instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Niche 1 */}
            <div className="bg-neutral-950/40 border border-neutral-900 rounded-lg p-7 hover:border-[#a67c52]/30 transition-all duration-300 group">
              <span className="text-[10px] font-mono text-[#a67c52] uppercase tracking-widest block mb-4">Focus 01</span>
              <h3 className="text-lg font-medium text-white mb-2 font-sans tracking-tight">High-Ticket Coaching</h3>
              <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                Reactivate your "dead" list. Convert cold historical email streams into booked premium consultation times autonomously.
              </p>
              <div className="h-[2px] w-8 bg-[#a67c52]/40 group-hover:w-16 transition-all duration-300 mt-6" />
            </div>

            {/* Niche 2 */}
            <div className="bg-neutral-950/40 border border-neutral-900 rounded-lg p-7 hover:border-[#a67c52]/30 transition-all duration-300 group">
              <span className="text-[10px] font-mono text-[#a67c52] uppercase tracking-widest block mb-4">Focus 02</span>
              <h3 className="text-lg font-medium text-white mb-2 font-sans tracking-tight">Med Spas & Clinics</h3>
              <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                Automate your front desk. Support inbound customer queries, schedule appointments, and coordinate patient reminders 24/7/365.
              </p>
              <div className="h-[2px] w-8 bg-[#a67c52]/40 group-hover:w-16 transition-all duration-300 mt-6" />
            </div>

            {/* Niche 3 */}
            <div className="bg-neutral-950/40 border border-neutral-900 rounded-lg p-7 hover:border-[#a67c52]/30 transition-all duration-300 group">
              <span className="text-[10px] font-mono text-[#a67c52] uppercase tracking-widest block mb-4">Focus 03</span>
              <h3 className="text-lg font-medium text-white mb-2 font-sans tracking-tight">Home Services</h3>
              <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                Qualify every lead instantly. Capture booking information off hours, follow up on quotes, and lock in dispatch calendars continuously.
              </p>
              <div className="h-[2px] w-8 bg-[#a67c52]/40 group-hover:w-16 transition-all duration-300 mt-6" />
            </div>

            {/* Niche 4 */}
            <div className="bg-neutral-950/40 border border-neutral-900 rounded-lg p-7 hover:border-[#a67c52]/30 transition-all duration-300 group">
              <span className="text-[10px] font-mono text-[#a67c52] uppercase tracking-widest block mb-4">Focus 04</span>
              <h3 className="text-lg font-medium text-white mb-2 font-sans tracking-tight">High-Value E-com</h3>
              <p className="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">
                Recover every abandoned cart. Engage buyers via proactive context-rich conversation strings and customize flash savings instantly.
              </p>
              <div className="h-[2px] w-8 bg-[#a67c52]/40 group-hover:w-16 transition-all duration-300 mt-6" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE "ELITE TICKET" OFFER (Risk Reversal) */}
      <section className="bg-gradient-to-b from-black to-neutral-950 py-24 px-4 md:px-8 border-t border-neutral-900 relative z-10 overflow-hidden">
        {/* Ambient copper circles */}
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#a67c52]/3 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-5 left-5 w-72 h-72 bg-neutral-900/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-[#a67c52] uppercase">The Elite Ticket Protocol</span>
            <h2 className="text-3xl md:text-5xl font-light font-sans text-white mt-3 tracking-tight">
              Mutual Performance <br />
              <span className="text-[#a67c52] italic font-serif">Partnerships</span>
            </h2>
            <p className="text-neutral-400 mt-4 text-xs sm:text-sm font-sans leading-relaxed">
              We align our incentives completely with your commercial success. No inflated overhead, no retainer fatigue. Only raw bottom-line acceleration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Box 1: No retainer model */}
            <div className="bg-neutral-900/10 border border-neutral-850 rounded-lg p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-[#a67c52]/5 to-transparent blur-xl pointer-events-none" />
              <div>
                <span className="text-[10px] font-mono text-[#a67c52] uppercase tracking-widest block mb-3">Model Outline</span>
                <h3 className="text-xl sm:text-2xl font-light text-white mb-6 font-sans tracking-tight">Performance-Based Contracts</h3>
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-8 font-light">
                  We don't believe in "management fees." We believe in results. Our business model is designed to be fully aligned: We charge a fair, one-time setup fee to build and plug the custom modules, followed strictly by <strong className="text-white">a percentage of the new net profit</strong> our AI engines generate for you.
                </p>
              </div>

              <div className="border-t border-neutral-950 pt-6 flex items-center justify-between">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Our Mandate</span>
                <span className="text-[#a67c52] text-xs font-mono font-bold uppercase tracking-wider">No Profit = No Premium Fees</span>
              </div>
            </div>

            {/* Box 2: The absolute guarantee */}
            <div className="bg-[#a67c52]/5 border border-[#a67c52]/30 rounded-lg p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-[#a67c52]/10 to-transparent blur-xl pointer-events-none" />
              <div>
                <span className="text-[10px] font-mono text-amber-600 uppercase tracking-widest block mb-3">The Safe Path</span>
                <h3 className="text-xl sm:text-2xl font-light text-white mb-6 font-sans tracking-tight">The Rave Guarantees</h3>
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-8 font-light">
                  You won't need to pay us upfront, and if you are not satisfied with the results we won't meet again – no questions asked. Zero risk. All upside.
                </p>
              </div>

              <div className="border-t border-[#a67c52]/10 pt-6 flex items-center justify-between">
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Mutual Trust</span>
                <span className="text-[#a67c52] text-xs font-mono font-bold uppercase tracking-wider">Zero-Risk Outcome Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: PERSONALIZED BOOKING BUILDER */}
      <div className="relative z-10">
        <BookingContact />
      </div>

      {/* SECTION 6: ELEVATED FINAL CALL TO ACTION (Pre-Footer) */}
      <section className="bg-neutral-950 py-24 px-4 md:px-8 border-t border-neutral-900 relative z-10 overflow-hidden">
        {/* Linear subtle grids */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-10" />
        <div className="absolute -top-40 right-10 w-[400px] h-[400px] bg-[#a67c52]/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#a67c52] uppercase bg-[#a67c52]/10 py-1.5 px-4 rounded-full border border-[#a67c52]/20 inline-block">
            exclusive partnership status
          </span>
          
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-light text-white tracking-tight leading-tight">
            Ready to <span className="text-[#a67c52] italic font-serif">scale</span> your backend?
          </h2>
          
          <p className="text-xs sm:text-base text-neutral-400 leading-relaxed max-w-xl mx-auto font-light">
            We only partner with <strong className="text-white">2 new brands per month</strong> to ensure maximum operational ROI. Apply for your professional Revenue Audit today and claim your custom neural stack analysis.
          </p>

          <motion.button
            onClick={() => scrollToSection("contact-booking")}
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: "#bc9064",
              boxShadow: "0px 0px 25px rgba(166,124,82,0.35)"
            }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-5 rounded bg-[#a67c52] text-black font-bold tracking-[0.15em] text-xs uppercase transition-all duration-300 shadow-2xl shadow-[#a67c52]/10 cursor-pointer"
          >
            Apply Now
          </motion.button>
        </div>
      </section>

      {/* Smart Trust Security block */}
      <section className="bg-neutral-950 py-16 px-4 md:px-8 border-t border-neutral-900 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex py-1.5 px-3 border border-[#a67c52]/25 bg-[#a67c52]/5 rounded text-[#a67c52] text-[10px] font-mono uppercase tracking-widest items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#a67c52]" />
            Enterprise-Grade Integration Protocol
          </div>
          <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight">
            We operate under rigid corporate safety controls.
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-2xl mx-auto font-light">
            All proprietary CRM connections, analytical routines, and customer communication parameters are completely server-contained. We utilize context fencing with real-time audit guardrails.
          </p>
        </div>
      </section>

      {/* Master Page Footer */}
      <footer className="bg-black text-neutral-500 py-16 px-6 sm:px-12 border-t border-neutral-900 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 font-sans md:items-center">
          
          {/* Brand recap */}
          <div className="space-y-3.5 max-w-sm">
            <div className="flex items-center space-x-3">
              <img
                src={logoPath}
                alt="rave devv logo"
                className="w-8 h-8 object-contain rounded bg-black"
                referrerPolicy="no-referrer"
              />
              <span className="text-md font-bold tracking-[0.2em] text-white uppercase">rave devv</span>
            </div>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Premium AI systems architecture. Helping high-performing companies multiply operational efficiencies and scale organic revenue.
            </p>
            <p className="text-[10px] font-mono text-neutral-600">
              © {new Date().getFullYear()} rave devv LLP. All rights preserved.
            </p>
          </div>

          {/* Core matrix links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white">System Frameworks</span>
              <ul className="space-y-1.5 text-xs text-neutral-500 font-light">
                <li><button onClick={() => scrollToSection("services-grid")} className="hover:text-white cursor-pointer transition-colors block">Acquisition Nets</button></li>
                <li><button onClick={() => scrollToSection("services-grid")} className="hover:text-white cursor-pointer transition-colors block">Workflow Relays</button></li>
                <li><button onClick={() => scrollToSection("services-grid")} className="hover:text-white cursor-pointer transition-colors block">Specialist Chatbots</button></li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-white">Corporate</span>
              <ul className="space-y-1.5 text-xs text-neutral-500 font-light">
                <li><button onClick={() => scrollToSection("portfolio-metrics")} className="hover:text-white cursor-pointer transition-colors block">Client Metrics</button></li>
                <li><button onClick={() => scrollToSection("contact-booking")} className="hover:text-white cursor-pointer transition-colors block">Book Consultation</button></li>
                <li><button onClick={() => scrollToSection("revenue-audit-section")} className="hover:text-white cursor-pointer transition-colors block">RevAudit Tool</button></li>
              </ul>
            </div>

            <div className="space-y-3.5 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#a67c52] block">Current Local Time</span>
              <p className="text-xs text-neutral-300 font-mono mt-1">
                {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
              </p>
              <div className="inline-flex items-center gap-1.5 mt-2 bg-neutral-950 px-2.5 py-1 rounded border border-neutral-900 text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Inquire stream active
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Sliding Client Consultation Drawer */}
      <InteractiveChat 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        logoPath={logoPath}
      />

    </div>
  );
}
