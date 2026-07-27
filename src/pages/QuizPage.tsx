import React, { useState } from "react";
import { QuizQuestion, QuizData } from "../types";
import { PREBUILT_QUIZZES } from "../data/prebuiltQuizzes";
import {
  HelpCircle,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  Lightbulb,
  Loader2,
  Sliders,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";

export const QuizPage: React.FC = () => {
  const [activeQuiz, setActiveQuiz] = useState<QuizData>(PREBUILT_QUIZZES[0]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Custom AI Quiz Generator State
  const [specialty, setSpecialty] = useState("General Surgery");
  const [customTopic, setCustomTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Medical Student Level");
  const [numQuestions, setNumQuestions] = useState(3);
  const [generating, setGenerating] = useState(false);
  const [generatorOpen, setGeneratorOpen] = useState(false);

  const currentQ = activeQuiz.questions[currentQuestionIdx];

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);

    if (selectedAnswer === currentQ.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < activeQuiz.questions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizFinished(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  const generateAIQuiz = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specialty,
          topic: customTopic || "High-Yield Board Vignettes",
          difficulty,
          numQuestions,
        }),
      });

      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setActiveQuiz(data);
        restartQuiz();
        setGeneratorOpen(false);
      } else {
        alert("Failed to generate custom quiz. Please try again.");
      }
    } catch (e) {
      console.error(e);
      alert("Error generating quiz. Using prebuilt quiz bank.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">AI Surgical Board Quiz</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              USMLE & ABSITE style clinical vignettes with step-by-step rationales and high-yield pearls.
            </p>
          </div>
        </div>

        <button
          onClick={() => setGeneratorOpen(!generatorOpen)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-2 transition-colors shadow-md shadow-indigo-500/20 self-start md:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>{generatorOpen ? "Close Generator" : "Generate Custom AI Quiz"}</span>
        </button>
      </div>

      {/* AI Quiz Custom Generator Panel */}
      {generatorOpen && (
        <div className="bg-slate-900 border border-indigo-500/40 p-6 rounded-2xl space-y-4 animate-fadeIn shadow-xl">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
            <Sliders className="w-4 h-4" />
            <span>AI Quiz Parameter Configuration</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Specialty</label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option>General Surgery</option>
                <option>Trauma & Acute Care</option>
                <option>Vascular Surgery</option>
                <option>Pediatric Surgery</option>
                <option>Surgical Oncology</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Topic / Procedure</label>
              <input
                type="text"
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                placeholder="e.g. Acute Appendicitis, Thyroidectomy"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Target Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option>Medical Student Level</option>
                <option>Surgical Intern Level</option>
                <option>Senior Resident / ABSITE Level</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={generateAIQuiz}
              disabled={generating}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {generating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Board Questions...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Quiz Now</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Main Quiz Area */}
      {!quizFinished ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          
          {/* Progress & Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 text-xs">
            <span className="font-semibold text-indigo-400">
              Question {currentQuestionIdx + 1} of {activeQuiz.questions.length}
            </span>
            <span className="text-slate-400">
              Quiz: {activeQuiz.quizTitle}
            </span>
            <span className="font-bold text-emerald-400">
              Score: {score} / {currentQuestionIdx + (isAnswerSubmitted ? 1 : 0)}
            </span>
          </div>

          {/* Clinical Vignette */}
          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/80 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Clinical Case Presentation
            </span>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              {currentQ.vignette}
            </p>
          </div>

          {/* Question Text */}
          <h3 className="font-bold text-white text-sm sm:text-base">
            {currentQ.questionText}
          </h3>

          {/* Options List */}
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrect = idx === currentQ.correctAnswerIndex;

              let optionStyle = "bg-slate-800/60 border-slate-700/60 text-slate-200 hover:bg-slate-800 hover:border-slate-600";

              if (isAnswerSubmitted) {
                if (isCorrect) {
                  optionStyle = "bg-emerald-950/60 border-emerald-500/80 text-emerald-300 font-semibold";
                } else if (isSelected) {
                  optionStyle = "bg-rose-950/60 border-rose-500/80 text-rose-300 font-semibold";
                } else {
                  optionStyle = "bg-slate-900/40 border-slate-800/40 text-slate-500 opacity-60";
                }
              } else if (isSelected) {
                optionStyle = "bg-indigo-600/20 border-indigo-500 text-indigo-300 font-semibold";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswerSubmitted}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-3 ${optionStyle}`}
                >
                  <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="flex-1">{option}</span>
                  {isAnswerSubmitted && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {isAnswerSubmitted && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Answer Action Button */}
          {!isAnswerSubmitted ? (
            <div className="pt-2 flex justify-end">
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-cyan-500/20"
              >
                Submit Answer
              </button>
            </div>
          ) : (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              
              {/* Clinical Explanation Box */}
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 font-bold text-cyan-400 text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Clinical Rationale</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentQ.explanation}
                </p>
              </div>

              {/* Takeaway Pearl */}
              <div className="bg-amber-950/20 p-4 rounded-xl border border-amber-800/40 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-amber-400 text-xs">High-Yield Takeaway Pearl: </span>
                  <span className="text-xs text-amber-200/90">{currentQ.takeawayPearl}</span>
                </div>
              </div>

              {/* Next Question Button */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs sm:text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span>{currentQuestionIdx < activeQuiz.questions.length - 1 ? "Next Question" : "Complete Quiz & View Score"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>
      ) : (
        /* Quiz Finished Score Card */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-3xl font-extrabold text-white">Quiz Completed!</h2>
            <p className="text-sm text-slate-400 mt-1">Here is your performance breakdown</p>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 max-w-sm mx-auto space-y-2">
            <div className="text-4xl font-extrabold text-cyan-400">
              {Math.round((score / activeQuiz.questions.length) * 100)}%
            </div>
            <p className="text-xs text-slate-300 font-medium">
              You answered {score} out of {activeQuiz.questions.length} questions correctly.
            </p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={restartQuiz}
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center gap-2 transition-colors border border-slate-700"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
