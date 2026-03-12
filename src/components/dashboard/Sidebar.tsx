"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Bot, 
  Library, 
  Users, 
  GraduationCap, 
  Briefcase, 
  HeartHandshake, 
  TrendingUp, 
  Settings 
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/tutor", label: "AI Tutor Chat", icon: Bot },
  { href: "/dashboard/career/internships", label: "Internships Board", icon: Briefcase },
  { href: "/dashboard/career/resume-analyzer", label: "Resume Analyzer", icon: Library },
  { href: "/dashboard/vr-learning", label: "VR Environments", icon: Users },
  { href: "/dashboard/wellness", label: "Mental Health Support", icon: HeartHandshake },
  { href: "/dashboard/mentors", label: "Mentorship", icon: GraduationCap },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 flex flex-col pt-6 z-20">
      <div className="px-6 mb-8">
        <Link href="/">
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            SmartEdu
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto pb-6">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive 
                  ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-blue-600 dark:text-blue-400" : "")} />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <img src="https://i.pravatar.cc/150?u=a042581f4e" alt="Student" className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-700" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Alex Johnson</p>
            <p className="text-xs text-slate-500 truncate">Computer Science</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
