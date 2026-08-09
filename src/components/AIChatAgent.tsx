import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Bot, MessageSquare, Sparkles, X } from 'lucide-react';

const AIChatPanel = lazy(() => import('./AIChatPanel'));

export interface AIChatAgentProps {
  onOpenModal?: (packageName?: string) => void;
}

export const AIChatAgent: React.FC<AIChatAgentProps> = ({ onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
      setHasInteracted(true);
    };

    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => {
      window.removeEventListener('open-ai-chat', handleOpenChat);
    };
  }, []);

  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
    if (!hasInteracted) setHasInteracted(true);
  };

  return (
    <>
      {/* Floating Action Button (shown when AI assistant panel is closed) */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2 font-sans">
          {!hasInteracted && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/90 border border-orange-500/30 text-white text-xs shadow-lg backdrop-blur-md animate-bounce">
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              <span className="font-medium text-white/90">Need a Website, App, or ERP?</span>
            </div>
          )}

          <button
            onClick={toggleOpen}
            className="group relative flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-neutral-950 border border-orange-500/40 text-white shadow-[0_8px_30px_rgba(249,115,22,0.25)] hover:shadow-[0_8px_40px_rgba(249,115,22,0.45)] hover:border-orange-500 transition-all duration-300 backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
            aria-expanded={false}
            aria-label="Open Horizon AI Assistant"
          >
            <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-orange-500 text-black font-bold">
              <Bot className="w-4 h-4 text-black" strokeWidth={2.5} />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-neutral-950 rounded-full"></span>
            </div>

            <span className="text-xs font-semibold tracking-wide text-white font-geist pr-1">
              AI Assistant
            </span>
          </button>
        </div>
      )}

      {/* Lazy Loaded Chat Panel */}
      {isOpen && (
        <Suspense
          fallback={
            <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 z-50 w-[calc(100vw-24px)] max-w-[420px] sm:w-[420px] h-[300px] rounded-2xl bg-neutral-950/95 border border-white/10 p-6 flex flex-col items-center justify-center text-white/50 text-sm gap-3 mx-auto shadow-2xl backdrop-blur-xl">
              <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center animate-spin">
                <Sparkles className="w-5 h-5" />
              </div>
              <span>Initializing Horizon AI Assistant...</span>
            </div>
          }
        >
          <AIChatPanel onClose={() => setIsOpen(false)} onOpenModal={onOpenModal} />
        </Suspense>
      )}
    </>
  );
};

export default AIChatAgent;
