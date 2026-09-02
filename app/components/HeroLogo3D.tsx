'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Center, Text3D, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

/* ============================================================
   CONFIG
   ============================================================ */

const ROTATION_SPEED = 0.16;

export const BLUE_DEEP = '#050B22';
export const NAVY_TOP = '#03081C';

export const B_FACE_DARK = '#1559D6';
export const B_FACE_DARK_DEEP = '#0A2E86';

export const BLUE_EDGE = '#3B82F6';
export const BLUE_EDGE_BRIGHT = '#70A7FF';
export const BLUE_GLOW = '#9BCBFF';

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
            color="#0B2C73"
            transmission={0.82}
            thickness={0.72}
            ior={1.46}
            roughness={0.07}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.035}
            emissive="#0B4DCC"
            emissiveIntensity={0.6}
            envMapIntensity={1.15}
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
            color="#5EA0FF"
            emissive="#2E6BFF"
            emissiveIntensity={0.8}
            metalness={0.03}
            roughness={0.055}
            side={THREE.BackSide}
            envMapIntensity={0.75}
          />
        </Text3D>
      </Center>
    </group>
  );
}

/* ============================================================
   ENERGY VORTEX — tetap ORBIT muter ngelilingin B (kayak awal),
   tapi dibagi 3 pita (atas/tengah/bawah) dan tiap pita muternya
   arahnya beda-beda, jadi keliatan kayak arus yang saling
   berlawanan — bukan satu arah monoton, dan bukan sekadar garis
   yang muncul-hilang.
   ============================================================ */

const VORTEX_PARTICLE_COUNT = 320;

// arah muter tiap pita: 1 = searah jarum jam, -1 = berlawanan arah jarum jam
const BAND_DIRECTION = [1, -1, 1] as const;
const BAND_Y_CENTER = [0.55, 0, -0.55]; // offset y tiap pita relatif ke tengah B
const BAND_SPREAD = 0.32;               // seberapa "tebal" tiap pita

// titik yang posisi Z-nya lebih dekat ke kamera dari permukaan depan huruf B
// akan disembunyikan (fade out), supaya keliatan cuma muter di BELAKANG logo B.
const FRONT_OCCLUSION_Z = 0.12;   // kira-kira posisi permukaan depan huruf B
const FRONT_FADE_SOFTNESS = 0.28; // lebar transisi fade biar nggak "ctek" mendadak

interface VortexParticleData {
  band: number;
  angle: number;
  radiusX: number;
  radiusZ: number;
  yOffset: number;
  speed: number;
  phase: number;
  brightness: number;
}

