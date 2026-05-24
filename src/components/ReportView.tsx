import { useState, FormEvent } from "react";
import { 
  ArrowLeft, 
  Download, 
  Mail, 
  AlertOctagon, 
  CheckCircle2, 
  XOctagon, 
  Sparkles, 
  Calendar, 
  Gauge, 
  Bookmark, 
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Coins,
  ShieldCheck,
  Send,
  Printer,
  Compass
} from "lucide-react";
import { RealityCheckReport, AssessmentAnswers } from "../types";

interface ReportViewProps {
  report: RealityCheckReport;
  answers: AssessmentAnswers;
  onBack: () => void;
  onSaveReport?: () => void;
  id: string;
}

export default function ReportView({ report, answers, onBack, onSaveReport, id }: ReportViewProps) {
  const [emailInput, setEmailInput] = useState("");
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailSent, setEmailSent] = useState<string | null>(null);

  const handleEmailReport = async (e: FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes("@")) return;

    setEmailLoading(true);
    try {
      const response = await fetch("/api/realitycheck/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailInput,
          reportId: id,
          userName: answers.name
        })
      });
      const data = await response.json();
      if (data.success) {
        setEmailSent(emailInput);
      }
    } catch (err) {
      console.error("Email simulation failed", err);
    } finally {
      setEmailLoading(false);
    }
  };

  const triggerPrintPDF = () => {
    window.print();
  };

  // Score color helper
  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (score >= 5) return "text-amber-600 bg-amber-50 border-amber-200";
    return "text-rose-600 bg-rose-50 border-rose-200";
  };

  const getScoreProgressBg = (score: number) => {
    if (score >= 8) return "bg-emerald-600";
    if (score >= 5) return "bg-amber-500";
    return "bg-rose-500";
  };

  // Convert 1-100 overall score to descriptive category
  const getOverallCategory = (score: number) => {
    if (score >= 80) return { title: "HYPER-GROUNDED EXECUTION", desc: "Your skills, mental routines, and goals are in near-perfect Alignment with Indian financial realities.", color: "text-emerald-700 bg-emerald-50" };
    if (score >= 60) return { title: "BALANCED REALIST", desc: "You have sound directions but contain critical discipline leaks or minor contradictions that need patch modifications.", color: "text-indigo-700 bg-indigo-50" };
    if (score >= 40) return { title: "CONGESTED FRICTION", desc: "High warning. You are suffering from shiny object syndrome, chasing paths that contradict your true urgency to earn.", color: "text-amber-700 bg-amber-50" };
    return { title: "DELUSIONAL STALL", desc: "Critical divergence. Your active routines and expected outcomes are completely disconnected from your financial situation.", color: "text-rose-700 bg-rose-50" };
  };

  const labelCategory = getOverallCategory(report.realityScores.overallRealityScore);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Actions bar - hidden in print media context */}
        <div className="flex items-center justify-between no-print bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <button 
            id="report_back_btn"
            onClick={onBack}
            className="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Workspace
          </button>
          
          <div className="flex items-center space-x-2">
            {onSaveReport && (
              <button 
                id="report_save_btn"
                onClick={onSaveReport}
                className="px-3 py-1.5 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <Bookmark className="h-3.5 w-3.5" /> Bookmark Report
              </button>
            )}
            
            <button 
              id="report_print_btn"
              onClick={triggerPrintPDF}
              className="px-3 py-1.5 rounded bg-black hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
            >
              <Printer className="h-3.5 w-3.5" /> Print / Save PDF
            </button>
          </div>
        </div>

        {/* PRINT LAYOUT: Header only visible/designed for physical print pages or PDF exports */}
        <div className="hidden print:block text-slate-900 border-b pb-4 mb-4 text-center">
          <div className="font-display font-bold text-2xl tracking-wide">REALITYCHECK AI REPORT</div>
          <div className="text-xs font-mono text-slate-500 uppercase mt-1">Clarity Before Commitment • Indian Early Professional Audit Engine</div>
          <div className="text-[10px] text-slate-400 mt-2">Generated on {new Date().toLocaleDateString()} for candidate {answers.name} ({answers.city})</div>
        </div>

        {/* MAIN CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT PANEL: Overview & Reality Scores */}
          <div className="lg:col-span-1 space-y-6 break-inside-avoid">
            
            {/* Reality Score Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5 print-card">
              <div className="text-center">
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">OVERALL REALITY RATINGS</span>
                
                {/* Glowing gauge style representation of Reality score */}
                <div className="my-5 relative flex items-center justify-center">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="56" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                    <circle 
                      cx="64" 
                      cy="64" 
                      r="56" 
                      stroke="#000" 
                      strokeWidth="8" 
                      strokeDasharray={351.8} 
                      strokeDashoffset={351.8 - (351.8 * report.realityScores.overallRealityScore) / 100}
                      strokeLinecap="round"
                      fill="transparent" 
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="font-display text-3xl font-extrabold tracking-tight text-slate-950">
                      {report.realityScores.overallRealityScore}%
                    </span>
                    <span className="block text-[8px] font-mono text-slate-400">GROUNDED INDEX</span>
                  </div>
                </div>

                <div className={`inline-block px-3 py-1 rounded text-[10px] font-mono font-bold tracking-tight uppercase ${labelCategory.color}`}>
                  {labelCategory.title}
                </div>
                
                <p className="text-[11px] text-slate-500 leading-normal mt-3 px-1">
                  {labelCategory.desc}
                </p>
              </div>

              {/* Sub Scores breakdown */}
              <div className="border-t border-slate-100 pt-4 space-y-3 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-700 font-bold mb-1">
                    <span>FOCUS CLARITY</span>
                    <span>{report.realityScores.focusClarity}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getScoreProgressBg(report.realityScores.focusClarity)}`} 
                      style={{ width: `${report.realityScores.focusClarity * 10}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-700 font-bold mb-1">
                    <span>EXECUTION ABILITY</span>
                    <span>{report.realityScores.executionAbility}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getScoreProgressBg(report.realityScores.executionAbility)}`} 
                      style={{ width: `${report.realityScores.executionAbility * 10}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-700 font-bold mb-1">
                    <span>RISK HANDLING</span>
                    <span>{report.realityScores.riskHandling}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getScoreProgressBg(report.realityScores.riskHandling)}`} 
                      style={{ width: `${report.realityScores.riskHandling * 10}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile factors Snapshot */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3 print-card">
              <h4 className="text-xs font-bold text-slate-950 font-display border-b pb-1.5 flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-slate-600" />
                Candidate Parameters
              </h4>
              <ul className="space-y-2 text-[11px] text-slate-600">
                <li className="flex justify-between"><span className="text-slate-400">Education:</span> <span className="font-medium text-slate-900">{answers.education} ({answers.degree})</span></li>
                <li className="flex justify-between"><span className="text-slate-400">Current Status:</span> <span className="font-medium text-slate-900">{answers.currentStatus}</span></li>
                <li className="flex justify-between"><span className="text-slate-400">Earning Urgency:</span> <span className="font-mono text-slate-900 font-bold">{answers.financial.urgencyToEarn}/10</span></li>
                <li className="flex justify-between"><span className="text-slate-400">Discipline Level:</span> <span className="font-mono text-slate-900 font-bold">{answers.personality.discipline}/10</span></li>
                <li className="flex justify-between"><span className="text-slate-400">Location Focus:</span> <span className="font-medium text-slate-900">{answers.city}</span></li>
              </ul>
            </div>

            {/* Simulated Email delivery block - hidden during physical print */}
            <div className="bg-slate-950 text-white rounded-2xl p-5 shadow-sm space-y-4 no-print border border-slate-800">
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold font-display">Email PDF &amp; Sequence</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                    Receive your Reality Report, next actionable advice worksheets, and accountability guides directly to your inbox.
                  </p>
                </div>
              </div>

              {emailSent ? (
                <div className="p-3 bg-indigo-950 border border-indigo-900 rounded-lg text-center space-y-1">
                  <CheckCircle2 className="h-5 w-5 text-indigo-400 mx-auto" />
                  <div className="text-[11px] font-bold text-indigo-200">Sent Successfully!</div>
                  <div className="text-[9px] text-indigo-300">Dispatched complete audit package to <span className="font-semibold text-white">{emailSent}</span></div>
                </div>
              ) : (
                <form onSubmit={handleEmailReport} className="space-y-2">
                  <input 
                    type="email" 
                    required
                    placeholder="e.g. karthik@gmail.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded bg-slate-900 border border-slate-800 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-sans"
                  />
                  <button 
                    type="submit" 
                    id="submit_email_report_btn"
                    disabled={emailLoading}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    {emailLoading ? "Publishing..." : <>Dispatch Raw Report <Send className="h-3 w-3" /></>}
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* RIGHT PANEL: In-depth analytical details */}
          <div className="lg:col-span-2 space-y-6">

            {/* Blunt Summary Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 print-card">
              <h3 className="text-sm font-bold uppercase tracking-wide text-rose-600 font-mono mb-2 flex items-center gap-1.5">
                <AlertOctagon className="h-4 w-4" /> Core Reality Diagnostics
              </h3>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-sans font-medium italic border-l-2 border-slate-900 pl-4 py-1.5 bg-slate-50 rounded-r-lg">
                "{report.customSummaryBrief}"
              </p>
            </div>

            {/* Segment: Career Fits (Best-Fit Paths) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 print-card">
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-950 font-display border-b pb-3 mb-4 flex items-center gap-2">
                <TrendingUp className="h-4.5 w-4.5 text-emerald-600" /> Best-Fit Career Pipelines
              </h3>
              
              <div className="space-y-4">
                {report.bestFitPaths.map((path, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-150 bg-slate-50/50 space-y-3 transition-all hover:border-slate-350">
                    <div className="flex justify-between items-baseline flex-wrap gap-2">
                      <div className="font-display font-bold text-sm text-slate-950 flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white text-[10px] font-mono font-bold">{idx + 1}</span>
                        {path.title}
                      </div>
                      <div className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold border border-emerald-200 bg-emerald-50 text-emerald-700">
                        Match Score: {path.matchScore}%
                      </div>
                    </div>
                    
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {path.suitabilityReason}
                    </p>

                    <div className="pt-2">
                      <div className="text-[10px] uppercase font-bold text-slate-800 tracking-wide font-mono mb-1.5">Prerequisite Skills Needed:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {path.prerequisites.map((req, i) => (
                          <span key={i} className="px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-medium text-slate-700 font-mono">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Segment: Path Rejections */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 print-card">
              <h3 className="text-sm font-bold uppercase tracking-wide text-rose-700 font-display border-b pb-3 mb-4 flex items-center gap-2">
                <TrendingDown className="h-4.5 w-4.5 text-rose-600" /> Necessary Path Rejections
              </h3>

              <div className="space-y-3">
                {report.pathRejections.map((rej, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-rose-100 bg-rose-50/20 text-xs">
                    <div className="font-bold text-rose-955 flex items-center gap-1.5 mb-1 text-xs uppercase tracking-tight font-display">
                      <XOctagon className="h-4 w-4 text-rose-500 shrink-0" /> Avoid Path: {rej.path}
                    </div>
                    <p className="text-slate-700 leading-relaxed text-[11px] pl-5">
                      {rej.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths & Weaknesses block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 break-inside-avoid">
              
              {/* Strengths */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4 print-card">
                <h4 className="text-xs font-bold text-slate-950 font-mono uppercase tracking-wide flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Asset Forces
                </h4>
                <div className="space-y-3">
                  {report.strengths.map((st, i) => (
                    <div key={i} className="space-y-1">
                      <div className="text-[11px] font-bold text-slate-800">{st.name}</div>
                      <div className="text-[10px] text-slate-500 leading-relaxed">{st.evidence}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weaknesses */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4 print-card">
                <h4 className="text-xs font-bold text-slate-950 font-mono uppercase tracking-wide flex items-center gap-1.5 text-rose-700">
                  <XOctagon className="h-4 w-4" /> Internal Friction Leaks
                </h4>
                <div className="space-y-3">
                  {report.weaknesses.map((wk, i) => (
                    <div key={i} className="space-y-1">
                      <div className="text-[11px] font-bold text-slate-800">{wk.name}</div>
                      <div className="text-[10px] text-slate-500 leading-relaxed">{wk.impact}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Segment: Warning Signals */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 print-card text-xs">
              <h3 className="text-xs font-bold uppercase tracking-wide text-amber-700 font-mono mb-3.5 flex items-center gap-1.5">
                <AlertOctagon className="h-4.5 w-4.5 text-amber-500" /> Critical Inconsistency Signals
              </h3>
              <ul className="space-y-2">
                {report.warningSignals.map((sig, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] text-amber-900 p-2.5 rounded bg-amber-50/55 border border-amber-100">
                    <span className="font-mono text-amber-600 font-bold shrink-0 mt-0.5">⚠️</span>
                    <span className="leading-relaxed">{sig}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Segment: 6-Month Roadmap */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 print-card">
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-950 font-display border-b pb-3 mb-6 flex items-center gap-2">
                <Calendar className="h-4.5 w-4.5 text-slate-600" /> Actionable 6-Month Commitment Roadmap
              </h3>

              <div className="space-y-6 relative border-l-2 border-slate-100 pl-4 ml-2">
                {report.sixMonthRoadmap.map((mile, i) => (
                  <div key={i} className="relative group space-y-2 page-break-inside-avoid">
                    {/* Circle positioning pin */}
                    <span className="absolute -left-[23px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-white group-hover:bg-slate-950 duration-150 shrink-0"></span>
                    
                    <div className="flex items-baseline justify-between flex-wrap gap-2">
                      <div className="font-mono text-[10px] font-bold text-indigo-600 uppercase tracking-wide">{mile.month}</div>
                      <div className="text-[10px] font-mono text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded">CHECKPOINT: {mile.checkpoint}</div>
                    </div>

                    <h4 className="font-display font-bold text-[13px] text-slate-950 uppercase tracking-tight">{mile.focus}</h4>
                    
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600 pt-1">
                      {mile.tasks.map((task, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2 p-2 bg-slate-50 rounded border border-slate-100">
                          <span className="h-1 w-1 bg-slate-400 rounded-full mt-1.5 shrink-0"></span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
