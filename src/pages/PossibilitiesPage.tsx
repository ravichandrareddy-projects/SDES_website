import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { possibilitiesData } from '../data/possibilities';
import { useTheme } from '../context/ThemeContext';
import PossibilitySidebar from '../components/possibilities/PossibilitySidebar';
import PossibilityGraph from '../components/possibilities/PossibilityGraph';
import PossibilityDetailPanel from '../components/possibilities/PossibilityDetailPanel';
import { Network, Zap, Activity } from 'lucide-react';

export default function PossibilitiesPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('sdes-core');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSidebar, setShowSidebar] = useState(true);

  const handleSelectNode = (id: string) => {
    setSelectedNodeId(id);
  };

  const selectedNode = possibilitiesData.find((p) => p.id === selectedNodeId);

  return (
    <div
      style={{
        minHeight: '100svh',
        width: '100%',
        position: 'relative',
        background: 'transparent', // Transparent to reveal GlobalBackground falling matrix rain & aurora
        color: isDark ? '#ffffff' : '#0f172a',
        overflow: 'hidden',
        paddingTop: '56px', // Navbar height
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Protocol Status Bar */}
      <div className="w-full h-10 bg-slate-950/60 border-b border-white/10 px-6 flex items-center justify-between text-[11px] font-mono select-none z-30 backdrop-blur-xl">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]" />
            <span className="text-slate-300 font-bold tracking-wider">SDES POSSIBILITIES GRAPH ENGINE</span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-purple-400" />
              <strong className="text-white">28</strong> Active Modules
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <strong className="text-white">5</strong> Domains
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              100% Deterministic Lockdown
            </span>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="px-3 py-1 rounded-lg bg-slate-900/60 border border-white/10 hover:border-purple-500/50 text-slate-300 hover:text-white transition font-sans text-xs flex items-center gap-1.5 backdrop-blur-md"
          >
            <Network className="w-3.5 h-3.5 text-purple-400" />
            {showSidebar ? 'Hide Explorer' : 'Show Explorer'}
          </button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex w-full h-[calc(100svh-96px)] relative overflow-hidden">
        {/* Left Sidebar Explorer */}
        <AnimatePresence>
          {showSidebar && (
            <motion.div
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-80 flex-shrink-0 h-full z-20"
            >
              <PossibilitySidebar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedNodeId={selectedNodeId}
                onSelectNode={handleSelectNode}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Central Graph Visualizer Area */}
        <div className="flex-1 relative h-full">
          <PossibilityGraph
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            selectedNodeId={selectedNodeId}
            onSelectNode={handleSelectNode}
          />
        </div>

        {/* Right Detail Panel Drawer */}
        <AnimatePresence>
          {selectedNode && (
            <PossibilityDetailPanel
              node={selectedNode}
              onClose={() => setSelectedNodeId(null)}
              onSelectNode={handleSelectNode}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
