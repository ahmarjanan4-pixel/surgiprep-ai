import React from "react";
import { Link } from "react-router-dom";
import {
  Bot,
  BookOpen,
  HelpCircle,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Stethoscope,
  Lightbulb,
  Award,
  Zap,
  Activity
} from "lucide-react";
import { SURGICAL_TOPICS } from "../data/surgicalTopics";

export const HomePage: React.FC = () => {
  const featuredTopics = SURGICAL_TOPICS.slice(0, 3);

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 md:py-16 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-b border-slate-800/80">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Pill Header */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI-Powered Surgical Education Engine</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Master Surgery with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
                SurgiPrep AI
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Interactive clinical case simulations, Socratic surgical attending tutor, step-by-step operative guides, and AI board exam quiz generators crafted for medical students and residents.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                to="/tutor"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 transition-all flex items-center justify-center gap-2 group"
              >
                <Bot className="w-5 h-5" />
                <span>Launch AI Surgery Tutor</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/quiz"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 hover:text-white transition-all font-semibold text-sm flex items-center justify-center gap-2"
              >
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <span>Generate Board Quiz</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Board-Certified Attending Prompting</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Critical View of Safety Focused</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                <span>ABSITE & USMLE Aligned</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Core Modules Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white tracking-tight">Core Surgical Learning Modules</h2>
          <p className="text-xs text-slate-400 mt-1">Select a module to start your surgical rotation review</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Module 1: AI Tutor */}
          <Link
            to="/tutor"
            className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 shadow-lg group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-white text-lg group-hover:text-cyan-400 transition-colors">
                    AI Surgery Tutor
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                    Socratic
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Practice oral board questions, discuss clinical case vignettes, and receive real-time Socratic feedback from your virtual surgical attending.
                </p>
              </div>
            </div>
            <div className="pt-4 flex items-center text-xs font-semibold text-cyan-400 gap-1 group-hover:translate-x-1 transition-transform">
              <span>Start Attending Chat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          {/* Module 2: Surgery Topics */}
          <Link
            to="/topics"
            className="bg-slate-900 border border-slate-800 hover:border-blue-500/50 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 shadow-lg group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg group-hover:text-blue-400 transition-colors mb-1">
                  Surgery Topics
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  High-yield operative step breakdowns, anatomical landmarks, safety zones, indications, and intraoperative complications.
                </p>
              </div>
            </div>
            <div className="pt-4 flex items-center text-xs font-semibold text-blue-400 gap-1 group-hover:translate-x-1 transition-transform">
              <span>Explore Topic Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          {/* Module 3: AI Quiz */}
          <Link
            to="/quiz"
            className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 shadow-lg group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg group-hover:text-indigo-400 transition-colors mb-1">
                  AI Board Quiz
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Generate customized USMLE / ABSITE style clinical case questions with detailed rationales and takeaway surgical pearls.
                </p>
              </div>
            </div>
            <div className="pt-4 flex items-center text-xs font-semibold text-indigo-400 gap-1 group-hover:translate-x-1 transition-transform">
              <span>Generate Custom Quiz</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          {/* Module 4: Flashcards */}
          <Link
            to="/flashcards"
            className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 shadow-lg group relative overflow-hidden flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg group-hover:text-emerald-400 transition-colors mb-1">
                  AI Flashcards
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Digital 3D flip cards covering high-yield surgical anatomy, golden board pearls, and essential operative steps.
                </p>
              </div>
            </div>
            <div className="pt-4 flex items-center text-xs font-semibold text-emerald-400 gap-1 group-hover:translate-x-1 transition-transform">
              <span>Review Flashcard Decks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>
      </section>

      {/* Daily Surgical Pearl Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Daily Surgical Pearl</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300">High-Yield ABSITE</span>
              </div>
              <h3 className="font-bold text-white text-base sm:text-lg">
                Strasberg's Critical View of Safety (CVS)
              </h3>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                "In Laparoscopic Cholecystectomy, never clip or cut any structure until Calot's triangle is cleared of fat, the lower 1/3 of the gallbladder is detached from the liver bed, and strictly TWO structures are seen entering the gallbladder."
              </p>
            </div>
          </div>

          <Link
            to="/topics"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 font-semibold text-xs flex items-center gap-2 transition-colors"
          >
            <span>Review Cholecystectomy Topic</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Featured Surgical Procedures */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Featured Surgical Procedures</h2>
            <p className="text-xs text-slate-400">Essential operative step guides for your surgical clerkship</p>
          </div>
          <Link to="/topics" className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1">
            <span>View All Topics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {topic.specialty}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-slate-500" />
                  {topic.estimatedReadTime}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-white text-base">{topic.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1">{topic.shortDesc}</p>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>{topic.operativeSteps.length} Operative Steps</span>
                <Link
                  to="/topics"
                  className="font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
