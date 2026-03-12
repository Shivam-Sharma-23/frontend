import { Calendar, CheckCircle, Clock, Sparkles, BookOpen, MessageSquare, AlertCircle } from "lucide-react";

export function AcademicProgressWidget() {
  return (
    <div className="glass p-6 rounded-3xl h-full">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-blue-500" />
          Academic Progress
        </h3>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Simulated</span>
      </div>
      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">Advanced Algorithms</span>
            <span className="text-blue-600 font-semibold">75%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="font-medium text-slate-700 dark:text-slate-300">Data Structures</span>
            <span className="text-indigo-600 font-semibold">92%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
            <div className="bg-indigo-500 h-2 rounded-full w-[92%]"></div>
          </div>
        </div>
        
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <h4 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3">Upcoming Deadlines</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 rounded-lg"><Clock className="w-4 h-4" /></div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Algo Assignment 3</p>
                <p className="text-xs text-rose-500 font-medium">Due in 2 days</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-lg"><Calendar className="w-4 h-4" /></div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Midterm Review</p>
                <p className="text-xs text-slate-500">Friday, 10:00 AM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LearningInsightsWidget() {
  return (
    <div className="glass p-6 rounded-3xl h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-500" />
          AI Insights
        </h3>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Simulated</span>
      </div>
      <div className="flex-1 space-y-4">
        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800/50 rounded-2xl">
          <p className="text-sm text-purple-900 dark:text-purple-200 leading-relaxed">
            Based on your recent quiz scores, reviewing <strong className="font-semibold">Dynamic Programming</strong> before the midterm could improve your projected grade by 12%.
          </p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3">Recommended Topics</h4>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1 hover:border-blue-300 cursor-pointer transition-colors"><BookOpen className="w-3 h-3" /> Graph Theory</span>
            <span className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1 hover:border-blue-300 cursor-pointer transition-colors"><BookOpen className="w-3 h-3" /> Big O Notation</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ActivityFeedWidget() {
  const activities = [
    { type: 'forum', user: 'Sarah J.', action: 'replied to your post', topic: 'React Query vs SWR', time: '2h ago' },
    { type: 'mentor', user: 'Dr. Smith', action: 'approved your session', topic: 'Resume Review', time: '5h ago' },
    { type: 'group', user: 'CS Study Group', action: 'added a new resource', topic: 'Final Exam Cheat Sheet', time: '1d ago' },
  ];

  return (
    <div className="glass p-6 rounded-3xl h-full">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-emerald-500" />
          Activity Feed
        </h3>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Simulated</span>
      </div>
      <div className="space-y-5">
        {activities.map((item, idx) => (
          <div key={idx} className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex-shrink-0 flex items-center justify-center text-sm font-bold text-slate-500 border-2 border-white dark:border-slate-900 shadow-sm">{item.user.charAt(0)}</div>
            <div>
              <p className="text-sm text-slate-900 dark:text-white">
                <span className="font-semibold">{item.user}</span> {item.action} in <span className="font-medium text-blue-600 dark:text-blue-400">{item.topic}</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NotificationsWidget() {
  const alerts = [
    { title: "Upcoming Mention Session", desc: "Today at 3:00 PM via Zoom", type: "reminder" },
    { title: "New Assignment Graded", desc: "Data Structures - Quiz 4: 95/100", type: "success" },
    { title: "Late Submission Alert", desc: "Physics Lab Report is overdue", type: "alert" },
  ];

  return (
     <div className="glass p-6 rounded-3xl h-full">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-500" />
          Notifications
        </h3>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Simulated</span>
      </div>
      <div className="space-y-4">
        {alerts.map((alert, idx) => (
          <div key={idx} className={`p-4 rounded-2xl border ${
            alert.type === 'alert' ? 'bg-rose-50 border-rose-100 dark:bg-rose-900/10 dark:border-rose-900/30' : 
            alert.type === 'success' ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/10 dark:border-emerald-900/30' :
            'bg-blue-50 border-blue-100 dark:bg-blue-900/10 dark:border-blue-900/30'
          }`}>
            <h4 className={`text-sm font-bold mb-1 ${
              alert.type === 'alert' ? 'text-rose-700 dark:text-rose-400' : 
              alert.type === 'success' ? 'text-emerald-700 dark:text-emerald-400' :
              'text-blue-700 dark:text-blue-400'
            }`}>{alert.title}</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">{alert.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
