import { useState, useRef, useEffect } from "react";
import { X, Send, User, Bot, Loader2, ArrowRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface Message {
    id: string;
    type: "user" | "bot";
    content: string;
    options?: string[];
}

export function AIChatBot({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const navigate = useNavigate();
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            type: "bot",
            content: "Hello! I'm your Lokachakra AI assistant. How can I help you today?",
            options: ["Return to Work Registration", "View Application", "About Lokachakra", "Contact Support"]
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = (text: string) => {
        if (!text.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            type: "user",
            content: text
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue("");
        setIsTyping(true);

        // Mock AI Response
        setTimeout(() => {
            setIsTyping(false);
            let response: Message;

            const lowerText = text.toLowerCase();
            if (lowerText.includes("registration") || lowerText.includes("return to work") || lowerText.includes("rtw")) {
                response = {
                    id: (Date.now() + 1).toString(),
                    type: "bot",
                    content: "You can register for the Return to Work program here. This program is designed for professionals returning after a career break.",
                    options: ["Go to Registration Page", "Learn More about RTW", "Back to Menu"]
                };
            } else if (lowerText.includes("view application") || lowerText.includes("ecosystem")) {
                response = {
                    id: (Date.now() + 1).toString(),
                    type: "bot",
                    content: "You can view the main ecosystem page to explore all available modules and opportunities.",
                    options: ["Go to Ecosystem", "Browse Jobs", "Back to Menu"]
                };
            } else if (lowerText.includes("about") || lowerText.includes("what is")) {
                response = {
                    id: (Date.now() + 1).toString(),
                    type: "bot",
                    content: "Lokachakra is a decentralized ecosystem for open innovation, collaboration, and growth.",
                    options: ["Read Full About Us", "Our Vision", "Back to Menu"]
                };
            } else if (lowerText.includes("back to menu") || lowerText.includes("menu")) {
                response = {
                    id: (Date.now() + 1).toString(),
                    type: "bot",
                    content: "What else can I help you with?",
                    options: ["Return to Work Registration", "View Application", "About Lokachakra", "Contact Support"]
                };
            } else {
                response = {
                    id: (Date.now() + 1).toString(),
                    type: "bot",
                    content: "I'm here to help! You can ask about our Return to Work program, ecosystem registration, or general platform features.",
                    options: ["Return to Work Registration", "View Application", "Back to Menu"]
                };
            }

            setMessages(prev => [...prev, response]);
        }, 1000);
    };

    const handleOptionClick = (option: string) => {
        if (option === "Go to Registration Page" || option === "Return to Work Registration") {
            navigate("/register-rtw");
            onClose();
        } else if (option === "Go to Ecosystem" || option === "View Application") {
            navigate("/ecosystem");
            onClose();
        } else if (option === "Read Full About Us" || option === "About Lokachakra") {
            navigate("/about");
            onClose();
        } else {
            handleSend(option);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    className="fixed bottom-6 right-6 w-[380px] sm:w-[400px] h-[550px] sm:h-[600px] bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-gray-100 flex flex-col overflow-hidden z-[1000]"
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#0047ff] to-[#0030D1] p-6 text-white flex items-center justify-between shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20">
                                <Bot className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-black text-lg leading-none tracking-tight">Loka AI</h3>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                    <span className="text-[10px] font-black uppercase tracking-wider opacity-80">Online Assistant</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors border border-white/10"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div
                        ref={scrollRef}
                        className="flex-grow overflow-y-auto p-6 space-y-6 scroll-smooth bg-white"
                    >
                        {messages.map((msg) => (
                            <div key={msg.id} className={cn("flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-300", msg.type === "user" ? "items-end" : "items-start")}>
                                <div className={cn(
                                    "max-w-[85%] p-4 rounded-2xl text-[14px] font-bold leading-relaxed shadow-sm",
                                    msg.type === "user"
                                        ? "bg-[#0047ff] text-white rounded-tr-none"
                                        : "bg-[#F4F8FF] text-[#1a1a1a] rounded-tl-none border border-blue-50"
                                )}>
                                    {msg.content}
                                </div>
                                {msg.options && (
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {msg.options.map((opt) => (
                                            <button
                                                key={opt}
                                                onClick={() => handleOptionClick(opt)}
                                                className="px-4 py-2 bg-white border-2 border-[#0047ff]/10 text-[#0047ff] rounded-full text-[12px] font-black hover:bg-[#0047ff] hover:text-white hover:border-[#0047ff] transition-all shadow-sm hover:shadow-md active:scale-95 translate-y-0"
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex items-center gap-2 text-blue-400 animate-pulse">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span className="text-[11px] font-black uppercase tracking-widest italic">Loka AI is thinking...</span>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="p-6 border-t border-gray-100 bg-[#FBFDFF]">
                        <div className="relative group">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend(inputValue)}
                                placeholder="How can I help you today?"
                                className="w-full bg-white border-2 border-gray-100 rounded-2xl px-5 py-4 pr-14 text-[14px] font-bold focus:border-[#0047ff] outline-none transition-all shadow-inner group-focus-within:border-[#0047ff] group-focus-within:shadow-blue-500/5 group-focus-within:shadow-xl"
                            />
                            <button
                                onClick={() => handleSend(inputValue)}
                                disabled={!inputValue.trim()}
                                className={cn(
                                    "absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg",
                                    inputValue.trim()
                                        ? "bg-[#0047ff] text-white hover:bg-blue-700 shadow-blue-500/20"
                                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                                )}
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="flex items-center justify-center gap-2 mt-4">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                            <p className="text-[9px] text-[#0047ff]/50 font-black tracking-[0.2em] uppercase">
                                Lokachakra Decentralized AI
                            </p>
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
