import { 
  ArrowRight, 
  HelpCircle, 
  Sparkles, 
  ShieldCheck, 
  Target, 
  Frown, 
  AlertTriangle, 
  Compass, 
  CheckCircle,
  Users,
  Check,
  Zap,
  TrendingDown,
  Brain
} from "lucide-react";

interface LandingPageProps {
  onStartAssessment: () => void;
  onGoToDashboard: () => void;
  hasPastReports: boolean;
}

export default function LandingPage({ onStartAssessment, onGoToDashboard, hasPastReports }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-7 w-7 rounded-lg bg-black flex items-center justify-center">
              <span className="text-white font-display text-sm font-bold">R</span>
            </div>
            <span className="font-display font-bold text-base tracking-tight text-slate-950">RealityCheck AI</span>
          </div>
          <div className="flex items-center space-x-3">
            {hasPastReports && (
              <button 
                id="header_dashboard_btn"
                onClick={onGoToDashboard}
                className="text-xs font-semibold text-slate-700 hover:text-black transition-colors"
              >
                Dashboard
              </button>
            )}
            <button 
              id="header_cta_btn"
              onClick={onStartAssessment}
              className="px-3.5 py-1.5 rounded-lg bg-black hover:bg-slate-800 text-xs text-white font-medium transition-all shadow-sm flex items-center gap-1.5"
            >
              Start Free check <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-100 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-150 border border-slate-200 text-slate-700 text-[11px] font-mono mb-6 shadow-xs animate-fade-in">
            <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-600 animate-ping"></span>
            CLARITY BEFORE COMMITMENT
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 mb-6 max-w-4xl mx-auto leading-[1.12]">
            Stop taking random <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-600 to-indigo-600">career advice</span> from the internet.
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-sans">
            RealityCheck AI helps Indian students and professionals make practical, grounded career decisions based on their real skills, personality, and family financial circumstances. No toxic positivity. No motivational fluff. Just brutal market facts.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <button 
              id="hero_primary_cta"
              onClick={onStartAssessment}
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-black hover:bg-slate-800 text-white font-medium text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              Get My Reality Check <ArrowRight className="h-4 w-4" />
            </button>
            {hasPastReports ? (
              <button 
                id="hero_secondary_cta"
                onClick={onGoToDashboard}
                className="w-full sm:w-auto px-6 py-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm transition-all flex items-center justify-center gap-2"
              >
                Access Dashboard
              </button>
            ) : (
              <a 
                href="#problem-section"
                className="w-full sm:w-auto px-6 py-3 text-slate-500 hover:text-slate-900 font-medium text-sm transition-all flex items-center justify-center gap-1"
              >
                Why random advice fails?
              </a>
            )}
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-slate-200/60 font-mono text-center">
            <div>
              <div className="text-xl sm:text-2xl font-bold text-slate-950">12 mins</div>
              <div className="text-[11px] text-slate-500 uppercase">Average Intake Time</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-slate-950">84+</div>
              <div className="text-[11px] text-slate-500 uppercase">In-Depth Metrics Analyzed</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-slate-950">Zero</div>
              <div className="text-[11px] text-slate-500 uppercase"> motivational fluff</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-slate-950">100%</div>
              <div className="text-[11px] text-slate-500 uppercase">India-Market Context</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem-section" className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display text-2xl sm:text-3.5xl font-bold text-slate-950 tracking-tight">
              The Indian Career Hype Crisis
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl mx-auto">
              Why following popular influencers, internet trends, and random bootcamps ruins critical career years.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-slate-100 bg-red-50/40 hover:bg-slate-50 transition-all">
              <div className="h-10 w-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center mb-4">
                <TrendingDown className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-950 mb-2">The UPSC & Gov Prep Trap</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Over 1 million aspirants attempt UPSC every year for &lt;1,000 slots. Many spend ages (21-28) in coaching hubs with near-zero income, ignoring their extreme pressure to earn and mental health reality.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-100 bg-orange-50/40 hover:bg-slate-50 transition-all">
              <div className="h-10 w-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-950 mb-2">The Startup & VC Hype</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Social media makes starting a VC-funded startup look easy. It ignores that founders need severe consistency, extreme risk endurance, and structural backup. Jumping in because of "hype" leads to devastating early failure.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-100 bg-indigo-50/40 hover:bg-slate-50 transition-all">
              <div className="h-10 w-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-950 mb-2">Shiny Object Syndrome</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Switching directions monthly: Coding on Mon, Content Creation on Wed, AI trading bots on Fri. Lacking focus costs young professionals precious skill accumulation cycles.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-100 bg-violet-50/40 hover:bg-slate-50 transition-all">
              <div className="h-10 w-10 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center mb-4">
                <Brain className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-base text-slate-950 mb-2">Ignoring Psychological Realities</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                An extreme introvert pushing for high-octane B2B field sales positions because a podcast said so, or an easily distracted student taking an unstructured self-taught coding route. It ignores base personality friction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-display text-2xl sm:text-3.5xl font-bold text-slate-950 tracking-tight">
              A Structured Path to Reality
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Three strict checkpoints designed to replace confusion with absolute clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="flex flex-col items-center text-center p-4">
              <div className="h-12 w-12 rounded-full bg-black text-white font-display font-bold flex items-center justify-center text-base mb-4 shadow-sm">
                1
              </div>
              <h3 className="font-display font-bold text-base text-slate-950 mb-2">Complete Deep Assessment</h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                Score your hard skills, emotional discipline, financial urgency, family expectations, and risk profile in a structured, honest self-audit.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="h-12 w-12 rounded-full bg-black text-white font-display font-bold flex items-center justify-center text-base mb-4 shadow-sm">
                2
              </div>
              <h3 className="font-display font-bold text-base text-slate-950 mb-2">Pragmatic AI Synthesis</h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                Our Gemini decision engine matches your background factors against real Indian salary databases, competition ratios, and psychological traits.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="h-12 w-12 rounded-full bg-black text-white font-display font-bold flex items-center justify-center text-base mb-4 shadow-sm">
                3
              </div>
              <h3 className="font-display font-bold text-base text-slate-950 mb-2">Acquire Customized Roadmap</h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                Examine your Match Scores, clear warning signals of career delusional gaps, and receive a strict 6-month roadmap with checkpoints.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Report Preview mock */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3.5xl font-bold text-slate-950 tracking-tight">
              Real Reports. Real Impact.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              How other students and professionals avoided years of backtracking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="p-6 rounded-2xl border border-slate-150 bg-slate-50/50">
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-8 w-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
                  AP
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-slate-950">Aman Pathak</h4>
                  <p className="text-[10px] text-slate-500">22, Bhopal • BCA Grad</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                "I was studying for UPSC because of my family. RealityCheck AI highlighted that my urgent need to earn and low discipline debt meant I was practically setting myself up for depression. I switched to Web Development, got an internship, and am now contributing to family income."
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-150 bg-slate-50/50">
              <div className="flex items-center space-x-3 mb-4">
                <div className="h-8 w-8 rounded-full bg-green-600 text-white font-bold flex items-center justify-center text-xs">
                  RN
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-slate-950">Riya Nair</h4>
                  <p className="text-[10px] text-slate-500">25, Bengaluru • Software Tester</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                "I was chasing the 'indie-hacker solo founder' dream but found myself distracted daily and losing savings rapidly. The report was painful to read. It showed my focus clarity was 3/10. It advised a Product Advisory transition first to stabilize money. Incredible wake-up call."
              </p>
            </div>
          </div>

          {/* Quick interactive peek of report scores */}
          <div className="rounded-2xl border border-slate-200 p-6 bg-slate-950 text-white max-w-2xl mx-auto shadow-md">
            <span className="text-[9px] font-mono uppercase bg-indigo-900 border border-indigo-700 px-2 py-0.5 rounded text-indigo-200">
              PREVIEW SCORE PROFILE
            </span>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="bg-slate-900 duration-150 hover:bg-slate-850 p-3 rounded-lg border border-slate-800">
                <div className="text-[10px] uppercase tracking-wide text-slate-400 font-mono">Focus Clarity</div>
                <div className="text-lg font-bold font-mono text-indigo-400 mt-1">4.2/10</div>
                <div className="text-[9px] text-slate-500 mt-1">Status: Career Congestion</div>
              </div>
              <div className="bg-slate-900 duration-150 hover:bg-slate-850 p-3 rounded-lg border border-slate-800">
                <div className="text-[10px] uppercase tracking-wide text-slate-400 font-mono">Execution</div>
                <div className="text-lg font-bold font-mono text-amber-500 mt-1">5.8/10</div>
                <div className="text-[9px] text-slate-500 mt-1">Status: Moderate Friction</div>
              </div>
              <div className="bg-slate-900 duration-150 hover:bg-slate-850 p-3 rounded-lg border border-slate-800">
                <div className="text-[10px] uppercase tracking-wide text-slate-400 font-mono">Risk Tolerance</div>
                <div className="text-lg font-bold font-mono text-rose-500 mt-1">3.0/10</div>
                <div className="text-[9px] text-slate-500 mt-1">Status: Security Seeking</div>
              </div>
            </div>
            <div className="mt-4 text-xs text-slate-300 leading-relaxed p-3 bg-slate-900 rounded border border-slate-800">
              <span className="font-bold text-amber-400">🚨 WARNING SIGNAL:</span> You rated financial risk tolerance low and family pressure high, but prioritized unpaid academic research and zero-revenue side-projects. This will generate critical survival stress within 3 months.
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3.5xl font-bold text-slate-950 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Everything you need to know about the RealityCheck AI parameters.
            </p>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="bg-white p-5 rounded-xl border border-slate-150 shadow-xs">
              <h3 className="font-display font-semibold text-sm text-slate-950 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-indigo-600 shrink-0" /> Is this career counseling?
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-6">
                No. Traditional counselors often show generic slides or steer you toward high-commission private colleges. RealityCheck AI is a tactical decision engine. We look at your genuine mental fatigue state, direct coding/writing ability, real pressure to earn, and tell you which paths have realistic execution math.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-150 shadow-xs">
              <h3 className="font-display font-semibold text-sm text-slate-950 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-indigo-600 shrink-0" /> Is my financial data private?
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-6">
                Your data is 100% private. We only ask relative, rating-based financial factors (e.g., scale of 1-10 regarding your domestic urgency to support family). No bank statement numbers, KYC, or private data is requested or stored.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-150 shadow-xs">
              <h3 className="font-display font-semibold text-sm text-slate-950 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-indigo-600 shrink-0" /> How accurate is the audit report?
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-6">
                The report is highly objective because it relies on the honesty of your input inputs. If you accurately input your discipline constraints, existing communication levers, and local status, the model is calibrated precisely on Indian market dynamics. It points out glaring errors that humans are too afraid to tell you directly.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-150 shadow-xs">
              <h3 className="font-display font-semibold text-sm text-slate-950 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-indigo-600 shrink-0" /> Are there paid versions?
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-6">
                The core intake assessment and basic analytical report scores are completely free, as a service to Indian students. In the dashboard you can easily access past checks or regenerate report iterations if your situations change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final Banner Section */}
      <section className="py-16 sm:py-24 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Your future deserves more than internet hype.
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Take 12 minutes to auditing your real situation. Gain clarity over critical years of career commitment today.
          </p>
          <button 
            id="fina_cta_banner_btn"
            onClick={onStartAssessment}
            className="px-6 py-3 bg-white hover:bg-slate-100 text-black font-semibold rounded-lg text-sm transition-all flex items-center justify-center gap-2 mx-auto shadow-md"
          >
            Audit My Reality Now <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-8 border-t border-slate-900 font-mono text-[11px] text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="mb-2">RealityCheck AI © {new Date().getFullYear()} — Indian Career and Decision Intelligence Cohort.</p>
          <p className="text-slate-600">Built to reduce bad decisions and steer young professionals towards high-execution realities.</p>
        </div>
      </footer>

    </div>
  );
}
