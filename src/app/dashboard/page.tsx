"use client";

import { motion } from "framer-motion";
import { WeeklyStudyChart, LearningProgressChart } from "@/components/dashboard/Charts";
import { AcademicProgressWidget, LearningInsightsWidget, ActivityFeedWidget, NotificationsWidget } from "@/components/dashboard/Widgets";

export default function DashboardPage() {
  return (
    <div className="pb-10">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back, Student! 👋</h1>
          <p className="text-slate-500 mt-2">Here's what's happening with your learning journey today.</p>
        </div>
        <div className="px-3 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-xs font-bold rounded-full uppercase tracking-wider mb-2">
          Demo Profile
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <AcademicProgressWidget />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
              <LearningInsightsWidget />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
            className="glass rounded-3xl p-6"
          >
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Weekly Study Hours</h3>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Simulated</span>
            </div>
            <WeeklyStudyChart />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}
            className="glass rounded-3xl p-6"
          >
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Learning Progress</h3>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Simulated</span>
            </div>
            <LearningProgressChart />
          </motion.div>

        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.4 }}>
            <NotificationsWidget />
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.5 }}>
            <ActivityFeedWidget />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
