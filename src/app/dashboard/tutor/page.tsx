"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, 
  Send, 
  Loader2, 
  Sparkles,
  Paperclip,
  BookOpen,
  Mic,
  MoreVertical,
  History
} from "lucide-react";
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

interface Message {
  role: 'user' | 'model' | 'ai';
  content: string;
}

export default function AITutorDashboard() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: "Hello! I'm your AI Academic Tutor. What subject would you like help with today? We can go over your lectures, practice questions, or prepare for an exam." }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => scrollToBottom(), [messages, isTyping]);

  const sendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const token = localStorage.getItem("token") || "";
      const res = await fetch("http://localhost:5000/api/tutor/chat", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({ message: userMsg })
      });

      const data = await res.json();
      if (res.ok) {
        setMessages(prev => [...prev, { role: 'ai', content: data.reply }]);
      } else {
        setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I'm having trouble connecting to the network right now." }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Error reaching the tutor servers." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-120px)] flex flex-col md:flex-row gap-6 pb-6">
      
      {/* Sidebar: Chat History / Tools */}
      <div className="hidden md:flex w-80 flex-col gap-6">
         <div className="glass p-6 rounded-3xl h-full flex flex-col">
            <h2 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-6">
              <History className="w-5 h-5 text-indigo-500" /> Session History
            </h2>

            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
               {[
                 { title: "Calculus III Integrals", date: "Today" },
                 { title: "Intro to Macroeconomics", date: "Yesterday" },
                 { title: "React State Management", date: "Mon" },
               ].map((sess, i) => (
                 <button key={i} className="w-full text-left p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                   <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate">{sess.title}</p>
                   <p className="text-xs text-slate-500 mt-1">{sess.date}</p>
                 </button>
               ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button className="w-full py-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium rounded-xl border border-indigo-100 dark:border-indigo-800/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors flex justify-center items-center gap-2">
                <Sparkles className="w-4 h-4" /> Start New Session
              </button>
            </div>
         </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 glass rounded-3xl flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden relative">
        
        {/* Chat Header */}
        <div className="h-16 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-6 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5">
               <div className="w-full h-full bg-white dark:bg-slate-900 rounded-full flex items-center justify-center">
                 <Bot className="w-5 h-5 text-indigo-500" />
               </div>
             </div>
             <div>
               <h3 className="font-bold text-slate-900 dark:text-white leading-tight">Gemini Tutor</h3>
               <p className="text-xs text-emerald-500 font-medium flex items-center gap-1">
                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Online
               </p>
             </div>
          </div>
          
          <div className="flex gap-2">
            <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <BookOpen className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
           <AnimatePresence>
             {messages.map((msg, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
               >
                 <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                   {/* Avatar */}
                   <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                     {msg.role === 'user' ? (
                       <div className="font-bold text-xs text-slate-600 dark:text-slate-300">You</div>
                     ) : (
                       <Bot className="w-4 h-4 text-indigo-500" />
                     )}
                   </div>

                   {/* Bubbles */}
                   <div className={`p-4 rounded-2xl overflow-x-auto ${
                     msg.role === 'user' 
                       ? 'bg-indigo-600 text-white rounded-tr-sm shadow-md shadow-indigo-500/20' 
                       : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-tl-sm shadow-sm'
                   }`}>
                     {msg.role === 'user' ? (
                       <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                     ) : (
                       <div className="prose prose-sm dark:prose-invert max-w-none">
                         <ReactMarkdown 
                           remarkPlugins={[remarkMath]} 
                           rehypePlugins={[rehypeKatex]}
                         >
                           {msg.content}
                         </ReactMarkdown>
                       </div>
                     )}
                   </div>
                 </div>
               </motion.div>
             ))}
           </AnimatePresence>

           {isTyping && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
               <div className="flex gap-3 max-w-[80%]">
                 <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                   <Bot className="w-4 h-4 text-indigo-500" />
                 </div>
                 <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-tl-sm shadow-sm flex gap-1 items-center">
                   <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 animate-bounce"></span>
                   <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                   <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                 </div>
               </div>
             </motion.div>
           )}
           <div ref={messagesEndRef} />
        </div>

        {/* Input Field */}
        <div className="p-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-t border-slate-100 dark:border-slate-800">
          <form onSubmit={sendMessage} className="flex gap-2 relative max-w-4xl mx-auto">
            <button type="button" className="p-3 text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <button type="button" className="p-3 text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <Mic className="w-5 h-5" />
            </button>
            
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question or upload a syllabus..."
              className="flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm dark:text-white"
            />
            
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-medium transition-colors flex items-center gap-2 shadow-md shadow-indigo-500/20"
            >
              <Send className="w-4 h-4" /> <span className="hidden sm:inline">Send</span>
            </button>
          </form>
          <div className="text-center mt-2">
            <p className="text-[10px] text-slate-400">AI Tutor can make mistakes. Verify important academic facts.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
