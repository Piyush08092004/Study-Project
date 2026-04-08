import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useGLTF, Environment, Float, Sky, Sparkles } from '@react-three/drei';

function Kahani({ url }) {
  const { scene } = useGLTF(url);
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <primitive object={scene} position={[0, -0.5, 0]} scale={1.5} />
    </Float>
  );
}

// Tree model from Poly.pizza
function MagicalTree({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} position={[-3, -2, -4]} scale={0.5} rotation={[0, 1, 0]} />;
}

export default function StoryModeEntry() {
  const navigate = useNavigate();

  useEffect(() => {
    // Crossfade to shows discovery
    const timer = setTimeout(() => {
      navigate('/shows');
    }, 4500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 1.5 }}
      className="app-container"
      style={{ background: '#064e3b' }}
    >
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 1, 6], fov: 50 }}>
          <Environment preset="forest" />
          <ambientLight intensity={0.8} />
          <spotLight position={[5, 10, 5]} intensity={2} color="#10b981" />
          
          <Sky distance={450000} sunPosition={[0, 1, 0]} inclination={0} azimuth={0.25} turbidity={10} rayleigh={0.5} />
          
          {/* Fireflies */}
          <Sparkles count={100} scale={12} size={6} speed={0.2} color="#fbbf24" opacity={0.6} />
          
          {/* Models */}
          <MagicalTree url="https://static.poly.pizza/25df0593-9c28-4487-81dc-1ff8ec9527dc.glb" />
          <Kahani url="https://static.poly.pizza/321c031a-ff6e-4cdb-9497-f386e41ed68f.glb" />
        </Canvas>
      </div>

      <div className="ui-layer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="glass-panel" 
          style={{ padding: '2rem 4rem', textAlign: 'center', border: '1px solid rgba(16, 185, 129, 0.5)', background: 'rgba(6, 78, 59, 0.4)' }}
        >
          <h1 style={{ fontSize: '3rem', margin: 0, fontWeight: 300, letterSpacing: '2px' }}>
            <span className="text-gradient grad-kahani">Kahani's Tales</span>
          </h1>
          <p style={{ color: '#a7f3d0', fontSize: '1.2rem', marginTop: '1rem', fontStyle: 'italic' }}>
            Where every story comes alive...
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
