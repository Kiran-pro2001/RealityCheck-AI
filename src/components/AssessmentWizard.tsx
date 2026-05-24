import { useState } from "react";
import { 
  ArrowLeft, 
  ArrowRight, 
  User, 
  Award, 
  Compass, 
  IndianRupee, 
  Activity, 
  Gauge, 
  Sparkles,
  Info
} from "lucide-react";
import { AssessmentAnswers } from "../types";

interface AssessmentWizardProps {
  onSubmit: (answers: AssessmentAnswers) => void;
  onCancel: () => void;
}

const INITIAL_ANSWERS: AssessmentAnswers = {
  name: "",
  age: 21,
  city: "New Delhi",
  education: "B.Tech Undergrad",
  degree: "Computer Science",
  currentStatus: "Student",
  skills: {
    coding: 5,
    communication: 6,
    sales: 4,
    design: 3,
    writing: 5,
    leadership: 5,
  },
  interests: {
    ai: true,
    startups: false,
    governmentJobs: false,
    research: false,
    freelancing: true,
    contentCreation: false,
    productManagement: true,
    traditionalCorporate: false,
  },
  financial: {
    familyPressure: 4,
    urgencyToEarn: 5,
    riskTolerance: 6,
  },
  personality: {
    introversionExtroversion: 5,
    discipline: 5,
    consistency: 6,
    focusLevel: 5,
  },
  goals: {
    money: 7,
    freedom: 6,
    stability: 5,
    prestige: 5,
    impact: 5,
  },
  selfReflection: ""
};

interface SkillItem {
  key: "coding" | "communication" | "sales" | "design" | "writing" | "leadership";
  label: string;
  desc: string;
}

interface InterestItem {
  key: "ai" | "startups" | "governmentJobs" | "research" | "freelancing" | "contentCreation" | "productManagement" | "traditionalCorporate";
  label: string;
  desc: string;
}

interface FinancialItem {
  key: "familyPressure" | "urgencyToEarn" | "riskTolerance";
  label: string;
  desc: string;
  lowLabel: string;
  highLabel: string;
}

interface PersonalityItem {
  key: "introversionExtroversion" | "discipline" | "consistency" | "focusLevel";
  label: string;
  desc: string;
  lowLabel: string;
  highLabel: string;
}

interface GoalItem {
  key: "money" | "freedom" | "stability" | "prestige" | "impact";
  label: string;
  desc: string;
  icon: string;
}

const SKILL_ITEMS: SkillItem[] = [
  { key: "coding", label: "Software Coding & Technical Build", desc: "Debugging, system design, scripting, framework understanding" },
  { key: "communication", label: "General Communication & Storytelling", desc: "Articulating ideas verbally, giving updates, clarity under stress" },
  { key: "sales", label: "Direct Sales & Persuasion", desc: "Influencing decisions, outbound calls, pitching services, negotiating" },
  { key: "design", label: "Visual Design & UX Hierarchy", desc: "Symmetry, Figma layouts, brand consistency, structural color usage" },
  { key: "writing", label: "Structured Written Writing", desc: "Documentation, copywrite messaging, clear email exchanges, notes summarizing" },
  { key: "leadership", label: "People Leadership & Coordination", desc: "Managing small teams, project deadlines, motivating classmates/team" }
];

const INTEREST_ITEMS: InterestItem[] = [
  { key: "ai", label: "AI & Modern Development", desc: "AI automation, Prompt architecture, LLM tooling, modern fullstack apps" },
  { key: "startups", label: "VC/Angel Startups & Product Building", desc: "Scaling a business, hiring team, VC pitch cycles, customer search" },
  { key: "governmentJobs", label: "Government Jobs & Public Exams", desc: "UPSC CIVIL services, Bank PO, GATE, secure state governance" },
  { key: "research", label: "Research, Ph.D. & Deep Academia", desc: "Theoretical research, thesis projects, academia, long incubation" },
  { key: "freelancing", label: "Solo Freelancing & Agencies", desc: "Contracts with US/EU clients, Upwork sourcing, high-touch portfolio" },
  { key: "contentCreation", label: "Content Creation & Media Influence", desc: "YouTube production, Substack notes, personal branding on X/LinkedIn" },
  { key: "productManagement", label: "Product Management, No-code & PM", desc: "Requirements scoping, design pairing, business metrics, sprint planning" },
  { key: "traditionalCorporate", label: "Traditional MNC Corporate", desc: "Standard service providers (IT, consulting, banking), structured paths" }
];

