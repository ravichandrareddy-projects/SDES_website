import React from 'react';
import { motion } from 'framer-motion';
import { possibilitiesData, Possibility } from '../../data/possibilities';

interface PossibilityGraphProps {
  searchQuery: string;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
}

export default function PossibilityGraph({
  searchQuery,
  selectedNodeId,
  onSelectNode,
}: PossibilityGraphProps) {
  // Simple orbital node positions around center node (sdes-core)
  const centerNode = possibilitiesData.find((n) => n.id === 'sdes-core');
  const otherNodes = possibilitiesData.filter((n) => n.id !== 'sdes-core');

  const radius = 220;

  return (
    <div className="w-full h-full relative flex items-center justify-center bg-slate-950 overflow-hidden select-none">
      {/* Background SVG Grid and Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Orbit ring */}
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Connectors from center to orbit nodes */}
        {otherNodes.map((node, index) => {
          const angle = (index / otherNodes.length) * 2 * Math.PI - Math.PI / 2;
          const isSelected = selectedNodeId === node.id;
          return (
            <line
              key={node.id}
              x1="50%"
              y1="50%"
              x2={`calc(50% + ${Math.cos(angle) * radius}px)`}
              y2={`calc(50% + ${Math.sin(angle) * radius}px)`}
              stroke={isSelected ? '#8B5CF6' : 'rgba(255,255,255,0.1)'}
              strokeWidth={isSelected ? 2 : 1}
              strokeDasharray={isSelected ? undefined : '2 2'}
            />
          );
        })}
      </svg>

      {/* Center Node (SDES Core) */}
      {centerNode && (
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectNode(centerNode.id)}
          className={`absolute z-10 w-28 h-28 rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
            selectedNodeId === centerNode.id
              ? 'bg-purple-600/30 border-2 border-purple-400 shadow-2xl shadow-purple-500/50 backdrop-blur-md'
              : 'bg-slate-900/80 border border-purple-500/30 shadow-lg hover:border-purple-400 backdrop-blur-md'
          }`}
        >
          <span className="text-xs font-mono tracking-widest text-purple-400 uppercase font-bold">CORE</span>
          <span className="text-sm font-bold text-white text-center px-2">{centerNode.title}</span>
        </motion.div>
      )}

      {/* Satellite Orbital Nodes */}
      {otherNodes.map((node: Possibility, index: number) => {
        const angle = (index / otherNodes.length) * 2 * Math.PI - Math.PI / 2;
        const xOffset = Math.cos(angle) * radius;
        const yOffset = Math.sin(angle) * radius;
        const isSelected = selectedNodeId === node.id;
        const matchesSearch = searchQuery
          ? node.title.toLowerCase().includes(searchQuery.toLowerCase())
          : true;

        return (
          <motion.div
            key={node.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: matchesSearch ? 1 : 0.4, opacity: matchesSearch ? 1 : 0.3 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onSelectNode(node.id)}
            style={{
              transform: `translate(${xOffset}px, ${yOffset}px)`,
            }}
            className={`absolute z-20 w-36 p-3 rounded-xl border cursor-pointer backdrop-blur-md transition-all duration-300 ${
              isSelected
                ? 'bg-purple-900/40 border-purple-400 shadow-xl shadow-purple-500/30 ring-2 ring-purple-500/20'
                : 'bg-slate-900/70 border-white/10 hover:border-white/30 hover:bg-slate-900/90'
            }`}
          >
            <div className="text-[10px] font-mono text-cyan-400 mb-0.5">{node.category}</div>
            <div className="text-xs font-semibold text-white truncate">{node.title}</div>
            <div className="text-[9px] text-slate-400 mt-1 line-clamp-1">{node.summary}</div>
          </motion.div>
        );
      })}
    </div>
  );
}
