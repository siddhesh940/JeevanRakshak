// ==========================================
// Emergency List Component — Ultra Premium v3
// ==========================================

import {
    Baby,
    Bone,
    Brain,
    CloudLightning,
    Heart,
    Microscope,
    Search,
    Skull,
    Stethoscope,
    Thermometer,
    Wind,
    X,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { EmergencyCategory, EmergencyGroup } from "../../types/emergency";
import { EmergencyCard } from "./EmergencyCard";

interface EmergencyListProps {
  categories: EmergencyCategory[];
}

const GROUP_CONFIG: {
  key: EmergencyGroup | "all";
  label: string;
  icon: typeof Heart;
}[] = [
  { key: "all", label: "All", icon: Search },
  { key: "trauma", label: "Trauma", icon: Bone },
  { key: "cardiac", label: "Cardiac", icon: Heart },
  { key: "respiratory", label: "Respiratory", icon: Wind },
  { key: "medical", label: "Medical", icon: Stethoscope },
  { key: "neurological", label: "Neurological", icon: Brain },
  { key: "toxicology", label: "Toxicology", icon: Skull },
  { key: "environmental", label: "Environmental", icon: Thermometer },
  { key: "pediatric", label: "Pediatric", icon: Baby },
  { key: "obstetric", label: "Obstetric", icon: Microscope },
  { key: "disaster", label: "Disaster", icon: CloudLightning },
];

export function EmergencyList({ categories }: EmergencyListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<EmergencyGroup | "all">(
    "all",
  );

  const filtered = useMemo(() => {
    let result = categories;

    if (selectedGroup !== "all") {
      result = result.filter((c) => c.group === selectedGroup);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }

    return result;
  }, [categories, selectedGroup, searchQuery]);

  const groupCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categories.forEach((c) => {
      counts[c.group] = (counts[c.group] || 0) + 1;
    });
    return counts;
  }, [categories]);

  return (
    <div className="space-y-5">
      {/* ── Search Bar ── */}
      <div className="relative group">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none group-focus-within:text-indigo-400 transition-colors"
        />
        <input
          type="text"
          placeholder="Search emergencies... (e.g., choking, burn, fracture)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-11 pr-10 py-3.5 input-premium"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-600/50 transition-colors"
          >
            <X size={12} />
          </button>
        )}
      </div>

      {/* ── Category Filter Chips ── */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-1 px-1">
        {GROUP_CONFIG.map(({ key, label, icon: Icon }) => {
          const isActive = selectedGroup === key;
          const count =
            key === "all" ? categories.length : groupCounts[key] || 0;

          return (
            <button
              key={key}
              onClick={() => setSelectedGroup(key)}
              className={`chip ${isActive ? "chip-active" : "chip-default"}`}
            >
              <Icon size={14} />
              <span>{label}</span>
              <span
                className={`text-[10px] font-bold min-w-[18px] h-[18px] rounded-md flex items-center justify-center ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-700/60 text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Results Header ── */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400 font-medium">
          {filtered.length === categories.length
            ? `${categories.length} procedures`
            : `${filtered.length} result${filtered.length !== 1 ? "s" : ""} found`}
        </p>
        {selectedGroup !== "all" && (
          <button
            onClick={() => setSelectedGroup("all")}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            Clear filter
          </button>
        )}
      </div>

      {/* ── Results Grid ── */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-800/50 border border-slate-700/20 flex items-center justify-center mb-4">
            <Search size={24} className="text-slate-600" />
          </div>
          <p className="font-bold text-slate-300">No emergencies found</p>
          <p className="text-sm text-slate-500 mt-1">
            Try a different search term or category
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
          {filtered.map((cat) => (
            <EmergencyCard key={cat.id} category={cat} />
          ))}
        </div>
      )}
    </div>
  );
}
