import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, Float, Sparkles } from '@react-three/drei';

function Masti({ url }) {
  const { scene } = useGLTF(url);
  return (
    <Float speed={4} rotationIntensity={1} floatIntensity={2}>
      <primitive object={scene} position={[0, -1, 0]} scale={1.2} />
    </Float>
  );
}

export default function GameModeEntry() {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-transition after reveal to the game browse screen
    const timer = setTimeout(() => {
      navigate('/games');
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 1.5 }}
      transition={{ type: 'spring', damping: 20 }}
      className="app-container"
      style={{ background: 'linear-gradient(135deg, #4c1d95, #000)' }}
    >
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 1, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          {/* Neon lights */}
          <pointLight position={[5, 5, 5]} intensity={5} color="#f59e0b" />
          <pointLight position={[-5, -5, -5]} intensity={5} color="#ec4899" />
          <Sparkles count={200} scale={10} size={4} speed={0.4} color="#facc15" />
          
          {/* Chimpanzee Model */}
          <Masti url="https://static.poly.pizza/b2f66628-a646-48e5-9063-803ffbde0360.glb" />
        </Canvas>
      </div>

      <div className="ui-layer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="glass-panel" 
          style={{ padding: '2rem 3rem', textAlign: 'center', border: '2px solid var(--theme-masti)' }}
        >
          <motion.h1 
            animate={{ 
              textShadow: ["0 0 10px #f59e0b", "0 0 20px #ef4444", "0 0 10px #f59e0b"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: '3rem', margin: 0 }}
          >
            Masti's Arcade
          </motion.h1>
          <p style={{ color: '#facc15', fontSize: '1.2rem', marginTop: '1rem' }}>Get ready to play!</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