const FINANCIAL_ITEMS: FinancialItem[] = [
  {
    key: "familyPressure",
    label: "Family Financial Pressure & Expectation",
    desc: "1 = You have 100% stable background; 10 = High dependency, family relies on you for near-future support",
    lowLabel: "No Pressure",
    highLabel: "Critical Pressure"
  },
  {
    key: "urgencyToEarn",
    label: "Immediate Earning Urgency",
    desc: "1 = Can afford to earn nothing for 2 years; 10 = Need to secure standard active cash flow within 3 months",
    lowLabel: "Can wait",
    highLabel: "ASAP (3 Months)"
  },
  {
    key: "riskTolerance",
    label: "Financial Risk Tolerance Level",
    desc: "1 = Zero loss margin, need guaranteed paycheck; 10 = Extreme risk, can survive months on low/no revenue for high reward",
    lowLabel: "Safety First",
    highLabel: "Risk Aggressive"
  }
];

const PERSONALITY_ITEMS: PersonalityItem[] = [
  {
    key: "introversionExtroversion",
    label: "Social Energy Spectrum",
    desc: "1 = Heavy introvert (restores energy alone, hates sales/outreach calls); 10 = Heavy extrovert (gains energy presenting, negotiating, leading)",
    lowLabel: "Introvert (Solo)",
    highLabel: "Extrovert (Public)"
  },
  {
    key: "discipline",
    label: "Daily Self-Discipline Routine",
    desc: "1 = You only work when external pressure or deadlines are enforced; 10 = You strictly maintain rigorous daily schedules alone",
    lowLabel: "Need Deadlines",
    highLabel: "Highly Self-Driven"
  },
  {
    key: "consistency",
    label: "General Work Consistency Margin",
    desc: "1 = Major peaks and valley cycles (burnout, then 2 weeks off); 10 = Uninterrupted daily output index (same hours every day)",
    lowLabel: "Unstable Cycles",
    highLabel: "Monastic Consistency"
  },
  {
    key: "focusLevel",
    label: "Focus & 'Shiny Object' Resistance",
    desc: "1 = High distraction, switches tasks over news or posts; 10 = Laser focus, single-minded execution on one goal for 4+ hours",
    lowLabel: "Easily Distracted",
    highLabel: "Hyper Focused"
  }
];

const GOAL_ITEMS: GoalItem[] = [
  { key: "money", label: "Wealth Accumulation & Compensation", desc: "High financial package, compound savings, capital leverage", icon: "💰" },
  { key: "freedom", label: "Work Autonomy & Geographic Freedom", desc: "No boss micro-management, remote lifestyle, choose your hours", icon: "🗺️" },
  { key: "stability", label: "Lifetime Stability & Pension Security", desc: "Zero concern about layoffs, predictable growth, secure state governance", icon: "🛡️" },
  { key: "prestige", label: "Social Recognition & Family Status", desc: "Prestige in family circles, visual branding, famous company tag", icon: "👑" },
  { key: "impact", label: "Direct Social Guild / Community Impact", desc: "Solving actual structural issues, public service welfare, building open tech", icon: "🌍" }
];

