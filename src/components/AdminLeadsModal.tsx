import React, { useState, useEffect } from 'react';
import { 
  X, RefreshCw, Search, User, Building2, Phone, Mail, MapPin, 
  Clock, CheckCircle2, AlertCircle, Send, Sparkles, MessageSquare, 
  Trash2, ExternalLink, ChevronRight, FileText, Filter, ArrowUpRight, Copy, Check
} from 'lucide-react';

export interface AdminLeadsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface StoredConversation {
  id: string;
  createdAt: string;
  updatedAt: string;
  clientProfile: {
    name?: string;
    businessName?: string;
    location?: string;
    contact?: string;
  };
  projectInfo: {
    projectType?: string;
    mainPurpose?: string;
    requiredFeatures?: string[];
    platform?: string;
    budget?: string;
    timeline?: string;
  };
  leadStatus: 'NEW' | 'CONVERSATION' | 'INTERESTED' | 'QUALIFIED' | 'READY_TO_START' | 'FORM_SUBMITTED' | 'CONTACTED';
  messages: Array<{
    id: string;
    sender: 'user' | 'assistant';
    content: string;
    timestamp: string;
  }>;
  aiSummary: string;
  recommendedNextAction: string;
}

export const AdminLeadsModal: React.FC<AdminLeadsModalProps> = ({ isOpen, onClose }) => {
  const [conversations, setConversations] = useState<StoredConversation[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchConversations = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/conversations');
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.conversations)) {
          setConversations(data.conversations);
          if (data.conversations.length > 0 && !selectedId) {
            setSelectedId(data.conversations[0].id);
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch admin conversations:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchConversations();
    }
  }, [isOpen]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/conversations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadStatus: newStatus }),
      });
      if (res.ok) {
        setConversations(prev =>
          prev.map(c => (c.id === id ? { ...c, leadStatus: newStatus as any, updatedAt: new Date().toISOString() } : c))
        );
      }
    } catch (err) {
      console.error('Failed to update lead status:', err);
    }
  };

  const handleDeleteConversation = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this conversation record?')) return;
    try {
      const res = await fetch(`/api/admin/conversations/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setConversations(prev => prev.filter(c => c.id !== id));
        if (selectedId === id) {
          const remaining = conversations.filter(c => c.id !== id);
          setSelectedId(remaining.length > 0 ? remaining[0].id : null);
        }
      }
    } catch (err) {
      console.error('Failed to delete conversation:', err);
    }
  };

  const handleCopySummary = (conv: StoredConversation) => {
    const text = `--- HORIZON AI LEAD SUMMARY ---
Conversation ID: ${conv.id}
Client Name: ${conv.clientProfile.name || 'Not provided'}
Business: ${conv.clientProfile.businessName || 'Not provided'}
Project Type: ${conv.projectInfo.projectType || 'Software Project'}
Status: ${conv.leadStatus}

Summary:
${conv.aiSummary || 'Client engaged with AI assistant.'}

Recommended Next Action:
${conv.recommendedNextAction || 'Follow up with client via Telegram/WhatsApp.'}
`;
    navigator.clipboard.writeText(text);
    setCopiedId(conv.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen) return null;

  const selectedConv = conversations.find(c => c.id === selectedId);

  const filteredConversations = conversations.filter(c => {
    const matchesSearch =
      (c.clientProfile.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.clientProfile.businessName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.projectInfo.projectType || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.aiSummary || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.messages.some(m => m.content.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFilter = filterStatus === 'ALL' || c.leadStatus === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'READY_TO_START':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'FORM_SUBMITTED':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'QUALIFIED':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
      case 'INTERESTED':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'CONTACTED':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      default:
        return 'bg-white/10 text-white/70 border-white/20';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="bg-neutral-950 border border-white/15 rounded-3xl w-full max-w-6xl h-[90vh] max-h-[820px] shadow-2xl flex flex-col overflow-hidden font-sans">
        
        {/* Top Bar Header */}
        <div className="p-5 border-b border-white/10 bg-white/[0.02] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                Horizon Team — AI Leads Dashboard
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 font-mono font-normal">
                  Live
                </span>
              </h2>
              <p className="text-xs text-white/50">
                View client conversations, qualified leads, and AI summaries in real-time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchConversations}
              disabled={isLoading}
              className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white transition flex items-center gap-2"
              title="Refresh conversations"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition"
              aria-label="Close Admin Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dashboard Grid Content */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          {/* Left Column: Conversation Records List */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col h-full bg-black/40 overflow-hidden">
            
            {/* Search & Filter Controls */}
            <div className="p-3.5 border-b border-white/10 space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  placeholder="Search lead, business, message..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-orange-500/50"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-[11px]">
                {['ALL', 'READY_TO_START', 'QUALIFIED', 'INTERESTED', 'FORM_SUBMITTED', 'CONTACTED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    className={`px-2.5 py-1 rounded-lg border whitespace-nowrap transition ${
                      filterStatus === st
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/40 font-medium'
                        : 'bg-white/5 text-white/50 border-white/5 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {st.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
              {filteredConversations.length === 0 ? (
                <div className="py-12 text-center text-white/40 text-xs px-4">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  No matching conversation records found.
                  <p className="text-[11px] mt-1 text-white/30">Client chats will automatically log here in real-time.</p>
                </div>
              ) : (
                filteredConversations.map((conv) => {
                  const isSelected = conv.id === selectedId;
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  const formattedTime = new Date(conv.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                  return (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedId(conv.id)}
                      className={`w-full text-left p-3 rounded-2xl border transition group flex flex-col gap-1.5 ${
                        isSelected
                          ? 'bg-orange-500/10 border-orange-500/40 text-white'
                          : 'bg-white/[0.02] border-white/5 text-white/70 hover:bg-white/[0.05] hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-xs text-white truncate">
                          {conv.clientProfile.name || conv.clientProfile.businessName || conv.projectInfo.projectType || 'Anonymous Visitor'}
                        </span>
                        <span className="text-[10px] text-white/40 whitespace-nowrap">{formattedTime}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${getStatusBadgeClass(conv.leadStatus)}`}>
                          {conv.leadStatus.replace(/_/g, ' ')}
                        </span>
                        {conv.projectInfo.projectType && (
                          <span className="text-[10px] text-orange-400 font-mono truncate">
                            {conv.projectInfo.projectType}
                          </span>
                        )}
                      </div>

                      {lastMsg && (
                        <p className="text-[11px] text-white/50 truncate line-clamp-1">
                          {lastMsg.sender === 'user' ? 'Client: ' : 'AI: '}
                          {lastMsg.content}
                        </p>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="p-3 border-t border-white/10 bg-white/[0.01] text-[11px] text-white/40 flex items-center justify-between">
              <span>Total Conversations: {conversations.length}</span>
              <span>Qualified: {conversations.filter(c => c.leadStatus === 'QUALIFIED' || c.leadStatus === 'READY_TO_START').length}</span>
            </div>
          </div>

          {/* Right Column: Detailed Conversation Inspector */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col h-full bg-neutral-950 overflow-hidden">
            {selectedConv ? (
              <div className="flex-1 flex flex-col h-full overflow-hidden">
                
                {/* Lead Summary Bar */}
                <div className="p-4 border-b border-white/10 bg-white/[0.02] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        {selectedConv.clientProfile.name || selectedConv.clientProfile.businessName || 'Client Conversation'}
                        <span className="text-xs text-white/40 font-mono font-normal">({selectedConv.id})</span>
                      </h3>
                      <p className="text-xs text-white/50">
                        Logged on {new Date(selectedConv.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={selectedConv.leadStatus}
                        onChange={(e) => handleUpdateStatus(selectedConv.id, e.target.value)}
                        className="px-3 py-1.5 rounded-xl text-xs bg-white/10 border border-white/20 text-white focus:outline-none focus:border-orange-500 font-medium cursor-pointer"
                      >
                        <option value="NEW" className="bg-neutral-900 text-white">NEW</option>
                        <option value="CONVERSATION" className="bg-neutral-900 text-white">CONVERSATION</option>
                        <option value="INTERESTED" className="bg-neutral-900 text-white">INTERESTED</option>
                        <option value="QUALIFIED" className="bg-neutral-900 text-white">QUALIFIED</option>
                        <option value="READY_TO_START" className="bg-neutral-900 text-white">READY TO START</option>
                        <option value="FORM_SUBMITTED" className="bg-neutral-900 text-white">FORM SUBMITTED</option>
                        <option value="CONTACTED" className="bg-neutral-900 text-white">CONTACTED</option>
                      </select>

                      <button
                        onClick={() => handleCopySummary(selectedConv)}
                        className="px-3 py-1.5 rounded-xl bg-orange-500/20 border border-orange-500/30 text-xs text-orange-300 hover:bg-orange-500/30 transition flex items-center gap-1.5 font-medium"
                      >
                        {copiedId === selectedConv.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedId === selectedConv.id ? 'Copied' : 'Copy Summary'}
                      </button>

                      <button
                        onClick={() => handleDeleteConversation(selectedConv.id)}
                        className="p-1.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition"
                        title="Delete Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Summary Box */}
                  <div className="p-3 rounded-2xl bg-orange-500/5 border border-orange-500/20 text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 text-orange-400 font-semibold uppercase tracking-wider text-[10px]">
                      <Sparkles className="w-3.5 h-3.5" /> AI Lead Discovery & Summary
                    </div>
                    <p className="text-white/80 leading-relaxed font-sans whitespace-pre-wrap">
                      {selectedConv.aiSummary || 'Conversation actively in progress. Requirements are being collected by AI sales consultant.'}
                    </p>
                    {selectedConv.recommendedNextAction && (
                      <div className="pt-1 text-[11px] text-orange-300 font-medium">
                        👉 Next Action: {selectedConv.recommendedNextAction}
                      </div>
                    )}
                  </div>
                </div>

                {/* Full Transcript Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-black/30">
                  <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5" /> Full Conversation Transcript ({selectedConv.messages.length} messages)
                  </h4>

                  {selectedConv.messages.map((msg, idx) => (
                    <div
                      key={msg.id || idx}
                      className={`flex flex-col max-w-[88%] ${
                        msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1 text-[10px] text-white/40">
                        <span className="font-semibold">{msg.sender === 'user' ? 'Client' : 'Horizon AI Agent'}</span>
                        <span>•</span>
                        <span>{msg.timestamp}</span>
                      </div>
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap border ${
                          msg.sender === 'user'
                            ? 'bg-orange-500 text-black font-medium border-orange-400 rounded-tr-none'
                            : 'bg-white/10 text-white border-white/10 rounded-tl-none'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Direct Action Footer */}
                <div className="p-3.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between gap-3 text-xs">
                  <div className="text-white/60">
                    Direct Contact: <a href="https://t.me/Horizon_web" target="_blank" rel="noopener noreferrer" className="text-orange-400 underline hover:text-orange-300">Telegram @Horizon_web</a> | Phone: <a href="tel:+251713861428" className="text-orange-400 underline hover:text-orange-300">+251 713 861 428</a>
                  </div>

                  <a
                    href="https://t.me/Horizon_web"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-orange-500 text-black font-semibold text-xs hover:bg-orange-400 transition flex items-center gap-1.5"
                  >
                    Contact Client on Telegram <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-white/40">
                <MessageSquare className="w-12 h-12 mb-3 opacity-20" />
                <p className="text-sm">Select a conversation record from the list to view transcript and AI summary.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
