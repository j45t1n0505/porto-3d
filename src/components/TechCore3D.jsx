import React, { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const SATELLITE_CONFIG = [
  { id: 'frontend', color: '#FF003C', orbitRadius: 2.35, speed: 1.05, tiltX: 0.45, tiltZ: 0.2 },
  { id: 'mobile', color: '#FF2A5F', orbitRadius: 2.75, speed: -0.9, tiltX: -0.55, tiltZ: 0.6 },
  { id: 'backend', color: '#FF5C8A', orbitRadius: 3.15, speed: 0.78, tiltX: 0.9, tiltZ: -0.35 },
  { id: 'database', color: '#FF85A1', orbitRadius: 3.55, speed: -0.68, tiltX: -0.25, tiltZ: -0.8 },
];

class TechCoreErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-40 h-40 rounded-full border-2 border-[#FF003C] flex items-center justify-center shadow-[0_0_40px_rgba(255,0,60,0.45)] animate-spin-slow">
            <span className="font-orbitron text-xs neon-text-ultra">3D CORE</span>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function EnergyCoreAssembly({ activeCategory, isTurbo }) {
  const coreRef = useRef(null);
  const cageRef = useRef(null);
  const innerRef = useRef(null);
  const satRefs = useRef([]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const spinMult = isTurbo ? 3.2 : 1.0;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45 * spinMult;
      coreRef.current.rotation.x += delta * 0.28 * spinMult;
      const pulse = 1 + Math.sin(t * (isTurbo ? 7.5 : 2.8)) * (isTurbo ? 0.1 : 0.05);
      coreRef.current.scale.setScalar(pulse);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.34 * spinMult;
      cageRef.current.rotation.z += delta * 0.22 * spinMult;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 1.1 * spinMult;
      innerRef.current.rotation.y += delta * 0.9 * spinMult;
    }

    SATELLITE_CONFIG.forEach((cfg, idx) => {
      const satGroup = satRefs.current[idx];
      if (!satGroup) return;
      const isActive = activeCategory === cfg.id;
      const localSpeed = isActive ? cfg.speed * 2.5 : cfg.speed * (isTurbo ? 1.8 : 1);
      satGroup.rotation.z += delta * localSpeed;
      const targetScale = isActive ? 1.24 : 0.92;
      satGroup.scale.setScalar(THREE.MathUtils.lerp(satGroup.scale.x, targetScale, 0.08));
    });
  });

  const activeConfig =
    SATELLITE_CONFIG.find((c) => c.id === activeCategory) || SATELLITE_CONFIG[0];

  return (
    <group>
      {/* Inner Blazing Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={activeConfig.color}
          emissiveIntensity={isTurbo ? 3.2 : 2.2}
          roughness={0.08}
          metalness={0.3}
          toneMapped={false}
        />
      </mesh>

      {/* Faceted Energy Sphere */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.22, 1]} />
        <meshStandardMaterial
          color="#1a0309"
          emissive={activeConfig.color}
          emissiveIntensity={isTurbo ? 1.65 : 1.0}
          wireframe
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* Counter-Rotating Outer Shield Cage */}
      <mesh ref={cageRef}>
        <dodecahedronGeometry args={[1.68, 0]} />
        <meshBasicMaterial
          color="#ff85a1"
          wireframe
          transparent
          opacity={isTurbo ? 0.55 : 0.28}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 4 Category Orbiting Satellites */}
      {SATELLITE_CONFIG.map((cfg, idx) => {
        const isActive = activeCategory === cfg.id;
        return (
          <group key={cfg.id} rotation={[cfg.tiltX, 0, cfg.tiltZ]}>
            <group
              ref={(el) => {
                satRefs.current[idx] = el;
              }}
            >
              {/* Orbit Ring */}
              <mesh>
                <torusGeometry args={[cfg.orbitRadius, isActive ? 0.032 : 0.018, 12, 84]} />
                <meshBasicMaterial
                  color={isActive ? '#ffffff' : cfg.color}
                  transparent
                  opacity={isActive ? 0.95 : 0.4}
                  blending={THREE.AdditiveBlending}
                  toneMapped={false}
                />
              </mesh>

              {/* Main Satellite Node */}
              <mesh position={[cfg.orbitRadius, 0, 0]}>
                <octahedronGeometry args={[isActive ? 0.24 : 0.16, 0]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={cfg.color}
                  emissiveIntensity={isActive ? 3.2 : 1.6}
                  metalness={0.8}
                  roughness={0.15}
                  toneMapped={false}
                />
              </mesh>

              {/* Counter Satellite Pod */}
              <mesh position={[-cfg.orbitRadius, 0, 0]}>
                <boxGeometry args={[isActive ? 0.2 : 0.13, isActive ? 0.2 : 0.13, isActive ? 0.2 : 0.13]} />
                <meshBasicMaterial color={isActive ? '#ff85a1' : cfg.color} toneMapped={false} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}

export default function TechCore3D({ activeCategory = 'frontend', isTurbo = false }) {
  const activeMeta =
    SATELLITE_CONFIG.find((c) => c.id === activeCategory) || SATELLITE_CONFIG[0];

  const rpmValue = isTurbo ? '14,800 RPM' : '4,200 RPM';

  return (
    <div className="cyber-glass-plate rounded-2xl relative overflow-hidden h-[380px] sm:h-[440px] lg:h-[520px] flex flex-col">
      {/* Top HUD Bar */}
      <div className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-[#FF003C]/25 bg-[#050508]/70">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{
              backgroundColor: activeMeta.color,
              boxShadow: `0 0 10px ${activeMeta.color}`,
            }}
          />
          <span className="font-mono text-[11px] tracking-[0.22em] text-white uppercase">
            3D TECH CORE // {activeCategory.toUpperCase()}
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF85A1] uppercase">
          {isTurbo ? 'OVERDRIVE' : 'DRAG TO INSPECT'}
        </span>
      </div>

      {/* Dedicated 3D Canvas */}
      <div className="relative flex-1 w-full">
        <TechCoreErrorBoundary>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.8, 7.6], fov: 44 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.45} />
            <pointLight position={[4, 4, 4]} color="#ff003c" intensity={40} distance={20} />
            <pointLight position={[-4, -3, 3]} color="#ff85a1" intensity={24} distance={18} />
            <EnergyCoreAssembly activeCategory={activeCategory} isTurbo={isTurbo} />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
          </Canvas>
        </TechCoreErrorBoundary>

        {/* Subtle Corner Reticles */}
        <div className="pointer-events-none absolute inset-3 border border-[#FF003C]/15 rounded-xl" />
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2 px-4 py-3 border-t border-[#FF003C]/25 bg-[#050508]/75 font-mono text-[10px]">
        <div>
          <p className="text-[#FF85A1]/75 uppercase">CORE SPIN</p>
          <p className="text-white font-semibold mt-0.5">{rpmValue}</p>
        </div>
        <div>
          <p className="text-[#FF85A1]/75 uppercase">LOCKED NODE</p>
          <p className="neon-text-crimson font-semibold mt-0.5 uppercase">{activeCategory}</p>
        </div>
        <div className="text-right">
          <p className="text-[#FF85A1]/75 uppercase">INTEGRITY</p>
          <p className="text-white font-semibold mt-0.5">99.98%</p>
        </div>
      </div>
    </div>
  );
}
