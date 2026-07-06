import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Send, 
  X, 
  Bot, 
  User, 
  Sparkles, 
  Headphones, 
  Check, 
  Mail, 
  PhoneCall, 
  ShieldAlert,
  Info
} from 'lucide-react';
import { ChatbotConfig, ChatSession, ChatMessage } from '../types';

export default function CustomerChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState<ChatbotConfig | null>(null);
  const [session, setSession] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  
  // Contact Form States
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [whatsappInput, setWhatsappInput] = useState('');
  const [formError, setFormError] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load configuration on mount
  useEffect(() => {
    fetch('/api/chat/config')
      .then(r => r.json())
      .then(data => {
        setConfig(data);
      })
      .catch(err => console.error("Error loading chatbot config:", err));
  }, []);

  // Initialize or resume chat session when widget is opened
  useEffect(() => {
    if (isOpen && !session) {
      const storedSessionId = localStorage.getItem('koushik_chat_session_id');
      if (storedSessionId) {
        fetch('/api/chat/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId: storedSessionId })
        })
          .then(r => {
            if (r.ok) return r.json();
            throw new Error("Stale session");
          })
          .then((sess: ChatSession) => {
            setSession(sess);
            loadMessages(sess.id);
          })
          .catch(err => {
            console.warn("Error resuming chat session:", err);
            localStorage.removeItem('koushik_chat_session_id');
            localStorage.removeItem('koushik_chat_client_name');
          });
      }
    }
  }, [isOpen]);

  // Handle periodic polling when the chat is open
  useEffect(() => {
    if (isOpen && session) {
      // Poll every 3 seconds for new admin/bot replies
      pollingIntervalRef.current = setInterval(() => {
        loadMessages(session.id, false);
      }, 3000);
    } else {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    }

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, [isOpen, session]);

  // Scroll to bottom whenever messages list or isOpen state updates
  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadMessages = (sessId: string, shouldScroll = true) => {
    fetch(`/api/chat/session/${sessId}/messages`)
      .then(r => r.json())
      .then((msgs: ChatMessage[]) => {
        setMessages(msgs);
        // Also sync the latest session status dynamically
        fetch(`/api/chat/session`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId: sessId })
        })
          .then(r => r.json())
          .then((sess: ChatSession) => {
            setSession(sess);
          });
      })
      .catch(err => console.error("Error loading chat messages:", err));
  };

  const handleStartSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) {
      setFormError("Please enter your name.");
      return;
    }
    if (!emailInput.trim() || !emailInput.includes('@')) {
      setFormError("Please enter a valid email address.");
      return;
    }
    
    setFormError('');
    setIsSending(true);

    try {
      const res = await fetch('/api/chat/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: nameInput.trim(),
          clientEmail: emailInput.trim(),
          clientWhatsapp: whatsappInput.trim()
        })
      });

      if (res.ok) {
        const sess: ChatSession = await res.json();
        setSession(sess);
        localStorage.setItem('koushik_chat_session_id', sess.id);
        localStorage.setItem('koushik_chat_client_name', sess.clientName);
        loadMessages(sess.id);
      } else {
        const errData = await res.json();
        setFormError(errData.error || "Failed to initialize support tunnel.");
      }
    } catch (err) {
      console.error(err);
      setFormError("Network error. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || !session || isSending) return;

    setIsSending(true);

    // Optimistically append client message
    const tempClientMsg: ChatMessage = {
      id: "temp-" + Date.now(),
      sessionId: session.id,
      sender: 'client',
      text: textToSend,
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, tempClientMsg]);

    if (session.status === 'active_bot') {
      setIsTyping(true);
    }

    try {
      const res = await fetch(`/api/chat/session/${session.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSend })
      });
      const data = await res.json();
      if (data.success && data.messages) {
        setMessages(data.messages);
      }
    } catch (err) {
      console.error("Failed to send message:", err);
    } finally {
      setIsSending(false);
      setIsTyping(false);
    }
  };

  const handleRequestAgent = async () => {
    if (!session || isSending) return;
    setIsSending(true);
    setIsTyping(true);

    try {
      const res = await fetch(`/api/chat/session/${session.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: "I would like to speak to an admin representative" })
      });
      const data = await res.json();
      if (data.success && data.messages) {
        setMessages(data.messages);
      }
    } catch (err) {
      console.error("Failed to transfer to admin:", err);
    } finally {
      setIsSending(false);
      setIsTyping(false);
    }
  };

  // Clear chat session and start clean
  const handleResetChat = () => {
    if (window.confirm("Are you sure you want to delete your local chat session history?")) {
      localStorage.removeItem('koushik_chat_session_id');
      localStorage.removeItem('koushik_chat_client_name');
      setSession(null);
      setMessages([]);
      setNameInput('');
      setEmailInput('');
      setWhatsappInput('');
      setIsOpen(false);
    }
  };

  if (!config || !config.enabled) return null;

  const widgetThemeColor = config.themeColor || '#2563eb';

  return (
    <div id="customer-chat-widget" className="fixed bottom-6 right-6 z-[9999] text-left">
      {/* FLOAT CHAT BUTTON */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{ backgroundColor: widgetThemeColor }}
          className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-xl hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200"
          title="Chat with support"
        >
          <MessageSquare className="h-6 w-6 animate-pulse" />
        </button>
      )}

      {/* CHAT WINDOW BOX */}
      {isOpen && (
        <div className="flex h-[540px] w-[370px] flex-col rounded-2xl border border-white/10 bg-[#0c0c0e] text-white shadow-2xl shadow-black/80 animate-in fade-in slide-in-from-bottom-5 duration-200 overflow-hidden">
          
          {/* HEADER BAR */}
          <div 
            style={{ backgroundColor: widgetThemeColor }}
            className="flex items-center justify-between p-4"
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={config.botAvatar}
                  alt={config.botName}
                  className="h-9 w-9 rounded-full object-cover border border-white/20"
                />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-400 border border-black"></span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-tight">{config.botName}</h4>
                <div className="flex items-center space-x-1">
                  {session?.status === 'active_bot' ? (
                    <>
                      <Sparkles className="h-3 w-3 text-blue-100" />
                      <span className="text-[10px] text-blue-100/90 font-medium">AI Assistant</span>
                    </>
                  ) : session?.status === 'waiting_for_agent' ? (
                    <>
                      <Headphones className="h-3 w-3 text-amber-200 animate-pulse" />
                      <span className="text-[10px] text-amber-100 font-medium">Connecting Staff...</span>
                    </>
                  ) : session?.status === 'chatting_with_agent' ? (
                    <>
                      <Headphones className="h-3 w-3 text-green-200 animate-pulse" />
                      <span className="text-[10px] text-green-100 font-medium font-semibold">Live Representative</span>
                    </>
                  ) : (
                    <>
                      <Check className="h-3 w-3 text-green-300" />
                      <span className="text-[10px] text-green-200">Session Resolved</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              {session && (
                <button
                  onClick={handleResetChat}
                  className="px-2 py-1 text-[10px] text-white/80 hover:text-white rounded hover:bg-white/10 transition"
                  title="Reset session"
                >
                  Reset
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* NO ACTIVE SESSION: DISPLAY MANDATORY PRE-CHAT CONTACT FORM */}
          {!session ? (
            <div className="flex-grow flex flex-col justify-between p-5 bg-[#0a0a0c] overflow-y-auto">
              <div className="space-y-4">
                <div className="text-center space-y-1.5 pb-2 border-b border-white/5">
                  <div className="mx-auto w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-blue-400" style={{ color: widgetThemeColor }} />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-300">Welcome to Koushik Desk</h3>
                  <p className="text-[11px] text-gray-500 max-w-xs mx-auto">
                    Please provide your contact details so we can assist you and reach back regarding your enterprise needs.
                  </p>
                </div>

                <form onSubmit={handleStartSession} className="space-y-3.5">
                  {formError && (
                    <div className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-xl text-[11px] text-red-400 flex items-start gap-2">
                      <ShieldAlert className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-3.5 w-3.5 text-gray-500" />
                      <input
                        type="text"
                        value={nameInput}
                        onChange={e => setNameInput(e.target.value)}
                        placeholder="e.g. Satya Nadella"
                        className="w-full text-xs pl-9 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-blue-500/50 transition"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-3.5 w-3.5 text-gray-500" />
                      <input
                        type="email"
                        value={emailInput}
                        onChange={e => setEmailInput(e.target.value)}
                        placeholder="e.g. satya@microsoft.com"
                        className="w-full text-xs pl-9 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-blue-500/50 transition"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 flex items-center justify-between">
                      <span>WhatsApp Number</span>
                      <span className="text-[9px] text-gray-500 normal-case italic">optional</span>
                    </label>
                    <div className="relative">
                      <PhoneCall className="absolute left-3 top-3 h-3.5 w-3.5 text-gray-500" />
                      <input
                        type="tel"
                        value={whatsappInput}
                        onChange={e => setWhatsappInput(e.target.value)}
                        placeholder="e.g. +1 425 882 8080"
                        className="w-full text-xs pl-9 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-blue-500/50 transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    style={{ backgroundColor: widgetThemeColor }}
                    className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:opacity-95 transition disabled:opacity-50"
                  >
                    {isSending ? "Connecting secure feed..." : "Start Chat Connection"}
                  </button>
                </form>
              </div>

              <div className="text-center pt-4">
                <p className="text-[10px] text-gray-600 flex items-center justify-center gap-1">
                  <Check className="h-3.5 w-3.5 text-green-500" />
                  <span>256-bit encrypted secure tunnel</span>
                </p>
              </div>
            </div>
          ) : (
            // ACTIVE SESSION CORE CHAT INTERFACE
            <>
              {/* STATUS NOTIFICATION BANNER */}
              <div className="px-4 py-2 bg-white/5 border-b border-white/5 flex items-center justify-between text-[11px] text-gray-400">
                <span className="font-mono text-[10px]">Client: {session.clientName}</span>
                {session.status === 'active_bot' ? (
                  <span className="text-blue-400 flex items-center space-x-1 font-medium">
                    <Sparkles className="h-3 w-3" style={{ color: widgetThemeColor }} />
                    <span>AI Copilot Active</span>
                  </span>
                ) : session.status === 'waiting_for_agent' ? (
                  <span className="text-amber-400 flex items-center space-x-1 font-medium animate-pulse">
                    <Headphones className="h-3 w-3" />
                    <span>Waiting for Support Staff</span>
                  </span>
                ) : session.status === 'chatting_with_agent' ? (
                  <span className="text-green-400 flex items-center space-x-1 font-medium">
                    <Check className="h-3 w-3" />
                    <span>Representative Joined</span>
                  </span>
                ) : (
                  <span className="text-gray-400 font-medium">Resolved</span>
                )}
              </div>

              {/* OFFLINE MODE BANNER WARNING */}
              {session.status === 'waiting_for_agent' && config.offlineMessage && (
                <div className="px-4 py-2 bg-amber-500/5 border-b border-amber-500/10 flex items-start gap-2 text-[10px] text-amber-300">
                  <Info className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-amber-400" />
                  <p className="leading-normal">{config.offlineMessage}</p>
                </div>
              )}

              {/* CHAT MESSAGES BODY */}
              <div className="flex-grow overflow-y-auto p-4 space-y-3 bg-[#0a0a0c]">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 space-y-2">
                    <Bot className="h-10 w-10 text-gray-600 animate-bounce" />
                    <p className="text-xs">Initializing secure chat tunnel...</p>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isClient = msg.sender === 'client';
                    const isAdmin = msg.sender === 'admin';
                    const isBot = msg.sender === 'bot';

                    return (
                      <div
                        key={msg.id}
                        className={`flex items-start space-x-2 ${isClient ? 'justify-end space-x-reverse' : 'justify-start'}`}
                      >
                        {!isClient && (
                          <div className="flex-shrink-0">
                            {isAdmin ? (
                              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold">
                                AD
                              </div>
                            ) : (
                              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-950 border border-blue-500/20">
                                <Bot className="h-3.5 w-3.5 text-blue-400" />
                              </div>
                            )}
                          </div>
                        )}
                        <div
                          style={isClient ? { backgroundColor: widgetThemeColor } : undefined}
                          className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-xs shadow-md ${
                            isClient
                              ? 'text-white rounded-tr-none'
                              : isAdmin
                              ? 'bg-indigo-950/80 text-indigo-100 border border-indigo-500/30 rounded-tl-none'
                              : 'bg-white/5 text-gray-200 border border-white/5 rounded-tl-none'
                          }`}
                        >
                          {isAdmin && (
                            <div className="text-[9px] font-bold text-indigo-400 mb-1 uppercase tracking-wider">
                              Support Representative
                            </div>
                          )}
                          <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                          <span className="block text-[8px] text-gray-500 mt-1.5 text-right">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}

                {/* AI TYPING INDICATOR */}
                {isTyping && (
                  <div className="flex items-start space-x-2 justify-start animate-pulse">
                    <div className="flex-shrink-0">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-900 border border-blue-500/30">
                        <Bot className="h-3.5 w-3.5 text-blue-400" />
                      </div>
                    </div>
                    <div className="bg-white/5 text-gray-400 border border-white/5 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms', backgroundColor: widgetThemeColor }}></span>
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms', backgroundColor: widgetThemeColor }}></span>
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms', backgroundColor: widgetThemeColor }}></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* SUGGESTION CHIPS FOR BOT ASSISTANT */}
              {config.suggestedQuestions && config.suggestedQuestions.length > 0 && messages.length > 0 && session.status === 'active_bot' && (
                <div className="flex overflow-x-auto gap-1.5 px-3 py-2 bg-[#0c0c0e] border-t border-white/5 scrollbar-thin">
                  {config.suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        handleSendMessage(q);
                      }}
                      className="text-[10px] px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 border border-white/5 transition duration-150 whitespace-nowrap flex-shrink-0"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* CHAT INPUT PANEL */}
              <div className="p-3 bg-[#0c0c0e] border-t border-white/10 space-y-2">
                {session.status === 'active_bot' && (
                  <button
                    onClick={handleRequestAgent}
                    className="w-full py-1 text-[10px] text-sky-400 bg-sky-500/5 hover:bg-sky-500/10 border border-sky-500/20 rounded-lg flex items-center justify-center space-x-1 transition-all"
                  >
                    <Headphones className="h-3 w-3" />
                    <span>Talk to a Human Representative</span>
                  </button>
                )}

                {session.status === 'resolved' ? (
                  <div className="py-2.5 px-3 bg-green-500/5 border border-green-500/10 rounded-xl text-center text-[11px] text-green-400">
                    This support connection was marked as resolved. Thank you! If you need more help, you can click "Reset" above to start anew.
                  </div>
                ) : (
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!inputText.trim()) return;
                      handleSendMessage(inputText);
                      setInputText('');
                    }} 
                    className="flex items-center space-x-2"
                  >
                    <input
                      type="text"
                      value={inputText}
                      onChange={e => setInputText(e.target.value)}
                      placeholder={
                        session.status === 'active_bot' 
                          ? "Ask AI or type 'support'..." 
                          : "Type message to Support..."
                      }
                      className="flex-grow text-xs px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
                      style={{ focusBorderColor: widgetThemeColor }}
                    />
                    <button
                      type="submit"
                      disabled={!inputText.trim() || isSending}
                      style={{ backgroundColor: inputText.trim() && !isSending ? widgetThemeColor : undefined }}
                      className="p-2.5 bg-white/5 text-white rounded-xl disabled:bg-white/5 disabled:text-gray-600 transition"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
