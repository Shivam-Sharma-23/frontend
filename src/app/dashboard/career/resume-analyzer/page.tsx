"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  FileText, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Loader2
} from "lucide-react";

interface AnalysisResult {
  summary: string;
  improvements: string[];
  recommendedSkills: string[];
}

export default function ResumeAnalyzer() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [resumeText, setResumeText] = useState("");

  const analyzeResume = async () => {
    if (!resumeText.trim()) return;
    
    setIsAnalyzing(true);
    try {
      // In production, upload file to S3, parse to text, then send to API
      const res = await fetch("http://localhost:5000/api/career/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText })
      });
      
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-10">
      <div className="mb-10">
         <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
           <Sparkles className="w-8 h-8 text-amber-500" /> AI Resume Analyzer
         </h1>
         <p className="text-slate-500 mt-2 max-w-2xl">
           Paste your resume text below. Our Gemini 2.5 AI will analyze your experience, suggest improvements, and recommend technical skills to learn next.
         </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Input Pane */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="glass p-1 rounded-3xl h-[600px] flex flex-col border border-slate-200 dark:border-slate-800">
             <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white/50 dark:bg-slate-900/50 rounded-t-3xl">
               <h3 className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                 <FileText className="w-5 h-5" /> Plain Text Input
               </h3>
               <button className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                 Upload PDF instead
               </button>
             </div>
             
             <textarea 
               value={resumeText}
               onChange={(e) => setResumeText(e.target.value)}
               placeholder="Paste your compiled resume text here to analyze..."
               className="flex-1 w-full bg-transparent p-6 outline-none resize-none text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-mono"
             ></textarea>

             <div className="p-4 bg-white/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 rounded-b-3xl">
                <button 
                  onClick={analyzeResume}
                  disabled={isAnalyzing || !resumeText.trim()}
                  className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors disabled:opacity-50 shadow-lg"
                >
                  {isAnalyzing ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing via Gemini...</>
                  ) : (
                    <><Sparkles className="w-5 h-5" /> Generate Insights</>
                  )}
                </button>
             </div>
          </div>
        </motion.div>

        {/* Results Pane */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          {result ? (
            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass p-6 rounded-3xl border border-amber-200/50 dark:border-amber-900/30">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Executive Summary</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {result.summary}
                </p>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-3xl border border-rose-200/50 dark:border-rose-900/30">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                   <AlertTriangle className="w-5 h-5 text-rose-500" /> Actionable Improvements
                </h3>
                <ul className="space-y-4">
                  {result.improvements.map((imp, idx) => (
                    <li key={idx} className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{idx + 1}</div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{imp}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-3xl border border-emerald-200/50 dark:border-emerald-900/30">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                   <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Recommended Skills to Add
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.recommendedSkills.map(skill => (
                    <span key={skill} className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium rounded-xl border border-emerald-100 dark:border-emerald-800/50">
                      {skill}
                    </span>
                  ))}
                </div>
                <button className="mt-5 w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                  Find Courses for these Skills <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          ) : (
            <div className="h-[600px] glass rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center p-10 text-center">
               <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6">
                 <UploadCloud className="w-10 h-10 text-slate-400" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Awaiting Resume</h3>
               <p className="text-slate-500 text-sm max-w-xs">
                 Paste your text or upload a PDF on the left. Our AI will analyze it in seconds.
               </p>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
