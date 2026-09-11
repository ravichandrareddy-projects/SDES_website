import React from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, Shield, AlertTriangle, Layers, Cpu, ArrowRight } from 'lucide-react';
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
  return (
    <motion.div
      initial={{ x: 350, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 350, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="w-96 h-full bg-slate-950/95 border-l border-white/10 p-5 overflow-y-auto flex flex-col z-30 shadow-2xl backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-white/10 mb-4">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase">
            {node.category}
          </span>
          <h2 className="text-lg font-bold text-white leading-tight mt-0.5">{node.title}</h2>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-5 text-xs text-slate-300 flex-1">
        {/* Summary */}
        <div>
          <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Summary
          </h4>
          <p className="bg-slate-900/60 p-3 rounded-lg border border-white/5 leading-relaxed text-slate-200">
            {node.summary}
          </p>
        </div>

        {/* Problem & Solution */}
        <div className="space-y-3">
          <div>
            <h4 className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" /> Problem
            </h4>
            <p className="text-slate-300 leading-relaxed pl-1">{node.problem}</p>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Solution
            </h4>
            <p className="text-slate-300 leading-relaxed pl-1">{node.solution}</p>
          </div>
        </div>

        {/* Architecture & Components */}
        <div className="bg-slate-900/40 p-3.5 rounded-lg border border-white/5 space-y-3">
          <div>
            <h4 className="text-[11px] font-semibold text-purple-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" /> Architecture
            </h4>
            <p className="font-mono text-[11px] text-purple-200">{node.architecture}</p>
          </div>

          {node.components && node.components.length > 0 && (
            <div>
              <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Key Components
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {node.components.map((comp, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded bg-purple-950/50 border border-purple-500/20 text-purple-300 text-[10px]"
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
          <div>
            <h4 className="text-[11px] font-semibold text-cyan-400 uppercase tracking-wider mb-1">
              Real World Example
            </h4>
            <p className="text-slate-300 italic leading-relaxed pl-2 border-l-2 border-cyan-500/40">
              "{node.realWorldExample}"
            </p>
          </div>
        )}

        {/* Security & Consent */}
        {node.security && (
          <div>
            <h4 className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> Security & Policy
            </h4>
            <p className="text-slate-300 leading-relaxed pl-1">{node.security}</p>
          </div>
        )}

        {/* Related Nodes */}
        {node.relatedNodes && node.relatedNodes.length > 0 && (
          <div className="pt-2 border-t border-white/10">
            <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Related Connections
            </h4>
            <div className="flex flex-wrap gap-2">
              {node.relatedNodes.map((relId) => (
                <button
                  key={relId}
                  onClick={() => onSelectNode(relId)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-purple-950/60 border border-white/10 hover:border-purple-500/40 text-slate-300 hover:text-white transition text-[11px]"
                >
                  <span>{relId}</span>
                  <ArrowRight className="w-3 h-3 text-purple-400" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
