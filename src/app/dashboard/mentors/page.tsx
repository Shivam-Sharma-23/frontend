"use client";

import { motion } from "framer-motion";
import { 
  Briefcase, 
  MapPin, 
  Star, 
  Users, 
  GraduationCap, 
  Calendar,
  MessageSquare
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

// Mock Data representing backend response
const fetchMentors = async () => {
  // In a real app: return fetch('/api/mentorship').then(res => res.json())
  return [
    {
      id: "1",
      name: "Alice Chen",
      university: "Stanford University",
      bio: "Senior Software Engineer at Google. Passionate about helping students break into tech.",
      expertise: ["React", "System Design", "Interview Prep"],
      industry: "Technology",
      availability: ["Mon 4PM-6PM", "Thu 10AM-12PM"],
      rating: "4.9",
      image: "https://i.pravatar.cc/150?u=4"
    },
    {
      id: "2",
      name: "Dr. James Wright",
      university: "MIT",
      bio: "Machine Learning Researcher. Open to answering questions about academia and research.",
      expertise: ["Python", "TensorFlow", "Research"],
      industry: "Research & Academia",
      availability: ["Wed 1PM-3PM"],
      rating: "5.0",
      image: "https://i.pravatar.cc/150?u=5"
    },
    {
      id: "3",
      name: "Sarah Jenkins, MBA",
      university: "Wharton",
      bio: "Product Manager at Stripe. Helping students navigate PM interviews and career strategy.",
      expertise: ["Product Management", "Finance", "Strategy"],
      industry: "FinTech",
      availability: ["Tue 5PM-7PM", "Fri 9AM-11AM"],
      rating: "4.8",
      image: "https://i.pravatar.cc/150?u=6"
    }
  ];
};

export default function MentorshipPlatform() {
  const { data: mentors, isLoading } = useQuery({ queryKey: ['mentors'], queryFn: fetchMentors });
  const [selectedMentor, setSelectedMentor] = useState<any | null>(null);

  return (
    <div className="max-w-6xl mx-auto pb-10">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Find Your Perfect Mentor</h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Connect with industry professionals and academic experts who can guide your career journey and academic success.
        </p>
      </div>

      {/* Filters */}
      <div className="glass p-4 rounded-2xl mb-8 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-2">
          {['All Industries', 'Technology', 'Healthcare', 'Finance', 'Design'].map(filter => (
            <button key={filter} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === 'All Industries' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}>
              {filter}
            </button>
          ))}
        </div>
        <div className="relative">
          <select className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none pr-8">
            <option>Sort by Rating</option>
            <option>Sort by Availability</option>
            <option>Sort by Relevance</option>
          </select>
        </div>
      </div>

      {/* Mentors Grid */}
      {isLoading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors?.map((mentor: any, idx: number) => (
            <motion.div 
              key={mentor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 transition-all border border-slate-200/50 dark:border-slate-800/50 flex flex-col h-full group"
            >
              <div className="h-24 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 relative">
                <div className="absolute -bottom-10 left-6">
                  <img src={mentor.image} alt={mentor.name} className="w-20 h-20 rounded-2xl border-4 border-white dark:border-slate-950 object-cover shadow-sm group-hover:scale-105 transition-transform" />
                </div>
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{mentor.rating}</span>
                </div>
              </div>

              <div className="pt-14 p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{mentor.name}</h3>
                
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                  <Briefcase className="w-4 h-4" /> <span>{mentor.industry}</span>
                  <span>•</span>
                  <GraduationCap className="w-4 h-4" /> <span className="truncate">{mentor.university}</span>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-1 leading-relaxed">
                  {mentor.bio}
                </p>

                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Expertise</span>
                    <div className="flex flex-wrap gap-1.5">
                      {mentor.expertise.map((skill: string) => (
                        <span key={skill} className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-medium rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 mt-auto border-t border-slate-100 dark:border-slate-800 flex gap-3">
                <button 
                  onClick={() => setSelectedMentor(mentor)}
                  className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium py-2.5 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 text-sm shadow-md"
                >
                  <Calendar className="w-4 h-4" /> Request Session
                </button>
                <button className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Booking Modal (Mock) */}
      {selectedMentor && (
         <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-900 rounded-3xl p-8 w-full max-w-lg shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
               
               <div className="flex items-center gap-4 mb-6">
                 <img src={selectedMentor.image} className="w-16 h-16 rounded-2xl object-cover" alt="" />
                 <div>
                   <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Request Mentorship</h3>
                   <p className="text-slate-500">with {selectedMentor.name}</p>
                 </div>
               </div>

               <div className="space-y-6">
                 <div>
                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Available Slots</label>
                   <div className="grid grid-cols-2 gap-3">
                     {selectedMentor.availability.map((slot: string) => (
                       <button key={slot} className="border border-slate-200 dark:border-slate-700 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-slate-700 dark:text-slate-300 rounded-xl py-3 text-sm font-medium transition-colors text-center">
                         {slot}
                       </button>
                     ))}
                   </div>
                 </div>

                 <div>
                   <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Message to Mentor</label>
                   <textarea 
                     rows={4} 
                     placeholder="Briefly introduce yourself and what you'd like to discuss..."
                     className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-900 dark:text-white"
                   ></textarea>
                 </div>

                 <div className="flex gap-3 pt-4">
                   <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition-colors shadow-md shadow-indigo-500/20">
                     Send Request
                   </button>
                   <button 
                     onClick={() => setSelectedMentor(null)}
                     className="px-6 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium py-3 rounded-xl transition-colors"
                   >
                     Cancel
                   </button>
                 </div>
               </div>
            </motion.div>
         </div>
      )}
    </div>
  );
}
