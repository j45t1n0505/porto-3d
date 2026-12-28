import React, { Component, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Trail } from '@react-three/drei';
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { scrollState } from '../utils/scrollState';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Fallback UI handles WebGL context failures gracefully.
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(255,0,60,0.22) 0%, rgba(16,4,10,0.92) 45%, #040407 100%)',
          }}
        />
      );
    }
    return this.props.children;
  }
}

/* ===== 3D SYSTEM 1: Triple-Nested Cybernetic Mecha Reactor ===== */
function MechaReactor() {
  const rootRef = useRef(null);
  const outerCageRef = useRef(null);
  const armorFrameRef = useRef(null);
  const knotRef = useRef(null);
  const crystalRef = useRef(null);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;
    const velBoost = Math.min(Math.abs(scrollState.smoothedVelocity) * 0.0012, 2.4);

    if (rootRef.current) {
      // Morph position & scale smoothly across page scroll
      const targetX = Math.sin(p * Math.PI * 2.2) * 2.8 + scrollState.mouseX * 0.55;
      const targetY = Math.cos(p * Math.PI * 1.4) * 0.9 - p * 0.4 + scrollState.mouseY * 0.35;
      const targetZ = -2.2 - Math.sin(p * Math.PI) * 2.6;
      const targetScale = 1.05 - Math.sin(p * Math.PI) * 0.22 + velBoost * 0.06;

      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, 0.05);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.05);
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, 0.05);
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.06)
      );
      rootRef.current.rotation.y += delta * (0.08 + velBoost * 0.14);
    }

    if (outerCageRef.current) {
      outerCageRef.current.rotation.x += delta * (0.16 + velBoost * 0.25);
      outerCageRef.current.rotation.y -= delta * (0.22 + velBoost * 0.22);
    }

    if (armorFrameRef.current) {
      armorFrameRef.current.rotation.z += delta * (0.12 + velBoost * 0.18);
      armorFrameRef.current.rotation.x -= delta * (0.1 + velBoost * 0.16);
    }

    if (knotRef.current) {
      knotRef.current.rotation.x -= delta * (0.34 + velBoost * 0.48);
      knotRef.current.rotation.y += delta * (0.48 + velBoost * 0.55);
      const pulse = 1 + Math.sin(t * 2.6) * 0.06 + velBoost * 0.05;
      knotRef.current.scale.setScalar(pulse);
    }

    if (crystalRef.current) {
      crystalRef.current.rotation.y -= delta * (0.85 + velBoost * 0.9);
      crystalRef.current.rotation.z += delta * (0.55 + velBoost * 0.7);
      const corePulse = 0.94 + Math.sin(t * 4.4) * 0.14;
      crystalRef.current.scale.setScalar(corePulse);
    }
  });

  return (
    <group ref={rootRef} position={[1.4, 0.1, -2.5]}>
      {/* Outer Icosahedron Neon Wireframe Cage */}
      <mesh ref={outerCageRef}>
        <icosahedronGeometry args={[2.55, 1]} />
        <meshBasicMaterial
          color="#ff003c"
          wireframe
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Secondary Angular Armor Cage */}
      <mesh ref={armorFrameRef}>
        <icosahedronGeometry args={[2.86, 0]} />
        <meshBasicMaterial
          color="#ff85a1"
          wireframe
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Middle Plasma TorusKnot Core */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[1.18, 0.31, 140, 22, 2, 3]} />
        <meshStandardMaterial
          color="#1e0209"
          emissive="#ff003c"
          emissiveIntensity={2.1}
          metalness={0.85}
          roughness={0.18}
          wireframe={false}
        />
      </mesh>

      {/* Inner Pulsing Octahedron Crystal */}
      <mesh ref={crystalRef}>
        <octahedronGeometry args={[0.66, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ff2a5f"
          emissiveIntensity={3.4}
          roughness={0.05}
          metalness={0.2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ===== 3D SYSTEM 2: Twin Volumetric Orbital Accelerator Rings ===== */
function OrbitalRings() {
  const groupRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);
  const nodesARef = useRef([]);
  const nodesBRef = useRef([]);

  const nodeAngles = useMemo(() => [0, 1, 2, 3, 4, 5].map((i) => (i * Math.PI * 2) / 6), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;
    const velBoost = Math.min(Math.abs(scrollState.smoothedVelocity) * 0.0011, 2.2);

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        Math.sin(p * Math.PI * 2.2) * 2.8 + scrollState.mouseX * 0.45,
        0.045
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        Math.cos(p * Math.PI * 1.4) * 0.9 - p * 0.4 + scrollState.mouseY * 0.3,
        0.045
      );
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        -2.2 - Math.sin(p * Math.PI) * 2.6,
        0.045
      );
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * (0.28 + velBoost * 0.45);
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * (0.24 + velBoost * 0.4);
    }

    nodeAngles.forEach((baseAngle, idx) => {
      const meshA = nodesARef.current[idx];
      if (meshA) {
        const a = baseAngle + t * (1.25 + idx * 0.05);
        meshA.position.set(Math.cos(a) * 3.85, Math.sin(a) * 3.85, 0);
      }
      const meshB = nodesBRef.current[idx];
      if (meshB) {
        const b = baseAngle - t * (1.05 + idx * 0.04);
        meshB.position.set(Math.cos(b) * 4.82, Math.sin(b) * 4.82, 0);
      }
    });
  });

  return (
    <group ref={groupRef} position={[1.4, 0.1, -2.5]}>
      {/* Accelerator Ring A */}
      <group rotation={[Math.PI * 0.36, 0.42, 0.25]}>
        <group ref={ringARef}>
          <mesh>
            <torusGeometry args={[3.85, 0.045, 16, 128]} />
            <meshBasicMaterial
              color="#ff003c"
              transparent
              opacity={0.85}
              toneMapped={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[3.85, 0.11, 12, 96]} />
            <meshBasicMaterial
              color="#ff2a5f"
              transparent
              opacity={0.16}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {nodeAngles.map((a, idx) => (
            <mesh
              key={`node-a-${a}`}
              ref={(el) => {
                nodesARef.current[idx] = el;
              }}
            >
              <sphereGeometry args={[idx % 2 === 0 ? 0.11 : 0.075, 12, 12]} />
              <meshBasicMaterial color={idx % 2 === 0 ? '#ffffff' : '#ff2a5f'} toneMapped={false} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Accelerator Ring B */}
      <group rotation={[-Math.PI * 0.31, -0.58, -0.35]}>
        <group ref={ringBRef}>
          <mesh>
            <torusGeometry args={[4.82, 0.036, 16, 128]} />
            <meshBasicMaterial
              color="#ff85a1"
              transparent
              opacity={0.72}
              toneMapped={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[4.82, 0.095, 12, 96]} />
            <meshBasicMaterial
              color="#ff003c"
              transparent
              opacity={0.14}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {nodeAngles.map((a, idx) => (
            <mesh
              key={`node-b-${a}`}
              ref={(el) => {
                nodesBRef.current[idx] = el;
              }}
            >
              <sphereGeometry args={[idx % 2 === 0 ? 0.095 : 0.065, 10, 10]} />
              <meshBasicMaterial color={idx % 2 === 0 ? '#ff85a1' : '#ffffff'} toneMapped={false} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

/* ===== 3D SYSTEM 3: Dual Infinite Cyber-Grid Tunnel (Floor + Ceiling) ===== */
function CyberGridTunnel() {
  const floorGeomRef = useRef(null);
  const ceilGeomRef = useRef(null);
  const phaseRef = useRef(0);

  const baseFloorPositions = useMemo(() => {
    const geom = new THREE.PlaneGeometry(58, 72, 42, 46);
    geom.rotateX(-Math.PI / 2);
    return {
      geometry: geom,
      orig: Float32Array.from(geom.attributes.position.array),
    };
  }, []);

  const baseCeilPositions = useMemo(() => {
    const geom = new THREE.PlaneGeometry(58, 72, 42, 46);
    geom.rotateX(Math.PI / 2);
    return {
      geometry: geom,
      orig: Float32Array.from(geom.attributes.position.array),
    };
  }, []);

  useEffect(() => {
    return () => {
      baseFloorPositions.geometry.dispose();
      baseCeilPositions.geometry.dispose();
    };
  }, [baseFloorPositions, baseCeilPositions]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const velBoost = Math.min(Math.abs(scrollState.smoothedVelocity) * 0.0025, 4.5);
    phaseRef.current += delta * (2.1 + velBoost * 1.4);
    const phase = phaseRef.current;

    const updateGrid = (geomRef, orig, sign) => {
      const geom = geomRef.current;
      if (!geom) return;
      const posAttr = geom.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < arr.length; i += 3) {
        const x = orig[i];
        const z = orig[i + 2];
        const tunnelCurve = Math.min(Math.abs(x) * 0.065, 2.2) * Math.abs(x) * 0.06;
        const wave =
          Math.sin(x * 0.24 + phase * 0.55) * 0.36 +
          Math.cos(z * 0.21 + phase * 1.15) * 0.48;
        arr[i + 1] = orig[i + 1] + (wave + tunnelCurve) * sign;
      }
      posAttr.needsUpdate = true;
    };

    updateGrid(floorGeomRef, baseFloorPositions.orig, 1);
    updateGrid(ceilGeomRef, baseCeilPositions.orig, -1);
  });

  return (
    <group position={[0, 0, -14]}>
      {/* Floor Cyber Grid */}
      <mesh position={[0, -6.2, 0]}>
        <primitive object={baseFloorPositions.geometry} attach="geometry" ref={floorGeomRef} />
        <meshBasicMaterial
          color="#ff003c"
          wireframe
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Ceiling Inverted Cyber Grid */}
      <mesh position={[0, 6.2, 0]}>
        <primitive object={baseCeilPositions.geometry} attach="geometry" ref={ceilGeomRef} />
        <meshBasicMaterial
          color="#ff2a5f"
          wireframe
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* ===== 3D SYSTEM 4: Helical DNA Data Stream (InstancedMesh) ===== */
const HELIX_PAIRS = 48;
const HELIX_NODE_COUNT = HELIX_PAIRS * 2;

function HelicalDataStream() {
  const nodesRef = useRef(null);
  const groupRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colorRed = useMemo(() => new THREE.Color('#ff003c'), []);
  const colorWhite = useMemo(() => new THREE.Color('#f8fafc'), []);
  const colorPink = useMemo(() => new THREE.Color('#ff85a1'), []);

  useEffect(() => {
    if (!nodesRef.current) return;
    for (let i = 0; i < HELIX_NODE_COUNT; i += 1) {
      const c = i % 4 === 0 ? colorWhite : i % 2 === 0 ? colorRed : colorPink;
      nodesRef.current.setColorAt(i, c);
    }
    if (nodesRef.current.instanceColor) {
      nodesRef.current.instanceColor.needsUpdate = true;
    }
  }, [colorRed, colorWhite, colorPink]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const p = scrollState.progress;
    const velBoost = Math.min(Math.abs(scrollState.smoothedVelocity) * 0.001, 1.8);

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (0.35 + velBoost * 0.45);
      groupRef.current.position.y = Math.sin(p * Math.PI * 2) * 0.6;
    }

    if (!nodesRef.current) return;
    const radius = 1.45 + p * 0.65 + velBoost * 0.25;
    const heightSpan = 16;

    for (let i = 0; i < HELIX_PAIRS; i += 1) {
      const frac = i / HELIX_PAIRS;
      const y = (frac - 0.5) * heightSpan;
      const angle = frac * Math.PI * 7.5 + t * 0.9 + p * 6.0;

      // Strand A
      dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      dummy.scale.setScalar(0.11 + Math.sin(t * 3 + i * 0.4) * 0.025);
      dummy.rotation.set(t + i, t * 0.6, 0);
      dummy.updateMatrix();
      nodesRef.current.setMatrixAt(i * 2, dummy.matrix);

      // Strand B (opposite phase)
      dummy.position.set(
        Math.cos(angle + Math.PI) * radius,
        y,
        Math.sin(angle + Math.PI) * radius
      );
      dummy.scale.setScalar(0.1 + Math.cos(t * 3 + i * 0.4) * 0.025);
      dummy.rotation.set(-t, i * 0.2, t * 0.5);
      dummy.updateMatrix();
      nodesRef.current.setMatrixAt(i * 2 + 1, dummy.matrix);
    }

    nodesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[-6.8, 0, -5.8]} rotation={[0.14, 0, -0.22]}>
      <instancedMesh
        ref={nodesRef}
        args={[null, null, HELIX_NODE_COUNT]}
        frustumCulled={false}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/* ===== 3D SYSTEM 5: 60 Instanced Floating Mecha Shards (Cursor Reactive) ===== */
const TETRA_COUNT = 24;
const OCTA_COUNT = 20;
const BOX_COUNT = 16;

function buildShardSeeds(count, seedOffset = 0) {
  return Array.from({ length: count }, (_, idx) => {
    const s = idx + seedOffset * 13.7;
    const angle = (idx / count) * Math.PI * 2 + seedOffset;
    const radius = 5.2 + ((idx * 37) % 100) / 10;
    return {
      baseX: Math.cos(angle) * radius * (0.75 + Math.sin(s * 2.1) * 0.35),
      baseY: Math.sin(s * 1.7) * 5.8,
      baseZ: -2.0 - ((idx * 19) % 140) / 10,
      scale: 0.14 + ((idx * 17) % 100) / 280,
      rotSpeedX: (Math.sin(s * 3.3) * 0.8 + 0.3) * (idx % 2 === 0 ? 1 : -1),
      rotSpeedY: (Math.cos(s * 2.9) * 0.9 + 0.35) * (idx % 3 === 0 ? 1 : -1),
      floatSpeed: 0.6 + ((idx * 23) % 100) / 100,
      phase: s,
    };
  });
}

function MechaShards() {
  const tetraRef = useRef(null);
  const octaRef = useRef(null);
  const boxRef = useRef(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const cursorWorld = useMemo(() => new THREE.Vector3(), []);

  const tetraSeeds = useMemo(() => buildShardSeeds(TETRA_COUNT, 1), []);
  const octaSeeds = useMemo(() => buildShardSeeds(OCTA_COUNT, 2), []);
  const boxSeeds = useMemo(() => buildShardSeeds(BOX_COUNT, 3), []);

  useFrame((state, rawDelta) => {
    const t = state.clock.elapsedTime;
    const velBoost = Math.min(Math.abs(scrollState.smoothedVelocity) * 0.001, 1.5);
    cursorWorld.set(scrollState.mouseX * 9.5, scrollState.mouseY * 5.6, -2.5);

    const updateGroup = (meshRef, seeds) => {
      const mesh = meshRef.current;
      if (!mesh) return;
      for (let i = 0; i < seeds.length; i += 1) {
        const s = seeds[i];
        let x = s.baseX + Math.sin(t * s.floatSpeed + s.phase) * 0.45;
        let y = s.baseY + Math.cos(t * s.floatSpeed * 0.85 + s.phase) * 0.55;
        let z = s.baseZ + Math.sin(t * 0.4 + s.phase) * 0.4 + scrollState.progress * 2.2;

        // Cursor repulsion + micro-vibration when mouse approaches
        const dx = x - cursorWorld.x;
        const dy = y - cursorWorld.y;
        const dist = Math.hypot(dx, dy);
        let jitter = 0;
        if (dist < 4.2 && dist > 0.001) {
          const push = (4.2 - dist) * 0.45;
          x += (dx / dist) * push;
          y += (dy / dist) * push;
          jitter = Math.sin(t * 36 + s.phase) * 0.06;
        }

        dummy.position.set(x + jitter, y - jitter, z);
        dummy.rotation.set(
          t * s.rotSpeedX * (1 + velBoost * 0.4) + s.phase,
          t * s.rotSpeedY * (1 + velBoost * 0.4) + s.phase,
          s.phase * 0.5
        );
        dummy.scale.setScalar(s.scale * (1 + velBoost * 0.1));
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };

    void rawDelta;
    updateGroup(tetraRef, tetraSeeds);
    updateGroup(octaRef, octaSeeds);
    updateGroup(boxRef, boxSeeds);
  });

  return (
    <group>
      <instancedMesh ref={tetraRef} args={[null, null, TETRA_COUNT]} frustumCulled={false}>
        <tetrahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#160206"
          emissive="#ff003c"
          emissiveIntensity={1.6}
          metalness={0.9}
          roughness={0.2}
        />
      </instancedMesh>

      <instancedMesh ref={octaRef} args={[null, null, OCTA_COUNT]} frustumCulled={false}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#24050c"
          emissive="#ff2a5f"
          emissiveIntensity={1.35}
          metalness={0.95}
          roughness={0.18}
        />
      </instancedMesh>

      <instancedMesh ref={boxRef} args={[null, null, BOX_COUNT]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial
          color="#ff85a1"
          wireframe
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
        />
      </instancedMesh>
    </group>
  );
}

/* ===== 3D SYSTEM 6: 6,100 Dual-Layer Neon Starfield & Rising Plasma Embers ===== */
const STAR_COUNT = 4500;
const EMBER_COUNT = 1600;

function DualParticleField() {
  const starsRef = useRef(null);
  const embersRef = useRef(null);

  const starData = useMemo(() => {
    const positions = new Float32Array(STAR_COUNT * 3);
    const colors = new Float32Array(STAR_COUNT * 3);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#ff85a1'),
      new THREE.Color('#ff003c'),
      new THREE.Color('#ff2a5f'),
    ];
    for (let i = 0; i < STAR_COUNT; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 90;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = -Math.random() * 55 + 8;

      const c = palette[Math.random() > 0.45 ? 0 : Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  const emberData = useMemo(() => {
    const positions = new Float32Array(EMBER_COUNT * 3);
    const speeds = new Float32Array(EMBER_COUNT);
    const offsets = new Float32Array(EMBER_COUNT);
    for (let i = 0; i < EMBER_COUNT; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 28 - 4;
      speeds[i] = 0.9 + Math.random() * 2.2;
      offsets[i] = Math.random() * Math.PI * 2;
    }
    return { positions, speeds, offsets };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const velBoost = Math.min(Math.abs(scrollState.smoothedVelocity) * 0.0012, 2.2);

    if (starsRef.current) {
      starsRef.current.rotation.y += delta * (0.015 + velBoost * 0.025);
      starsRef.current.rotation.x = THREE.MathUtils.lerp(
        starsRef.current.rotation.x,
        scrollState.mouseY * 0.05,
        0.04
      );
    }

    if (embersRef.current) {
      const posAttr = embersRef.current.geometry.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < EMBER_COUNT; i += 1) {
        const idx = i * 3;
        arr[idx + 1] += delta * emberData.speeds[i] * (1 + velBoost * 0.9);
        arr[idx] += Math.sin(t * 1.4 + emberData.offsets[i]) * delta * 0.35;
        if (arr[idx + 1] > 14) {
          arr[idx + 1] = -14;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* 4,500 Dual-Tone Parallax Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={STAR_COUNT}
            array={starData.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={STAR_COUNT}
            array={starData.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.78}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* 1,600 Rising Plasma Embers */}
      <points ref={embersRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={EMBER_COUNT}
            array={emberData.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.16}
          sizeAttenuation
          color="#ff003c"
          transparent
          opacity={0.72}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* ===== 3D SYSTEM 7: Interactive 3D Mouse Energy Ribbon (<Trail />) ===== */
function MouseEnergyRibbon() {
  const tipRef = useRef(null);
  const { viewport } = useThree();

  useFrame(() => {
    if (!tipRef.current) return;
    const targetX = scrollState.mouseX * (viewport.width * 0.48);
    const targetY = scrollState.mouseY * (viewport.height * 0.48);
    tipRef.current.position.x = THREE.MathUtils.lerp(tipRef.current.position.x, targetX, 0.24);
    tipRef.current.position.y = THREE.MathUtils.lerp(tipRef.current.position.y, targetY, 0.24);
    tipRef.current.position.z = 1.6;
  });

  return (
    <Trail
      width={1.1}
      length={12}
      color={new THREE.Color('#ff003c')}
      attenuation={(t) => t * t}
    >
      <mesh ref={tipRef} position={[0, 0, 1.6]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
    </Trail>
  );
}

/* ===== Velocity-Reactive Camera Rig ===== */
function CyberCameraRig() {
  useFrame((state) => {
    const targetX = scrollState.mouseX * 0.95;
    const targetY = scrollState.mouseY * 0.52;
    const targetZ = 9.4 - scrollState.progress * 2.1;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.045);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.045);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
    state.camera.lookAt(scrollState.mouseX * 0.25, scrollState.mouseY * 0.15, -2.5);
  });

  return null;
}

/* ===== Post-Processing Pipeline (Bloom + Dynamic ChromaticAberration + Vignette) ===== */
function CyberPostProcessing() {
  const chromaOffset = useMemo(() => new THREE.Vector2(0.0005, 0.0005), []);

  useFrame(() => {
    const vel = Math.min(Math.abs(scrollState.smoothedVelocity) * 0.0000045, 0.0065);
    const val = 0.00045 + vel;
    chromaOffset.set(val, val * 0.65);
  });

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={0.26}
        luminanceSmoothing={0.62}
        intensity={1.18}
        radius={0.68}
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={chromaOffset}
        radialModulation
        modulationOffset={0.35}
      />
      <Vignette eskil={false} offset={0.22} darkness={0.78} />
    </EffectComposer>
  );
}

export default function CyberWorldCanvas() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    >
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 9.4], fov: 50, near: 0.1, far: 140 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <color attach="background" args={['#040407']} />
          <fog attach="fog" args={['#040407', 12, 46]} />

          <ambientLight intensity={0.32} />
          <pointLight position={[6, 5, 6]} color="#ff003c" intensity={45} distance={30} />
          <pointLight position={[-6, -4, 4]} color="#ff85a1" intensity={28} distance={26} />
          <directionalLight position={[0, 8, 5]} color="#ffffff" intensity={0.85} />

          <CyberCameraRig />
          <MechaReactor />
          <OrbitalRings />
          <CyberGridTunnel />
          <HelicalDataStream />
          <MechaShards />
          <DualParticleField />
          <MouseEnergyRibbon />
          <CyberPostProcessing />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Subtle Dark Vignette Readability Layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(4,4,7,0.08) 0%, rgba(4,4,7,0.48) 72%, rgba(4,4,7,0.82) 100%)',
        }}
      />
    </div>
  );
}
