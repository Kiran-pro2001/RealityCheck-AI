import { useState } from "react";
import { 
  Plus, 
  Calendar, 
  TrendingUp, 
  Bookmark, 
  Trash2, 
  CheckSquare, 
  Square, 
  Compass, 
  Sparkles,
  Award,
  Clock,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { SavedReport } from "../types";

interface DashboardViewProps {
  savedReports: SavedReport[];
  onSelectReport: (report: SavedReport) => void;
  onDeleteReport: (id: string) => void;
  onStartNewCheckout: () => void;
}

export default function DashboardView({ savedReports, onSelectReport, onDeleteReport, onStartNewCheckout }: DashboardViewProps) {
  // Let the user track their mock interactive daily micro-tasks right in the dashboard for high accountability
  const [tasks, setTasks] = useState([
    { id: "1", text: "Do a 4-hour uninterrupted Study Block today (Focus Level training)", done: false },
    { id: "2", text: "Refuse to check social media loop before 2 PM (Overconsumption resistance)", done: true },
    { id: "3", text: "Write 1 page or solve 2 coding problems (Consistency training)", done: false },
    { id: "4", text: "Benchmark financial survival cushion requirements (Urgency alignment)", done: false }
  ]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const getDayStreak = () => {
    return tasks.filter(t => t.done).length * 15; // Simulated streak index
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div>
            <h1 className="font-display font-bold text-xl sm:text-2.5xl text-slate-950 tracking-tight">Your Reality Workspace</h1>
            <p className="text-xs text-slate-500 mt-1">Review past diagnostics, track commitment milestones, and manage decision intelligence.</p>
          </div>
          <button
            id="dashboard_new_check_btn"
            onClick={onStartNewCheckout}
            className="px-4 py-2 bg-black hover:bg-slate-800 text-white font-medium text-xs rounded-lg shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" /> New Reality Check
          </button>
        </div>

        {/* Outer Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main workspace section: Saved Reports */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5 pl-1">
              <Bookmark className="h-3.5 w-3.5 text-slate-400" /> Saved Reality Audits ({savedReports.length})
            </h2>

            {savedReports.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                <Compass className="h-10 w-10 text-slate-400 mx-auto" />
                <div>
                  <h3 className="font-display font-semibold text-sm text-slate-900">No reports generated yet</h3>
                  <p className="text-xs text-slate-500 mt-1">Complete your 12-minute deep intake assessment to populate your workspace dashboard.</p>
                </div>
                <button
                  onClick={onStartNewCheckout}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  Start Assessment <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {savedReports.map((saved) => (
                  <div 
                    key={saved.id}
                    className="bg-white rounded-xl border border-slate-200 duration-150 hover:border-slate-350 shadow-2xs p-5 flex items-center justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-semibold text-sm text-slate-950">{saved.answers.name}'s Reality Diagnostic</h3>
                        <span className="text-[10px] uppercase font-mono font-bold bg-indigo-50 border border-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded">
                          Index: {saved.report.realityScores.overallRealityScore}%
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-3 text-[10px] text-slate-400 font-mono">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {new Date(saved.timestamp).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="text-slate-500">Focus Clarity: {saved.report.realityScores.focusClarity}/10</span>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-1 italic pr-4">
                        "{saved.report.customSummaryBrief}"
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        onClick={() => onSelectReport(saved)}
                        className="px-3 py-1.5 rounded border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer transition-colors flex items-center gap-1"
                      >
                        Open <ChevronRight className="h-3 w-3" />
                      </button>
                      
                      <button
                        onClick={() => onDeleteReport(saved.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 rounded hover:bg-red-50 duration-150 cursor-pointer"
                        title="Delete this report"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right sidebar: Interactive Accountability checklists */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-1.5 pl-1">
              <Award className="h-3.5 w-3.5 text-slate-400" /> Active Accountability Tracker
            </h2>

            {/* Micro Goals checklist card */}
            <div className="bg-slate-950 text-white rounded-2xl p-5 border border-slate-800 space-y-4 shadow-sm">
              <div>
                <span className="text-[9px] font-mono uppercase bg-indigo-950 text-indigo-300 border border-indigo-800 px-1.5 py-0.5 rounded">
                  DIAGNOSTIC ADHERENCE
                </span>
                <h3 className="font-display font-bold text-sm mt-1.5">Weekly Core Habits</h3>
                <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                  Fulfilling these ticks directly helps correct discipline leaks and trains long-term work consistency.
                </p>
              </div>

              {/* Tasks mapping */}
              <div className="space-y-2.5 pt-2">
                {tasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className="w-full text-left flex items-start gap-2.5 p-2 rounded bg-slate-900 border border-slate-850 hover:bg-slate-850 duration-100 cursor-pointer"
                  >
                    {task.done ? (
                      <CheckSquare className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="h-4 w-4 text-slate-600 shrink-0 mt-0.5" />
                    )}
                    <span className={`text-[10px] leading-snug ${task.done ? 'line-through text-slate-500' : 'text-slate-300'}`}>
                      {task.text}
                    </span>
                  </button>
                ))}
              </div>

              {/* Strengths Index info */}
              <div className="border-t border-slate-900 pt-3 flex justify-between items-baseline">
                <span className="text-[10px] font-mono text-slate-500">ALIGNED PROGRESS</span>
                <span className="font-mono text-xs text-indigo-400 font-bold">{getDayStreak()} XP GAINED</span>
              </div>
            </div>

            {/* Quick guidance tip */}
            <div className="bg-amber-50 border border-amber-150 rounded-2xl p-4 text-xs space-y-2">
              <div className="flex items-center gap-1.5 text-amber-900 font-bold">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>Mentorship Warning</span>
              </div>
              <p className="text-amber-800 text-[11px] leading-relaxed">
                If your Overall Grounded Index is lower than 60%, avoid declaring "Day 1 startup launch" goals. Focus the first 3 months strictly on stabilizing daily coding or writing output before committing.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
