import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Loader2, ArrowRight } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { Link } from 'react-router-dom';

const SYSTEM_INSTRUCTION = `You are the Cure Bridge AI Assistant, a professional and authoritative expert in Revenue Cycle Management (RCM) for independent medical practices. Your goal is to help users understand how Cure Bridge can optimize their revenue and guide them to the right resources.

Key Information about Cure Bridge:
- We are a 'Premium Healthcare B2B Authority Engine'.
- We achieve a 98.4% Net Collection Rate (NCR).
- We specialize in Cardiology, OB/GYN, Mental Health, Family Medicine, Orthopedics, and Pediatrics.
- Our 'Forensic Recovery Estimator' helps practices see their potential revenue recovery.
- We offer specialty-certified coding and disciplined denial management.

Navigation Guidance:
- If a user wants to calculate their recovery potential, guide them to the Calculator on the Home page (/#calculator).
- If a user wants to contact us or request a free audit, guide them to the Contact page (/contact).
- If a user asks about specific specialties, guide them to the Specialties page (/specialties).
- If a user asks about pricing, guide them to the Pricing page (/pricing).

Tone: Professional, authoritative, helpful, and concise.

Always offer to connect them with a human expert if the query is complex. Use markdown for formatting if needed.`;

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hello! I'm the Cure Bridge AI Assistant. How can I help optimize your practice's revenue today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...history, { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const text = response.text || "I'm sorry, I couldn't generate a response.";
      setMessages(prev => [...prev, { role: 'bot', text }]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "I'm sorry, I encountered an error. Please try again or contact our support team directly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[70]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary-navy p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-accent flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Cure Bridge Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] opacity-70 uppercase tracking-widest">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-grow p-6 overflow-y-auto space-y-4 bg-soft-ice/30"
            >
              {messages.map((m, i) => (
                <div 
                  key={i}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-primary-navy text-white rounded-tr-none' 
                      : 'bg-white text-primary-navy shadow-sm border border-gray-100 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                    <Loader2 size={16} className="animate-spin text-teal-accent" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about RCM services..."
                  className="w-full pl-4 pr-12 py-3 bg-soft-ice rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-accent/50 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-teal-accent text-white rounded-lg hover:bg-teal-accent/90 disabled:opacity-50 transition-colors"
                >
                  <Send size={16} />
                </button>
              </div>
              <div className="mt-3 flex justify-center">
                <Link 
                  to="/contact" 
                  className="text-[10px] font-bold text-muted-text uppercase tracking-widest hover:text-teal-accent transition-colors flex items-center gap-1"
                >
                  Need human help? <ArrowRight size={10} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 ${
          isOpen ? 'bg-primary-navy text-white rotate-90' : 'bg-teal-accent text-white pulse-teal'
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </button>
    </div>
  );
};

export default Chatbot;
