'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Text3D, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useRef } from 'react';
import * as THREE from 'three';

/* ============================================================
   CONFIG — FINAL v5
   - B sekarang berputar penuh 360° terus-menerus.
   - Posisi B diturunkan (lebih dekat ke podium).
   - Badge: kotak + ikon + label, mengambang (floating) pelan,
     dihubungkan ke B lewat garis elbow (siku) bertitik biru,
     meniru referensi terbaru.
   ============================================================ */

const ROTATION_SPEED = 0.35; // rad/detik → ±1 putaran penuh tiap ~18 detik

export const BLUE_DEEP = '#01040D';
export const NAVY_TOP = '#03081C';

// Wajah depan huruf B — digelapkan (dulu cyan terang)
export const B_FACE_DARK = '#0A1B3D';
export const B_FACE_DARK_DEEP = '#050D22';

// Lapisan rim/edge — GOLD
export const GOLD_EDGE = '#B8863E';
export const GOLD_EDGE_BRIGHT = '#E4C98E';
export const GOLD_GLOW = '#F0D9A6';

function LuxuryB() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * ROTATION_SPEED;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.25, 0]} scale={[1, 1.4, 1]}>
      {/* Wajah depan — navy gelap, glossy */}
      <Center>
        <Text3D
          font="https://raw.githubusercontent.com/mrdoob/three.js/master/examples/fonts/helvetiker_bold.typeface.json"
          size={0.95}
          height={0.36}
          curveSegments={32}
          bevelEnabled
          bevelThickness={0.022}
          bevelSize={0.01}
          bevelSegments={6}
        >
          B
          <meshPhysicalMaterial
            color={B_FACE_DARK}
            transmission={0.35}
            thickness={0.9}
            ior={1.4}
            roughness={0.1}
            metalness={0.05}
            clearcoat={0.6}
            clearcoatRoughness={0.1}
            emissive={B_FACE_DARK_DEEP}
            emissiveIntensity={0.18}
            envMapIntensity={1.0}
          />
        </Text3D>
      </Center>

      {/* Lapisan rim — gold, tampil di siluet/tepi huruf */}
      <Center>
        <Text3D
          font="https://raw.githubusercontent.com/mrdoob/three.js/master/examples/fonts/helvetiker_bold.typeface.json"
          size={0.95}
          height={0.376}
          curveSegments={32}
          bevelEnabled
          bevelThickness={0.024}
          bevelSize={0.012}
          bevelSegments={6}
        >
          B
          <meshPhysicalMaterial
            color={GOLD_EDGE}
            emissive={GOLD_GLOW}
            emissiveIntensity={1.1}
            metalness={0.25}
            roughness={0.22}
            side={THREE.BackSide}
            envMapIntensity={0.7}
          />
        </Text3D>
      </Center>
    </group>
  );
}

/* ============================================================
   PEDESTAL — rim gold, senada dengan huruf B
   ============================================================ */

function PedestalRing({
  radius,
  height,
  y,
  glow = false,
}: {
  radius: number;
  height: number;
  y: number;
  glow?: boolean;
}) {
  return (
    <group position={[0, y, 0]}>
      <mesh>
        <cylinderGeometry args={[radius, radius, height, 64]} />
        <meshPhysicalMaterial
          color={BLUE_DEEP}
          metalness={0.4}
          roughness={0.22}
          clearcoat={0.5}
          clearcoatRoughness={0.12}
          envMapIntensity={1.0}
        />
      </mesh>

      {/* rim tipis menyala gold di tepi bawah tiap tingkat */}
      <mesh position={[0, -height / 2 + 0.008, 0]}>
        <cylinderGeometry args={[radius + 0.015, radius + 0.015, 0.016, 64]} />
        <meshPhysicalMaterial
          color={GOLD_EDGE}
          emissive={GOLD_EDGE_BRIGHT}
          emissiveIntensity={glow ? 2.2 : 0.85}
          metalness={0.3}
          roughness={0.18}
          clearcoat={0.5}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {glow && (
        <pointLight position={[0, -height / 2, radius + 0.3]} intensity={1.4} distance={3.2} color={GOLD_GLOW} />
      )}
    </group>
  );
}

