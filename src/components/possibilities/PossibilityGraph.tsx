import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw, Shield, Sparkles, BookOpen, Building2, Cpu } from 'lucide-react';
import { possibilitiesData, Possibility } from '../../data/possibilities';

interface PossibilityGraphProps {
  searchQuery: string;
  selectedCategory: string;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
}

export default function PossibilityGraph({
  searchQuery,
  selectedCategory,
  selectedNodeId,
  onSelectNode,
}: PossibilityGraphProps) {
  const [zoomLevel, setZoomLevel] = useState(1);

  // Group nodes by category
  const categories = [
    { name: 'Core', color: '#8b5cf6', angle: -90, icon: Shield },
    { name: 'Personal', color: '#06b6d4', angle: -18, icon: Sparkles },
    { name: 'Education', color: '#10b981', angle: 54, icon: BookOpen },
    { name: 'Enterprise', color: '#f59e0b', angle: 126, icon: Building2 },
    { name: 'AI', color: '#ec4899', angle: 198, icon: Cpu },
  ];

  const centerNode = possibilitiesData.find((n) => n.id === 'sdes-core')!;
  const satelliteNodes = possibilitiesData.filter((n) => n.id !== 'sdes-core');

  // Calculate node positions around category clusters
  const getNodePos = (node: Possibility, index: number) => {
    const cat = categories.find((c) => c.name.toLowerCase() === node.category.toLowerCase()) || categories[0];
    const catIndex = categories.indexOf(cat);
    
    // Find items in same category
    const catItems = possibilitiesData.filter((n) => n.category.toLowerCase() === cat.name.toLowerCase());
    const itemIndex = catItems.findIndex((n) => n.id === node.id);
    
    const baseAngleRad = (cat.angle * Math.PI) / 180;
    const catRadius = 260;
    const catCenterX = Math.cos(baseAngleRad) * catRadius;
    const catCenterY = Math.sin(baseAngleRad) * catRadius;

    const spreadAngleRad = baseAngleRad + ((itemIndex - (catItems.length - 1) / 2) * 0.28);
    const subRadius = 140;

    const x = catCenterX + Math.cos(spreadAngleRad) * subRadius;
    const y = catCenterY + Math.sin(spreadAngleRad) * subRadius;

    return { x, y, catColor: cat.color };
  };

  return (
    <div className="w-full h-full relative flex items-center justify-center bg-slate-950 overflow-hidden select-none">
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(139, 92, 246, 0.25) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Control Buttons */}
      <div className="absolute top-4 right-4 z-30 flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-white/10 backdrop-blur-md">
        <button
          onClick={() => setZoomLevel((z) => Math.min(z + 0.2, 1.6))}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => setZoomLevel((z) => Math.max(z - 0.2, 0.6))}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            setZoomLevel(1);
            onSelectNode('sdes-core');
          }}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition"
          title="Reset View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Graph Area */}
      <motion.div
        animate={{ scale: zoomLevel }}
        transition={{ type: 'spring', damping: 20, stiffness: 150 }}
        className="relative flex items-center justify-center w-full h-full"
      >
        {/* SVG Connecting Web */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Connectors to 5 Category Hubs & Nodes */}
          {satelliteNodes.map((node, idx) => {
            const { x, y, catColor } = getNodePos(node, idx);
            const isSelected = selectedNodeId === node.id;
            const isCatMatch = selectedCategory === 'ALL' || node.category.toLowerCase() === selectedCategory.toLowerCase();

            return (
              <g key={node.id}>
                {/* Main line to center */}
                <line
                  x1="50%"
                  y1="50%"
                  x2={`calc(50% + ${x}px)`}
                  y2={`calc(50% + ${y}px)`}
                  stroke={isSelected ? catColor : isCatMatch ? `${catColor}40` : 'rgba(255,255,255,0.04)'}
                  strokeWidth={isSelected ? 2.5 : isCatMatch ? 1 : 0.5}
                  strokeDasharray={isSelected ? undefined : '3 3'}
                  filter={isSelected ? 'url(#glow)' : undefined}
                />
              </g>
            );
          })}
        </svg>

        {/* Center SDES Core Node */}
        {centerNode && (
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectNode(centerNode.id)}
            className={`absolute z-30 w-32 h-32 rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
              selectedNodeId === centerNode.id
                ? 'bg-purple-900/60 border-2 border-purple-400 shadow-[0_0_50px_rgba(139,92,246,0.6)] backdrop-blur-xl'
                : 'bg-slate-900/90 border border-purple-500/40 shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:border-purple-300 backdrop-blur-xl'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mb-1 border border-purple-400/40">
              <Shield className="w-5 h-5 text-purple-400" />
            </div>
            <span className="text-[10px] font-mono tracking-widest text-purple-400 font-bold uppercase">
              SDES KERNEL
            </span>
            <span className="text-xs font-black text-white text-center tracking-tight">SDES Core</span>
          </motion.div>
        )}

        {/* 27 Satellite Nodes */}
        {satelliteNodes.map((node, idx) => {
          const { x, y, catColor } = getNodePos(node, idx);
          const isSelected = selectedNodeId === node.id;
          const isCatMatch = selectedCategory === 'ALL' || node.category.toLowerCase() === selectedCategory.toLowerCase();
          const matchesSearch = searchQuery
            ? node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              node.summary.toLowerCase().includes(searchQuery.toLowerCase())
            : true;

          const isVisible = isCatMatch && matchesSearch;

          return (
            <motion.div
              key={node.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: isVisible ? (isSelected ? 1.15 : 1) : 0.4,
                opacity: isVisible ? 1 : 0.25,
              }}
              whileHover={{ scale: isVisible ? 1.15 : 0.5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelectNode(node.id)}
              className={`absolute z-20 w-36 p-2.5 rounded-xl border cursor-pointer backdrop-blur-md transition-all duration-300 ${
                isSelected
                  ? 'bg-slate-900 border-2 shadow-xl ring-2 ring-purple-500/30'
                  : 'bg-slate-900/80 border-white/10 hover:border-white/40 hover:bg-slate-900'
              }`}
              style={{
                transform: `translate(${x}px, ${y}px)`,
                borderColor: isSelected ? catColor : undefined,
                boxShadow: isSelected ? `0 0 25px ${catColor}50` : undefined,
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className="text-[9px] font-mono font-bold uppercase tracking-wider px-1 rounded"
                  style={{ color: catColor, backgroundColor: `${catColor}15` }}
                >
                  {node.category}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    node.maturity === 'LIVE'
                      ? 'bg-emerald-400 shadow-[0_0_6px_#10b981]'
                      : 'bg-cyan-400 shadow-[0_0_6px_#06b6d4]'
                  }`}
                />
              </div>
              <div className="text-[11px] font-bold text-white leading-tight truncate">{node.title}</div>
              <div className="text-[9px] text-slate-400 mt-1 line-clamp-1 leading-relaxed">
                {node.summary}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
