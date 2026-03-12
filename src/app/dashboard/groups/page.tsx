"use client";

import { motion } from "framer-motion";
import { 
  MessageSquare, 
  ThumbsUp, 
  TrendingUp, 
  Clock, 
  Flame, 
  Plus,
  Users,
  Search
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

// Mock Data
const posts = [
  {
    id: 1,
    author: "Alex Johnson",
    university: "Computer Science",
    title: "How are you guys preparing for the Advanced Algorithms midterm?",
    content: "I've been using the AI tutor for dynamic programming, but graph theory is still kicking my ass. Any good resources or study groups looking for one more?",
    tags: ["Algorithms", "Midterm", "StudyGroup"],
    upvotes: 142,
    comments: 34,
    time: "2 hours ago",
    trending: true
  },
  {
    id: 2,
    author: "Sarah Smith",
    university: "Pre-Med",
    title: "Balancing Lab hours with sleep? Help!",
    content: "Between OrgChem labs and trying to get 8 hours of sleep, I'm burning out. Does anyone have a scheduling framework that actually works?",
    tags: ["Wellness", "TimeManagement"],
    upvotes: 89,
    comments: 56,
    time: "5 hours ago",
    trending: false
  },
  {
    id: 3,
    author: "Dr. Elena Rodriguez",
    university: "Counselor",
    title: "New Meditation Sessions Available Next Week",
    content: "Just a heads up for everyone feeling midterm pressure: we've opened up 5 new guided VR meditation sessions in the wellness portal.",
    tags: ["Official", "MentalHealth"],
    upvotes: 256,
    comments: 12,
    time: "1 day ago",
    trending: true
  }
];

export default function CommunityFeed() {
  const [activeTab, setActiveTab] = useState('trending');

  return (
    <div className="max-w-5xl mx-auto pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-500" /> Student Community
          </h1>
          <p className="text-slate-500 mt-2">Connect, share resources, and learn from peers across universities.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-lg shadow-indigo-500/30 flex items-center gap-2 flex-shrink-0">
          <Plus className="w-5 h-5" /> Create Post
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Controls */}
          <div className="glass p-2 rounded-2xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-1">
              <button 
                onClick={() => setActiveTab('trending')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'trending' ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
              >
                <Flame className="w-4 h-4" /> Trending
              </button>
              <button 
                onClick={() => setActiveTab('new')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'new' ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
              >
                <Clock className="w-4 h-4" /> New
              </button>
              <button 
                onClick={() => setActiveTab('discussed')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'discussed' ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
              >
                <TrendingUp className="w-4 h-4" /> Most Discussed
              </button>
            </div>
            
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search forum..." 
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          {/* Posts list */}
          <div className="space-y-4">
            {posts.map((post, idx) => (
              <motion.div 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-3xl hover:border-indigo-200 dark:hover:border-indigo-800/50 transition-colors cursor-pointer group"
              >
                <div className="flex gap-4">
                  {/* Upvote Column */}
                  <div className="flex flex-col items-center gap-1 min-w-[3rem]">
                    <button className="p-1.5 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors">
                      <ThumbsUp className="w-5 h-5" />
                    </button>
                    <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">{post.upvotes}</span>
                  </div>

                  {/* Content Column */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-medium text-slate-900 dark:text-white">{post.author}</span>
                      <span>•</span>
                      <span>{post.university}</span>
                      <span>•</span>
                      <span>{post.time}</span>
                      {post.trending && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-orange-500 font-medium">
                            <Flame className="w-3 h-3" /> Trending
                          </span>
                        </>
                      )}
                    </div>
                    
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {post.title}
                    </h2>
                    
                    <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed">
                      {post.content}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                          <span key={tag} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-medium rounded-lg">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-4 text-slate-500 text-sm font-medium border-t border-slate-100 dark:border-slate-800 pt-3 md:pt-0 md:border-0 w-full md:w-auto">
                        <div className="flex items-center gap-1.5 hover:text-indigo-500 transition-colors">
                          <MessageSquare className="w-4 h-4" /> {post.comments} Comments
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Popular Topics</h3>
            <div className="flex flex-wrap gap-2">
              {['ComputerScience', 'MentalHealth', 'Internships', 'Finals', 'StudyHacks', 'FreshmanAdvice'].map(topic => (
                <Link key={topic} href="#" className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm font-medium rounded-xl transition-colors">
                  #{topic}
                </Link>
              ))}
            </div>
          </div>

          <div className="glass p-6 rounded-3xl">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Top Study Groups</h3>
            <div className="space-y-4">
               {[
                 { name: 'LeetCode Daily', members: 1.2, color: 'emerald' },
                 { name: 'MCAT Warriors', members: 0.8, color: 'pink' },
                 { name: 'Philosophy 101', members: 0.3, color: 'amber' }
               ].map(group => (
                 <div key={group.name} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-${group.color}-100 dark:bg-${group.color}-900/30 text-${group.color}-600 flex items-center justify-center font-bold`}>
                        {group.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">{group.name}</p>
                        <p className="text-xs text-slate-500">{group.members}k members</p>
                      </div>
                    </div>
                 </div>
               ))}
            </div>
            <button className="w-full mt-6 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              Explore All Groups
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
