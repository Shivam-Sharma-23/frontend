"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, ArrowLeft, ArrowRight } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass max-w-md w-full p-8 rounded-3xl relative overflow-hidden text-center"
      >
        <div className="mb-6 inline-flex p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600">
          <Mail className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Forgot Password?</h2>
        <p className="text-slate-500 text-sm mb-8">
          No worries, we'll send you reset instructions.
        </p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input type="email" placeholder="Enter your email" required className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2">
            Reset Password <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8">
          <Link href="/login" className="text-slate-500 text-sm hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to log in
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
