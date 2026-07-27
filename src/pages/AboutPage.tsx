import React from "react";
import {
  Stethoscope,
  ShieldCheck,
  Bot,
  BookOpen,
  Award,
  Sparkles,
  CheckCircle2,
  Heart,
  Target
} from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Surgical Education Methodology</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          About SurgiPrep AI
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          SurgiPrep AI is an advanced surgical learning platform engineered to help medical students, physician associate students, surgical interns, and residents master surgical anatomy, operative workflow, and board-level decision making.
        </p>
      </div>

      {/* Core Educational Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Socratic AI Attending</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Simulates the classic surgical "pimping" style on rounds in a supportive, educational manner to test your recall of surgical safety boundaries and anatomical landmarks.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Critical View of Safety</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Puts surgical safety first. Every procedure guide emphasizes key anatomical hazards, triangle boundaries, and complication prevention protocols.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">ABSITE & Board Alignment</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            All quizzes, flashcards, and clinical case vignettes are structured around standard American Board of Surgery (ABS) and USMLE Step 2/3 high-yield content.
          </p>
        </div>

      </div>

      {/* Curriculum Coverage Checklist */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-6 shadow-xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-cyan-400" />
          <span>Surgical Specialty Curriculum Coverage</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-slate-300">
          {[
            "General Surgery & Hepatobiliary",
            "Trauma & Damage Control Laparotomy",
            "Vascular & Endovascular Revascularization",
            "Surgical Oncology & Lymph Node Basins",
            "Pediatric Surgery & Congenital Anomalies",
            "Surgical Critical Care & Shock Management",
            "Cardiothoracic Surgery",
            "Neurosurgery & Intracranial Pressure",
            "Plastic & Wound Reconstructive Surgery"
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Academic Disclaimer */}
      <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl text-xs text-slate-400 space-y-2">
        <h4 className="font-bold text-slate-200">Academic & Institutional Note</h4>
        <p className="leading-relaxed">
          SurgiPrep AI is designed as a supplementary study tool for medical students and clinicians. It provides educational AI interactions powered by Google Gemini 3.6 Flash. Always consult official surgical textbooks (Sabiston, Schwartz, ACS Guidelines) and institutional attending oversight for patient care.
        </p>
      </div>

    </div>
  );
};
