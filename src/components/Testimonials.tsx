"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Jenkins",
    university: "Stanford University",
    review: "The AI academic assistant identified exact gaps in my calculus knowledge. Within weeks, I went from a C to an A. The layout is incredibly soothing too.",
    photo: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
  },
  {
    name: "David Chen",
    university: "MIT",
    review: "Balancing engineering and life was tough. The anonymous counseling feature literally saved me during midterms. A truly holistic platform.",
    photo: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  },
  {
    name: "Elena Rodriguez",
    university: "NYU",
    review: "Through the mentorship program, I connected with an amazing product manager who helped me land my dream internship. Highly recommend!",
    photo: "https://i.pravatar.cc/150?u=a04258114e29026702d"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Loved by <span className="text-indigo-600">Students</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="glass p-8 rounded-3xl relative"
            >
              <div className="text-blue-500 opacity-20 text-6xl absolute top-4 right-6 font-serif">"</div>
              <p className="text-slate-700 dark:text-slate-300 mb-8 relative z-10 text-lg italic">
                "{test.review}"
              </p>
              <div className="flex items-center gap-4">
                <img src={test.photo} alt={test.name} className="w-14 h-14 rounded-full border-2 border-indigo-100 dark:border-indigo-900" />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{test.name}</h4>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">{test.university}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
