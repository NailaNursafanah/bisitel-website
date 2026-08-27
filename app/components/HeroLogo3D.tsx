'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Text3D, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/* ============================================================
   CONFIG
   ============================================================ */

const ROTATION_SPEED = 0.35;

export const BLUE_DEEP = '#01040D';
export const NAVY_TOP = '#03081C';

export const B_FACE_DARK = '#0A1B3D';
export const B_FACE_DARK_DEEP = '#050D22';

/* Nama variabel disamakan dengan warna sebenarnya (biru),
   sebelumnya bernama GOLD_* padahal sudah pakai hex biru —
   ini murni rename, tidak mengubah tampilan. */
export const BLUE_EDGE = '#2E6BFF';
export const BLUE_EDGE_BRIGHT = '#7FB0FF';
export const BLUE_GLOW = '#9CCBFF';

/* ============================================================
   3D B
   ============================================================ */

function LuxuryB() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * ROTATION_SPEED;
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.55, 0]} scale={[1, 1.4, 1]}>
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
            color={BLUE_EDGE}
            emissive={BLUE_GLOW}
            emissiveIntensity={1.8}
            metalness={0.15}
            roughness={0.15}
            side={THREE.BackSide}
            envMapIntensity={0.9}
          />
        </Text3D>
      </Center>
    </group>
  );
}

/* ============================================================
   PEDESTAL RING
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

      <mesh position={[0, -height / 2 + 0.008, 0]}>
        <cylinderGeometry args={[radius + 0.015, radius + 0.015, 0.016, 64]} />
        <meshPhysicalMaterial
          color={BLUE_EDGE}
          emissive={BLUE_EDGE_BRIGHT}
          emissiveIntensity={glow ? 2.2 : 0.85}
          metalness={0.3}
          roughness={0.18}
          clearcoat={0.5}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {glow && (
        <pointLight position={[0, -height / 2, radius + 0.3]} intensity={1.4} distance={3.2} color={BLUE_GLOW} />
      )}
    </group>
  );
}

/* ============================================================
   PEDESTAL
   ============================================================ */

