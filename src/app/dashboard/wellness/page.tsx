"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, MessageSquare, Video, ShieldCheck, HeartPulse } from "lucide-react";

export default function WellnessDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <HeartPulse className="w-8 h-8 text-pink-500" /> Mental Health Support
        </h1>
        <p className="text-slate-500 mt-2 max-w-2xl">
          Your well-being is our priority. Access professional counseling, join anonymous chat sessions, or explore our curated wellness resources.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Link href="/dashboard/wellness/counselors" className="block h-full">
            <div className="glass p-6 rounded-3xl h-full border border-pink-100 dark:border-pink-900/30 hover:shadow-xl hover:shadow-pink-500/10 transition-all group">
              <div className="w-14 h-14 bg-pink-50 dark:bg-pink-900/30 text-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Book a Session</h3>
              <p className="text-slate-500 text-sm">Schedule a 1-on-1 private video or chat session with a certified counselor.</p>
            </div>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
          <Link href="/dashboard/wellness/chat" className="block h-full">
            <div className="glass p-6 rounded-3xl h-full border border-indigo-100 dark:border-indigo-900/30 hover:shadow-xl hover:shadow-indigo-500/10 transition-all group">
              <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Anonymous Chat</h3>
              <p className="text-slate-500 text-sm">Join an end-to-end encrypted chat room. Your identity remains completely private.</p>
            </div>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
          <div className="glass p-6 rounded-3xl h-full border border-emerald-100 dark:border-emerald-900/30 hover:shadow-xl hover:shadow-emerald-500/10 transition-all cursor-pointer group">
            <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Emotion AI Check-in</h3>
            <div className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-blue-100 text-blue-700 mb-2">Beta</div>
            <p className="text-slate-500 text-sm">Use your webcam for real-time emotional analysis and personalized wellness exercises.</p>
          </div>
        </motion.div>
      </div>

      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Upcoming Sessions</h2>
      <div className="glass p-6 rounded-3xl flex items-center justify-center min-h-[200px] border border-slate-100 dark:border-slate-800">
        <p className="text-slate-500 text-sm flex items-center gap-2">
          <Calendar className="w-4 h-4" /> You have no upcoming sessions booked.
        </p>
      </div>
    </div>
  );
}