export default function AssessmentWizard({ onSubmit, onCancel }: AssessmentWizardProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<AssessmentAnswers>(INITIAL_ANSWERS);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Quick prepopulation helpers for easier testing
  const applyPreset = (presetType: "upscAspirant" | "techHustler" | "freelanceDesigner") => {
    switch (presetType) {
      case "upscAspirant":
        setAnswers({
          ...INITIAL_ANSWERS,
          name: "Rohit Sharma",
          age: 23,
          city: "Mukherjee Nagar, Delhi",
          education: "B.A. Graduate",
          degree: "History",
          currentStatus: "Preparing for Exams",
          skills: { coding: 1, communication: 7, sales: 2, design: 1, writing: 8, leadership: 6 },
          interests: { ai: false, startups: false, governmentJobs: true, research: false, freelancing: false, contentCreation: false, productManagement: false, traditionalCorporate: false },
          financial: { familyPressure: 8, urgencyToEarn: 7, riskTolerance: 2 },
          personality: { introversionExtroversion: 4, discipline: 6, consistency: 5, focusLevel: 6 },
          goals: { money: 5, freedom: 3, stability: 10, prestige: 9, impact: 8 },
          selfReflection: "I honestly feel highly pressured. UPSC feels like a giant gamble, but my parents want that security and social prestige. If I had $100 Million, I would buy a large farm, open a free school, and read books without exam stress. Gut feeling tells me I am lagging behind and need a backup plan soon."
        });
        break;
      case "techHustler":
        setAnswers({
          ...INITIAL_ANSWERS,
          name: "Karan Johar",
          age: 20,
          city: "Bengaluru",
          education: "B.Tech Dropout",
          degree: "Information Technology",
          currentStatus: "Student",
          skills: { coding: 7, communication: 8, sales: 7, design: 5, writing: 4, leadership: 7 },
          interests: { ai: true, startups: true, governmentJobs: false, research: false, freelancing: true, contentCreation: true, productManagement: true, traditionalCorporate: false },
          financial: { familyPressure: 2, urgencyToEarn: 4, riskTolerance: 9 },
          personality: { introversionExtroversion: 8, discipline: 5, consistency: 4, focusLevel: 3 },
          goals: { money: 9, freedom: 9, stability: 2, prestige: 6, impact: 6 },
          selfReflection: "I feel incredibly ambitious but extremely distracted. I start projects and abandon them within two weeks. My biggest strength is technical prototyping and selling ideas. If I had $100 Million, I would build space tech systems, fund wild deeptech startups, and live in San Francisco or Bengaluru. Gut feeling tells me I need to commit to one thing for more than a month."
        });
        break;
      case "freelanceDesigner":
        setAnswers({
          ...INITIAL_ANSWERS,
          name: "Ananya Sen",
          age: 24,
          city: "Kolkata",
          education: "B.Des Graduate",
          degree: "Communication Design",
          currentStatus: "Freelancing",
          skills: { coding: 3, communication: 9, sales: 6, design: 8, writing: 7, leadership: 4 },
          interests: { ai: true, startups: false, governmentJobs: false, research: false, freelancing: true, contentCreation: true, productManagement: false, traditionalCorporate: false },
          financial: { familyPressure: 5, urgencyToEarn: 8, riskTolerance: 5 },
          personality: { introversionExtroversion: 3, discipline: 7, consistency: 8, focusLevel: 7 },
          goals: { money: 8, freedom: 10, stability: 3, prestige: 4, impact: 5 },
          selfReflection: "I am a solid individual contributor but hate the corporate red tape. My strength is high aesthetic standards and meticulous execution. Weakness is cold outreach and sales. If I had $100 Million, I would open an international travel journal and write/paint/photograph around Europe. Gut feeling tells me I'd rather build an independent lifestyle than climb a management ladder."
        });
        break;
    }
  };

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!answers.name.trim()) newErrors.name = "Full name is required.";
      if (!answers.city.trim()) newErrors.city = "City location is required.";
      if (!answers.education.trim()) newErrors.education = "Education level is required.";
      if (!answers.degree.trim()) newErrors.degree = "Degree background is required.";
    }
    if (step === 7) {
      if (!answers.selfReflection?.trim() || answers.selfReflection.trim().length < 10) {
        newErrors.selfReflection = "Please tell us what you feel about yourself or what you would do with $100M (at least 10 characters).";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep(prev => prev - 1);
  };

  const handleTextChange = (field: keyof AssessmentAnswers, value: string | number) => {
    setAnswers(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSkillChange = (skill: keyof typeof INITIAL_ANSWERS.skills, value: number) => {
    setAnswers(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skill]: value
      }
    }));
  };

  const handleInterestChange = (interest: keyof typeof INITIAL_ANSWERS.interests) => {
    setAnswers(prev => ({
      ...prev,
      interests: {
        ...prev.interests,
        [interest]: !prev.interests[interest]
      }
    }));
  };

  const handleFinancialChange = (metric: keyof typeof INITIAL_ANSWERS.financial, value: number) => {
    setAnswers(prev => ({
      ...prev,
      financial: {
        ...prev.financial,
        [metric]: value
      }
    }));
  };

  const handlePersonalityChange = (metric: keyof typeof INITIAL_ANSWERS.personality, value: number) => {
    setAnswers(prev => ({
      ...prev,
      personality: {
        ...prev.personality,
        [metric]: value
      }
    }));
  };

  const handleGoalChange = (goal: keyof typeof INITIAL_ANSWERS.goals, value: number) => {
    setAnswers(prev => ({
      ...prev,
      goals: {
        ...prev.goals,
        [goal]: value
      }
    }));
  };

  const handleSubmit = () => {
    if (validateStep()) {
      onSubmit(answers);
    }
  };

  const PERCENTAGE_PROGRESS = Math.round((step / 7) * 100);

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
        
        {/* Dynamic header progress tracker */}
        <div className="bg-slate-950 text-white p-6 relative">
          <div className="flex items-center justify-between mb-3 text-xs font-mono text-slate-400">
            <span id="wizard_step_label font-bold">SECTION {step} OF 7</span>
            <span id="wizard_percent_label">{PERCENTAGE_PROGRESS}% COMPLETE</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 transition-all duration-300" 
              style={{ width: `${PERCENTAGE_PROGRESS}%` }}
            ></div>
          </div>

          <div className="mt-5 flex items-start gap-3">
            <div className="h-9 w-9 rounded-lg bg-indigo-505/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
              {step === 1 && <User className="h-4 w-4 text-indigo-400" />}
              {step === 2 && <Award className="h-4 w-4 text-indigo-400" />}
              {step === 3 && <Compass className="h-4 w-4 text-indigo-400" />}
              {step === 4 && <IndianRupee className="h-4 w-4 text-indigo-400" />}
              {step === 5 && <Activity className="h-4 w-4 text-indigo-400" />}
              {step === 6 && <Gauge className="h-4 w-4 text-indigo-400" />}
              {step === 7 && <Sparkles className="h-4 w-4 text-indigo-400" />}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-display font-bold">
                {step === 1 && "Personal Context"}
                {step === 2 && "Skills Assessment"}
                {step === 3 && "Expressed Interests"}
                {step === 4 && "Financial Realities"}
                {step === 5 && "Psychological Traits"}
                {step === 6 && "Goal Profile"}
                {step === 7 && "Raw Self-Reflection & Gut Feelings"}
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                {step === 1 && "Help the AI understand your formal credentials and demographic constraints."}
                {step === 2 && "Enter your honest skill capabilities. Be critical — don't overrate yourself."}
                {step === 3 && "Select different paths you have considered or have strong curiosities about."}
                {step === 4 && "Earning pressures, family financial patterns, and your baseline safety net."}
                {step === 5 && "Assess your energy focus parameters, daily self-discipline routines, and mental resilience."}
                {step === 6 && "Determine what parameters drive your commitment. What represents personal success?"}
                {step === 7 && "Write your unfiltered mind state. What are your core strengths, weaknesses, and gut feelings?"}
              </p>
            </div>
          </div>
        </div>

        {/* Preset Injectors only visible on Step 1 to accelerate user audits */}
        {step === 1 && (
          <div className="bg-amber-50 border-b border-amber-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-amber-800">
              <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
              <span>Want to test specific cases quickly? Inject a dummy profile:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => applyPreset("upscAspirant")} 
                className="px-2.5 py-1 rounded bg-white hover:bg-slate-50 border border-amber-200 text-amber-900 font-medium cursor-pointer transition-colors"
              >
                UPSC Aspirant
              </button>
              <button 
                onClick={() => applyPreset("techHustler")} 
                className="px-2.5 py-1 rounded bg-white hover:bg-slate-50 border border-amber-200 text-amber-900 font-medium cursor-pointer transition-colors"
              >
                Tech Hustler
              </button>
              <button 
                onClick={() => applyPreset("freelanceDesigner")} 
                className="px-2.5 py-1 rounded bg-white hover:bg-slate-50 border border-amber-200 text-amber-900 font-medium cursor-pointer transition-colors"
              >
                Freelancer
              </button>
            </div>
          </div>
        )}

        <div className="p-6 sm:p-8">
          
          {/* STEP 1: PERSONAL INFORMATION */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="input_name" className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">Full Name</label>
                  <input 
                    id="input_name"
                    type="text" 
                    placeholder="e.g. Priyesh Patel"
                    value={answers.name}
                    onChange={(e) => handleTextChange("name", e.target.value)}
                    className={`w-full text-sm px-3.5 py-2 rounded-lg border bg-slate-50 focus:bg-white focus:outline-none transition-all ${errors.name ? 'border-red-400 focus:ring-1 focus:ring-red-400 font-bold' : 'border-slate-200 focus:border-slate-400'}`}
                  />
                  {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="input_age" className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">Age</label>
                  <input 
                    id="input_age"
                    type="number" 
                    min={15} 
                    max={60}
                    value={answers.age}
                    onChange={(e) => handleTextChange("age", parseInt(e.target.value) || 21)}
                    className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="input_city" className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">City & State</label>
                  <input 
                    id="input_city"
                    type="text" 
                    placeholder="e.g. Pune, Maharashtra"
                    value={answers.city}
                    onChange={(e) => handleTextChange("city", e.target.value)}
                    className={`w-full text-sm px-3.5 py-2 rounded-lg border bg-slate-50 focus:bg-white focus:outline-none transition-all ${errors.city ? 'border-red-400' : 'border-slate-200 focus:border-slate-400'}`}
                  />
                  {errors.city && <p className="text-red-500 text-[10px] mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="input_status" className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">Current Status</label>
                  <select 
                    id="input_status"
                    value={answers.currentStatus}
                    onChange={(e) => handleTextChange("currentStatus", e.target.value)}
                    className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none transition-all font-mono"
                  >
                    <option value="Student">College Student</option>
                    <option value="Freelancing">Freelancing / Solo Gigs</option>
                    <option value="Working">Working (Employed)</option>
                    <option value="Unemployed">Job Hunting / Fresh Graduate</option>
                    <option value="Preparing for Exams">Exams Prep (UPSC, GATE, CAT)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="input_education" className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">Highest Education Level</label>
                  <input 
                    id="input_education"
                    type="text" 
                    placeholder="e.g. B.Tech Graduate, XII Standard"
                    value={answers.education}
                    onChange={(e) => handleTextChange("education", e.target.value)}
                    className={`w-full text-sm px-3.5 py-2 rounded-lg border bg-slate-50 focus:bg-white focus:outline-none transition-all ${errors.education ? 'border-red-400 font-bold' : 'border-slate-200 focus:border-slate-400'}`}
                  />
                  {errors.education && <p className="text-red-500 text-[10px] mt-1">{errors.education}</p>}
                </div>

                <div>
                  <label htmlFor="input_degree" className="block text-xs font-bold text-slate-800 uppercase tracking-wide mb-1.5">Stream / Major Specialization</label>
                  <input 
                    id="input_degree"
                    type="text" 
                    placeholder="e.g. Computer Science, Mechanical, Bachelor of Arts"
                    value={answers.degree}
                    onChange={(e) => handleTextChange("degree", e.target.value)}
                    className={`w-full text-sm px-3.5 py-2 rounded-lg border bg-slate-50 focus:bg-white focus:outline-none transition-all ${errors.degree ? 'border-red-400' : 'border-slate-200 focus:border-slate-400'}`}
                  />
                  {errors.degree && <p className="text-red-500 text-[10px] mt-1">{errors.degree}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: SKILLS ASSESSMENT */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600 border border-slate-150 flex gap-2">
                <Info className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                <span>Rate your competence from 1 (Complete Beginner) to 10 (Deep Field Expert). Overestimating your coding or communication skills results in unrealistic AI plans. Be objective.</span>
              </div>

              {SKILL_ITEMS.map((item) => (
                <div key={item.key} className="space-y-1 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                  <div className="flex justify-between items-baseline">
                    <label id={`skill_label_${item.key}`} className="text-xs font-bold text-slate-800">{item.label}</label>
                    <span className="font-mono text-sm font-bold text-indigo-600">{answers.skills[item.key]}/10</span>
                  </div>
                  <p className="text-[10px] text-slate-500">{item.desc}</p>
                  <div className="pt-2">
                    <input 
                      id={`skill_input_${item.key}`}
                      type="range"
                      min="1"
                      max="10"
                      value={answers.skills[item.key]}
                      onChange={(e) => handleSkillChange(item.key, parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 3: EXPRESSED INTERESTS */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600 border border-slate-150 flex gap-2">
                <Info className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                <span>Checking everything triggers shiny object warnings. Select ONLY paths you have spent continuous hours researching or are seriously pursuing.</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {INTEREST_ITEMS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleInterestChange(item.key)}
                    className={`p-4 rounded-xl text-left border transition-all hover:scale-[1.01] flex items-start space-x-3 cursor-pointer ${answers.interests[item.key] ? "border-indigo-600 bg-indigo-50/40 shadow-xs" : "border-slate-200 bg-white hover:bg-slate-50"}`}
                  >
                    <input 
                      type="checkbox"
                      checked={!!answers.interests[item.key]}
                      onChange={() => {}} // handled by button click
                      className="mt-1 accent-indigo-600 cursor-pointer h-4 w-4"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-950">{item.label}</div>
                      <div className="text-[10px] text-slate-500 mt-1 leading-normal">{item.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: FINANCIAL REALITY */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="p-3.5 bg-indigo-50 border border-indigo-150 rounded-xl text-xs text-indigo-900 flex gap-2">
                <Info className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Honest Financial Assessment:</span> Why and when does money matter? High urgency to earn dictates that you must bypass low-cash, slow-returns pipelines in favor of high-yield survival steps immediately.
                </div>
              </div>

              <div className="space-y-5">
                {FINANCIAL_ITEMS.map((item) => (
                  <div key={item.key} className="p-4 bg-slate-50/70 border border-slate-150 rounded-xl space-y-2">
                    <div className="flex justify-between items-baseline">
                      <label className="text-xs font-bold text-slate-800">{item.label}</label>
                      <span className="font-mono text-sm font-bold text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-2xs">{answers.financial[item.key]}/10</span>
                    </div>
                    <p className="text-[10px] text-slate-500">{item.desc}</p>
                    <div className="pt-2">
                      <input 
                        type="range"
                        min="1"
                        max="10"
                        value={answers.financial[item.key]}
                        onChange={(e) => handleFinancialChange(item.key, parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-950"
                      />
                      <div className="flex justify-between text-[9px] text-slate-400 mt-1.5 font-mono">
                        <span>{item.lowLabel}</span>
                        <span>{item.highLabel}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: PERSONALITY & PSYCHOLOGY */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-lg text-xs text-rose-900 flex gap-2">
                <Info className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                <span>Underestimating personal personality constraints (e.g. daily self-discipline or distraction rates) is the #1 reason why individuals fall off their roadmaps. Be strictly honest.</span>
              </div>

              <div className="space-y-5">
                {PERSONALITY_ITEMS.map((item) => (
                  <div key={item.key} className="p-4 bg-slate-50/70 border border-slate-150 rounded-xl space-y-2">
                    <div className="flex justify-between items-baseline">
                      <label className="text-xs font-bold text-slate-800">{item.label}</label>
                      <span className="font-mono text-sm font-bold text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-2xs">{answers.personality[item.key]}/10</span>
                    </div>
                    <p className="text-[10px] text-slate-500">{item.desc}</p>
                    <div className="pt-2">
                      <input 
                        type="range"
                        min="1"
                        max="10"
                        value={answers.personality[item.key]}
                        onChange={(e) => handlePersonalityChange(item.key, parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-950"
                      />
                      <div className="flex justify-between text-[9px] text-slate-400 mt-1.5 font-mono">
                        <span>{item.lowLabel}</span>
                        <span>{item.highLabel}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 6: GOAL PROFILE */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600 border border-slate-150 flex gap-2">
                <Info className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                <span>What actually drives you? You cannot chase money, freedom, stability, and family prestige simultaneously with equal priority. Clarify your relative drivers.</span>
              </div>

              <div className="space-y-5">
                {GOAL_ITEMS.map((item) => (
                  <div key={item.key} className="p-4 bg-slate-50/70 border border-slate-150 rounded-xl space-y-2">
                    <div className="flex justify-between items-baseline">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">{item.icon}</span>
                        <label className="text-xs font-bold text-slate-800">{item.label}</label>
                      </div>
                      <span className="font-mono text-sm font-bold text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-2xs">{answers.goals[item.key]}/10</span>
                    </div>
                    <p className="text-[10px] text-slate-500 pl-6">{item.desc}</p>
                    <div className="pt-2 pl-6">
                      <input 
                        type="range"
                        min="1"
                        max="10"
                        value={answers.goals[item.key]}
                        onChange={(e) => handleGoalChange(item.key, parseInt(e.target.value))}
                        className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-950"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 7: RAW SELF-REFLECTION & GUT FEELINGS */}
          {step === 7 && (
            <div className="space-y-6">
              <div className="p-4 bg-indigo-50 border border-indigo-150 rounded-xl text-xs text-indigo-900 space-y-2">
                <div className="flex gap-2 font-bold items-center">
                  <Sparkles className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>Deep Self-Auditing & Gut Checks</span>
                </div>
                <p className="leading-relaxed text-slate-700 font-sans">
                  Use this final section to write down your un-sanitized thought state. Be as brutally honest as humanly possible — your answers directly modulate the AI analysis.
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-50/70 border border-slate-150 p-4 rounded-xl space-y-4">
                  <label htmlFor="self_reflection_textarea" className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Raw Self-Reflection Context:
                  </label>
                  
                  <div className="text-[11px] text-slate-600 leading-relaxed font-mono space-y-2">
                    <p>💡 <strong className="text-slate-900">Guiding prompts for your reflection:</strong></p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>What is your actual gut feeling telling you about your path? Is there a gap in your skillset?</li>
                      <li>What are your actual perceived strengths or hidden/persistent weaknesses?</li>
                      <li><strong className="text-bold text-slate-900">If you had $100 Million (or ₹800 Crores) in your bank account today, what would you genuinely choose to do with your life?</strong></li>
                    </ul>
                  </div>

                  <textarea
                    id="self_reflection_textarea"
                    rows={6}
                    placeholder="Tell us honestly... (e.g., 'I think I am very good at talking to clients, but I am extremely inconsistent. If I had $100M, I would purchase a house in Mussoorie and paint landscapes, never thinking about exams or corporate jobs. My gut writes that I am prepared to work hard, but only for targets I actively care about.')"
                    value={answers.selfReflection}
                    onChange={(e) => handleTextChange("selfReflection", e.target.value)}
                    className={`w-full text-xs p-3.5 leading-relaxed rounded-xl border bg-white focus:outline-none transition-all resize-none font-sans ${errors.selfReflection ? "border-red-400 focus:ring-1 focus:ring-red-400 font-semibold" : "border-slate-200 focus:border-slate-400 focus:ring-1 focus:ring-indigo-100"}`}
                  />
                  
                  {errors.selfReflection && (
                    <p className="text-red-500 text-[10px] font-semibold mt-1 flex items-center gap-1">
                      <Info className="h-3 w-3 inline shrink-0" /> {errors.selfReflection}
                    </p>
                  )}

                  <div className="text-[10px] text-slate-400 text-right font-mono">
                    Characters entered: {answers.selfReflection?.length || 0} (minimum 10 required)
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Action Stepper Footer */}
        <div className="bg-slate-50 border-t border-slate-150 p-6 flex items-center justify-between">
          <button
            id="wizard_cancel_btn"
            type="button"
            onClick={step === 1 ? onCancel : handlePrev}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-950 flex items-center gap-1 cursor-pointer transition-colors"
          >
            {step === 1 ? "Exit" : <> <ArrowLeft className="h-3 w-3" /> Back </>}
          </button>

          <button
            id="wizard_next_btn"
            type="button"
            onClick={step === 7 ? handleSubmit : handleNext}
            className="px-5 py-2.5 rounded-lg bg-black hover:bg-slate-800 text-white font-medium text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            {step === 7 ? "Generate Reality Check" : "Next Section"} <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