function Pedestal() {
  const T1_R = 1.15;
  const T1_H = 0.14;
  const T2_R = 0.88;
  const T2_H = 0.12;
  const T3_R = 0.64;
  const T3_H = 0.10;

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

/* ============================================================
   SCENE
   ============================================================ */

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

/* ============================================================
   BADGES
   ============================================================ */

const badges = [
  { pos: 'b-badge-tl', icon: badgeIcons.secure, label: 'Secure' },
  { pos: 'b-badge-tr', icon: badgeIcons.module, label: 'Modular' },
  { pos: 'b-badge-bl', icon: badgeIcons.scalable, label: 'Scalable' },
  { pos: 'b-badge-br', icon: badgeIcons.reliable, label: 'Reliable' },
] as const;

/* ============================================================
   CONNECTOR HOOK — hitung garis dari posisi ASLI kotak di layar
   ============================================================ */

type PathData = { d: string; key: string };
type DotData = { x: number; y: number; r: number };

function useConnectorPaths(containerRef: React.RefObject<HTMLDivElement | null>) {
  const [paths, setPaths] = useState<PathData[]>([]);
  const [dots, setDots] = useState<DotData[]>([]);

  useEffect(() => {
    function recalc() {
      const container = containerRef.current;
      if (!container) return;

      const cRect = container.getBoundingClientRect();
      if (cRect.width === 0 || cRect.height === 0) return;

      const badgeEls = container.querySelectorAll<HTMLDivElement>('.b-badge');
      const bCenterX = cRect.width / 2;
      const bHalfGap = Math.min(cRect.width * 0.13, 95);
      const DOT_OFFSET = 5; // jarak dot dari tepi kotak

      // 1) kumpulin dulu posisi vertikal asli tiap badge
      const info = new Map<Element, { edgeX: number; edgeY: number; isLeft: boolean; isTop: boolean }>();
      let topSum = 0, topCount = 0, bottomSum = 0, bottomCount = 0;

      badgeEls.forEach((el) => {
        const bRect = el.getBoundingClientRect();
        const relX = bRect.left - cRect.left;
        const relY = bRect.top - cRect.top;
        const w = bRect.width;
        const h = bRect.height;

        const isLeft = el.classList.contains('b-badge-tl') || el.classList.contains('b-badge-bl');
        const isTop = el.classList.contains('b-badge-tl') || el.classList.contains('b-badge-tr');

        const edgeX = isLeft ? relX + w + DOT_OFFSET : relX - DOT_OFFSET;
        const edgeY = relY + h / 2;

        info.set(el, { edgeX, edgeY, isLeft, isTop });

        if (isTop) { topSum += edgeY; topCount++; }
        else { bottomSum += edgeY; bottomCount++; }
      });

      if (topCount === 0 || bottomCount === 0) return;

      const topBadgeY = topSum / topCount;
      const bottomBadgeY = bottomSum / bottomCount;

      // 2) titik target di B ditentukan proporsional di antara tinggi badge atas & bawah
      const bTopY = topBadgeY + (bottomBadgeY - topBadgeY) * 0.30;
      const bBottomY = topBadgeY + (bottomBadgeY - topBadgeY) * 0.70;

      const newPaths: PathData[] = [];
      const newDots: DotData[] = [];

      badgeEls.forEach((el) => {
        const { edgeX, edgeY, isLeft, isTop } = info.get(el)!;

        const targetX = isLeft ? bCenterX - bHalfGap : bCenterX + bHalfGap;
        const targetY = isTop ? bTopY : bBottomY;

        const midX = isLeft ? edgeX + (targetX - edgeX) * 0.45 : edgeX - (edgeX - targetX) * 0.45;
        const d = `M${targetX} ${targetY} H${midX} V${edgeY} H${edgeX}`;

        newPaths.push({ d, key: el.className + edgeX + edgeY });
        newDots.push({ x: targetX, y: targetY, r: 3 });
        newDots.push({ x: edgeX, y: edgeY, r: 4 });
      });

      setPaths(newPaths);
      setDots(newDots);
    }

    recalc();
    const raf = requestAnimationFrame(recalc); // pastikan layout sudah settle

    window.addEventListener('resize', recalc);
    let ro: ResizeObserver | undefined;
    if (containerRef.current) {
      ro = new ResizeObserver(recalc);
      ro.observe(containerRef.current);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', recalc);
      ro?.disconnect();
    };
  }, [containerRef]);

  return { paths, dots };
}

/* ============================================================
   HERO LOGO
   ============================================================ */

export default function HeroLogo3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { paths, dots } = useConnectorPaths(containerRef);

  return (
    <div
      ref={containerRef}
      className="hero-logo-3d"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: 'transparent',
      }}
    >
      <svg
        className="b-badge-lines"
        width="100%"
        height="100%"
        style={{ position: 'absolute', inset: 0, zIndex: 4 }}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {paths.map((p) => (
          <path key={p.key} d={p.d} />
        ))}
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} />
        ))}
      </svg>

      {/* ======================================================
          THREE.JS
          Ambient light diredupkan sedikit (0.5→0.35, 0.8→0.6,
          0.9→0.7) supaya nuansa keseluruhan hero lebih gelap
          ("hampir mendekati hitam") tanpa menghilangkan glow
          fokus pada huruf B.
          ====================================================== */}

      <Canvas
        camera={{ position: [0, 1.1, 8.8], fov: 27 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
        style={{
          background: 'transparent',
          display: 'block',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <ambientLight intensity={0.08} />
        <pointLight position={[3.5, 4.5, 5]} intensity={0.35} color="#BFE6FF" />
        <pointLight position={[-4, 1.5, 1]} intensity={1.0} color="#152B54" />
        <pointLight position={[0, 0.2, 4]} intensity={0.6} color="#1E4576" />
        <pointLight position={[2, 1.2, 2]} intensity={0.9} color={BLUE_GLOW} />
        <pointLight position={[0, 1.6, 2.5]} intensity={1.2} color="#2E6BFF" />
        <directionalLight position={[-2, 6, 4]} intensity={0.08} color="#FFFFFF" />
        <directionalLight position={[4, 2, -4]} intensity={0.35} color="#1A3B78" />
        <Environment preset="night" resolution={256} background={false} />
        <SceneWrapper />
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.5} luminanceThreshold={0.45} luminanceSmoothing={0.25} mipmapBlur radius={0.5} />
        </EffectComposer>
      </Canvas>

      {/* ======================================================
          BADGES
          ====================================================== */}

      {badges.map((badge) => (
        <div className={`b-badge ${badge.pos}`} key={badge.pos}>
          <div className="b-badge-icon">{badge.icon}</div>
          <span className="b-badge-label">{badge.label}</span>
        </div>
      ))}
    </div>
  );
}