'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  Center,
  Text3D,
  Environment,
  RoundedBox,
} from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

/* ============================================================
   CONFIG
   - Skema warna diganti total: biru monokrom flat (tanpa gold),
     mengikuti referensi "heronya elegan" dari instruktur.
   ============================================================ */

const IDLE_SPIN = true;
const IDLE_SPIN_SPEED = (Math.PI * 2) / 60;
const REST_ROTATION_Y = -0.42;

/* --- Palet biru monokrom (menggantikan GOLD/GOLD_GLOW) --- */
const BLUE_DEEP = '#050C1E';   // dasar pedestal tergelap, hampir hitam
const BLUE_BASE = '#1E56D6';   // badan B — biru cyan terang seperti kaca menyala
const BLUE_RIM = '#4FD1FF';    // rim/aksen B & trim pedestal — cyan terang
const BLUE_GLOW = '#8FE6FF';   // glow terang (menggantikan GOLD_GLOW)
const NAVY_TOP = '#102550';

/* ============================================================
   3D B
   ============================================================ */

function LuxuryB() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current && IDLE_SPIN) {
      groupRef.current.rotation.y += delta * IDLE_SPIN_SPEED;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 1.48, 0]}
      rotation={[0, REST_ROTATION_Y, 0]}
      scale={[0.95, 1.34, 0.95]}
    >
      {/* BADAN B — biru gelap */}
      <Center>
        <Text3D
          font="https://raw.githubusercontent.com/mrdoob/three.js/master/examples/fonts/helvetiker_bold.typeface.json"
          size={0.95}
          height={0.34}
          curveSegments={32}
          bevelEnabled
          bevelThickness={0.022}
          bevelSize={0.01}
          bevelSegments={6}
        >
          B
          <meshPhysicalMaterial
            color={BLUE_BASE}
            transmission={0.55}
            thickness={0.9}
            ior={1.4}
            roughness={0.08}
            metalness={0}
            clearcoat={0.4}
            clearcoatRoughness={0.1}
            emissive={BLUE_RIM}
            emissiveIntensity={0.18}
            envMapIntensity={0.9}
          />
        </Text3D>
      </Center>

      {/* RIM B — tepi biru menyala (edge-light, bukan kaca) */}
      <Center>
        <Text3D
          font="https://raw.githubusercontent.com/mrdoob/three.js/master/examples/fonts/helvetiker_bold.typeface.json"
          size={0.95}
          height={0.352}
          curveSegments={32}
          bevelEnabled
          bevelThickness={0.024}
          bevelSize={0.012}
          bevelSegments={6}
        >
          B
          <meshPhysicalMaterial
            color={BLUE_RIM}
            emissive={BLUE_GLOW}
            emissiveIntensity={0.9}
            metalness={0.1}
            roughness={0.25}
            side={THREE.BackSide}
            envMapIntensity={0.6}
          />
        </Text3D>
      </Center>
    </group>
  );
}

/* ============================================================
   PEDESTAL TIER
   ============================================================ */

function PedestalTier({
  size,
  height,
  y,
  glow = false,
}: {
  size: number;
  height: number;
  y: number;
  glow?: boolean;
}) {
  const radius = 0.05;
  const smoothness = 4;
  const trimHeight = glow ? 0.05 : 0.03;

  return (
    <group position={[0, y, 0]}>
      {/* BADAN UTAMA */}
      <RoundedBox
        args={[size, height, size]}
        radius={radius}
        smoothness={smoothness}
        bevelSegments={4}
      >
        <meshPhysicalMaterial
          color={BLUE_DEEP}
          metalness={0.3}
          roughness={0.28}
          clearcoat={0.4}
          clearcoatRoughness={0.15}
          envMapIntensity={1.0}
        />
      </RoundedBox>

      {/* PERMUKAAN ATAS */}
      <RoundedBox
        args={[size - 0.03, 0.02, size - 0.03]}
        radius={0.04}
        smoothness={3}
        bevelSegments={3}
        position={[0, height / 2 - 0.012, 0]}
      >
        <meshPhysicalMaterial
          color={NAVY_TOP}
          metalness={0.25}
          roughness={0.32}
          clearcoat={0.4}
          clearcoatRoughness={0.15}
          envMapIntensity={0.9}
        />
      </RoundedBox>

      {/* STRIP AKSEN BIRU — menggantikan gold strip */}
      <RoundedBox
        args={[size + 0.02, trimHeight, size + 0.02]}
        radius={0.03}
        smoothness={3}
        bevelSegments={3}
        position={[0, -height / 2 + trimHeight / 2, 0]}
      >
        <meshPhysicalMaterial
          color={BLUE_RIM}
          emissive={BLUE_GLOW}
          emissiveIntensity={glow ? 1.6 : 0.55}
          metalness={0.2}
          roughness={0.18}
          clearcoat={0.5}
          clearcoatRoughness={0.1}
          envMapIntensity={1.0}
        />
      </RoundedBox>

      {/* BLUE LIGHT */}
      {glow && (
        <pointLight
          position={[0, -height / 2, size / 2 + 0.15]}
          intensity={1.6}
          distance={2.5}
          color={BLUE_GLOW}
        />
      )}
    </group>
  );
}

