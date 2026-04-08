import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronRight, Globe, Leaf } from 'lucide-react';
import { useStore } from '../store';

const NUGGETS = [
  { id: 1, topic: 'Animals', icon: <Leaf size={24} />, bgImage: 'url(https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80)', title: 'Penguins Found in New Colonies', fact: 'Satellite imaging has discovered new hidden colonies of Emperor penguins in Antarctica, bringing joy to scientists tracking animal populations.' },
  { id: 2, topic: 'Space', icon: <Globe size={24} />, bgImage: 'url(https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80)', title: 'A New Ring Around Jupiter?', fact: 'Astronomers using the James Webb telescope noticed a faint, sparkling ring of ice dust previously unseen around Jupiter.' },
  { id: 3, topic: 'Nature', icon: <Leaf size={24} />, bgImage: 'url(https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80)', title: 'The Oldest Tree Whispers', fact: 'A 5000-year-old tree in South America is teaching botanists how forests survived ancient climate changes.' }
];

export default function NewsNuggets() {
  const navigate = useNavigate();
  const { addPoints } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto progression logic
  useEffect(() => {
    const duration = 8000; // 8 seconds per nugget
    const interval = 50; // update every 50ms
    const step = (interval / duration) * 100;
    
    const timer = setInterval(() => {
      setProgress(p => {
        if (p + step >= 100) {
          handleNext();
          return 0;
        }
        return p + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < NUGGETS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setProgress(0);
    } else {
      addPoints(50); // Reward for finishing news
      navigate('/home'); 
    }
  };

  const currentNugget = NUGGETS[currentIndex];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="app-container"
      style={{ background: '#000', position: 'relative' }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentNugget.id}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: currentNugget.bgImage,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          {/* Dark gradient overlay for text readability */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 100%)' }} />
        </motion.div>
      </AnimatePresence>

      <div className="ui-layer" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Progress Bars */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '2rem' }}>
          {NUGGETS.map((n, i) => (
            <div key={n.id} style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px', overflow: 'hidden' }}>
              <motion.div 
                style={{ 
                  width: i === currentIndex ? `${progress}%` : i < currentIndex ? '100%' : '0%',
                  height: '100%',
                  background: '#fff'
                }}
              />
            </div>
          ))}
        </div>

        {/* Header Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="btn-glass" onClick={() => navigate('/home')} style={{ background: 'rgba(0,0,0,0.5)', border: 'none' }}>
            <ArrowLeft size={20} /> Leave
          </button>
          
          <div className="glass-panel" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.5)', border: 'none' }}>
            {currentNugget.icon} <span style={{ fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>{currentNugget.topic}</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', paddingBottom: '2rem' }}>
          <div style={{ maxWidth: '800px' }}>
            <AnimatePresence mode="wait">
              <motion.h1 
                key={`title-${currentNugget.id}`}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1rem', textShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
              >
                {currentNugget.title}
              </motion.h1>
            </AnimatePresence>
            
            <AnimatePresence mode="wait">
              <motion.p 
                key={`fact-${currentNugget.id}`}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ delay: 0.1 }}
                style={{ fontSize: '1.5rem', color: '#e2e8f0', lineHeight: 1.4, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
              >
                {currentNugget.fact}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Invisible Tap-to-Advance Overlay */}
      <div 
        style={{ position: 'absolute', inset: 0, zIndex: 20, cursor: 'pointer' }}
        onClick={handleNext}
      />
    </motion.div>
  );
}