function EnergyVortex() {
  const pointsRef = useRef<THREE.Points>(null!);
  const { camera, pointer, raycaster } = useThree();
  const hoverPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0.55), []);
  const hoverPoint = useRef(new THREE.Vector3());
  const displacement = useRef<Float32Array>(new Float32Array(VORTEX_PARTICLE_COUNT * 3));

  const { positions, colors, data } = useMemo(() => {
    const positions = new Float32Array(VORTEX_PARTICLE_COUNT * 3);
    const colors = new Float32Array(VORTEX_PARTICLE_COUNT * 3);
    const data: VortexParticleData[] = [];

    const bandCount = 3;
    const perBand = Math.ceil(VORTEX_PARTICLE_COUNT / bandCount);

    for (let i = 0; i < VORTEX_PARTICLE_COUNT; i++) {
      const band = Math.min(bandCount - 1, Math.floor(i / perBand));
      const progress = (i % perBand) / perBand;

      const angle = progress * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      const radiusX = 1.55 + Math.random() * 1.05;
      const radiusZ = 0.38 + radiusX * 0.27 + Math.random() * 0.16;
      const yOffset = BAND_Y_CENTER[band] + (Math.random() - 0.5) * BAND_SPREAD;
      const speed = 0.14 + Math.random() * 0.1;
      const phase = Math.random() * Math.PI * 2;
      const brightness = 0.45 + Math.random() * 0.75;

      data.push({ band, angle, radiusX, radiusZ, yOffset, speed, phase, brightness });

      positions[i * 3] = Math.cos(angle) * radiusX;
      positions[i * 3 + 1] = 1.55 + yOffset;
      positions[i * 3 + 2] = Math.sin(angle) * radiusZ - 0.55;

      colors[i * 3] = 0.22;
      colors[i * 3 + 1] = 0.55;
      colors[i * 3 + 2] = 1.0;
    }

    return { positions, colors, data };
  }, []);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;

    // cari posisi kursor dalam ruang 3D (di "kedalaman" tempat vortex berada)
    raycaster.setFromCamera(pointer, camera);
    const hasHover = !!raycaster.ray.intersectPlane(hoverPlane, hoverPoint.current);

    const posAttr = points.geometry.attributes.position as THREE.BufferAttribute;
    const colorAttr = points.geometry.attributes.color as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;

    const REPEL_RADIUS = 0.9;   // seberapa dekat kursor supaya mulai mendorong titik
    const REPEL_STRENGTH = 0.6; // seberapa jauh titik terdorong
    const EASE = 0.22;          // seberapa cepat titik menyesuaikan (makin besar = makin responsif)

    for (let i = 0; i < VORTEX_PARTICLE_COUNT; i++) {
      const p = data[i];
      const dir = BAND_DIRECTION[p.band];
      const angle = p.angle + t * p.speed * dir;

      const baseX = Math.cos(angle) * p.radiusX;
      const baseZ = Math.sin(angle) * p.radiusZ - 0.55;
      const baseY = 1.55 + p.yOffset + Math.sin(t * 0.45 + p.phase) * 0.035;

      let targetDx = 0;
      let targetDy = 0;

      if (hasHover) {
        // posisi world sedikit beda karena group vortex digeser y: -0.6
        const worldX = baseX;
        const worldY = baseY - 0.6;
        const distX = worldX - hoverPoint.current.x;
        const distY = worldY - hoverPoint.current.y;
        const dist = Math.sqrt(distX * distX + distY * distY);

        if (dist < REPEL_RADIUS && dist > 0.0001) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
          targetDx = (distX / dist) * force;
          targetDy = (distY / dist) * force;
        }
      }

      const idx = i * 3;
      // titik geser pelan-pelan ke posisi terdorong, dan balik pelan-pelan kalau kursor menjauh
      displacement.current[idx] += (targetDx - displacement.current[idx]) * EASE;
      displacement.current[idx + 1] += (targetDy - displacement.current[idx + 1]) * EASE;

      const x = baseX + displacement.current[idx];
      const y = baseY + displacement.current[idx + 1];
      const z = baseZ;

      posAttr.setXYZ(i, x, y, z);

      const flow = 0.5 + 0.5 * Math.sin(angle * 2.2 - t * 1.7 * dir);
      const flicker = 0.55 + 0.45 * Math.sin(t * (0.8 + p.speed * 2.5) + p.phase);
      const hot = Math.pow(Math.max(0, flow), 7);
      const brightness = p.brightness * (0.55 + flicker * 0.35) + hot * 2.2;

      const occlusion = THREE.MathUtils.clamp(
        (FRONT_OCCLUSION_Z + FRONT_FADE_SOFTNESS - z) / (2 * FRONT_FADE_SOFTNESS),
        0,
        1
      );
      const finalBrightness = brightness * occlusion;

      const whiteMix = Math.min(1, hot * 0.9) * occlusion;
      colorAttr.setXYZ(
        i,
        0.18 * finalBrightness + whiteMix * 0.75,
        0.52 * finalBrightness + whiteMix * 0.38,
        1.0 * finalBrightness + whiteMix * 0.05
      );
    }

    posAttr.needsUpdate = true;
    colorAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/* ============================================================
   PEDESTAL RING — dengan glow berdenyut & titik cahaya berjalan
   ============================================================ */

type PedestalRingProps = {
  radius: number;
  height: number;
  y: number;
  glow?: boolean;
  phase?: number;
};

function TravelingLight({
  radius,
  y,
  speed,
  phase,
}: {
  radius: number;
  y: number;
  speed: number;
  phase: number;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const angle = t * speed + phase;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    if (ref.current) {
      ref.current.position.set(x, y, z);
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.028, 12, 12]} />
      <meshBasicMaterial color={BLUE_GLOW} toneMapped={false} />
    </mesh>
  );
}

