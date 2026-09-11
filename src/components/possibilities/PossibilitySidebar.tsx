import React from 'react';
import { Search, Shield, Cpu, BookOpen, Building2, Sparkles } from 'lucide-react';
import { possibilitiesData, Possibility } from '../../data/possibilities';

interface PossibilitySidebarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
}

export default function PossibilitySidebar({
  searchQuery,
  setSearchQuery,
  selectedNodeId,
  onSelectNode,
}: PossibilitySidebarProps) {
  const filtered = possibilitiesData.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'core':
        return <Shield className="w-4 h-4 text-purple-400" />;
      case 'domain':
        return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 'personal execution':
        return <Sparkles className="w-4 h-4 text-blue-400" />;
      case 'education':
        return <BookOpen className="w-4 h-4 text-emerald-400" />;
      case 'enterprise':
        return <Building2 className="w-4 h-4 text-amber-400" />;
      default:
        return <Cpu className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <aside className="w-full h-full flex flex-col bg-slate-950/80 backdrop-blur-md border-r border-white/10 p-4 select-none">
      <div className="mb-4">
        <h2 className="text-sm font-semibold tracking-wider text-slate-300 uppercase mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" /> Possibilities Explorer
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search nodes or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/90 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 transition"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
        {filtered.map((item: Possibility) => {
          const isSelected = item.id === selectedNodeId;
          return (
            <div
              key={item.id}
              onClick={() => onSelectNode(item.id)}
              className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'bg-purple-950/40 border-purple-500/50 shadow-lg shadow-purple-900/20'
                  : 'bg-slate-900/40 border-white/5 hover:border-white/20 hover:bg-slate-900/80'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(item.category)}
                  <span className="text-xs font-semibold text-white">{item.title}</span>
                </div>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                    item.maturity === 'LIVE'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                  }`}
                >
                  {item.maturity}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                {item.summary}
              </p>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-xs text-slate-500">
            No matching nodes found.
          </div>
        )}
      </div>
    </aside>
  );
}
