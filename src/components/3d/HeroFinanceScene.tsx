import { Environment, Lightformer } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import type { MutableRefObject } from 'react';
import * as THREE from 'three';
import { Coin3D } from './RupeeSymbol3D';

interface RisingCoinSpec {
  id: number;
  x: number;
  yStart: number;
  z: number;
  radius: number;
  riseSpeed: number;
  swayAmp: number;
  swayFreq: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  phase: number;
  variant: 'gold' | 'lavender-silver' | 'champagne';
}

// Detailed multi-depth coins rising smoothly upward across a wide stage while rotating in 3D
const RISING_COINS: RisingCoinSpec[] = [
  { id: 1, x: -2.05, yStart: -2.2, z: 0.45, radius: 0.58, riseSpeed: 0.58, swayAmp: 0.14, swayFreq: 0.85, rotSpeedX: 0.32, rotSpeedY: 1.05, rotSpeedZ: 0.12, phase: 0.3, variant: 'lavender-silver' },
  { id: 2, x: 0.65, yStart: -1.0, z: 0.95, radius: 0.78, riseSpeed: 0.64, swayAmp: 0.12, swayFreq: 0.75, rotSpeedX: -0.22, rotSpeedY: 0.95, rotSpeedZ: 0.1, phase: 1.2, variant: 'gold' },
  { id: 3, x: 2.35, yStart: 0.8, z: -0.2, radius: 0.56, riseSpeed: 0.52, swayAmp: 0.16, swayFreq: 0.9, rotSpeedX: 0.38, rotSpeedY: -1.15, rotSpeedZ: -0.14, phase: 2.1, variant: 'lavender-silver' },
  { id: 4, x: -0.55, yStart: 1.5, z: -0.75, radius: 0.48, riseSpeed: 0.48, swayAmp: 0.15, swayFreq: 0.95, rotSpeedX: -0.3, rotSpeedY: 1.25, rotSpeedZ: 0.18, phase: 3.1, variant: 'champagne' },
  { id: 5, x: 1.45, yStart: 2.7, z: -0.4, radius: 0.54, riseSpeed: 0.55, swayAmp: 0.13, swayFreq: 0.8, rotSpeedX: 0.28, rotSpeedY: 1.1, rotSpeedZ: -0.12, phase: 4.2, variant: 'gold' },
  { id: 6, x: -2.55, yStart: 0.6, z: -1.1, radius: 0.42, riseSpeed: 0.42, swayAmp: 0.18, swayFreq: 0.7, rotSpeedX: 0.42, rotSpeedY: -0.95, rotSpeedZ: 0.2, phase: 0.9, variant: 'gold' },
  { id: 7, x: -0.15, yStart: -3.2, z: -0.05, radius: 0.64, riseSpeed: 0.62, swayAmp: 0.12, swayFreq: 0.88, rotSpeedX: -0.26, rotSpeedY: 1.18, rotSpeedZ: 0.1, phase: 2.6, variant: 'lavender-silver' },
  { id: 8, x: 2.65, yStart: -2.5, z: -0.75, radius: 0.46, riseSpeed: 0.46, swayAmp: 0.16, swayFreq: 1.0, rotSpeedX: 0.36, rotSpeedY: 1.02, rotSpeedZ: -0.16, phase: 5.1, variant: 'champagne' },
  { id: 9, x: -1.15, yStart: 3.2, z: -1.45, radius: 0.38, riseSpeed: 0.4, swayAmp: 0.15, swayFreq: 0.82, rotSpeedX: -0.38, rotSpeedY: 0.9, rotSpeedZ: 0.14, phase: 1.8, variant: 'lavender-silver' },
  { id: 10, x: 1.85, yStart: -0.6, z: -1.5, radius: 0.38, riseSpeed: 0.38, swayAmp: 0.14, swayFreq: 0.76, rotSpeedX: 0.34, rotSpeedY: -1.08, rotSpeedZ: 0.15, phase: 3.9, variant: 'gold' },
  { id: 11, x: -1.75, yStart: -1.4, z: -1.8, radius: 0.34, riseSpeed: 0.35, swayAmp: 0.18, swayFreq: 0.72, rotSpeedX: 0.44, rotSpeedY: 0.95, rotSpeedZ: -0.18, phase: 4.8, variant: 'champagne' },
  { id: 12, x: 0.75, yStart: 0.2, z: -2.0, radius: 0.32, riseSpeed: 0.34, swayAmp: 0.16, swayFreq: 0.92, rotSpeedX: -0.32, rotSpeedY: 1.12, rotSpeedZ: 0.2, phase: 2.3, variant: 'lavender-silver' },
];

