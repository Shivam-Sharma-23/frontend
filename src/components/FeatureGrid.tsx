"use client";

import { motion, Variants } from "framer-motion";
import { BrainCircuit, HeartHandshake, Users, Briefcase, GraduationCap, Glasses } from "lucide-react";

const features = [
  {
    icon: <BrainCircuit className="w-8 h-8 text-blue-500" />,
    title: "AI Academic Assistant",
    description: "24/7 personalized tutoring tailored to your learning pace and academic gaps."
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-pink-500" />,
    title: "Mental Health Support",
    description: "Anonymous counseling and wellness resources mapped to your stress patterns."
  },
  {
    icon: <Users className="w-8 h-8 text-indigo-500" />,
    title: "Peer Study Groups",
    description: "Collaborative interactive spaces matching students with complementary strengths."
  },
  {
    icon: <Briefcase className="w-8 h-8 text-emerald-500" />,
    title: "Career Guidance",
    description: "AI-driven resume building and personalized skill trajectory tracking."
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-amber-500" />,
    title: "Mentorship Program",
    description: "Connect with alumni and industry professionals for actionable career advice."
  },
  {
    icon: <Glasses className="w-8 h-8 text-purple-500" />,
    title: "VR Learning Spaces",
    description: "Immersive 3D environments for experiential learning and focus sessions."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function FeatureGrid() {
  return (
    <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Everything you need to <span className="text-blue-600">succeed</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg"
          >
            A holistic approach to education, combining cutting-edge AI with genuine human connection.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass p-8 rounded-3xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 cursor-pointer group"
            >
              <div className="bg-slate-100 dark:bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
