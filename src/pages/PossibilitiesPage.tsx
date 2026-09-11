import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { possibilitiesData } from '../data/possibilities';
import { useTheme } from '../context/ThemeContext';
import PossibilitySidebar from '../components/possibilities/PossibilitySidebar';
import PossibilityGraph from '../components/possibilities/PossibilityGraph';
import PossibilityDetailPanel from '../components/possibilities/PossibilityDetailPanel';

export default function PossibilitiesPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [activeState, setActiveState] = useState<'minimal' | 'active'>('minimal');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleActivate = () => {
    setActiveState('active');
    setSelectedNodeId('sdes-core');
  };

  const handleSelectNode = (id: string) => {
    setSelectedNodeId(id);
  };

  const selectedNode = possibilitiesData.find((p) => p.id === selectedNodeId);

  return (
    <div style={{
      minHeight: '100svh',
      width: '100%',
      position: 'relative',
      background: isDark ? '#0B0E14' : '#f8fafc',
      color: isDark ? '#ffffff' : '#0f172a',
      overflow: 'hidden',
      paddingTop: '56px', // Account for navbar
      display: 'flex',
    }}>
      {/* Background elements */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: isDark ? 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 60%)' : 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.08) 0%, transparent 60%)',
        pointerEvents: 'none'
      }} />

      {activeState === 'minimal' ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10
          }}
          onClick={handleActivate}
        >
          <motion.div
            animate={{ boxShadow: ['0 0 20px rgba(139, 92, 246, 0.2)', '0 0 40px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(139, 92, 246, 0.2)'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '120px', height: '120px', borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(6,182,212,0.1))',
              border: '1px solid rgba(139,92,246,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '32px', backdropFilter: 'blur(10px)'
            }}
          >
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: '24px', letterSpacing: '-0.02em' }}>
              S<span style={{ color: '#8B5CF6' }}>D</span>ES
            </span>
          </motion.div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
            Structured Daily Execution System
          </h1>
          <p style={{ color: isDark ? '#94a3b8' : '#64748b', letterSpacing: '0.2em', fontSize: '11px', textTransform: 'uppercase', marginBottom: '40px' }}>
            · subtle particles · thin atmospheric lines · deep midnight bg ·
          </p>
          <div style={{
            padding: '12px 32px', borderRadius: '100px',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: '#06B6D4'
          }}>
            EXPLORE THE POSSIBILITIES
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          style={{ display: 'flex', width: '100%', height: 'calc(100svh - 56px)' }}
        >
          {/* Sidebar */}
          <div style={{ width: '300px', flexShrink: 0, height: '100%', zIndex: 20 }}>
            <PossibilitySidebar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedNodeId={selectedNodeId}
              onSelectNode={handleSelectNode}
            />
          </div>

          {/* Graph Engine Area */}
          <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            <PossibilityGraph
              searchQuery={searchQuery}
              selectedNodeId={selectedNodeId}
              onSelectNode={handleSelectNode}
            />
            {/* Top right controls */}
            <div style={{ position: 'absolute', top: 24, right: 24, zIndex: 30, display: 'flex', gap: '8px' }}>
              <button
                onClick={() => handleSelectNode('sdes-core')}
                style={{
                  background: 'rgba(11, 14, 20, 0.7)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px', padding: '8px 16px', color: '#fff', fontSize: '11px',
                  fontWeight: 600, letterSpacing: '0.05em', cursor: 'pointer', backdropFilter: 'blur(10px)'
                }}
              >
                CENTER SDES
              </button>
            </div>
          </div>

          {/* Detail Panel */}
          <AnimatePresence>
            {selectedNode && (
              <PossibilityDetailPanel
                node={selectedNode}
                onClose={() => setSelectedNodeId(null)}
                onSelectNode={handleSelectNode}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