function Pedestal() {
  const T1_R = 1.15, T1_H = 0.14;
  const T2_R = 0.88, T2_H = 0.12;
  const T3_R = 0.64, T3_H = 0.10;

  const y1 = 0;
  const y2 = y1 + T1_H / 2 + T2_H / 2;
  const y3 = y2 + T2_H / 2 + T3_H / 2;

  return (
    <group>
      <PedestalRing radius={T1_R} height={T1_H} y={y1} glow />
      <PedestalRing radius={T2_R} height={T2_H} y={y2} />
      <PedestalRing radius={T3_R} height={T3_H} y={y3} />
    </group>
  );
}

function SceneWrapper() {
  return (
    <group position={[0, -0.6, 0]}>
      <LuxuryB />
      <Pedestal />
    </group>
  );
}

/* ============================================================
   BADGE ICONS
   ============================================================ */

const badgeIcons = {
  secure: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  module: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 8 12 3.5 20.5 8 12 12.5 3.5 8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M3.5 8v8L12 20.5 20.5 16V8" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 12.5V20.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  ),
  scalable: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 20V14M10 20V9M16 20V12M22 20V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  reliable: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

// Ikon + label + posisi
const badges = [
  { pos: 'b-badge-tl', icon: badgeIcons.secure, label: 'Secure' },
  { pos: 'b-badge-tr', icon: badgeIcons.module, label: 'Modular' },
  { pos: 'b-badge-bl', icon: badgeIcons.scalable, label: 'Scalable' },
  { pos: 'b-badge-br', icon: badgeIcons.reliable, label: 'Reliable' },
] as const;

/* ============================================================
   HERO LOGO 3D
   ============================================================ */

export default function HeroLogo3D() {
  return (
    <div style={{ width: '100%', height: '100%', background: 'transparent', position: 'relative' }}>
      {/* Garis penghubung — DI BELAKANG canvas, supaya bagian yang tertutup badan
          huruf B otomatis "ketutup" oleh B (efek garis lewat di belakang objek) */}
      <svg
        className="b-badge-lines"
        viewBox="0 0 700 460"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M295,175 C235,150 195,140 150,133" />
        <path d="M405,175 C465,150 505,140 550,133" />
        <path d="M295,285 C235,305 195,300 150,272" />
        <path d="M405,285 C465,305 505,300 550,272" />

        <circle cx="295" cy="175" r="3" />
        <circle cx="405" cy="175" r="3" />
        <circle cx="295" cy="285" r="3" />
        <circle cx="405" cy="285" r="3" />
        <circle cx="150" cy="133" r="3.2" />
        <circle cx="550" cy="133" r="3.2" />
        <circle cx="150" cy="272" r="3.2" />
        <circle cx="550" cy="272" r="3.2" />
      </svg>

      <Canvas
        camera={{ position: [0, 1.1, 8.8], fov: 27 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
        style={{ background: 'transparent', display: 'block', position: 'relative', zIndex: 1 }}
      >
        <ambientLight intensity={0.1} />
        <pointLight position={[3.5, 4.5, 5]} intensity={0.5} color="#BFE6FF" />
        <pointLight position={[-4, 1.5, 1]} intensity={1.3} color="#1E3A6E" />
        <pointLight position={[0, 0.2, 4]} intensity={0.8} color="#2A5A9E" />
        <pointLight position={[2, 1.2, 2]} intensity={0.9} color={GOLD_GLOW} />
        <directionalLight position={[-2, 6, 4]} intensity={0.1} color="#FFFFFF" />
        <directionalLight position={[4, 2, -4]} intensity={0.5} color="#8C6A2F" />

        <Environment preset="night" resolution={256} background={false} />

        <SceneWrapper />

        <EffectComposer multisampling={0}>
          <Bloom intensity={0.5} luminanceThreshold={0.45} luminanceSmoothing={0.25} mipmapBlur radius={0.5} />
        </EffectComposer>
      </Canvas>

      {badges.map((b) => (
        <div className={`b-badge ${b.pos}`} key={b.pos}>
          <div className="b-badge-icon">{b.icon}</div>
          <span className="b-badge-label">{b.label}</span>
        </div>
      ))}
    </div>
  );
}