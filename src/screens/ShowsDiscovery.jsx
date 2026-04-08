import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, PlayCircle, Clock } from 'lucide-react';

const SHOWS = [
  { id: 1, title: 'The Whispering Woods', status: 'ONGOING', progress: 65, bg: '#064e3b', image: '🌲' },
  { id: 2, title: 'Starboy Journeys', status: 'NEW', progress: 0, bg: '#1e3a8a', image: '⭐' },
  { id: 3, title: 'Mystery of the Blue Cave', status: 'COMPLETED', progress: 100, bg: '#0f766e', image: '🌊' },
  { id: 4, title: 'Dragon Scales', status: 'ONGOING', progress: 20, bg: '#7f1d1d', image: '🐉' },
  { id: 5, title: 'Cloud Jumpers', status: 'NEW', progress: 0, bg: '#075985', image: '☁️' },
];

export default function ShowsDiscovery() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="app-container"
      style={{ background: 'var(--bg-dark)', padding: '2rem', display: 'flex', flexDirection: 'column' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn-glass" onClick={() => navigate('/home')}>
          <ArrowLeft size={20} /> Back to Hub
        </button>
        <h2 style={{ margin: 0, color: 'var(--theme-kahani)' }}>Peblo TV</h2>
      </div>

      {/* Winding Path Layout instead of a grid */}
      <div style={{ flex: 1, position: 'relative', marginTop: '3rem', overflowX: 'auto', overflowY: 'hidden', display: 'flex', alignItems: 'center', padding: '0 4rem' }}>
        
        {/* SVG Path visual connecting the stories */}
        <svg style={{ position: 'absolute', top: '50%', left: 0, width: '200%', height: '100px', transform: 'translateY(-50%)', zIndex: 0, pointerEvents: 'none' }}>
          <path d="M 0 50 Q 200 -50 400 50 T 800 50 T 1200 50 T 1600 50" fill="transparent" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="6" strokeDasharray="10 10" />
        </svg>

        <div style={{ display: 'flex', gap: '3rem', position: 'relative', zIndex: 1 }}>
          {SHOWS.map((show, index) => {
            // Alternating vertical offset
            const yOffset = index % 2 === 0 ? '-40px' : '40px';
            
            return (
              <motion.div 
                key={show.id}
                initial={{ opacity: 0, y: yOffset + 50 }}
                animate={{ opacity: 1, y: yOffset }}
                transition={{ delay: index * 0.2, type: 'spring' }}
                className="glass-panel"
                style={{ 
                  width: '280px', 
                  background: `linear-gradient(to bottom, rgba(255,255,255,0.1), ${show.bg})`,
                  padding: '1.5rem',
                  borderRadius: '24px',
                  cursor: 'pointer',
                  border: show.status === 'NEW' ? '2px solid #facc15' : '1px solid rgba(255,255,255,0.1)'
                }}
                whileHover={{ scale: 1.05, filter: 'brightness(1.2)' }}
              >
                {/* Status Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ 
                    background: show.status === 'NEW' ? '#facc15' : show.status === 'COMPLETED' ? '#10b981' : '#3b82f6',
                    color: show.status === 'NEW' ? '#000' : '#fff',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '0.7rem',
                    fontWeight: 'bold'
                  }}>
                    {show.status}
                  </span>
                  {show.progress > 0 && show.progress < 100 && (
                    <span style={{ fontSize: '0.8rem', color: '#a7f3d0' }}>{show.progress}% done</span>
                  )}
                </div>

                {/* Cover Art concept */}
                <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem', textShadow: '0 10px 20px rgba(0,0,0,0.5)' }}>
                  {show.image}
                </div>

                <h3 style={{ fontSize: '1.4rem', margin: '0 0 1rem 0', lineHeight: 1.2 }}>{show.title}</h3>

                {/* Progress Bar */}
                <div style={{ width: '100%', height: '6px', background: 'rgba(0,0,0,0.3)', borderRadius: '3px', marginBottom: '1.5rem' }}>
                  <div style={{ width: `${show.progress}%`, height: '100%', background: '#10b981', borderRadius: '3px' }} />
                </div>

                <button className="btn-glass" style={{ width: '100%', justifyContent: 'center' }}>
                  {show.progress === 0 ? <><PlayCircle size={18} /> Start Story</> : <><Clock size={18} /> Resume Journey</>}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
