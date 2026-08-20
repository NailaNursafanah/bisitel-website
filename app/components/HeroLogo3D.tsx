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

const LAYER_COUNT = 3;

const BASE_SIZE = 2.9;
const SIZE_STEP = 0.46;
const LAYER_HEIGHT = 0.32;
const LAYER_GAP = 0.06;

const GOLD = '#C89A4B';
const NAVY = '#17366F';
const NAVY_DEEP = '#071A3D';

/* ============================================================
   3D B
   ============================================================ */

function LuxuryB() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * ((Math.PI * 2) / 18);
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 1.72, 0]}
      scale={[1.05, 1.5, 1.05]}
    >
      {/* BLUE FACE */}
      <Center>
        <Text3D
          font="https://raw.githubusercontent.com/mrdoob/three.js/master/examples/fonts/helvetiker_bold.typeface.json"
          size={0.95}
          height={0.36}
          curveSegments={32}
          bevelEnabled
          bevelThickness={0.055}
          bevelSize={0.028}
          bevelSegments={12}
        >
          B

          <meshPhysicalMaterial
            color={NAVY}
            metalness={0.72}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={2.2}
          />
        </Text3D>
      </Center>

      {/* GOLD OUTER EDGE */}
      <Center>
        <Text3D
          font="https://raw.githubusercontent.com/mrdoob/three.js/master/examples/fonts/helvetiker_bold.typeface.json"
          size={0.95}
          height={0.385}
          curveSegments={32}
          bevelEnabled
          bevelThickness={0.065}
          bevelSize={0.045}
          bevelSegments={12}
        >
          B

          <meshPhysicalMaterial
            color={GOLD}
            metalness={0.9}
            roughness={0.22}
            side={THREE.BackSide}
            envMapIntensity={2.4}
          />
        </Text3D>
      </Center>
    </group>
  );
}

/* ============================================================
   ROUNDED TIER
   ============================================================ */

function MarbleTier({
  size,
  height,
  y,
}: {
  size: number;
  height: number;
  y: number;
}) {
  /*
    Ini bagian utama yang diubah.

    Reference:
    - kotak agak rounded
    - bukan rounded berlebihan
    - dark navy
    - edge memantulkan cahaya biru
  */

  const radius = 0.075;
  const smoothness = 5;

  /*
    Gold trim dibuat sangat tipis supaya tidak terlihat
    seperti garis emas besar.
  */
  const trimHeight = 0.025;

  return (
    <group position={[0, y, 0]}>

      {/* =====================================================
          MAIN DARK NAVY TIER
          ===================================================== */}

      <RoundedBox
        args={[size, height, size]}
        radius={radius}
        smoothness={smoothness}
        bevelSegments={4}
        creaseAngle={0.5}
      >
        <meshPhysicalMaterial
          color={NAVY_DEEP}
          metalness={0.48}
          roughness={0.27}
          clearcoat={0.85}
          clearcoatRoughness={0.16}
          envMapIntensity={1.8}
        />
      </RoundedBox>


      {/* =====================================================
          SUBTLE BLUE TOP SURFACE
          Membuat bagian atas tidak hitam mati,
          tetapi juga tidak biru terang.
          ===================================================== */}

      <RoundedBox
        args={[
          size - 0.025,
          0.018,
          size - 0.025,
        ]}
        radius={0.055}
        smoothness={4}
        bevelSegments={3}
        position={[0, height / 2 - 0.012, 0]}
      >
        <meshPhysicalMaterial
          color="#102C60"
          metalness={0.42}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.12}
          envMapIntensity={1.7}
        />
      </RoundedBox>


      {/* =====================================================
          GOLD BOTTOM EDGE
          ===================================================== */}

      <RoundedBox
        args={[
          size + 0.012,
          trimHeight,
          size + 0.012,
        ]}
        radius={0.035}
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
          metalness={0.92}
          roughness={0.2}
          clearcoat={0.75}
          clearcoatRoughness={0.12}
          envMapIntensity={2.2}
        />
      </RoundedBox>

    </group>
  );
}


