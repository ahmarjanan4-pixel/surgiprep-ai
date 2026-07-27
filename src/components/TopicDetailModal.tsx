import React, { useState } from "react";
import { SurgicalTopic } from "../types";
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  BookOpen,
  Clock,
  Tag,
  ChevronRight,
  ShieldAlert,
  Loader2
} from "lucide-react";
import ReactMarkdown from "react-markdown";

interface TopicDetailModalProps {
  topic: SurgicalTopic | null;
  onClose: () => void;
}

export const TopicDetailModal: React.FC<TopicDetailModalProps> = ({ topic, onClose }) => {
  const [activeTab, setActiveTab] = useState<"overview" | "steps" | "complications" | "ai-deepdive">("overview");
  const [deepDiveMarkdown, setDeepDiveMarkdown] = useState<string | null>(null);
  const [loadingDeepDive, setLoadingDeepDive] = useState(false);

  if (!topic) return null;

  const fetchAIDeepDive = async () => {
    if (deepDiveMarkdown) return;
    setLoadingDeepDive(true);
    try {
      const res = await fetch("/api/topics/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicName: topic.title,
          subTopic: topic.category,
        }),
      });
      const data = await res.json();
      if (data.markdown) {
        setDeepDiveMarkdown(data.markdown);
      } else {
        setDeepDiveMarkdown("Failed to load AI Deep Dive. Please try again.");
      }
    } catch (e) {
      setDeepDiveMarkdown("Error communicating with AI server. Check connection.");
    } finally {
      setLoadingDeepDive(false);
    }
  };

  const handleTabChange = (tab: "overview" | "steps" | "complications" | "ai-deepdive") => {
    setActiveTab(tab);
    if (tab === "ai-deepdive" && !deepDiveMarkdown && !loadingDeepDive) {
      fetchAIDeepDive();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Modal Header */}
        <div className="p-6 bg-slate-800/80 border-b border-slate-700/80 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {topic.specialty}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-700 text-slate-300">
                {topic.category}
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {topic.estimatedReadTime}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{topic.title}</h2>
            <p className="text-sm text-slate-300 mt-1">{topic.shortDesc}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6 overflow-x-auto">
          <button
            onClick={() => handleTabChange("overview")}
            className={`py-3 px-4 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "overview"
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Overview & Landmarks
          </button>
          <button
            onClick={() => handleTabChange("steps")}
            className={`py-3 px-4 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "steps"
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Operative Steps ({topic.operativeSteps.length})
          </button>
          <button
            onClick={() => handleTabChange("complications")}
            className={`py-3 px-4 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === "complications"
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Complications & Safety
          </button>
          <button
            onClick={() => handleTabChange("ai-deepdive")}
            className={`py-3 px-4 text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === "ai-deepdive"
                ? "border-cyan-400 text-cyan-300 bg-cyan-500/10"
                : "border-transparent text-cyan-400/80 hover:text-cyan-300"
            }`}
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>AI Deep Explainer</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Critical Anatomical Landmarks */}
              <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/80">
                <h3 className="text-base font-bold text-cyan-400 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-cyan-400" />
                  Critical Anatomical Landmarks
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {topic.anatomicalLandmarks.map((landmark, idx) => (
                    <div key={idx} className="flex items-start gap-2 bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{landmark}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Indications & Contraindications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-emerald-950/20 border border-emerald-800/40 p-4 rounded-xl">
                  <h4 className="font-bold text-emerald-400 text-sm mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Indications
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {topic.indications.map((ind, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{ind}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-rose-950/20 border border-rose-800/40 p-4 rounded-xl">
                  <h4 className="font-bold text-rose-400 text-sm mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Contraindications
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {topic.contraindications.map((c, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-rose-400 font-bold">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* High-Yield Board Exam Pearls */}
              <div className="bg-amber-950/20 border border-amber-800/50 p-5 rounded-xl">
                <h3 className="text-sm font-bold text-amber-400 mb-3 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  High-Yield Surgical Pearls
                </h3>
                <ul className="space-y-2 text-xs text-amber-200/90">
                  {topic.highYieldPearls.map((pearl, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-amber-900/30 p-3 rounded-lg border border-amber-700/30">
                      <span className="font-bold text-amber-400">★</span>
                      <span>{pearl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "steps" && (
            <div className="space-y-4">
              {topic.operativeSteps.map((step) => (
                <div key={step.stepNumber} className="bg-slate-800/60 p-5 rounded-xl border border-slate-700/80 relative">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-7 h-7 rounded-full bg-cyan-500 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0">
                      {step.stepNumber}
                    </span>
                    <h4 className="font-bold text-white text-base">{step.title}</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pl-10 mb-3">
                    {step.description}
                  </p>
                  
                  <div className="pl-10 flex flex-wrap gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-slate-900 text-cyan-300 border border-slate-700 font-mono">
                      Target Landmark: {step.keyLandmark}
                    </span>
                    {step.pitfallOrWarning && (
                      <span className="px-2.5 py-1 rounded-md bg-rose-950/60 text-rose-300 border border-rose-800/60 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-rose-400 shrink-0" />
                        <span>Pitfall: {step.pitfallOrWarning}</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "complications" && (
            <div className="space-y-4">
              {topic.complications.map((comp, idx) => (
                <div key={idx} className="bg-slate-800/60 p-5 rounded-xl border border-rose-900/30">
                  <div className="flex items-center gap-2 mb-2 text-rose-400 font-bold text-sm">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{comp.name}</span>
                  </div>
                  <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs text-slate-300">
                    <span className="font-semibold text-emerald-400">Prevention Strategy: </span>
                    {comp.prevention}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "ai-deepdive" && (
            <div className="space-y-4">
              {loadingDeepDive ? (
                <div className="py-12 flex flex-col items-center justify-center text-slate-400 gap-3">
                  <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
                  <p className="text-sm font-medium">Querying Gemini 3.6 Flash Surgical Expert Engine...</p>
                </div>
              ) : deepDiveMarkdown ? (
                <div className="prose prose-invert max-w-none text-xs text-slate-200 leading-relaxed bg-slate-950 p-5 rounded-xl border border-slate-800">
                  <ReactMarkdown>{deepDiveMarkdown}</ReactMarkdown>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white font-medium text-xs transition-colors"
          >
            Close Overview
          </button>
        </div>

      </div>
    </div>
  );
};
