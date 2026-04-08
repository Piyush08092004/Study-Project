import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Float, PresentationControls } from '@react-three/drei';

function MascotModel({ url, position, rotation, scale, floatSpeed, floatRange }) {
  const { scene } = useGLTF(url);
  return (
    <Float speed={floatSpeed} rotationIntensity={0.5} floatIntensity={floatRange}>
      <primitive object={scene} position={position} rotation={rotation} scale={scale} />
    </Float>
  );
}

export default function SplashOnboarding() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState('splash'); // splash | onboarding

  // Masti (Game), Kahani (Story), Samachar (News)
  const models = [
    { name: 'Masti (Game)', url: 'https://static.poly.pizza/b2f66628-a646-48e5-9063-803ffbde0360.glb', pos: [-2.5, -1, 0] },
    { name: 'Kahani (Story)', url: 'https://static.poly.pizza/321c031a-ff6e-4cdb-9497-f386e41ed68f.glb', pos: [0, -1, 1] },
    { name: 'Samachar (News)', url: 'https://static.poly.pizza/b8ca84f2-02b2-4c84-92c0-b5f8b0eee90e.glb', pos: [2.5, -1, 0] },
  ];

  useEffect(() => {
    // Auto transition from splash to onboarding
    if (phase === 'splash') {
      const timer = setTimeout(() => setPhase('onboarding'), 3000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="app-container"
      style={{ background: 'var(--bg-dark)' }}
    >
      {phase === 'splash' ? (
        <motion.div 
          key="splash"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.2, opacity: 0 }}
          style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}
        >
          {/* Fallback Animated Logo if Video missing */}
          <motion.div 
            animate={{ 
              rotate: [0, 10, -10, 0],
              filter: ["hue-rotate(0deg)", "hue-rotate(90deg)"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: '4rem', fontWeight: 800, color: 'white' }}
          >
            <span className="text-gradient grad-primary">PEBLO</span>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div 
          key="onboarding"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ width: '100%', height: '100%', position: 'relative' }}
        >
          {/* 3D Environment */}
          <div className="canvas-container">
            <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
              <Environment preset="sunset" />
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} intensity={2} />
              
              <PresentationControls global rotation={[0.13, 0, 0]} polar={[-0.4, 0.2]} azimuth={[-1, 0.75]} config={{ mass: 2, tension: 400 }}>
                {models.map((m, i) => (
                  <MascotModel key={i} url={m.url} position={m.pos} rotation={[0, -0.2, 0]} scale={0.8} floatSpeed={2 + i} floatRange={0.5} />
                ))}
                
                {/* A glowing floating platform below them */}
                <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[4, 4, 0.2, 32]} />
                  <meshStandardMaterial color="#3b82f6" emissive="#1d4ed8" emissiveIntensity={0.5} transparent opacity={0.8} />
                </mesh>
              </PresentationControls>
            </Canvas>
          </div>

          {/* HTML Overlay */}
          <div className="ui-layer" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div className="glass-panel" style={{ padding: '1.5rem 2rem', maxWidth: '400px' }}>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome to <span className="text-gradient grad-primary">Peblo</span></h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: 1.5 }}>
                Meet Masti, Kahani, and Samachar. They will be your guides in a connected universe of play, stories, and knowledge!
              </p>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
              <button className="btn-glass btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.5rem' }} onClick={() => navigate('/home')}>
                Enter World ✨
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
