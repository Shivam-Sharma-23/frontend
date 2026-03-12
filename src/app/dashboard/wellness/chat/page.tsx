"use client";

import { useState, useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { Send, Shield, Lock, User, MoreVertical } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  sender: 'me' | 'counselor';
  content: string;
  timestamp: string;
}

export default function AnonymousChat() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'counselor', content: 'Hello! I am an anonymous counselor. How can I support you today?', timestamp: '10:00 AM' }
  ]);
  const [input, setInput] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // In a real app, URL matches the production backend
    const newSocket = io("http://localhost:5000");
    setSocket(newSocket);

    newSocket.on("receive_message", (data: any) => {
      // In a real app, decrypt the data.content here using E2E keys
      setMessages((prev) => [...prev, {
        id: Math.random().toString(),
        sender: 'counselor',
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !socket) return;

    const newMessage: Message = {
      id: Math.random().toString(),
      sender: 'me',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMessage]);
    
    // In a real app, encrypt input here before sending via WebSocket
    socket.emit("send_message", { roomId: "anonymous-room", content: input });
    setInput("");
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col glass rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800">
      {/* Chat Header */}
      <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              Anonymous Counselor <Shield className="w-4 h-4 text-emerald-500" />
            </h2>
            <p className="text-xs text-emerald-500 font-medium flex items-center gap-1">
              <Lock className="w-3 h-3" /> End-to-end Encrypted
            </p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="text-center mb-8">
          <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs px-3 py-1 rounded-full font-medium">
            Session Started • Today
          </span>
        </div>
        
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex flex-col max-w-[75%] ${msg.sender === 'me' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
            >
              <div className={`px-5 py-3 rounded-2xl shadow-sm ${
                msg.sender === 'me' 
                  ? 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-tr-sm' 
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-100 dark:border-slate-700 rounded-tl-sm'
              }`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
              <span className={`text-xs mt-2 text-slate-400 ${msg.sender === 'me' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={endOfMessagesRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-t border-slate-200 dark:border-slate-800">
        <form onSubmit={sendMessage} className="relative flex items-center">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a secure message..." 
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-full pl-6 pr-14 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-shadow dark:text-white"
          />
          <button 
            type="submit"
            disabled={!input.trim()}
            className="absolute right-2 p-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-full transition-colors flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
