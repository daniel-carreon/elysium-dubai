"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, X, Bot, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function AIChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", content: "Bienvenido a Elysium Dubai. Soy su asesor personal de inversiones. ¿En qué horizonte de lujo desea invertir hoy?" }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = { role: "user", content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: [...messages, userMsg].slice(-6) })
            });
            const data = await response.json();
            setMessages(prev => [...prev, data]);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className="fixed bottom-10 right-10 z-50 w-16 h-16 rounded-full gold-gradient glow flex items-center justify-center text-black shadow-2xl"
            >
                <MessageSquare size={30} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed bottom-32 right-10 z-50 w-[400px] h-[600px] glass border-gold/20 rounded-3xl overflow-hidden flex flex-col glow"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gold/10 flex items-center justify-between bg-gold/5">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-full gold-gradient text-black">
                                    <Bot size={20} />
                                </div>
                                <div>
                                    <p className="text-xs tracking-[0.2em] text-gold font-bold">ELYSIUM AI</p>
                                    <p className="text-[10px] text-[#AAA]">DIRECT SALES CLOSER</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-[#666] hover:text-white transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user'
                                            ? 'bg-gold text-black rounded-tr-none'
                                            : 'glass border-gold/5 text-white rounded-tl-none'
                                        }`}>
                                        {m.content.includes("https://calendly.com") ? (
                                            <div>
                                                {m.content.split("https://calendly.com")[0]}
                                                <a
                                                    href="https://calendly.com/elysium-sales/discovery"
                                                    target="_blank"
                                                    className="block mt-3 px-4 py-2 bg-black text-gold rounded-lg font-bold text-center border border-gold/30 hover:bg-gold hover:text-black transition-all"
                                                >
                                                    AGENDAR CITA VIP
                                                </a>
                                            </div>
                                        ) : (
                                            m.content
                                        )}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="glass p-4 rounded-2xl rounded-tl-none animate-pulse">
                                        <div className="flex gap-2">
                                            <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                                            <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.2s]" />
                                            <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.4s]" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="p-6 border-t border-gold/10">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Hable con su asesor..."
                                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-sm focus:outline-none focus:border-gold/50 transition-colors pr-14"
                                />
                                <button
                                    onClick={handleSend}
                                    className="absolute right-2 top-2 w-10 h-10 rounded-full gold-gradient text-black flex items-center justify-center glow"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
