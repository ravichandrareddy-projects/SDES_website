import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft, Clock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function PossibilitiesPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const accent = isDark ? '#a78bfa' : '#6366f1';
  const cyan = isDark ? '#00f0ff' : '#4f46e5';

  return (
    <div
      className="min-h-[85svh] w-full relative bg-transparent pt-28 pb-20 px-6 flex items-center justify-center"
      style={{ color: isDark ? '#ffffff' : '#0f172a' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          maxWidth: '640px',
          width: '100%',
          textAlign: 'center',
          padding: '48px 36px',
          borderRadius: '24px',
          background: isDark ? 'rgba(10, 12, 22, 0.72)' : 'rgba(255, 255, 255, 0.88)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          border: `1px solid ${isDark ? 'rgba(167, 139, 250, 0.25)' : 'rgba(99, 102, 241, 0.22)'}`,
          boxShadow: isDark
            ? '0 24px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(167, 139, 250, 0.12)'
            : '0 24px 60px rgba(15, 23, 42, 0.08)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '22px',
            padding: '6px 16px',
            borderRadius: '100px',
            background: `${accent}16`,
            border: `1px solid ${accent}45`,
            color: accent,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          <Clock size={13} />
          Coming Soon
        </div>

        <h1
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            margin: '0 0 16px',
            color: isDark ? '#ffffff' : '#0f172a',
          }}
        >
          Endless{' '}
          <span
            style={{
              backgroundImage: `linear-gradient(90deg, ${accent}, ${cyan})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Possibilities
          </span>
        </h1>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '15.5px',
            lineHeight: 1.7,
            color: isDark ? '#94a3b8' : '#475569',
            margin: '0 auto 30px',
            maxWidth: '480px',
          }}
        >
          We are crafting the interactive SDOES Ecosystem architecture showcase. Check back soon for upcoming focus modules and workflows.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 22px',
              borderRadius: '12px',
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '14px',
              background: isDark ? '#ffffff' : '#0f172a',
              color: isDark ? '#000000' : '#ffffff',
              border: 'none',
              boxShadow: `0 8px 24px ${cyan}25`,
            }}
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>

          <button
            type="button"
            onClick={() => {
              navigate('/');
              setTimeout(() => document.getElementById('download-section')?.scrollIntoView({ behavior: 'smooth' }), 300);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 22px',
              borderRadius: '12px',
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '14px',
              background: `${accent}18`,
              border: `1px solid ${accent}45`,
              color: isDark ? '#e9d5ff' : '#4338ca',
            }}
          >
            <Sparkles size={16} />
            Download SDOES V3
          </button>
        </div>
      </motion.div>
    </div>
  );
}
