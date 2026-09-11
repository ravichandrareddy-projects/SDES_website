import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { possibilitiesData, Possibility } from '../data/possibilities';
import { useTheme } from '../context/ThemeContext';
import PossibilitySidebar from '../components/possibilities/PossibilitySidebar';
import PossibilityGraph from '../components/possibilities/PossibilityGraph';
import PossibilityDetailPanel from '../components/possibilities/PossibilityDetailPanel';
import { Network, Grid, Search, Sparkles, Shield, BookOpen, Building2, Cpu, ArrowRight, Zap, CheckCircle2, AlertTriangle } from 'lucide-react';

const categories = [
  { id: 'ALL', label: 'All Modules (28)', color: '#8b5cf6', icon: Network },
  { id: 'Core', label: 'Core System (6)', color: '#8b5cf6', icon: Shield },
  { id: 'Personal', label: 'Personal Focus (6)', color: '#06b6d4', icon: Sparkles },
  { id: 'Education', label: 'Education (5)', color: '#10b981', icon: BookOpen },
  { id: 'Enterprise', label: 'Enterprise (5)', color: '#f59e0b', icon: Building2 },
  { id: 'AI', label: 'AI & Intelligence (6)', color: '#ec4899', icon: Cpu },
];

export default function PossibilitiesPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [viewMode, setViewMode] = useState<'grid' | 'graph'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const selectedNode = possibilitiesData.find((p) => p.id === selectedNodeId);

  const filteredNodes = possibilitiesData.filter((node) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      node.title.toLowerCase().includes(q) ||
      node.summary.toLowerCase().includes(q) ||
      node.category.toLowerCase().includes(q) ||
      node.problem.toLowerCase().includes(q);
    
    const matchesCategory =
      selectedCategory === 'ALL' ||
      node.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'core': return '#8b5cf6';
      case 'personal': return '#06b6d4';
      case 'education': return '#10b981';
      case 'enterprise': return '#f59e0b';
      case 'ai': return '#ec4899';
      default: return '#8b5cf6';
    }
  };

  return (
    <div className="min-h-screen w-full relative bg-transparent color-slate-100 pt-20 pb-16 flex flex-col font-sans select-none">
      {/* ── Hero Title Section ── */}
      <div className="max-w-7xl mx-auto px-6 w-full text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold uppercase tracking-widest mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          SDES Ecosystem Capabilities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Endless <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-500">Possibilities</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
        >
          Explore 28 specialized enforcement architectures designed to eliminate procrastination across personal goals, classrooms, software development, and enterprise zero-trust workspaces.
        </motion.p>
      </div>

      {/* ── Control & Filter Bar ── */}
      <div className="max-w-7xl mx-auto px-6 w-full mb-8">
        <div className="p-4 rounded-2xl bg-slate-950/70 border border-white/10 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 border ${
                    active
                      ? 'bg-purple-600 text-white border-purple-400 shadow-lg shadow-purple-900/50'
                      : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white hover:bg-slate-900 hover:border-white/20'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: active ? '#ffffff' : cat.color }} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search & View Mode Switcher */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            {/* Search Input */}
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search protocols..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/90 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/60 transition"
              />
            </div>

            {/* Toggle View Mode */}
            <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-white/10">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  viewMode === 'grid'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                Grid View
              </button>
              <button
                onClick={() => setViewMode('graph')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  viewMode === 'graph'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                Graph View
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main View Content ── */}
      <div className="max-w-7xl mx-auto px-6 w-full flex-1 relative">
        {viewMode === 'grid' ? (
          /* Grid Directory View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNodes.map((node: Possibility) => {
              const catColor = getCategoryColor(node.category);
              return (
                <motion.div
                  key={node.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedNodeId(node.id)}
                  className="p-6 rounded-2xl bg-slate-950/70 border border-white/10 hover:border-purple-500/50 transition-all duration-300 cursor-pointer backdrop-blur-xl flex flex-col justify-between group shadow-xl hover:shadow-2xl hover:shadow-purple-950/40 relative overflow-hidden"
                >
                  {/* Top category bar accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{ backgroundColor: catColor }}
                  />

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                        style={{ color: catColor, backgroundColor: `${catColor}15`, border: `1px solid ${catColor}30` }}
                      >
                        {node.category}
                      </span>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold uppercase ${
                          node.maturity === 'LIVE'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        }`}
                      >
                        {node.maturity}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                      {node.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">
                      {node.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 group-hover:text-white transition-colors">
                    <span className="font-mono text-[10px] text-purple-400 font-semibold">Explore Protocol</span>
                    <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
            {filteredNodes.length === 0 && (
              <div className="col-span-full py-20 text-center text-slate-500 text-sm">
                No matching protocols found for your query.
              </div>
            )}
          </div>
        ) : (
          /* Visual Graph View */
          <div className="w-full h-[650px] rounded-2xl bg-slate-950/60 border border-white/10 overflow-hidden relative backdrop-blur-xl">
            <PossibilityGraph
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
            />
          </div>
        )}
      </div>

      {/* Right Detail Panel Drawer */}
      <AnimatePresence>
        {selectedNode && (
          <PossibilityDetailPanel
            node={selectedNode}
            onClose={() => setSelectedNodeId(null)}
            onSelectNode={setSelectedNodeId}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
