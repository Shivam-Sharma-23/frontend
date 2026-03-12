"use client";

import { motion } from "framer-motion";
import { Calendar, Video, MessageCircle, Star } from "lucide-react";
import { useState } from "react";

// Mock Data
const counselors = [
  { id: 1, name: "Dr. Sarah Jenkins", title: "Clinical Psychologist", uni: "Stanford", rating: 4.9, bio: "Specializes in academic anxiety and burnout.", image: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "Dr. Michael Chen", title: "Counselor", uni: "MIT", rating: 4.8, bio: "Focuses on peer relationships and imposter syndrome.", image: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "Dr. Elena Rodriguez", title: "Therapist", uni: "NYU", rating: 5.0, bio: "Holistic wellness routines and stress management.", image: "https://i.pravatar.cc/150?u=3" }
];

export default function CounselorsDirectory() {
  const [selectedCounselor, setSelectedCounselor] = useState<number | null>(null);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Counselor Directory</h1>
        <p className="text-slate-500 mt-2">Connect with certified professionals from top universities.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {counselors.map((c, idx) => (
          <motion.div 
            key={c.id}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }}
            className="glass rounded-3xl p-6 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-pink-200 to-indigo-200 dark:from-pink-900/30 dark:to-indigo-900/30 z-0"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <img src={c.image} alt={c.name} className="w-20 h-20 rounded-2xl border-4 border-white dark:border-slate-900 object-cover shadow-md mt-4" />
                <div className="flex items-center gap-1 mt-6 bg-white/80 dark:bg-slate-800/80 backdrop-blur px-2 py-1 rounded-lg">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-sm font-bold">{c.rating}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{c.name}</h3>
              <p className="text-sm font-medium text-pink-600 dark:text-pink-400 mb-1">{c.title} • {c.uni}</p>
              <p className="text-slate-500 text-sm mb-6 flex-1">{c.bio}</p>

              <div className="flex gap-2 mt-auto">
                <button 
                  onClick={() => setSelectedCounselor(c.id)}
                  className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium py-2.5 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex justify-center items-center gap-2 text-sm"
                >
                  <Calendar className="w-4 h-4" /> Book
                </button>
                <button className="p-2.5 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Booking Modal Mockup */}
      {selectedCounselor && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 className="text-2xl font-bold mb-4 dark:text-white">Schedule Session</h3>
            <p className="text-slate-500 mb-6">Select a date and time for your appointment.</p>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {['Oct 12', 'Oct 13', 'Oct 14'].map(date => (
                <div key={date} className="border border-slate-200 dark:border-slate-700 p-3 rounded-xl text-center hover:border-pink-500 cursor-pointer dark:text-white">
                  {date}
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button className="flex-1 bg-pink-600 text-white font-medium py-3 rounded-xl">Confirm Booking</button>
              <button className="px-6 border border-slate-200 text-slate-600 dark:text-slate-300 py-3 rounded-xl" onClick={() => setSelectedCounselor(null)}>Cancel</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
