import React from "react";
import { Stethoscope, ShieldAlert, Heart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                <Stethoscope className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">SurgiPrep AI</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering medical students, surgical interns, and residents with board-certified level AI tutoring, high-yield surgical topics, and interactive case simulations.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-semibold text-slate-200 mb-3 text-xs uppercase tracking-wider">Learning Modules</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/tutor" className="hover:text-cyan-400 transition-colors">AI Surgery Attending Tutor</Link></li>
              <li><Link to="/topics" className="hover:text-cyan-400 transition-colors">Surgical Topics & Procedures</Link></li>
              <li><Link to="/quiz" className="hover:text-cyan-400 transition-colors">AI Board Quiz Generator</Link></li>
              <li><Link to="/flashcards" className="hover:text-cyan-400 transition-colors">Digital High-Yield Flashcards</Link></li>
            </ul>
          </div>

          {/* Column 3: Specialties */}
          <div>
            <h4 className="font-semibold text-slate-200 mb-3 text-xs uppercase tracking-wider">Surgical Specialties</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-slate-400">General Surgery & Biliary</span></li>
              <li><span className="text-slate-400">Trauma & Acute Care Surgery</span></li>
              <li><span className="text-slate-400">Vascular & Endovascular</span></li>
              <li><span className="text-slate-400">Pediatric & Surgical Oncology</span></li>
            </ul>
          </div>

          {/* Column 4: Medical Disclaimer */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800/80 text-xs text-slate-400 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-amber-400">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Educational Disclaimer</span>
            </div>
            <p className="leading-normal text-[11px]">
              SurgiPrep AI is designed exclusively for educational, study, and academic preparation purposes for medical students and clinicians. It does not constitute formal medical advice, clinical diagnosis, or treatment protocols.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} SurgiPrep AI. Built with Google Gemini 3.6 Flash & React.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted for Medical Excellence</span>
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
