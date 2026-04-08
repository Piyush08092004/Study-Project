import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Hand, Search, Trophy } from 'lucide-react';
import { useStore } from '../store';

const GAMES = [
  { id: 1, title: 'Math Blaster', category: 'Math', bg: 'linear-gradient(45deg, #ef4444, #f97316)', desc: 'Solve quickly to launch the rocket!' },
  { id: 2, title: 'Geo Safari', category: 'Geography', bg: 'linear-gradient(45deg, #10b981, #3b82f6)', desc: 'Find the hidden animals around the globe.' },
  { id: 3, title: 'Science Lab', category: 'Science', bg: 'linear-gradient(45deg, #8b5cf6, #d946ef)', desc: 'Mix potions to see explosive reactions!' },
  { id: 4, title: 'Word Wizard', category: 'Mixed', bg: 'linear-gradient(45deg, #0ea5e9, #6366f1)', desc: 'Spell words to defeat the dragon.' }
];

export default function GameBrowse() {
  const navigate = useNavigate();
  const { streak, points } = useStore();
  const [filter, setFilter] = useState('All');
  
  const filteredGames = filter === 'All' ? GAMES : GAMES.filter(g => g.category.includes(filter) || g.category === 'Mixed');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="app-container"
      style={{ background: 'var(--bg-dark)', padding: '2rem', display: 'flex', flexDirection: 'column' }}
    >
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <button className="btn-glass" onClick={() => navigate('/home')}>
          <ArrowLeft size={20} /> Back to Hub
        </button>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="glass-panel" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', fontWeight: 'bold' }}>
            🔥 Streak: {streak} Days
          </div>
          <div className="glass-panel" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#f8fafc', fontWeight: 'bold' }}>
            <Trophy size={18} color="#eab308" /> {points} pts
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {['All', 'Math', 'Geography', 'Science', 'Mixed'].map(cat => (
          <button 
            key={cat}
            className="btn-glass"
            style={{ 
              background: filter === cat ? 'rgba(245, 158, 11, 0.3)' : '',
              borderColor: filter === cat ? '#f59e0b' : ''
            }}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Game Gallery */}
      <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', flex: 1, paddingBottom: '1rem', alignItems: 'center' }}>
        <AnimatePresence mode="popLayout">
          {filteredGames.map((game, i) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              key={game.id}
              className="glass-panel"
              style={{ 
                minWidth: '350px', 
                height: '400px', 
                background: game.bg,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.5rem',
                position: 'relative',
                overflow: 'hidden'
              }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
            >
              {/* Glass overlay pattern */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(5px)' }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <span style={{ background: 'rgba(0,0,0,0.5)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  {game.category}
                </span>
                <h2 style={{ fontSize: '2.5rem', margin: '1rem 0 0.5rem 0', textShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
                  {game.title}
                </h2>
                <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>{game.desc}</p>
              </div>

              <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '1rem' }}>
                <button className="btn-primary" style={{ flex: 1, padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'center', gap: '8px', border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
                  <Play size={20} fill="currentColor" /> Play
                </button>
                <button className="btn-glass" style={{ borderRadius: '12px' }}>
                  <Hand size={20} /> Resume
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
