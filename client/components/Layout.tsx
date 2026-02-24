import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { AIChatBot } from "./AIChatBot";
import { MessageSquare } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  showFooter?: boolean;
}

export default function Layout({ children, showFooter = true }: LayoutProps) {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <div className="relative">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
      </div>
      {showFooter && <Footer onOpenChat={() => setIsChatOpen(true)} />}

      {/* Floating Chat Trigger */}
      {!isChatOpen && (
        <button
          onClick={toggleChat}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-[#0047ff] to-[#0030D1] text-white rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group"
        >
          <MessageSquare className="w-8 h-8 group-hover:rotate-12 transition-transform" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
        </button>
      )}

      <AIChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
