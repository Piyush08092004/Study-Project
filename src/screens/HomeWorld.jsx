import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Stars, Text, useCursor, Html } from '@react-three/drei';
import { Settings, User } from 'lucide-react';

function InteractiveIsland({ position, label, color, onClick, scale = 1, delay = 0 }) {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);
  useCursor(hovered);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() + delay;
    // Gentle bobbing
    meshRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.2;
    // Slow rotation
    meshRef.current.rotation.y = t * 0.2;
    
    // Smooth scaling on hover
    const targetScale = hovered ? scale * 1.1 : scale;
    meshRef.current.scale.x += (targetScale - meshRef.current.scale.x) * 0.1;
    meshRef.current.scale.y += (targetScale - meshRef.current.scale.y) * 0.1;
    meshRef.current.scale.z += (targetScale - meshRef.current.scale.z) * 0.1;
  });

  return (
    <group position={position} onClick={onClick} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
      <mesh ref={meshRef}>
        <dodecahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={hovered ? 0.8 : 0.2} roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* 3D Label */}
      <Text position={[0, -2, 0]} fontSize={0.5} outlineWidth={0.05} outlineColor="#000" color="#fff">
        {label}
      </Text>
      
      {/* Hover HTML Particle Hint */}
      {hovered && (
        <Html position={[0, -3, 0]} center>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ padding: '8px 16px', whiteSpace: 'nowrap', pointerEvents: 'none' }}>
            Click to enter!
          </motion.div>
        </Html>
      )}
    </group>
  );
}

export default function HomeWorld() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8 }}
      className="app-container"
    >
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 2, 10], fov: 50 }}>
          <Environment preset="night" />
          <ambientLight intensity={0.2} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
            <group position={[0, -1, 0]}>
              <InteractiveIsland position={[-3.5, 0.5, 2]} label="Game Mode" color="#f59e0b" delay={0} onClick={() => navigate('/game-entry')} />
              <InteractiveIsland position={[0, 1.5, -2]} label="Story Mode" color="#10b981" delay={1} onClick={() => navigate('/story-entry')} />
              <InteractiveIsland position={[3.5, 0.5, 2]} label="News Mode" color="#3b82f6" delay={2} onClick={() => navigate('/news-entry')} />
            </group>
          </Float>
        </Canvas>
      </div>

      <div className="ui-layer" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={24} color="white" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Peblo Explorer</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Choose your world</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-glass" onClick={() => navigate('/rewards')}>
              🏆 Rewards
            </button>
            <button className="btn-glass" style={{ width: '48px', padding: 0, justifyContent: 'center' }}>
              <Settings size={20} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
