import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, X, Minus, Trash2, Sparkles, MessageSquare, ArrowRight, ExternalLink, PhoneCall, CheckCircle2 } from 'lucide-react';
import { sendChatMessage, sanitizeResponseText } from '../lib/ai-agent';

export interface AIChatPanelProps {
  onClose: () => void;
  onOpenModal?: (packageName?: string) => void;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  quickActions?: Array<{ label: string; action: string }>;
  showCTA?: boolean;
}

const INITIAL_QUICK_ACTIONS = [
  { label: 'Build a Website', prompt: 'I want to build a modern website for my business.' },
  { label: 'Build a Mobile App', prompt: 'I want to build a custom mobile application for iOS and Android.' },
  { label: 'Build an ERP System', prompt: 'Tell me how an ERP system can help my business operations.' },
  { label: 'Build a Restaurant System', prompt: 'I run a restaurant and want customers to order food from their phones.' },
  { label: 'Build an E-commerce Platform', prompt: 'I need an e-commerce platform with inventory and payment integration.' },
  { label: 'Build an AI Solution', prompt: 'I want to integrate AI features into my business.' },
  { label: 'Get a Project Estimate', prompt: 'Get a Project Estimate' },
  { label: 'Talk to Horizon', prompt: 'How can I contact Mihreteab Melese & the Horizon team?' },
];

