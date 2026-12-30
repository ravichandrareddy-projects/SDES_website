import React from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, Shield, AlertTriangle, Layers, Cpu, ArrowRight, Zap, Target, Lock, Activity } from 'lucide-react';
import { Possibility } from '../../data/possibilities';

interface PossibilityDetailPanelProps {
  node: Possibility;
  onClose: () => void;
  onSelectNode: (id: string) => void;
}

export default function PossibilityDetailPanel({
  node,
  onClose,
  onSelectNode,
}: PossibilityDetailPanelProps) {
  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'core': return '#8b5cf6';
      case 'personal': return '#06b6d4';
      case 'education': return '#10b981';
      case 'enterprise': return '#f59e0b';
      case 'ai': return '#ec4899';
      default: return '#a855f7';
    }
  };

  const color = getCategoryColor(node.category);

  return (
    <motion.div
      initial={{ x: 420, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 420, opacity: 0 }}
      transition={{ type: 'spring', damping: 24, stiffness: 220 }}
      className="w-full max-w-md h-full bg-slate-950/95 border-l border-white/10 p-6 overflow-y-auto flex flex-col z-40 shadow-2xl backdrop-blur-2xl select-none"
    >
      {/* Top Header Bar */}
      <div className="flex items-start justify-between pb-5 border-b border-white/10 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded"
              style={{ color, backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
            >
              {node.category} MODULE
            </span>
            <span
              className={`text-[9px] px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider ${
                node.maturity === 'LIVE'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
              }`}
            >
              {node.maturity}
            </span>
          </div>
          <h2 className="text-xl font-black text-white tracking-tight leading-tight">{node.title}</h2>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition border border-white/5"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-6 text-xs text-slate-300 flex-1">
        {/* Core Summary Card */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-2 relative overflow-hidden">
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ backgroundColor: color }}
          />
          <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-purple-400" /> Executive Overview
          </h4>
          <p className="text-slate-200 leading-relaxed font-medium">
            {node.summary}
          </p>
        </div>

        {/* Problem vs SDOES Solution */}
        <div className="grid grid-cols-1 gap-3">
          <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20">
            <h4 className="text-[10px] font-bold text-rose-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" /> The Procrastination Problem
            </h4>
            <p className="text-slate-300 leading-relaxed text-[11px]">{node.problem}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
            <h4 className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> SDOES Enforcement Solution
            </h4>
            <p className="text-slate-300 leading-relaxed text-[11px]">{node.solution}</p>
          </div>
        </div>

        {/* Execution Flow Diagram */}
        {node.howItWorks && (
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
            <h4 className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" /> Execution Protocol Flow
            </h4>
            <div className="font-mono text-[10px] text-cyan-300 bg-slate-950 p-2.5 rounded-lg border border-cyan-500/20 leading-relaxed">
              {node.howItWorks}
            </div>
          </div>
        )}

        {/* Technical Architecture */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-3">
          <div>
            <h4 className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" /> Technical Architecture
            </h4>
            <p className="font-mono text-[11px] text-purple-200 bg-purple-950/30 p-2 rounded-lg border border-purple-500/20">
              {node.architecture}
            </p>
          </div>

          {node.components && node.components.length > 0 && (
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Sub-Components & Daemons
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {node.components.map((comp, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/10 text-slate-300 text-[10px] font-mono"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Real World Example */}
        {node.realWorldExample && (
          <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20">
            <h4 className="text-[10px] font-bold text-purple-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-purple-400" /> Real-World Execution Scenario
            </h4>
            <p className="text-slate-300 italic text-[11px] leading-relaxed">
              "{node.realWorldExample}"
            </p>
          </div>
        )}

        {/* Security & Consent */}
        {node.security && (
          <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/20">
            <h4 className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" /> Security & Consent Rules
            </h4>
            <p className="text-slate-300 text-[11px] leading-relaxed mb-1">{node.security}</p>
            <p className="text-[10px] text-amber-300/80 italic font-mono">Consent: {node.consent}</p>
          </div>
        )}

        {/* Related Nodes Navigation */}
        {node.relatedNodes && node.relatedNodes.length > 0 && (
          <div className="pt-3 border-t border-white/10">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Connected Protocol Nodes
            </h4>
            <div className="flex flex-wrap gap-2">
              {node.relatedNodes.map((relId) => (
                <button
                  key={relId}
                  onClick={() => onSelectNode(relId)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-purple-950/80 border border-white/10 hover:border-purple-500/50 text-slate-300 hover:text-white transition-all duration-200 text-[11px] font-medium group"
                >
                  <span>{relId}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
