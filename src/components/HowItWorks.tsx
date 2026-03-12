"use client";

import { motion } from "framer-motion";
import { UserPlus, Sparkles, TrendingUp } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Sign up & Build Profile",
    desc: "Create your account securely and tell us about your goals, learning style, and challenges.",
    icon: <UserPlus className="w-6 h-6 text-white" />,
    color: "from-blue-500 to-indigo-500"
  },
  {
    num: "02",
    title: "Connect & Learn",
    desc: "Instantly access AI tutors, book counseling sessions, or join peer study groups matched to your profile.",
    icon: <Sparkles className="w-6 h-6 text-white" />,
    color: "from-indigo-500 to-purple-500"
  },
  {
    num: "03",
    title: "Track Progress & Grow",
    desc: "Monitor your academic and wellness milestones in real-time through intuitive dashboards.",
    icon: <TrendingUp className="w-6 h-6 text-white" />,
    color: "from-purple-500 to-pink-500"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4"
          >
            How it <span className="text-blue-600">Works</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Three simple steps to transform your educational journey.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line (hidden on mobile) */}
          <div className="hidden md:block absolute top-[4rem] left-[10%] w-[80%] h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 dark:from-blue-900 dark:via-purple-900 dark:to-pink-900 z-0" />

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} shadow-lg shadow-blue-500/20 flex items-center justify-center mb-6 border-4 border-white dark:border-slate-800 group-hover:scale-110 transition-transform duration-300`}>
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                <span className="text-blue-500/50 mr-2 text-xl">{step.num}.</span>
                {step.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
