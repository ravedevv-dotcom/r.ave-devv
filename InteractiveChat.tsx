import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, X, Bot, Sparkles, MessageSquare, Loader2, ArrowRight } from "lucide-react";
import { ChatMessage } from "./types";

interface InteractiveChatProps {
  isOpen: boolean;
  onClose: () => void;
  logoPath?: string;
}

export default function InteractiveChat({ isOpen, onClose, logoPath }: InteractiveChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      role: "assistant",
      content: "Welcome to rave devv! 👋 We are excited to support you on your automation and scaling journey.\n\nEven if this is your very first time exploring custom AI agent systems, here is what you stand to gain with our tailored AI revenue engines:\n\n🚀 Reclaim 15+ operational hours per week (no more manual routing or inbox triage)\n🎯 Plug 30%+ profit leaks in 48 hours with automated follow-ups\n📈 Achieve a +20% qualified booking rate lift (fully backed by our risk-free format)\n\nWhat are your specific revenue goals, or what is the biggest manual bottleneck slowing down your brand's growth today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Chat sequence timed out.");
      }

      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.content || "Operational intelligence relay offline. Please check your token context.",
          timestamp: new Date()
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "The advisory pipeline is experiencing high traffic. Please retry your metric inquiry in a moment.",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const QUICK_PROMPTS = [
    "How does your agency increase revenue?",
    "Show me a typical custom agent integration blueprint",
    "How many operational hours can we reclaim?",
    "Talk to me about rave devv pricing model"
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Overlay with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:max-w-md md:max-w-lg bg-[#0a0a0a] border-l border-neutral-800 z-50 flex flex-col shadow-2xl overflow-hidden font-sans"
          >
            {/* Subtle Brown-to-Black Mesh background overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(166,124,82,0.06),transparent_50%)] pointer-events-none" />
            <div className="absolute top-[20%] left-[-10px] w-[24px] h-[24px] bg-[#a67c52]/10 blur-xl pointer-events-none rounded-full" />
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-neutral-800/60 flex items-center justify-between relative z-10 bg-neutral-950/90 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-black border border-neutral-800 rounded flex items-center justify-center overflow-hidden shrink-0 shadow-[0_0_15px_rgba(166,124,82,0.15)]">
                  {logoPath ? (
                    <img src={logoPath} alt="rave devv logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  ) : (
                    <Bot className="w-5 h-5 text-[#a67c52]" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold tracking-widest text-white uppercase">rave devv consult</span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-[#a67c52] uppercase tracking-wider">AI Integration Architect</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-lg transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body messages */}
            <div 
              ref={scrollRef}
              className="flex-grow p-6 overflow-y-auto space-y-6 relative z-10 flex flex-col justify-start"
            >
              <div className="mb-4 text-center">
                <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest bg-neutral-900/40 py-1 px-3 border border-neutral-800/80 rounded-full">
                  secure cognitive advisor terminal v1.2
                </span>
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-start gap-3`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 bg-neutral-950 border border-neutral-800 rounded flex items-center justify-center text-[#a67c52] shrink-0 overflow-hidden">
                      {logoPath ? (
                        <img src={logoPath} alt="rave devv logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-[#a67c52]" />
                      )}
                    </div>
                  )}

                  <div className={`max-w-[82%] p-4 rounded-xl text-xs font-sans leading-relaxed tracking-wide ${
                    msg.role === "user"
                      ? "bg-neutral-900 text-stone-100 rounded-tr-none border border-neutral-800/60"
                      : "bg-[#111] border border-neutral-800 text-neutral-200 rounded-tl-none whitespace-pre-line"
                  }`}>
                    {msg.content}
                    <span className="block text-[8px] font-mono text-neutral-500 mt-2 text-right">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start items-start gap-3">
                  <div className="w-7 h-7 bg-neutral-950 border border-neutral-800 rounded flex items-center justify-center text-[#a67c52] shrink-0 overflow-hidden animate-pulse">
                    {logoPath ? (
                      <img src={logoPath} alt="rave devv logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-[#a67c52]" />
                    )}
                  </div>
                  <div className="p-4 rounded-xl bg-[#111] border border-neutral-800 text-neutral-400 rounded-tl-none text-xs flex items-center gap-2">
                    <Loader2 className="w-3 h-3 text-[#a67c52] animate-spin" />
                    <span>Analyzing target variables...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Panel (Quick suggestion chips and text input tool) */}
            <div className="p-6 border-t border-neutral-800/60 bg-neutral-950/80 backdrop-blur-sm relative z-10 mt-auto">
              {/* Quick Prompt Chips */}
              <div className="mb-4">
                <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-2">Reflect & Inquire context:</span>
                <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                  {QUICK_PROMPTS.map((promptText, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(promptText)}
                      className="text-[10px] font-sans text-neutral-400 bg-neutral-900 border border-neutral-800/60 py-1.5 px-3 rounded-full hover:text-white hover:border-[#a67c52]/50 hover:bg-[#111] transition-all cursor-pointer text-left"
                    >
                      {promptText}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input Row */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSendMessage(inputMessage);
                  }}
                  placeholder="Ask a custom integration scenario..."
                  className="flex-grow bg-[#0c0c0c] border border-neutral-800 text-neutral-200 py-3.5 px-4 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#a67c52] focus:border-[#a67c52] text-xs font-sans placeholder-neutral-600"
                />
                <button
                  onClick={() => handleSendMessage(inputMessage)}
                  className="p-3.5 bg-[#a67c52] shrink-0 text-black hover:bg-[#c0946b] rounded-lg transition-all flex items-center justify-center cursor-pointer shadow-lg shadow-[#a67c52]/10"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[9px] font-mono text-neutral-500 text-center mt-3">
                Powered by RaveBot Enterprise. Your session is confidential.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
