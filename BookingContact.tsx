import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Instagram, Send, FileText, Sparkles, CheckCircle, ArrowUpRight } from "lucide-react";

export default function BookingContact() {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    systemInterest: "interceptor",
    customContext: "",
  });
  const [copiedDraft, setCopiedDraft] = useState(false);

  // System choices mapping
  const systems = {
    interceptor: {
      name: "The Speed-to-Lead 'Interceptor'",
      desc: "Autopilot 24/7 client response within 30 seconds"
    },
    reactivator: {
      name: "The 'Dead Lead' Reactivator",
      desc: "Turn passive historic lists into immediate cash flow"
    },
    "churn-killer": {
      name: "The Churn-Killer (Retention)",
      desc: "Sentiment-aware continuous customer safeguard"
    },
    predictor: {
      name: "The Upsell 'Predictor'",
      desc: "Behavior-triggered automated order expansion"
    }
  };

  const currentSystem = systems[formData.systemInterest as keyof typeof systems] || systems.interceptor;

  // Build a personalized draft body for the user
  const emailSubject = `Rave Devv Engagement Proposal: ${formData.brand || "New Brand Integration"}`;
  
  const greeting = `Hi Rave Devv Team,`;
  const intro = formData.name 
    ? `My name is ${formData.name}${formData.brand ? ` from ${formData.brand}` : ""}.`
    : `We would love to connect with Rave Devv.`;
  
  const systemChoiceTxt = `We want to deploy [${currentSystem.name}] inside our current revenue systems code.`;
  
  const customMessage = formData.customContext 
    ? `Context on our current bottlenecks:\n"${formData.customContext}"`
    : `We want to explore performance alignment possibilities and bypass upfront costs.`;
    
  const emailBody = `${greeting}\n\n${intro}\n\n${systemChoiceTxt}\n\n${customMessage}\n\nLet\'s coordinate a framework session.\n\nBest regards,`;

  const handleSendEmail = (e: FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:rave.devv@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(`Subject: ${emailSubject}\n\n${emailBody}`);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2500);
  };

  return (
    <section id="contact-booking" className="bg-[#0c0c0c] py-24 px-4 md:px-8 border-t border-b border-neutral-900 relative">
      {/* Light subtle grid overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(166,124,82,0.015)_1.5px,transparent_1.5px)] bg-[size:36px_36px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-64 w-64 bg-[#a67c52]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Informational Column (5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#a67c52] uppercase bg-[#a67c52]/10 py-1.5 px-3.5 rounded border border-[#a67c52]/15 inline-block">
                On-Demand Booking Portal
              </span>
              <h2 className="text-3xl md:text-5xl font-light font-sans text-white mt-4 tracking-tight">
                Secure Your <br />
                <span className="text-[#a67c52] italic font-serif">Integration Slot</span>
              </h2>
              <p className="text-neutral-400 mt-4 text-xs sm:text-sm font-sans font-light leading-relaxed">
                Connect directly with our development team. Since we only onboard two new commercial partnerships per month, this interactive wizard helps prioritize your integration parameters instantly.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded border border-neutral-900 bg-neutral-950/60 flex items-start gap-3.5">
                <div className="h-8 w-8 bg-neutral-900 border border-neutral-800 rounded flex items-center justify-center text-[#a67c52] shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-white uppercase tracking-wider">Direct Inbox</h4>
                  <a 
                    href="mailto:rave.devv@gmail.com" 
                    className="text-sm font-sans text-neutral-300 hover:text-[#a67c52] transition-colors mt-0.5 block"
                  >
                    rave.devv@gmail.com
                  </a>
                </div>
              </div>

              {/* Instagram Promo Spot */}
              <div className="p-4 rounded border border-[#a67c52]/20 bg-gradient-to-r from-neutral-950 to-[#a67c52]/5 flex items-start gap-3.5 group hover:border-[#a67c52]/40 transition-colors">
                <div className="h-8 w-8 bg-[#a67c52]/10 border border-[#a67c52]/25 rounded flex items-center justify-center text-[#a67c52] shrink-0 mt-0.5">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="w-full">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono text-[#a67c52] uppercase tracking-wider">Instagram Dispatch</h4>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#a67c52] opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <a 
                    href="https://www.instagram.com/rave_devv/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-xs font-sans text-neutral-350 hover:text-white transition-colors block mt-0.5 font-light"
                  >
                    @rave_devv — Core updates & operational assets
                  </a>
                </div>
              </div>
            </div>

            {/* Core Expectations List */}
            <div className="space-y-3.5 p-5 bg-neutral-950/20 border border-neutral-900 rounded">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#a67c52] uppercase block">
                WHAT HAPPENS NEXT:
              </span>
              <ul className="space-y-3 text-xs font-light text-neutral-400">
                <li className="flex gap-2.5">
                  <CheckCircle className="w-3.5 h-3.5 text-[#a67c52] shrink-0 mt-0.5" />
                  <span>We build a hyper-personalized system audit block matching your tech assets.</span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle className="w-3.5 h-3.5 text-[#a67c52] shrink-0 mt-0.5" />
                  <span>Zero upfront payment requirements — our outcomes define our integration.</span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle className="w-3.5 h-3.5 text-[#a67c52] shrink-0 mt-0.5" />
                  <span>If unsatisfied, we part ways with no lingering contract obligations.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Booking Draft Generator (7 Columns) */}
          <div className="lg:col-span-7 bg-neutral-950/80 border border-neutral-850 rounded-lg p-6 sm:p-8 space-y-6">
            <div className="border-b border-neutral-900 pb-4">
              <h3 className="text-lg font-medium text-white tracking-tight flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#a67c52]" />
                Bespoke Proposal Drafter
              </h3>
              <p className="text-neutral-500 text-xs mt-1 font-light">
                Draft a personalized outreach message. The machine will structure the precise project boundaries for our inbox.
              </p>
            </div>

            <form onSubmit={handleSendEmail} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                    Your Name
                  </label>
                  <input 
                    type="text" 
                    placeholder="E.g., Alexander"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#a67c52] rounded py-2.5 px-3.5 text-xs text-white focus:outline-none transition-colors font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                    Brand / Company Target
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Apex Media Group"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#a67c52] rounded py-2.5 px-3.5 text-xs text-white focus:outline-none transition-colors font-sans"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                  Select Core Desired System
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Object.entries(systems).map(([key, item]) => {
                    const isSelected = formData.systemInterest === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setFormData({ ...formData, systemInterest: key })}
                        className={`text-left p-3 rounded border text-xs transition-all pointer-events-auto cursor-pointer ${
                          isSelected 
                            ? "bg-[#a67c52]/10 border-[#a67c52] text-white" 
                            : "bg-neutral-900/50 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                        }`}
                      >
                        <span className="font-medium block">{item.name}</span>
                        <span className="text-[9px] text-[#a67c52]/80 mt-0.5 line-clamp-1 block">{item.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                  Describe Bottlenecks (Optional)
                </label>
                <textarea 
                  rows={3}
                  placeholder="E.g. We get warm leads on Facebook ads but take 12 hours to respond, or our client list from last quarter is cold..."
                  value={formData.customContext}
                  onChange={(e) => setFormData({ ...formData, customContext: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#a67c52] rounded py-2.5 px-3.5 text-xs text-white focus:outline-none transition-colors font-sans resize-none"
                />
              </div>

              {/* Preview Window of Compiled Proposal Email */}
              <div className="bg-neutral-950 border border-neutral-900 rounded p-4 space-y-2 relative">
                <div className="flex justify-between items-center text-[9px] font-mono text-neutral-600 uppercase border-b border-neutral-900 pb-2">
                  <span>OUTBOX DRAFT PREVIEW</span>
                  <button 
                    type="button"
                    onClick={handleCopyDraft}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedDraft ? "COPIED TO CLIPBOARD" : "COPY RAW DRAFT"}
                  </button>
                </div>
                <div className="text-[11px] font-mono text-neutral-450 leading-relaxed max-h-36 overflow-y-auto whitespace-pre-wrap py-1">
                  <span className="text-neutral-600 select-none">Subject: {emailSubject}</span>
                  {"\n\n"}
                  {emailBody}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-[#a67c52] text-black hover:bg-[#b88c5f] py-3.5 px-6 rounded text-xs font-bold font-sans uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-[#a67c52]/15 shrink-0 cursor-pointer text-center"
                >
                  <Send className="w-3.5 h-3.5" />
                  Launch Email Client
                </button>
                
                <p className="text-[10px] font-mono text-neutral-500 leading-normal text-center sm:text-left">
                  Draft launches in your native email program (Gmail, Mail, etc.) pre-addressed directly to our inbox.
                </p>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