function PedestalRing({ radius, height, y, glow = false, phase = 0 }: PedestalRingProps) {
  const ringMatRef = useRef<THREE.MeshPhysicalMaterial>(null!);

  useFrame((state) => {
    if (ringMatRef.current) {
      const t = state.clock.elapsedTime;
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.1 + phase);
      ringMatRef.current.emissiveIntensity = (glow ? 1.5 : 0.9) + pulse * (glow ? 1.6 : 1.0);
    }
  });

  return (
    <group position={[0, y, 0]}>
      <mesh>
        <cylinderGeometry args={[radius, radius, height, 64]} />
        <meshPhysicalMaterial
          color={BLUE_DEEP}
          metalness={0.05}
          roughness={0.55}
          clearcoat={0.15}
          clearcoatRoughness={0.3}
          envMapIntensity={0.15}
        />
      </mesh>

      <mesh position={[0, -height / 2 + 0.008, 0]}>
        <cylinderGeometry args={[radius + 0.015, radius + 0.015, 0.016, 64]} />
        <meshPhysicalMaterial
          ref={ringMatRef}
          color={BLUE_EDGE}
          emissive={BLUE_EDGE_BRIGHT}
          emissiveIntensity={0.65}
          metalness={0.1}
          roughness={0.15}
          clearcoat={0.4}
          clearcoatRoughness={0.12}
        />
      </mesh>

      <TravelingLight radius={radius + 0.02} y={-height / 2 + 0.008} speed={glow ? 0.55 : 0.38} phase={phase} />
      <TravelingLight radius={radius + 0.02} y={-height / 2 + 0.008} speed={glow ? 0.55 : 0.38} phase={phase + Math.PI} />

      {glow && (
        <pointLight
          position={[0, -height / 2, 0]}
          intensity={1.1}
          distance={2.8}
          color={BLUE_EDGE_BRIGHT}
        />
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
  const T3_H = 0.1;

  const y1 = 0;
  const y2 = y1 + T1_H / 2 + T2_H / 2;
  const y3 = y2 + T2_H / 2 + T3_H / 2;

  return (
    <group>
      <PedestalRing radius={T1_R} height={T1_H} y={y1} glow phase={0} />
      <PedestalRing radius={T2_R} height={T2_H} y={y2} phase={2.1} />
      <PedestalRing radius={T3_R} height={T3_H} y={y3} phase={4.2} />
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
      <EnergyVortex />
    </group>
  );
}

/* ============================================================
   BADGE ICONS
   ============================================================ */

const badgeIcons = {
  secure: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 12l2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      <path
        d="M12 3l7 3v6c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9 12l2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      if (badgeEls.length === 0) return;

      const bCenterX = cRect.width / 2;
      const bHalfGap = Math.min(cRect.width * 0.13, 95);
      const DOT_OFFSET = 5;

      const info = new Map<Element, { edgeX: number; edgeY: number; isLeft: boolean; isTop: boolean }>();
      let topSum = 0,
        topCount = 0,
        bottomSum = 0,
        bottomCount = 0;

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

        if (isTop) {
          topSum += edgeY;
          topCount++;
        } else {
          bottomSum += edgeY;
          bottomCount++;
        }
      });

      if (topCount === 0 || bottomCount === 0) return;

      const topBadgeY = topSum / topCount;
      const bottomBadgeY = bottomSum / bottomCount;

      const bTopY = topBadgeY + (bottomBadgeY - topBadgeY) * 0.3;
      const bBottomY = topBadgeY + (bottomBadgeY - topBadgeY) * 0.7;

      const newPaths: PathData[] = [];
      const newDots: DotData[] = [];

      badgeEls.forEach((el) => {
        const data = info.get(el);
        if (!data) return;
        const { edgeX, edgeY, isLeft, isTop } = data;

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

    const raf1 = requestAnimationFrame(() => {
      recalc();
      requestAnimationFrame(recalc);
    });
    const timeout = setTimeout(recalc, 400);

    window.addEventListener('resize', recalc);
    let ro: ResizeObserver | undefined;
    if (containerRef.current) {
      ro = new ResizeObserver(recalc);
      ro.observe(containerRef.current);
    }

    return () => {
      cancelAnimationFrame(raf1);
      clearTimeout(timeout);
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

      <Canvas
        camera={{ position: [0, 1.1, 8.8], fov: 27 }}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        dpr={[1, 2]}
        style={{
          background: 'transparent',
          display: 'block',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[3.5, 4.5, 5]} intensity={0.4} color="#BFE0FF" />
        <pointLight position={[-4, 1.5, 1]} intensity={0.7} color="#1E3E7A" />
        <pointLight position={[0, 0.2, 4]} intensity={0.6} color="#2C5A9E" />
        <pointLight position={[2.2, 1.4, 2.6]} intensity={1.6} color={BLUE_GLOW} />
        <pointLight position={[0, 1.6, 2.5]} intensity={1.1} color="#3E7BFF" />
        <pointLight position={[0, 1.55, 3.4]} intensity={0.9} color={BLUE_GLOW} />
        <directionalLight position={[3, 3, 5]} intensity={0.5} color="#FFFFFF" />
        <directionalLight position={[-2, 6, 4]} intensity={0.12} color="#FFFFFF" />
        <directionalLight position={[4, 2, -4]} intensity={0.28} color="#2A4C93" />
        <Environment preset="night" resolution={256} background={false} />
        <SceneWrapper />
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.8} luminanceThreshold={0.35} luminanceSmoothing={0.25} mipmapBlur radius={0.4} />
        </EffectComposer>
      </Canvas>

      {badges.map((badge) => (
        <div className={`b-badge ${badge.pos}`} key={badge.pos}>
          <div className="b-badge-icon">{badge.icon}</div>
          <span className="b-badge-label">{badge.label}</span>
        </div>
      ))}
    </div>
  );
}