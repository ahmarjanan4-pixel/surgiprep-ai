import React, { useState } from "react";
import { SurgicalTopic, SpecialtyType } from "../types";
import { SURGICAL_TOPICS } from "../data/surgicalTopics";
import { TopicDetailModal } from "../components/TopicDetailModal";
import {
  BookOpen,
  Search,
  Filter,
  Clock,
  ChevronRight,
  ShieldAlert,
  Tag,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export const TopicsPage: React.FC = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<SurgicalTopic | null>(null);

  const specialties: (string | SpecialtyType)[] = [
    "All",
    "General Surgery",
    "Trauma & Acute Care",
    "Vascular Surgery",
    "Pediatric Surgery",
    "Surgical Oncology"
  ];

  const filteredTopics = SURGICAL_TOPICS.filter((t) => {
    const matchesSpecialty = selectedSpecialty === "All" || t.specialty === selectedSpecialty;
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.anatomicalLandmarks.some((l) => l.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSpecialty && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Surgical Topics & Operative Guides</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprehensive procedure breakdowns, anatomical landmarks, Critical View of Safety, and intraoperative pitfalls.
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search procedures or landmarks..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Specialty Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Filter className="w-4 h-4 text-slate-500 shrink-0 mr-1" />
        {specialties.map((spec) => (
          <button
            key={spec}
            onClick={() => setSelectedSpecialty(spec)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors border ${
              selectedSpecialty === spec
                ? "bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20"
                : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
            }`}
          >
            {spec}
          </button>
        ))}
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTopics.map((topic) => (
          <div
            key={topic.id}
            onClick={() => setSelectedTopic(topic)}
            className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 cursor-pointer flex flex-col justify-between group shadow-lg"
          >
            <div className="space-y-4">
              
              {/* Badges */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {topic.specialty}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  {topic.estimatedReadTime}
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {topic.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                  {topic.shortDesc}
                </p>
              </div>

              {/* Landmarks */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                  Key Anatomical Landmarks:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {topic.anatomicalLandmarks.slice(0, 2).map((l, idx) => (
                    <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 truncate max-w-[200px]">
                      {l}
                    </span>
                  ))}
                  {topic.anatomicalLandmarks.length > 2 && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800/50 text-slate-500">
                      +{topic.anatomicalLandmarks.length - 2} more
                    </span>
                  )}
                </div>
              </div>

            </div>

            {/* Card Footer */}
            <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-cyan-400">
              <span>{topic.operativeSteps.length} Operative Steps</span>
              <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>View Guide</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>

          </div>
        ))}

        {filteredTopics.length === 0 && (
          <div className="col-span-full py-16 text-center bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3">
            <p className="text-slate-400 text-sm font-medium">No surgical topics matching your search filters.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedSpecialty("All");
              }}
              className="text-xs font-semibold text-cyan-400 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Topic Detail Modal */}
      <TopicDetailModal
        topic={selectedTopic}
        onClose={() => setSelectedTopic(null)}
      />

    </div>
  );
};
