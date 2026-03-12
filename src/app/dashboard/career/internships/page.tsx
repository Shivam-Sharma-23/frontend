"use client";

import { motion } from "framer-motion";
import { 
  Briefcase, 
  MapPin, 
  Building2, 
  Search, 
  Filter, 
  ExternalLink,
  Clock,
  Laptop
} from "lucide-react";
import { useState } from "react";

// Mock Data
const internships = [
  {
    id: 1,
    title: "Software Engineering Intern",
    company: "Google",
    location: "Mountain View, CA",
    type: "Hybrid",
    description: "Join our Core Systems team to build scalable infrastructure using C++ and Go. You will be paired with a senior mentor.",
    requirements: ["C++", "Data Structures", "Algorithms", "Pursuing BS/MS in CS"],
    posted: "2 days ago",
    match: 92
  },
  {
    id: 2,
    title: "Product Design Intern",
    company: "Airbnb",
    location: "Remote",
    type: "Remote",
    description: "Help shape the future of travel. Work closely with researchers and PMs to design intuitive user experiences.",
    requirements: ["Figma", "Prototyping", "UX Research", "Portfolio Required"],
    posted: "5 hours ago",
    match: 78
  },
  {
    id: 3,
    title: "Data Science Intern",
    company: "Stripe",
    location: "New York, NY",
    type: "On-site",
    description: "Analyze vast amounts of payment data to improve our fraud detection models using machine learning.",
    requirements: ["Python", "SQL", "Machine Learning", "Statistics"],
    posted: "1 week ago",
    match: 85
  }
];

export default function InternshipsPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="max-w-6xl mx-auto pb-10">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-emerald-500" /> Opportunities Board
          </h1>
          <p className="text-slate-500 mt-2 max-w-xl">
            Discover internships curated for your skill profile. Matches are calculated based on your resume and completed coursework.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search roles, companies..." 
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow dark:text-white"
            />
          </div>
          <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-500 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Filters */}
        <div className="hidden lg:block space-y-6">
          <div className="glass p-5 rounded-2xl">
             <h3 className="font-bold text-slate-900 dark:text-white mb-4">Job Type</h3>
             <div className="space-y-3">
               {['All', 'Full-time', 'Internship', 'Co-op', 'Contract'].map((type, idx) => (
                 <label key={type} className="flex items-center gap-3 cursor-pointer group">
                   <input type="checkbox" defaultChecked={idx === 1} className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 dark:border-slate-700 bg-transparent" />
                   <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{type}</span>
                 </label>
               ))}
             </div>
          </div>

          <div className="glass p-5 rounded-2xl">
             <h3 className="font-bold text-slate-900 dark:text-white mb-4">Work Style</h3>
             <div className="space-y-3">
               {['Remote', 'Hybrid', 'On-site'].map(type => (
                 <label key={type} className="flex items-center gap-3 cursor-pointer group">
                   <input type="checkbox" className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 dark:border-slate-700 bg-transparent" />
                   <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{type}</span>
                 </label>
               ))}
             </div>
          </div>
        </div>

        {/* Listings */}
        <div className="lg:col-span-3 space-y-4">
          {internships.map((job, idx) => (
            <motion.div 
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-3xl hover:border-emerald-200 dark:hover:border-emerald-800/50 hover:shadow-xl hover:shadow-emerald-500/5 transition-all group"
            >
              <div className="flex flex-col md:flex-row gap-6">
                
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {job.title}
                    </h2>
                    
                    <div className="flex flex-col items-end">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-bold text-sm border border-emerald-100 dark:border-emerald-800/50">
                        {job.match}%
                      </span>
                      <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">Match</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-slate-500 mb-4">
                    <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                      <Building2 className="w-4 h-4 text-slate-400" /> {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-slate-400" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      {job.type === 'Remote' ? <Laptop className="w-4 h-4 text-slate-400" /> : <Building2 className="w-4 h-4 text-slate-400"/>}
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-slate-400" /> {job.posted}
                    </span>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-5 leading-relaxed">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {job.requirements.map(req => (
                      <span key={req} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-lg">
                        {req}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-3 relative z-10">
                     <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors shadow-md">
                       Apply Now
                     </button>
                     <button className="px-6 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2">
                       View Details <ExternalLink className="w-4 h-4" />
                     </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
