"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
  const nodeRef = useRef<HTMLParagraphElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && nodeRef.current) {
      const controls = animate(from, to, {
        duration,
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value).toLocaleString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, inView]);

  return <p ref={nodeRef} className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">{from}</p>;
}

const stats = [
  { label: "Students Supported", value: 12500, suffix: "+" },
  { label: "Mentors Available", value: 850, suffix: "+" },
  { label: "Study Resources", value: 45000, suffix: "+" },
  { label: "Counseling Sessions", value: 3200, suffix: "+" },
];

export default function StatsSection() {
  return (
    <section className="py-20 relative overflow-hidden bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex flex-col items-center justify-center p-6 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              <div className="flex items-baseline gap-1 mb-2">
                <Counter from={0} to={stat.value} duration={2.5} />
                <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stat.suffix}</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
