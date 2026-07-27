import React, { useState } from "react";
import { Flashcard } from "../types";
import { PREBUILT_FLASHCARDS } from "../data/prebuiltFlashcards";
import {
  Layers,
  Sparkles,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Loader2,
  Sliders,
  Flame,
  ThumbsUp,
  Meh,
  ThumbsDown
} from "lucide-react";

export const FlashcardsPage: React.FC = () => {
  const [flashcards, setFlashcards] = useState<Flashcard[]>(PREBUILT_FLASHCARDS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Rating state tracking
  const [masteredIds, setMasteredIds] = useState<number[]>([]);
  const [reviewIds, setReviewIds] = useState<number[]>([]);

  // Generator form
  const [generatorOpen, setGeneratorOpen] = useState(false);
  const [topic, setTopic] = useState("Laparoscopic Cholecystectomy & Biliary Anatomy");
  const [specialty, setSpecialty] = useState("General Surgery");
  const [generating, setGenerating] = useState(false);

  const currentCard = flashcards[currentIdx];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const markConfidence = (type: "easy" | "medium" | "hard") => {
    if (type === "easy") {
      if (!masteredIds.includes(currentCard.id)) {
        setMasteredIds((prev) => [...prev, currentCard.id]);
      }
    } else {
      if (!reviewIds.includes(currentCard.id)) {
        setReviewIds((prev) => [...prev, currentCard.id]);
      }
    }
    handleNext();
  };

  const generateAIFlashcards = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/flashcards/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          specialty,
          count: 6,
        }),
      });

      const data = await res.json();
      if (data.flashcards && data.flashcards.length > 0) {
        setFlashcards(data.flashcards);
        setCurrentIdx(0);
        setIsFlipped(false);
        setGeneratorOpen(false);
      } else {
        alert("Failed to generate AI flashcards. Please try again.");
      }
    } catch (e) {
      console.error(e);
      alert("Error generating flashcards.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Digital High-Yield Flashcards</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Active recall review for surgical anatomy, operative steps, and critical safety pearls.
            </p>
          </div>
        </div>

        <button
          onClick={() => setGeneratorOpen(!generatorOpen)}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-emerald-500/20 self-start md:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>{generatorOpen ? "Close Generator" : "Generate Custom Flashcards"}</span>
        </button>
      </div>

      {/* AI Generator Panel */}
      {generatorOpen && (
        <div className="bg-slate-900 border border-emerald-500/40 p-6 rounded-2xl space-y-4 animate-fadeIn shadow-xl">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <Sliders className="w-4 h-4" />
            <span>AI Flashcard Generator Parameters</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Specialty</label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option>General Surgery</option>
                <option>Trauma & Acute Care</option>
                <option>Vascular Surgery</option>
                <option>Pediatric Surgery</option>
                <option>Surgical Oncology</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Topic / Anatomy</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Inguinal Hernia Anatomy, Thyroidectomy"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={generateAIFlashcards}
              disabled={generating}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 text-white font-bold text-xs flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {generating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Flashcard Deck...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Flashcards</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Progress & Deck Status Bar */}
      <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900 border border-slate-800 px-5 py-3 rounded-xl">
        <span className="font-semibold text-emerald-400">
          Card {currentIdx + 1} of {flashcards.length}
        </span>
        <div className="flex items-center gap-4">
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {masteredIds.length} Mastered
          </span>
          <span className="text-amber-400 font-semibold flex items-center gap-1">
            <Flame className="w-3.5 h-3.5" />
            {reviewIds.length} Review Needed
          </span>
        </div>
      </div>

      {/* Interactive 3D Flip Card */}
      <div className="perspective-1000 min-h-[360px]">
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className={`w-full min-h-[360px] bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-8 cursor-pointer transition-all duration-500 shadow-2xl flex flex-col justify-between relative overflow-hidden select-none ${
            isFlipped ? "bg-slate-950 border-cyan-500/40" : ""
          }`}
        >
          {/* Card Category Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              {currentCard.category}
            </span>
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
              <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Click to Flip Card</span>
            </span>
          </div>

          {/* Card Body */}
          <div className="py-6 space-y-4">
            {!isFlipped ? (
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                  FRONT QUESTION / CONCEPT
                </span>
                <h3 className="text-lg sm:text-2xl font-bold text-white leading-relaxed">
                  {currentCard.front}
                </h3>
              </div>
            ) : (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                    BACK ANSWER & REASONING
                  </span>
                  <p className="text-sm sm:text-base text-slate-200 whitespace-pre-line leading-relaxed font-normal">
                    {currentCard.back}
                  </p>
                </div>

                {currentCard.keyPearl && (
                  <div className="bg-amber-950/30 p-4 rounded-xl border border-amber-800/40 flex items-start gap-2.5">
                    <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-200/90 font-medium">
                      {currentCard.keyPearl}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Card Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs text-slate-500">
            <span>Difficulty: <strong className="text-slate-300">{currentCard.difficulty}</strong></span>
            <span>{isFlipped ? "Showing Answer" : "Tap anywhere on card"}</span>
          </div>

        </div>
      </div>

      {/* Navigation & Confidence Rating Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        
        {/* Previous / Next buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={handlePrev}
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>
          <button
            onClick={handleNext}
            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Confidence Rating Buttons */}
        {isFlipped && (
          <div className="flex items-center gap-2 w-full sm:w-auto animate-fadeIn">
            <button
              onClick={() => markConfidence("hard")}
              className="flex-1 px-3 py-2 rounded-xl bg-rose-950/60 border border-rose-800/60 text-rose-300 text-xs font-semibold hover:bg-rose-900/60 flex items-center justify-center gap-1.5 transition-colors"
            >
              <ThumbsDown className="w-3.5 h-3.5" />
              <span>Hard</span>
            </button>
            <button
              onClick={() => markConfidence("medium")}
              className="flex-1 px-3 py-2 rounded-xl bg-amber-950/60 border border-amber-800/60 text-amber-300 text-xs font-semibold hover:bg-amber-900/60 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Meh className="w-3.5 h-3.5" />
              <span>Good</span>
            </button>
            <button
              onClick={() => markConfidence("easy")}
              className="flex-1 px-3 py-2 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-xs font-semibold hover:bg-emerald-900/60 flex items-center justify-center gap-1.5 transition-colors"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Easy</span>
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
