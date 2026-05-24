"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Bot } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
}

const WELCOME: Message = { role: "model", text: "¡Hola! Soy SAVE Bot, tu asistente académico de UPIIG. Puedo ayudarte con dudas de materias, exámenes, y consejos de estudio. ¿En qué te ayudo?" };

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", text: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });
      const data = await res.json();
      const botMsg: Message = { role: "model", text: data.response || data.error || "Sin respuesta" };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      setMessages(prev => [...prev, { role: "model", text: "Error de conexión. Intenta de nuevo." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-20 right-4 z-50 w-80 sm:w-96 bg-[#131C31] border border-white/10 rounded-2xl shadow-2xl shadow-black/50 flex flex-col overflow-hidden animate-fade-in backdrop-blur-xl">
          <div className="bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <span className="font-heading font-semibold text-sm">SAVE Bot</span>
            </div>
            <button onClick={() => setOpen(false)} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3 max-h-80" style={{ minHeight: 200 }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] px-3 py-2 rounded-xl text-sm ${
                  m.role === "user"
                    ? "bg-[#00B4D8] text-white rounded-br-md"
                    : "bg-[#1A2744] text-[#F1F5F9] rounded-bl-md border border-white/5"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#1A2744] text-[#F1F5F9] px-3 py-2 rounded-xl rounded-bl-md text-sm border border-white/5">
                  <Loader2 className="w-4 h-4 animate-spin text-[#00B4D8]" />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-3 flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Escribe tu mensaje..."
              className="flex-1 px-3 py-2 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 text-[#F1F5F9] placeholder:text-[#64748B]"
            />
            <button onClick={send} disabled={loading || !input.trim()} className="p-2 bg-[#00B4D8] text-white rounded-xl hover:bg-[#00B4D8]/80 hover:scale-105 disabled:opacity-50 transition-all duration-300">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-50 w-14 h-14 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white rounded-full shadow-lg shadow-[#00B4D8]/30 hover:shadow-xl hover:shadow-[#00B4D8]/40 hover:scale-110 transition-all duration-300 flex items-center justify-center"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      <style jsx global>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.2s ease-out; }
      `}</style>
    </>
  );
}
