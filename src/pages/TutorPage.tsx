import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, ClinicalCaseScenario } from "../types";
import { CLINICAL_CASE_SCENARIOS } from "../data/prebuiltQuizzes";
import {
  Bot,
  Send,
  User,
  Sparkles,
  Trash2,
  Copy,
  Check,
  Stethoscope,
  Activity,
  Zap,
  HelpCircle,
  RefreshCw,
  Loader2,
  MessageSquare
} from "lucide-react";
import ReactMarkdown from "react-markdown";

export const TutorPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      role: "assistant",
      content:
        "Welcome to **SurgiPrep AI Attending Tutor**!\n\nI am your board-certified Surgical Education Mentor. How can I help you prepare for surgical rounds, ABSITE, or shelf exams today?\n\n* **Pimp Me on a Procedure**: Ask me to quiz you on Lap Chole, Appendectomy, or Trauma Laparotomy.\n* **Clinical Case Simulation**: Select a case scenario from the sidebar or present a patient.\n* **Anatomy & Safety Review**: Ask about Calot's Triangle, Hesselbach's Triangle, or the Lethal Triad.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      suggestedFollowUps: [
        "Pimp me on the steps of Laparoscopic Cholecystectomy",
        "What is the management of a Zone 1 Retroperitoneal Hematoma?",
        "Explain Strasberg's Critical View of Safety",
        "How do I manage acute limb ischemia?"
      ]
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [socraticMode, setSocraticMode] = useState(true);
  const [selectedCase, setSelectedCase] = useState<ClinicalCaseScenario | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          topic: selectedCase ? selectedCase.title : "General Surgery & ABSITE Prep",
          socraticMode,
        }),
      });

      const data = await response.json();

      if (data.text) {
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error(data.error || "Failed to receive AI response");
      }
    } catch (error: any) {
      console.error("Tutor API Error:", error);
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: "assistant",
        content: "⚠️ **Error connecting to SurgiPrep AI server.** Please ensure your API connection is active and try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const loadCaseScenario = (c: ClinicalCaseScenario) => {
    setSelectedCase(c);
    const casePrompt = `[CLINICAL CASE STUDY SIMULATION: ${c.title}]\n\nPatient: ${c.patientAgeGender}\nChief Complaint: ${c.chiefComplaint}\nVitals: BP ${c.vitals.bp}, HR ${c.vitals.hr}, RR ${c.vitals.rr}, Temp ${c.vitals.temp}, O2Sat ${c.vitals.o2sat}\n\nClinical Scenario: ${c.initialPrompt}`;
    handleSendMessage(casePrompt);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-1",
        role: "assistant",
        content: "Chat history cleared. What surgical topic or clinical vignette would you like to discuss next?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setSelectedCase(null);
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white tracking-tight">AI Surgery Tutor</h1>
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                Attending Mode
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Interactive Socratic questioning, clinical case presentation, and board exam rounds preparation.
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={() => setSocraticMode(!socraticMode)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
              socraticMode
                ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                : "bg-slate-800 text-slate-400 border-slate-700"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{socraticMode ? "Socratic Pimping ON" : "Standard Explainer"}</span>
          </button>

          <button
            onClick={clearChat}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-rose-400 hover:bg-slate-700 transition-colors"
            title="Clear Chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar: Case Studies & Quick Prompts */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Clinical Case Simulator Panel */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-cyan-400" />
              <span>Simulated Case Scenarios</span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Load an interactive clinical case to present to your attending:
            </p>

            <div className="space-y-2">
              {CLINICAL_CASE_SCENARIOS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => loadCaseScenario(c)}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                    selectedCase?.id === c.id
                      ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-300 font-semibold"
                      : "bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <div className="font-bold text-slate-100">{c.title}</div>
                  <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
                    <span>{c.specialty}</span>
                    <span className="text-cyan-400 font-mono">BP {c.vitals.bp}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Prompts Panel */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>High-Yield Board Prompts</span>
            </h3>
            <div className="space-y-2">
              {[
                "Pimp me on the steps of Laparoscopic Cholecystectomy",
                "What is the management of a Zone 1 Retroperitoneal Hematoma?",
                "Review the Critical View of Safety",
                "What are the indications for urgent splenectomy in blunt trauma?",
                "Explain the Alvarado Score for Appendicitis"
              ].map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="w-full text-left p-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-[11px] text-slate-300 hover:text-cyan-300 transition-colors flex items-center justify-between group"
                >
                  <span>{prompt}</span>
                  <Send className="w-3 h-3 text-slate-500 group-hover:text-cyan-400 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Main Chat Stream */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[650px] shadow-xl overflow-hidden">
          
          {/* Chat Messages Area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isUser
                        ? "bg-blue-600 text-white"
                        : "bg-cyan-600 text-white shadow-md shadow-cyan-500/20"
                    }`}
                  >
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  {/* Message Content Bubble */}
                  <div className={`max-w-[85%] space-y-2`}>
                    <div
                      className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                        isUser
                          ? "bg-blue-600 text-white rounded-tr-none"
                          : "bg-slate-800 border border-slate-700/80 text-slate-100 rounded-tl-none"
                      }`}
                    >
                      <div className="prose prose-invert max-w-none text-xs sm:text-sm">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    </div>

                    {/* Footer / Time / Copy */}
                    <div className={`flex items-center gap-2 text-[10px] text-slate-500 ${isUser ? "justify-end" : "justify-start"}`}>
                      <span>{msg.timestamp}</span>
                      {!isUser && (
                        <button
                          onClick={() => copyMessage(msg.id, msg.content)}
                          className="hover:text-slate-300 transition-colors"
                          title="Copy message"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>

                    {/* Suggested Follow-Ups */}
                    {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        {msg.suggestedFollowUps.map((sug, i) => (
                          <button
                            key={i}
                            onClick={() => handleSendMessage(sug)}
                            className="text-[11px] px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 transition-colors"
                          >
                            + {sug}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-3 text-slate-400 text-xs py-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-600/30 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
                <span>Attending surgeon is synthesizing response...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <div className="p-4 bg-slate-950 border-t border-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a surgical procedure, anatomical landmark, or clinical case..."
                className="flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-cyan-500/20"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
};