export const AIChatPanel: React.FC<AIChatPanelProps> = ({ onClose, onOpenModal }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `Hi! 👋 I'm Horizon's AI Project Assistant.

Whether you need a website, mobile app, ERP, restaurant system, booking platform, e-commerce store, AI solution, or completely custom software, I can help you figure out what you need.

What are you trying to build?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickActions: [
        { label: '🌐 Website', action: 'I want to build a website for my business.' },
        { label: '📱 Mobile App', action: 'I want to build a mobile app.' },
        { label: '⚡ ERP / CRM', action: 'Tell me about ERP & CRM systems.' },
        { label: '🍽️ Restaurant System', action: 'I need a restaurant system & digital menu.' },
        { label: '🛍️ E-commerce', action: 'I need an e-commerce store.' },
        { label: '🤖 AI Solution', action: 'I want to integrate AI into my app.' },
        { label: '📊 Get Estimate', action: 'Get a Project Estimate' },
        { label: '📞 Contact Horizon', action: 'How can I contact Horizon?' },
      ]
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [conversationId, setConversationId] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      // Don't close if they click inside the chat panel
      if (panelRef.current && panelRef.current.contains(event.target as Node)) {
        return;
      }
      
      // Don't close if they click the floating action button that opens it
      // We can check if the target has an ancestor with aria-label="Open Horizon AI Assistant"
      const target = event.target as Element;
      if (target.closest('[aria-label="Open Horizon AI Assistant"]')) {
        return;
      }
      
      onClose();
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [onClose]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    // Restore body scroll behavior when panel opens/unmounts
    document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      const history = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await sendChatMessage(history, text.trim(), conversationId);
      if (res.conversationId) {
        setConversationId(res.conversationId);
      }
      const cleanReply = sanitizeResponseText(res.reply);

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: cleanReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showCTA: res.showCTA,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: `assistant-fallback-${Date.now()}`,
        role: 'assistant',
        content: `Sorry, I couldn't reach the AI service right now. Please try again.

If you need immediate assistance, you can reach our Lead Developer, Mihreteab Melese:
• Phone/WhatsApp: +251713861428
• Telegram: @Horizon_web`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showCTA: true
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content: `Chat history cleared! 👋 How can I assist you with Horizon Software Development today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickActions: [
          { label: '🌐 Website', action: 'I want to build a website.' },
          { label: '📱 Mobile App', action: 'I want to build a mobile app.' },
          { label: '⚡ ERP System', action: 'Tell me about ERP systems.' },
          { label: '📊 Get Estimate', action: 'Get a Project Estimate' }
        ]
      }
    ]);
  };

  const handleKeyDownInput = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating AI Panel Window */}
      <div 
        ref={panelRef}
        className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 z-50 w-[calc(100vw-24px)] max-w-[420px] sm:w-[380px] h-[65dvh] max-h-[560px] sm:h-[560px] sm:max-h-[calc(100vh-48px)] rounded-2xl sm:rounded-3xl bg-neutral-950/95 border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-250 font-sans mx-auto"
        role="dialog"
        aria-label="Horizon AI Assistant Chat Window"
      >
        {/* Header */}
        <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-neutral-900 via-neutral-900 to-black border-b border-white/10 flex items-center justify-between shrink-0 relative z-20 select-none">
          <div className="flex items-center gap-2.5 min-w-0 pr-1">
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-orange-600 to-orange-400 text-black font-bold shadow-[0_0_12px_rgba(249,115,22,0.4)] shrink-0">
              <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-black" strokeWidth={2.5} />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-neutral-950 rounded-full"></span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-xs sm:text-sm font-semibold text-white tracking-wide font-geist truncate">Horizon AI Assistant</h3>
                <span className="px-1.5 py-0.2 text-[9px] sm:text-[10px] font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded">
                  Online
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-white/50 truncate">Project & Architecture Consultant</p>
            </div>
          </div>

          <div className="flex items-center gap-0.5 shrink-0 relative z-[9999]">
            <button
              type="button"
              onClick={handleClearChat}
              title="Clear Chat"
              className="w-9 h-9 min-w-[36px] min-h-[36px] flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/10 active:bg-white/15 rounded-xl transition-colors cursor-pointer pointer-events-auto"
              aria-label="Clear chat conversation"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              title="Minimize Assistant"
              className="w-10 h-10 min-w-[40px] min-h-[40px] sm:w-11 sm:h-11 sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 active:bg-white/20 rounded-xl transition-colors cursor-pointer pointer-events-auto"
              aria-label="Minimize AI Assistant"
            >
              <Minus className="w-5 h-5 text-white/80" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              title="Close Assistant"
              className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:bg-white/20 active:bg-white/30 rounded-xl transition-colors cursor-pointer pointer-events-auto relative z-[9999]"
              aria-label="Close AI Assistant"
            >
              <X className="w-5 h-5 text-white" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Messages Scroll Area - flex-1 min-h-0 overflow-y-auto ensures proper scrolling strictly inside chat panel */}
        <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-3.5 text-xs sm:text-sm leading-relaxed scrollbar-thin scrollbar-thumb-white/10">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-end gap-2 max-w-[90%] sm:max-w-[88%]">
                {msg.role === 'assistant' && (
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 mb-1 border border-orange-500/30">
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                )}
                
                <div
                  className={`p-2.5 sm:p-3 rounded-2xl text-[13px] sm:text-sm whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-black font-medium rounded-br-none shadow-[0_4px_15px_rgba(249,115,22,0.25)]'
                      : 'bg-white/5 text-white/95 border border-white/10 rounded-bl-none shadow-sm'
                  }`}
                >
                  {msg.content}

                  {/* Inline CTAs for Assistant Messages */}
                  {msg.role === 'assistant' && msg.showCTA && (
                    <div className="mt-2.5 pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5">
                      <button
                        onClick={() => onOpenModal && onOpenModal('Custom Software')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-orange-500 text-black font-semibold text-xs hover:bg-orange-400 transition shadow-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Start Your Project
                      </button>
                      <a
                        href="https://wa.me/251713861428"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium hover:bg-emerald-500/30 transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href="https://t.me/Horizon_web"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-medium hover:bg-sky-500/30 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Telegram
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <span className="text-[9px] sm:text-[10px] text-white/30 px-2 mt-1 font-mono">
                {msg.timestamp}
              </span>

              {/* Quick Actions / Suggestions */}
              {msg.quickActions && msg.quickActions.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                  {msg.quickActions.map((qa, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(qa.action)}
                      disabled={isLoading}
                      className="px-2.5 py-1 text-xs font-medium bg-white/5 hover:bg-orange-500/20 hover:text-orange-300 text-white/80 border border-white/10 hover:border-orange-500/30 rounded-xl transition duration-200 text-left flex items-center gap-1 cursor-pointer"
                    >
                      <span>{qa.label}</span>
                      <ArrowRight className="w-3 h-3 text-white/40 group-hover:text-orange-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex items-center gap-2 text-white/50 text-xs py-1.5">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center border border-orange-500/30">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
              </div>
              <div className="flex items-center gap-1 bg-white/5 px-2.5 py-1.5 rounded-2xl border border-white/10">
                <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                <span className="ml-1 text-[11px] text-white/60">Evaluating project options...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Chips Bar when input is empty */}
        {messages.length < 3 && (
          <div className="px-3 py-1.5 border-t border-white/5 bg-black/40 overflow-x-auto flex gap-1.5 no-scrollbar shrink-0">
            {INITIAL_QUICK_ACTIONS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(item.prompt)}
                className="px-2.5 py-1 text-[11px] font-medium whitespace-nowrap bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 rounded-lg transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {/* Input Form with safe area padding */}
        <div className="p-2.5 sm:p-3 bg-neutral-900/95 border-t border-white/10 shrink-0 pb-[max(10px,env(safe-area-inset-bottom))]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="relative flex items-center gap-2"
          >
            <textarea
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyDownInput}
              placeholder="Describe your software idea or ask a question..."
              rows={1}
              disabled={isLoading}
              className="w-full bg-black/70 border border-white/15 focus:border-orange-500 rounded-xl py-2 pl-3 pr-10 text-[13px] sm:text-sm text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-orange-500/50 resize-none transition"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="absolute right-1.5 p-1.5 sm:p-2 bg-orange-500 hover:bg-orange-400 disabled:opacity-30 disabled:hover:bg-orange-500 text-black rounded-lg transition shadow-[0_0_10px_rgba(249,115,22,0.3)] flex items-center justify-center cursor-pointer"
              aria-label="Send Message"
            >
              <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </form>
          
          <div className="mt-1.5 flex items-center justify-between text-[10px] text-white/40 px-1">
            <span>Horizon Software Development AI</span>
            <span>Amharic & English Supported</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIChatPanel;
