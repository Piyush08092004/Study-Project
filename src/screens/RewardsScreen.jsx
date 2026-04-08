import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, Float, Center, ContactShadows } from '@react-three/drei';
import { ArrowLeft, Star } from 'lucide-react';
import { useStore } from '../store';

function Trophy({ url }) {
  const { scene } = useGLTF(url);
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <primitive object={scene} scale={2} rotation={[0.2, -0.5, 0]} position={[0, -1, 0]} />
    </Float>
  );
}

export default function RewardsScreen() {
  const navigate = useNavigate();
  const { points, badges, level } = useStore();

  const nextLevelThreshold = level * 500;
  const progressPercent = Math.min(100, Math.max(0, (points / nextLevelThreshold) * 100));

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="app-container"
      style={{ background: 'var(--bg-dark)', display: 'flex' }}
    >
      {/* 3D Half of Screen */}
      <div style={{ flex: 1, position: 'relative' }}>
        <div className="canvas-container">
          <Canvas camera={{ position: [0, 2, 8], fov: 40 }}>
            <Environment preset="city" />
            <ambientLight intensity={0.5} />
            <spotLight position={[5, 10, 5]} intensity={2} color="#facc15" />
            
            <Center position={[0, 0, 0]}>
              <Trophy url="https://static.poly.pizza/888b1cd8-271f-460a-8023-b1734c54d639.glb" />
            </Center>
            <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={10} blur={2} />
          </Canvas>
        </div>
      </div>

      {/* UI Half of Screen */}
      <div style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
        
        <div style={{ marginBottom: '2rem' }}>
          <button className="btn-glass" onClick={() => navigate('/home')} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            <ArrowLeft size={18} /> Hub
          </button>
        </div>

        <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
          <span className="text-gradient" style={{ backgroundImage: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>Trophy Room</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '3rem' }}>
          Track your progress across the Peblo universe.
        </p>

        {/* Grade Progress Bar */}
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ margin: 0, color: '#fbbf24' }}>Level {level}</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>{points} / {nextLevelThreshold} pts</p>
            </div>
            <div style={{ display: 'flex', gap: '4px' }}>
              <Star fill="#facc15" color="#facc15" size={24} />
            </div>
          </div>
          
          <div style={{ width: '100%', height: '12px', background: 'rgba(0,0,0,0.4)', borderRadius: '6px', overflow: 'hidden' }}>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1.5, type: 'spring' }}
              style={{ height: '100%', background: 'linear-gradient(90deg, #f59e0b, #fde047)', borderRadius: '6px' }} 
            />
          </div>
        </div>

        {/* Badges Lattice */}
        <h3 style={{ marginBottom: '1rem' }}>Unlocked Badges</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem' }}>
          {badges.map((badge, i) => (
            <motion.div 
              key={badge.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 + (i * 0.1), type: 'spring' }}
              className="glass-panel"
              style={{ padding: '1rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
            >
              <div style={{ fontSize: '2.5rem', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))' }}>
                {badge.icon}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{badge.name}</span>
            </motion.div>
          ))}
          
          {/* Locked badge placeholders */}
          {[1,2,3].map(n => (
            <div key={`locked-${n}`} className="glass-panel" style={{ padding: '1rem', textAlign: 'center', opacity: 0.3, borderStyle: 'dashed' }}>
              <div style={{ fontSize: '2.5rem', filter: 'grayscale(1)' }}>🔒</div>
              <span style={{ fontSize: '0.8rem' }}>???</span>
            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}
