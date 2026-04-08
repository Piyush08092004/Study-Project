import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, Float, Cloud, Stars } from '@react-three/drei';

function Samachar({ url }) {
  const { scene } = useGLTF(url);
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <primitive object={scene} position={[0, -2, -2]} scale={1.5} rotation={[0, -0.5, 0]} />
    </Float>
  );
}

function FloatingWhale({ url }) {
  const { scene } = useGLTF(url);
  return (
    <Float speed={0.5} rotationIntensity={0.1} floatIntensity={2}>
      <primitive object={scene} position={[-6, 4, -8]} scale={0.5} rotation={[0.2, 1, 0.1]} />
    </Float>
  );
}

export default function NewsModeEntry() {
  const navigate = useNavigate();
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const d = new Date();
    setDateStr(d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }));
    
    // Auto-transition to news nuggets
    const timer = setTimeout(() => {
      navigate('/news');
    }, 4500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="app-container"
      style={{ background: 'linear-gradient(180deg, #1e3a8a, #0ea5e9)' }}
    >
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <Environment preset="dawn" />
          <ambientLight intensity={1} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#fffbeb" />
          
          <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} opacity={0.5} />
          <Cloud position={[4, 2, -10]} speed={0.2} opacity={0.5} />
          <Cloud position={[-4, 0, -10]} speed={0.2} opacity={0.5} />
          
          {/* Models */}
          <FloatingWhale url="https://static.poly.pizza/be5d0872-e2c3-45d1-bbee-44d6324e661f.glb" />
          <Samachar url="https://static.poly.pizza/b8ca84f2-02b2-4c84-92c0-b5f8b0eee90e.glb" />
        </Canvas>
      </div>

      <div className="ui-layer" style={{ padding: '3rem', position: 'relative' }}>
        {/* Date elegantly placed in the environment */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{ position: 'absolute', top: '3rem', right: '4rem', textAlign: 'right' }}
        >
          <p style={{ color: '#bae6fd', fontSize: '1.2rem', letterSpacing: '4px', textTransform: 'uppercase', margin: 0 }}>
            Today's World
          </p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 300, margin: 0 }}>{dateStr}</h2>
        </motion.div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="glass-panel" 
          style={{ 
            position: 'absolute', 
            bottom: '3rem', 
            left: '4rem', 
            padding: '1.5rem 3rem',
            background: 'rgba(255,255,255,0.1)'
          }}
        >
          <h1 style={{ fontSize: '2rem', margin: 0, fontWeight: 300 }}>
            <span className="text-gradient grad-samachar">Samachar's</span> Daily Nuggets
          </h1>
          <p style={{ color: '#e0f2fe', margin: '0.5rem 0 0 0' }}>Breathe in. Discover the world.</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