/* ============================================================
   PEDESTAL
   ============================================================ */

function Pedestal() {
  const BASE_SIZE = 2.75;
  const BASE_HEIGHT = 0.3;

  const TOP_SIZE = 2.05;
  const TOP_HEIGHT = 0.2;

  return (
    <group rotation={[0, REST_ROTATION_Y, 0]}>
      <PedestalTier size={BASE_SIZE} height={BASE_HEIGHT} y={0} glow />
      <PedestalTier
        size={TOP_SIZE}
        height={TOP_HEIGHT}
        y={BASE_HEIGHT / 2 + TOP_HEIGHT / 2}
      />
    </group>
  );
}

/* ============================================================
   SCENE
   ============================================================ */

function SceneWrapper() {
  return (
    <group position={[0, -0.62, 0]}>
      <LuxuryB />
      <Pedestal />
    </group>
  );
}

/* ============================================================
   BADGE ICONS — Secure / Module / Scalable / Reliable
   Mengelilingi B, sesuai referensi instruktur. Style CSS
   (.b-badge, .b-badge-tl dst) sudah ada di globals.css.
   ============================================================ */

const badgeIcons = {
  secure: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  module: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 6L3 12L9 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 6L21 12L15 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  scalable: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.1 9.1 4 4 0 0 0 7 18Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  reliable: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="10.5" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
};

const badges = [
  { pos: 'b-badge-tl', title: 'Secure', icon: badgeIcons.secure },
  { pos: 'b-badge-tr', title: 'Modular', icon: badgeIcons.module },
  { pos: 'b-badge-bl', title: 'Scalable', icon: badgeIcons.scalable },
  { pos: 'b-badge-br', title: 'Reliable', icon: badgeIcons.reliable },
] as const;

/* ============================================================
   HERO LOGO 3D
   ============================================================ */

export default function HeroLogo3D() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'transparent',
        position: 'relative',
      }}
    >
      <Canvas
        camera={{
          position: [3.2, 2.15, 7.3],
          fov: 30,
        }}
        gl={{
          alpha: true,
          antialias: true,
        }}
        dpr={[1, 2]}
        style={{
          background: 'transparent',
          display: 'block',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* BASE LIGHT */}
        <ambientLight intensity={0.3} />

        {/* MAIN LIGHT */}
        <pointLight position={[3.5, 4.5, 5]} intensity={1.1} color="#DCE8FF" />

        {/* BLUE SIDE LIGHT */}
        <pointLight position={[-4, 1.5, 1]} intensity={2.6} color="#2E6BFF" />

        {/* FRONT BLUE LIGHT */}
        <pointLight position={[0, 0.2, 4]} intensity={1.5} color="#3978FF" />

        {/* SECONDARY BLUE ACCENT LIGHT (menggantikan gold light) */}
        <pointLight position={[2, 1.2, 2]} intensity={1.0} color={BLUE_RIM} />

        {/* WHITE TOP LIGHT — diturunkan jauh, ini penyebab utama B jadi pucat/perak */}
        <directionalLight position={[-2, 6, 4]} intensity={0.35} color="#FFFFFF" />

        {/* BLUE RIM LIGHT */}
        <directionalLight position={[4, 2, -4]} intensity={1.3} color="#245EFF" />

        <Environment preset="night" resolution={64} background={false} />

        <SceneWrapper />
      </Canvas>

      {/* ===== Badge icon mengelilingi B (Secure / Module / Scalable / Reliable) ===== */}
      {badges.map((b) => (
        <div className={`b-badge ${b.pos}`} key={b.title}>
          <span className="b-badge-icon">{b.icon}</span>
          <span className="b-badge-title">{b.title}</span>
        </div>
      ))}
    </div>
  );
}