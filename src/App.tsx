/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import AssessmentWizard from "./components/AssessmentWizard";
import ReportView from "./components/ReportView";
import DashboardView from "./components/DashboardView";
import { AssessmentAnswers, RealityCheckReport, SavedReport } from "./types";
import { 
  Sparkles, 
  HelpCircle, 
  AlertTriangle, 
  Compass, 
  RefreshCw,
  Home,
  CheckCircle2,
  Trash2,
  Brain
} from "lucide-react";

export default function App() {
  const [view, setView] = useState<"landing" | "assessment" | "loading" | "report" | "dashboard">("landing");
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  const [currentAnswers, setCurrentAnswers] = useState<AssessmentAnswers | null>(null);
  const [currentReport, setCurrentReport] = useState<RealityCheckReport | null>(null);
  const [activeReportId, setActiveReportId] = useState<string>("");
  const [loadingStep, setLoadingStep] = useState(0);
  const [errorString, setErrorString] = useState<string | null>(null);

  // Loading screen tip carousel parameters
  const LOADING_TIPS = [
    "Discarding toxic motivation cycles...",
    "Scanning skills context... Verifying if daily consistency aligns with expected compensation goals...",
    "Analyzing Indian job market trends, tech product competition, standard service-cap salaries, and UPSC success math...",
    "Auditing your shiny-object susceptibility score... Spotting diverging interest congestion...",
    "Synthesizing customized 6-month actionable roadmap parameters and milestones...",
  ];

  // Retrieve saved checklists from local storage to simulate persistent profile history
  useEffect(() => {
    try {
      const stored = localStorage.getItem("reality_check_history");
      if (stored) {
        setSavedReports(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Could not retrieve local reports history.", err);
    }
  }, []);

  // Save report helper
  const saveReportsToLocalStorage = (updated: SavedReport[]) => {
    try {
      localStorage.setItem("reality_check_history", JSON.stringify(updated));
      setSavedReports(updated);
    } catch (err) {
      console.error("Failed to commit history to localStorage.", err);
    }
  };

  // Simulate loading steps to improve UX during AI token processing of deep structured parameters
  useEffect(() => {
    let timer: any;
    if (view === "loading") {
      timer = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % LOADING_TIPS.length);
      }, 2500);
    }
    return () => clearInterval(timer);
  }, [view]);

  // Handle assessment submit: Trigger our custom Node backend Gemini analyzer endpoint
  const handleAssessmentSubmit = async (answers: AssessmentAnswers) => {
    setView("loading");
    setLoadingStep(0);
    setErrorString(null);
    setCurrentAnswers(answers);

    try {
      const response = await fetch("/api/realitycheck/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });

      if (!response.ok) {
        throw new Error("Analysis failed. Backend AI Decision Engine returned error code.");
      }

      const generatedReport: RealityCheckReport = await response.json();
      
      const newId = `report_${Date.now()}`;
      setActiveReportId(newId);
      setCurrentReport(generatedReport);
      setView("report");

    } catch (err: any) {
      console.error("Failed to analyze assessment parameters:", err);
      setErrorString(
        err.message || "Something went wrong contact connection limits. Verify that you have committed your GEMINI_API_KEY in Settings."
      );
      setView("landing");
    }
  };

  // Bookmark a generated check report to the user dashboard list
  const handleSaveReport = () => {
    if (!currentAnswers || !currentReport) return;

    // Check if report already bookmarked
    const alreadyExists = savedReports.some(r => r.id === activeReportId);
    if (alreadyExists) return;

    const saved: SavedReport = {
      id: activeReportId,
      timestamp: new Date().toISOString(),
      answers: currentAnswers,
      report: currentReport
    };

    const updated = [saved, ...savedReports];
    saveReportsToLocalStorage(updated);
    alert("This Reality Check has been successfully bookmarked to your Private Workspace Dashboard!");
  };

  const handleDeleteReport = (id: string) => {
    if (confirm("Are you sure you want to permanently delete this career report?")) {
      const filtered = savedReports.filter(r => r.id !== id);
      saveReportsToLocalStorage(filtered);
    }
  };

  const handleSelectSavedReport = (saved: SavedReport) => {
    setCurrentAnswers(saved.answers);
    setCurrentReport(saved.report);
    setActiveReportId(saved.id);
    setView("report");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-start">
      
      {/* Visual Navigation Bar (Only displayed in report / workspace view, keeping landing sleek and clean) */}
      {view !== "loading" && view !== "assessment" && (
        <nav className="bg-slate-900 text-white font-mono text-[11px] py-2 px-4 shadow-sm flex items-center justify-between no-print border-b border-slate-850">
          <div className="flex items-center space-x-3.5">
            <button 
              onClick={() => setView("landing")}
              className="hover:text-indigo-400 font-bold transition-all flex items-center gap-1 cursor-pointer"
            >
              <Home className="h-3 w-3" /> RealityCheck AI
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={() => setView("dashboard")}
              className={`hover:text-amber-400 font-bold transition-all cursor-pointer ${view === "dashboard" ? "text-amber-400" : ""}`}
            >
              Workspace Dashboard ({savedReports.length})
            </button>
          </div>

          <div className="flex items-center space-x-2 text-slate-400">
            <span>Model: gemini-3.5-flash / low-latency</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
        </nav>
      )}

      {/* Primary error banner block */}
      {errorString && (
        <div className="max-w-3xl mx-auto mt-4 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 text-xs text-center flex items-center justify-center gap-2">
          <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
          <div>
            <span>{errorString}</span>
            <button 
              onClick={() => setView("assessment")} 
              className="underline font-bold text-rose-950 ml-1 hover:text-black"
            >
              Retry Assessment Wizard
            </button>
          </div>
        </div>
      )}

      {/* CORE VIEW MANAGER */}
      <main className="flex-grow">
        
        {/* Landing Page */}
        {view === "landing" && (
          <LandingPage 
            onStartAssessment={() => setView("assessment")}
            onGoToDashboard={() => setView("dashboard")}
            hasPastReports={savedReports.length > 0}
          />
        )}

        {/* Deep Onboarding Form Stepper */}
        {view === "assessment" && (
          <AssessmentWizard 
            onSubmit={handleAssessmentSubmit}
            onCancel={() => setView("landing")}
          />
        )}

        {/* Loading / Analytical Evaluation State */}
        {view === "loading" && (
          <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center px-4 font-sans text-center">
            <div className="space-y-6 max-w-xl">
              
              {/* Spinning compass loader */}
              <div className="relative flex justify-center">
                <Compass className="h-12 w-12 text-indigo-500 animate-spin" />
                <span className="absolute h-10 w-10 rounded-full border border-slate-800 animate-ping"></span>
              </div>

              <div className="space-y-2">
                <span className="text-[9px] font-mono tracking-widest text-slate-500 uppercase">AI ANALYTICS ENGINE IN PROGRESS</span>
                <h2 className="font-display font-medium text-lg text-slate-100 flex items-center justify-center gap-2">
                  <Brain className="h-4 w-4 text-indigo-400" /> Synthesizing Ground Realities
                </h2>
              </div>

              {/* Dynamic Reassurance Tips Map */}
              <div className="p-4 bg-slate-900 border border-slate-850 rounded-xl text-left shadow-md transition-all">
                <div className="text-[10px] uppercase tracking-wider font-mono text-slate-500 mb-1.5 flex items-center justify-between">
                  <span>ACTIVE STEP</span>
                  <span className="text-slate-400">Audit {loadingStep + 1}/5</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans italic duration-300">
                  "{LOADING_TIPS[loadingStep]}"
                </p>
              </div>

              <p className="text-[10px] text-slate-600 font-mono">
                Calculating Match Index values... Usually takes 5-10 seconds to compile your structured report correctly.
              </p>
            </div>
          </div>
        )}

        {/* Analytical PDF Report presentation view */}
        {view === "report" && currentReport && (
          <ReportView 
            report={currentReport}
            answers={currentAnswers!}
            onBack={() => setView("dashboard")}
            onSaveReport={handleSaveReport}
            id={activeReportId}
          />
        )}

        {/* Dashboard Work space history */}
        {view === "dashboard" && (
          <DashboardView 
            savedReports={savedReports}
            onSelectReport={handleSelectSavedReport}
            onDeleteReport={handleDeleteReport}
            onStartNewCheckout={() => setView("assessment")}
          />
        )}

      </main>

    </div>
  );
}
