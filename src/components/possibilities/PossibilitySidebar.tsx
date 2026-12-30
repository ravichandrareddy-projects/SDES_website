import React from 'react';
import { Search, Shield, Cpu, BookOpen, Building2, Sparkles, Network, Filter } from 'lucide-react';
import { possibilitiesData, Possibility } from '../../data/possibilities';

interface PossibilitySidebarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
}

const categories = [
  { id: 'ALL', label: 'All (28)', color: '#a855f7' },
  { id: 'Core', label: 'Core System (6)', color: '#8b5cf6' },
  { id: 'Personal', label: 'Personal (6)', color: '#06b6d4' },
  { id: 'Education', label: 'Education (5)', color: '#10b981' },
  { id: 'Enterprise', label: 'Enterprise (5)', color: '#f59e0b' },
  { id: 'AI', label: 'AI & Automations (6)', color: '#ec4899' },
];

export default function PossibilitySidebar({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedNodeId,
  onSelectNode,
}: PossibilitySidebarProps) {
  const filtered = possibilitiesData.filter((item) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q);
    
    const matchesCategory =
      selectedCategory === 'ALL' ||
      item.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'core': return '#8b5cf6';
      case 'personal': return '#06b6d4';
      case 'education': return '#10b981';
      case 'enterprise': return '#f59e0b';
      case 'ai': return '#ec4899';
      default: return '#94a3b8';
    }
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'core': return <Shield className="w-3.5 h-3.5 text-purple-400" />;
      case 'personal': return <Sparkles className="w-3.5 h-3.5 text-cyan-400" />;
      case 'education': return <BookOpen className="w-3.5 h-3.5 text-emerald-400" />;
      case 'enterprise': return <Building2 className="w-3.5 h-3.5 text-amber-400" />;
      case 'ai': return <Cpu className="w-3.5 h-3.5 text-pink-400" />;
      default: return <Network className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <aside className="w-full h-full flex flex-col bg-slate-950/90 backdrop-blur-xl border-r border-white/10 p-4 select-none">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30">
              <Network className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xs font-bold tracking-widest text-white uppercase">SDOES Possibilities</h2>
              <span className="text-[10px] text-purple-400 font-mono">28 System Modules</span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-purple-950/80 text-purple-300 border border-purple-500/30">
            {filtered.length} NODES
          </span>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search 28 protocols..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/90 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/40 transition"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all duration-200 border ${
                  active
                    ? 'bg-purple-950/60 border-purple-400 text-white shadow-md shadow-purple-900/40'
                    : 'bg-slate-900/50 border-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Node List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        {filtered.map((item: Possibility) => {
          const isSelected = item.id === selectedNodeId;
          const catColor = getCategoryColor(item.category);
          return (
            <div
              key={item.id}
              onClick={() => onSelectNode(item.id)}
              className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 relative group overflow-hidden ${
                isSelected
                  ? 'bg-slate-900 border-purple-500/80 shadow-lg shadow-purple-950/50 ring-1 ring-purple-500/30'
                  : 'bg-slate-900/40 border-white/5 hover:border-white/20 hover:bg-slate-900/70'
              }`}
            >
              {/* Category accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1 transition-all duration-200"
                style={{ backgroundColor: isSelected ? catColor : 'transparent' }}
              />

              <div className="flex items-center justify-between mb-1 pl-1">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(item.category)}
                  <span className="text-xs font-semibold text-white group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </span>
                </div>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-mono uppercase tracking-wider ${
                    item.maturity === 'LIVE'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : item.maturity === 'PROTOTYPE'
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      : item.maturity === 'NEAR_TERM'
                      ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}
                >
                  {item.maturity}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed pl-1">
                {item.summary}
              </p>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-xs text-slate-500 flex flex-col items-center gap-2">
            <Filter className="w-6 h-6 text-slate-600 mb-1" />
            No possibilities match your current filter.
          </div>
        )}
      </div>
    </aside>
  );
}
