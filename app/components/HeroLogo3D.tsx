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
   ============================================================ */

const IDLE_SPIN = true;
const IDLE_SPIN_SPEED = (Math.PI * 2) / 60;
const REST_ROTATION_Y = -0.42;

const GOLD = '#D9A84E';
const GOLD_GLOW = '#FFC876';
const NAVY = '#0E1F45';
const NAVY_DEEP = '#08183A';
const NAVY_TOP = '#0F2755';

/* ============================================================
   3D B
   - Sedikit diperkecil
   - Posisi diturunkan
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
      {/* NAVY FACE */}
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
            color={NAVY}
            metalness={0.4}
            roughness={0.32}
            clearcoat={0.7}
            clearcoatRoughness={0.18}
            envMapIntensity={1.3}
          />
        </Text3D>
      </Center>

      {/* GOLD RIM */}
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
            color={GOLD}
            emissive={GOLD_GLOW}
            emissiveIntensity={0.35}
            metalness={0.95}
            roughness={0.18}
            side={THREE.BackSide}
            envMapIntensity={2.6}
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
          color={NAVY_DEEP}
          metalness={0.6}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={2.2}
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
          metalness={0.4}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.12}
          envMapIntensity={1.8}
        />
      </RoundedBox>

      {/* GOLD STRIP */}
      <RoundedBox
        args={[size + 0.02, trimHeight, size + 0.02]}
        radius={0.03}
        smoothness={3}
        bevelSegments={3}
        position={[
          0,
          -height / 2 + trimHeight / 2,
          0,
        ]}
      >
        <meshPhysicalMaterial
          color={GOLD}
          emissive={GOLD_GLOW}
          emissiveIntensity={glow ? 1.6 : 0.5}
          metalness={0.95}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={2.8}
        />
      </RoundedBox>

      {/* GOLD LIGHT */}
      {glow && (
        <pointLight
          position={[0, -height / 2, size / 2 + 0.15]}
          intensity={1.4}
          distance={2.5}
          color={GOLD_GLOW}
        />
      )}
    </group>
  );
}

/* ============================================================
   PEDESTAL
   - Ukuran kotak diperkecil
   - Tetap 2 tingkat
   ============================================================ */

function Pedestal() {
  const BASE_SIZE = 2.75;
  const BASE_HEIGHT = 0.30;

  const TOP_SIZE = 2.05;
  const TOP_HEIGHT = 0.20;

  return (
    <group rotation={[0, REST_ROTATION_Y, 0]}>
      <PedestalTier
        size={BASE_SIZE}
        height={BASE_HEIGHT}
        y={0}
        glow
      />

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
   - Seluruh objek diturunkan sedikit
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
        <ambientLight intensity={0.24} />

        {/* MAIN LIGHT */}
        <pointLight
          position={[3.5, 4.5, 5]}
          intensity={2.6}
          color="#DCE8FF"
        />

        {/* BLUE SIDE LIGHT */}
        <pointLight
          position={[-4, 1.5, 1]}
          intensity={3.8}
          color="#2E6BFF"
        />

        {/* FRONT BLUE LIGHT */}
        <pointLight
          position={[0, 0.2, 4]}
          intensity={2}
          color="#3978FF"
        />

        {/* GOLD LIGHT */}
        <pointLight
          position={[2, 1.2, 2]}
          intensity={1.1}
          color={GOLD}
        />

        {/* WHITE TOP LIGHT */}
        <directionalLight
          position={[-2, 6, 4]}
          intensity={0.9}
          color="#FFFFFF"
        />

        {/* BLUE RIM LIGHT */}
        <directionalLight
          position={[4, 2, -4]}
          intensity={2}
          color="#245EFF"
        />

        <Environment
          preset="apartment"
          resolution={64}
          background={false}
        />

        <SceneWrapper />
      </Canvas>
    </div>
  );
}