function RisingCoinsCascade({ scrollProgressRef }: { scrollProgressRef: MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const coinRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const verticalSpan = 7.6; // wraps seamlessly from y = -3.8 up to +3.8

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.2, 0.045);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.y * 0.1, 0.045);
    }

    RISING_COINS.forEach((spec, idx) => {
      const node = coinRefs.current[idx];
      if (!node) return;

      // Continuous UPWARD rise + scroll-boosted ascent with seamless wrap
      const travelled = t * spec.riseSpeed + scroll * 2.6;
      const wrapped = ((spec.yStart + 3.8 + travelled) % verticalSpan + verticalSpan) % verticalSpan;
      const y = wrapped - 3.8;

      node.position.x = spec.x + Math.sin(t * spec.swayFreq + spec.phase) * spec.swayAmp;
      node.position.y = y;
      node.position.z = spec.z;

      node.rotation.x = spec.phase + t * spec.rotSpeedX;
      node.rotation.y = spec.phase * 1.4 + t * spec.rotSpeedY + scroll * 1.8;
      node.rotation.z = t * spec.rotSpeedZ;
    });
  });

  return (
    <group ref={groupRef}>
      {RISING_COINS.map((spec, idx) => (
        <group
          key={spec.id}
          ref={(el) => {
            coinRefs.current[idx] = el;
          }}
          position={[spec.x, spec.yStart, spec.z]}
        >
          <Coin3D variant={spec.variant} radius={spec.radius} />
        </group>
      ))}
    </group>
  );
}

function ShimmerSparkles() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 60;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (((i * 37) % 100) / 100 - 0.5) * 6.4;
      arr[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 6.0;
      arr[i * 3 + 2] = -2.4 + ((i * 19) % 10) * 0.35;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.25) * 0.15;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#D8B4FE" transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

export default function HeroFinanceScene({
  active,
  scrollProgressRef,
}: {
  active: boolean;
  scrollProgressRef: MutableRefObject<number>;
}) {
  return (
    <Canvas
      dpr={[1, 1.85]}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      frameloop={active ? 'always' : 'demand'}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      className="h-full w-full"
    >
      {/* Procedural Studio Reflections (Lavender + Champagne Gold Softboxes) */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 5, 0, 0]}>
          <Lightformer form="rect" intensity={5.2} color="#FFFCF6" scale={[10, 4, 1]} position={[0, 4, 4]} />
          <Lightformer form="rect" intensity={3.8} color="#F4E6C5" scale={[8, 3, 1]} position={[4, 1.5, 3]} rotation={[0, -Math.PI / 2, 0]} />
          <Lightformer form="rect" intensity={3.4} color="#EEE5FA" scale={[8, 4, 1]} position={[-5, 0.5, 3]} rotation={[0, Math.PI / 2, 0]} />
          <Lightformer form="ring" intensity={2.8} color="#D4AF65" scale={5} position={[0, 0, 4]} />
        </group>
      </Environment>

      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#FFFCF6" />
      <directionalLight position={[-4, 2, 4]} intensity={1.5} color="#EEE5FA" />
      <pointLight position={[0.5, 0.5, 3.8]} intensity={1.6} color="#F4E6C5" />

      <RisingCoinsCascade scrollProgressRef={scrollProgressRef} />
      <ShimmerSparkles />
    </Canvas>
  );
}
