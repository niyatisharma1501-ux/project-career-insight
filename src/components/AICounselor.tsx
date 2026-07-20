import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  Sparkles, 
  Trash2, 
  Bot, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Download
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

interface AICounselorProps {
  userName: string;
  userBoard: string;
  userGrade: string;
  currency: 'INR' | 'USD';
}

export default function AICounselor({ userName, userBoard, userGrade, currency }: AICounselorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Hello **${userName}**! 👋 I am **Insight Counselor**, your dedicated AI Academic and Career advisor. 

Since you are in **Class ${userGrade} (${userBoard})**, this is the perfect time to map out your 11th and 12th grade plans.

**Here's how I can assist you today:**
* **Evaluate Streams**: PCM, PCB, Commerce, Humanities, or Vocational.
* **Map Entrance Exams**: JEE, NEET, CLAT, CUET, SATs, and more.
* **Explore High-Paying Careers**: Analyze work-life balance, salaries, and study lengths.
* **Personalized Timeline**: Chart a high school preparation timeline.

What question can I help you answer first?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Quick start options
  const quickStarts = [
    { label: "Should I choose PCM or PCB?", text: "I'm trying to decide between Science PCM (Maths) and PCB (Biology). Can you compare the study paths, exam difficulty, and career scopes?" },
    { label: "Is Commerce or Humanities better?", text: "What are the core differences between Commerce and Humanities in terms of academic rigor and modern high-paying careers?" },
    { label: "High-paying digital trades", text: "What are the most promising vocational and digital skill careers I can enter straight after high school?" },
    { label: "Syllabus for JEE & NEET", text: "Can you give me a realistic overview of the JEE or NEET preparation mindset, study plan, and typical cutoffs?" },
  ];

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    setError(null);
    const userMsgId = `user-${Date.now()}`;
    const userMsg: Message = {
      id: userMsgId,
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Package conversation history (up to last 10 messages) to keep context
      const chatHistory = messages
        .filter(m => m.id !== 'welcome') // Skip welcome to avoid cluttering history
        .slice(-10)
        .map(m => ({
          role: m.role,
          text: m.text
        }));

      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
          profile: {
            name: userName,
            grade: userGrade,
            board: userBoard,
            currency: currency
          }
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to communicate with AI Counselor');
      }

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.text || 'I apologize, but I could not formulate a response at this time.',
        timestamp: new Date()
      }]);

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Connection lost. Please make sure the backend server is running and configured correctly.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear your counseling history?")) {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          text: `Reset completed! Hello again **${userName}**. How can I help you make your academic and stream decisions today?`,
          timestamp: new Date()
        }
      ]);
      setError(null);
    }
  };

  const handleExport = () => {
    const textContent = messages.map(m => {
      const roleStr = m.role === 'user' ? 'STUDENT' : 'AI COUNSELOR';
      const timeStr = m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `[${timeStr}] ${roleStr}:\n${m.text}\n\n========================================\n`;
    }).join('\n');

    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${userName.replace(/\s+/g, '_')}_Career_Counseling_Summary.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Safe client-side markdown visual renderer
  const renderFormattedMarkdown = (text: string) => {
    const parseBoldText = (chunk: string) => {
      const parts = chunk.split(/(\*\*.*?\*\*)/g);
      return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index} className="font-extrabold text-slate-900">{part.slice(2, -2)}</strong>;
        }
        return part;
      });
    };

    return text.split('\n').map((line, index) => {
      const trimmed = line.trim();
      
      // Bullets starting with * or -
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        const content = line.replace(/^\s*[\*\-]\s+/, '');
        return (
          <li key={index} className="ml-5 list-disc pl-1 text-slate-700 text-xs sm:text-sm my-1 leading-relaxed">
            {parseBoldText(content)}
          </li>
        );
      }

      // Numbered items (e.g. 1. 2.)
      if (/^\d+\.\s/.test(trimmed)) {
        const content = trimmed.replace(/^\d+\.\s+/, '');
        const num = trimmed.match(/^\d+/)?.[0] || "1";
        return (
          <li key={index} style={{ listStyleType: 'decimal' }} className="ml-5 pl-1 text-slate-700 text-xs sm:text-sm my-1 leading-relaxed">
            {parseBoldText(content)}
          </li>
        );
      }

      // Heading 3
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={index} className="text-sm sm:text-base font-black text-slate-900 mt-4 mb-2 tracking-tight flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            {parseBoldText(trimmed.substring(4))}
          </h4>
        );
      }

      // Heading 2
      if (trimmed.startsWith('## ')) {
        return (
          <h3 key={index} className="text-base sm:text-lg font-black text-indigo-700 mt-5 mb-2.5 tracking-tight border-b border-slate-100 pb-1">
            {parseBoldText(trimmed.substring(3))}
          </h3>
        );
      }

      // Double-spaced padding line
      if (!trimmed) {
        return <div key={index} className="h-2" />;
      }

      // Standard paragraphs
      return (
        <p key={index} className="text-slate-700 text-xs sm:text-sm my-1.5 leading-relaxed">
          {parseBoldText(line)}
        </p>
      );
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-16rem)] min-h-[500px]" id="ai-counselor-container">
      {/* Sidebar: Counseling Focus & Tips */}
      <div className="w-full lg:w-80 flex flex-col gap-4 shrink-0">
        {/* Active Profile Context Card */}
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 border border-indigo-100 rounded-2xl p-5 shadow-2xs">
          <h3 className="text-xs font-black text-indigo-800 uppercase tracking-widest flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
            Active Student Profile
          </h3>
          <div className="mt-4 space-y-3">
            <div className="flex justify-between border-b border-indigo-200/40 pb-2">
              <span className="text-[10px] font-bold text-indigo-900/60 uppercase">Student Name</span>
              <span className="text-xs font-black text-indigo-950">{userName}</span>
            </div>
            <div className="flex justify-between border-b border-indigo-200/40 pb-2">
              <span className="text-[10px] font-bold text-indigo-900/60 uppercase">Current Level</span>
              <span className="text-xs font-black text-indigo-950">Class {userGrade}</span>
            </div>
            <div className="flex justify-between border-b border-indigo-200/40 pb-2">
              <span className="text-[10px] font-bold text-indigo-900/60 uppercase">Affiliated Board</span>
              <span className="text-xs font-black text-indigo-950">{userBoard}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[10px] font-bold text-indigo-900/60 uppercase">Valuation Mode</span>
              <span className="text-xs font-black text-indigo-950">{currency} Pricing</span>
            </div>
          </div>
          <p className="text-[10px] text-indigo-700/80 mt-4 leading-normal font-medium bg-white/60 p-2.5 rounded-xl border border-indigo-100">
            💡 The counselor dynamically personalizes all responses based on these profile details! To modify them, click the <strong>My Profile</strong> tab in the header.
          </p>
        </div>

        {/* Quick Help Hints */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex-1 hidden lg:block overflow-y-auto">
          <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-3">Counseling Tips</h4>
          <ul className="space-y-3.5">
            <li className="flex gap-2 text-2xs text-slate-500 leading-normal">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Ask about specific subjects like Computer Science, Biotechnology, or Economics to check alignment.</span>
            </li>
            <li className="flex gap-2 text-2xs text-slate-500 leading-normal">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Inquire about average fees, entrance cutoffs, and salary differences across professions.</span>
            </li>
            <li className="flex gap-2 text-2xs text-slate-500 leading-normal">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Unsure? Tell the counselor what books or hobbies you love, and ask what streams fit you best!</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Main Chat Panel */}
      <div className="flex-1 bg-white border border-slate-200 rounded-3xl shadow-sm flex flex-col overflow-hidden relative">
        {/* Chat Header */}
        <div className="bg-white border-b border-slate-200/80 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xs">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-1.5">
                Insight AI Counselor
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </h2>
              <p className="text-3xs text-slate-400 font-medium">Real-time academic guidance powered by Gemini 3.5</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              disabled={messages.length <= 1}
              title="Download chat summary"
              className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Download className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={handleClear}
              disabled={messages.length <= 1}
              title="Reset Conversation"
              className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Trash2 className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Message Thread Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-50/40">
          {/* Quick-starts prompt helper if no conversation has taken place */}
          {messages.length === 1 && !loading && (
            <div className="space-y-3 mb-6">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Suggested Counselor Queries</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {quickStarts.map((qs, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(qs.text)}
                    className="p-4 rounded-xl border border-slate-200/80 bg-white hover:border-indigo-400 hover:bg-indigo-50/20 text-left transition-all text-xs font-semibold text-slate-700 leading-normal hover:text-indigo-950 shadow-3xs cursor-pointer"
                  >
                    {qs.label}
                    <span className="text-indigo-600 ml-1.5 inline-block group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Active Messages */}
          {messages.map((message) => {
            const isUser = message.role === 'user';
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className={`flex gap-3.5 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar Icon */}
                <div className={`h-8.5 w-8.5 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 hover:scale-105 ${
                  isUser 
                    ? 'bg-indigo-50 text-indigo-600 border border-indigo-100/80' 
                    : 'bg-gradient-to-br from-indigo-500 to-indigo-700 text-white border border-indigo-400/30'
                }`}>
                  {isUser ? (
                    <span className="text-xs font-black">Me</span>
                  ) : (
                    <Sparkles className="h-4.5 w-4.5" />
                  )}
                </div>

                {/* Message Bubble */}
                <div className="space-y-1">
                  <div className={`rounded-2xl px-4 py-3 border shadow-2xs leading-relaxed ${
                    isUser 
                      ? 'bg-slate-950 border-slate-800 text-white' 
                      : 'bg-white/95 backdrop-blur-md border-slate-200/70 text-slate-900 font-medium'
                  }`}>
                    {isUser ? (
                      <p className="text-xs sm:text-sm whitespace-pre-wrap">{message.text}</p>
                    ) : (
                      <div className="prose prose-slate max-w-none text-xs sm:text-sm">
                        {renderFormattedMarkdown(message.text)}
                      </div>
                    )}
                  </div>
                  
                  {/* Message Timestamp */}
                  <div className={`flex items-center gap-1 text-[9px] text-slate-400 font-semibold ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <Clock className="h-2.5 w-2.5 text-slate-300" />
                    <span>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Loading Typing Indicator */}
          {loading && (
            <div className="flex gap-3.5 max-w-[80%] mr-auto">
              <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-indigo-600 text-white shrink-0 shadow-3xs">
                <Sparkles className="h-4 w-4 animate-spin-slow" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-3xs">
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          {/* Error Message Bubble */}
          {error && (
            <div className="flex items-center gap-2.5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold mx-auto max-w-xl shadow-3xs">
              <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
              <div className="flex-1">
                <p>{error}</p>
              </div>
              <button 
                onClick={() => handleSend(messages[messages.length - 1].text)}
                className="px-2.5 py-1 bg-white hover:bg-rose-100/50 border border-rose-200 text-rose-700 rounded-lg text-3xs font-bold transition-all cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form Bar */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="border-t border-slate-200 p-4 bg-white flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder={`Ask Insight Counselor anything... e.g. "What stream is required to study architecture?"`}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-slate-50/50 hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-slate-800"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>Send</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