/* ============================================================
   STATIC TIERS
   ============================================================ */

function StaticTiers() {
  const layers = Array.from(
    { length: LAYER_COUNT },
    (_, i) => ({
      size: BASE_SIZE - i * SIZE_STEP,

      /*
        Sedikit lebih rapat supaya hasilnya
        seperti pedestal luxury pada reference.
      */
      y: i * (LAYER_HEIGHT + LAYER_GAP),

      key: i,
    })
  );

  return (
    <group rotation={[0, -0.45, 0]}>
      {layers.map((layer) => (
        <MarbleTier
          key={layer.key}
          size={layer.size}
          height={LAYER_HEIGHT}
          y={layer.y}
        />
      ))}
    </group>
  );
}


/* ============================================================
   SCENE
   ============================================================ */

function SceneWrapper() {
  return (
    <group position={[0, -0.35, 0]}>

      {/* B */}
      <group rotation={[0, -0.45, 0]}>
        <LuxuryB />
      </group>

      {/* 3 rounded tiers */}
      <StaticTiers />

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
          position: [3.8, 2.9, 8.1],
          fov: 34,
        }}
        gl={{
          alpha: true,
          antialias: true,
        }}
        dpr={[1, 2]}
        style={{
          background: 'transparent',
          display: 'block',
        }}
      >

        {/* ==================================================
            AMBIENT
            ================================================== */}

        <ambientLight intensity={0.22} />


        {/* ==================================================
            MAIN SOFT WHITE / BLUE LIGHT
            ================================================== */}

        <pointLight
          position={[3.5, 4.5, 5]}
          intensity={2.8}
          color="#DCE8FF"
        />


        {/* ==================================================
            BLUE LEFT RIM
            ================================================== */}

        <pointLight
          position={[-4, 1.5, 1]}
          intensity={3.2}
          color="#276BFF"
        />


        {/* ==================================================
            BLUE FRONT LIGHT
            Membantu edge tier terlihat.
            ================================================== */}

        <pointLight
          position={[0, 0.2, 4]}
          intensity={2.2}
          color="#3978FF"
        />


        {/* ==================================================
            SOFT GOLD LIGHT
            ================================================== */}

        <pointLight
          position={[2, 1.5, 2]}
          intensity={0.9}
          color="#C89A4B"
        />


        {/* ==================================================
            TOP LIGHT
            ================================================== */}

        <directionalLight
          position={[-2, 6, 4]}
          intensity={0.9}
          color="#FFFFFF"
        />


        {/* ==================================================
            BLUE BACK/RIM LIGHT
            ================================================== */}

        <directionalLight
          position={[4, 2, -4]}
          intensity={1.4}
          color="#245EFF"
        />


        {/* ==================================================
            ENVIRONMENT
            ================================================== */}

        <Environment
          preset="apartment"
          resolution={64}
          background={false}
        />


        {/* ==================================================
            OBJECT
            ================================================== */}

        <SceneWrapper />

      </Canvas>


      {/* ======================================================
          SECURE
          ====================================================== */}

      <div className="b-badge b-badge-tl">

        <div className="b-badge-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span>Secure</span>

      </div>


      {/* ======================================================
          MODULAR
          ====================================================== */}

      <div className="b-badge b-badge-tr">

        <div className="b-badge-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M9 6L3 12L9 18M15 6L21 12L15 18"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span>Modular</span>

      </div>


      {/* ======================================================
          SCALABLE
          ====================================================== */}

      <div className="b-badge b-badge-bl">

        <div className="b-badge-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.1 9.1 4 4 0 0 0 7 18Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <span>Scalable</span>

      </div>


      {/* ======================================================
          RELIABLE
          ====================================================== */}

      <div className="b-badge b-badge-br">

        <div className="b-badge-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
          >
            <rect
              x="5"
              y="10"
              width="14"
              height="10"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.7"
            />

            <path
              d="M8 10V7a4 4 0 0 1 8 0v3"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </svg>
        </div>

        <span>Reliable</span>

      </div>

    </div>
  );
}