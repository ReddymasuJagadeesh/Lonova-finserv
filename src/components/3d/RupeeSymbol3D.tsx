import { RoundedBox } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Generates crisp procedural bump textures for minted coin faces (concentric rings,
 * beaded pearl border, radial guilloche) and milled/reeded outer coin edges.
 */
function createCoinBumpTextures(): { faceBump: THREE.CanvasTexture; edgeBump: THREE.CanvasTexture } {
  // 1. Coin Face Medallion Bump Map (512x512)
  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 512;
  faceCanvas.height = 512;
  const fCtx = faceCanvas.getContext('2d');
  if (fCtx) {
    fCtx.fillStyle = '#808080';
    fCtx.fillRect(0, 0, 512, 512);

    const cx = 256;
    const cy = 256;

    // Subtle radial sunburst engraving
    fCtx.strokeStyle = 'rgba(220,220,220,0.35)';
    fCtx.lineWidth = 1.5;
    for (let i = 0; i < 72; i += 1) {
      const a = (i / 72) * Math.PI * 2;
      fCtx.beginPath();
      fCtx.moveTo(cx + Math.cos(a) * 95, cy + Math.sin(a) * 95);
      fCtx.lineTo(cx + Math.cos(a) * 205, cy + Math.sin(a) * 205);
      fCtx.stroke();
    }

    // Concentric raised medallion rings
    [224, 210, 178].forEach((r, idx) => {
      fCtx.beginPath();
      fCtx.arc(cx, cy, r, 0, Math.PI * 2);
      fCtx.strokeStyle = idx === 0 ? '#ffffff' : '#d4d4d4';
      fCtx.lineWidth = idx === 0 ? 6 : 3;
      fCtx.stroke();
    });

    // Beaded pearl border (60 minted dots)
    for (let i = 0; i < 60; i += 1) {
      const a = (i / 60) * Math.PI * 2;
      fCtx.beginPath();
      fCtx.arc(cx + Math.cos(a) * 194, cy + Math.sin(a) * 194, 4.2, 0, Math.PI * 2);
      fCtx.fillStyle = '#ffffff';
      fCtx.fill();
    }
  }
  const faceBump = new THREE.CanvasTexture(faceCanvas);
  faceBump.needsUpdate = true;

  // 2. Coin Edge Milled Reeding Bump Map (512x32)
  const edgeCanvas = document.createElement('canvas');
  edgeCanvas.width = 512;
  edgeCanvas.height = 32;
  const eCtx = edgeCanvas.getContext('2d');
  if (eCtx) {
    eCtx.fillStyle = '#303030';
    eCtx.fillRect(0, 0, 512, 32);
    const teeth = 128;
    const step = 512 / teeth;
    for (let i = 0; i < teeth; i += 1) {
      eCtx.fillStyle = '#ffffff';
      eCtx.fillRect(i * step, 0, step * 0.48, 32);
    }
  }
  const edgeBump = new THREE.CanvasTexture(edgeCanvas);
  edgeBump.wrapS = THREE.RepeatWrapping;
  edgeBump.wrapT = THREE.ClampToEdgeWrapping;
  edgeBump.needsUpdate = true;

  return { faceBump, edgeBump };
}

let cachedTextures: { faceBump: THREE.CanvasTexture; edgeBump: THREE.CanvasTexture } | null = null;
function getCoinTextures() {
  if (!cachedTextures && typeof document !== 'undefined') {
    cachedTextures = createCoinBumpTextures();
  }
  return cachedTextures;
}

/**
 * Procedural 3D Indian Rupee (₹) emblem with crisp typographic bowl, bars, and
 * diagonal leg using ExtrudeGeometry. Works 100% offline with zero font fetches.
 */
export function RupeeSymbol3D({
  scale = 1,
  color = '#F5C443',
  emissive = '#9C6606',
  emissiveIntensity = 0.12,
  metalness = 0.95,
  roughness = 0.14,
  depth = 0.12,
}: {
  scale?: number;
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
  metalness?: number;
  roughness?: number;
  depth?: number;
}) {
  const curveGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.34, 0.56);
    shape.lineTo(0.06, 0.56);
    shape.quadraticCurveTo(0.36, 0.54, 0.36, 0.22);
    shape.quadraticCurveTo(0.36, -0.1, 0.02, -0.14);
    shape.lineTo(0.38, -0.64);
    shape.lineTo(0.16, -0.64);
    shape.lineTo(-0.22, -0.12);
    shape.lineTo(-0.34, -0.12);
    shape.lineTo(-0.34, 0.04);
    shape.lineTo(0.0, 0.04);
    shape.quadraticCurveTo(0.18, 0.05, 0.18, 0.22);
    shape.quadraticCurveTo(0.18, 0.39, 0.0, 0.4);
    shape.lineTo(-0.34, 0.4);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: depth * 0.22,
      bevelSize: 0.018,
      bevelSegments: 3,
      curveSegments: 20,
    });
    geo.translate(0, 0, -depth / 2);
    return geo;
  }, [depth]);

  const barDepth = depth * 1.15;

  return (
    <group scale={scale}>
      <RoundedBox args={[0.88, 0.13, barDepth]} radius={0.03} smoothness={3} position={[0.04, 0.52, 0]}>
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          metalness={metalness}
          roughness={roughness}
        />
      </RoundedBox>

      <RoundedBox args={[0.86, 0.125, barDepth]} radius={0.03} smoothness={3} position={[0.03, 0.24, 0]}>
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          metalness={metalness}
          roughness={roughness}
        />
      </RoundedBox>

      <mesh geometry={curveGeo}>
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          metalness={metalness}
          roughness={roughness}
        />
      </mesh>
    </group>
  );
}

export function Coin3D({
  variant = 'gold',
  radius = 0.42,
}: {
  variant?: 'gold' | 'lavender-silver' | 'champagne';
  radius?: number;
}) {
  const textures = useMemo(() => getCoinTextures(), []);

  const palette =
    variant === 'gold'
      ? { face: '#D4AF65', rim: '#F4E6C5', glyph: '#DFBC74', emissive: '#7A5721' }
      : variant === 'champagne'
        ? { face: '#E6C884', rim: '#FFFCF6', glyph: '#F4E6C5', emissive: '#8E672B' }
        : { face: '#C8AFE9', rim: '#F7F3FC', glyph: '#EEE5FA', emissive: '#593F85' };

  const thickness = radius * 0.21;
  const halfZ = thickness / 2;

  return (
    <group>
      {/* Milled/Reeded Edge Cylinder + Engraved Medallion Faces */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.96, radius * 0.96, thickness, 64, 1, false]} />
        {/* Material array: 0 = side (milled edge), 1 = top face, 2 = bottom face */}
        <meshStandardMaterial
          attach="material-0"
          color={palette.rim}
          bumpMap={textures?.edgeBump ?? null}
          bumpScale={0.038}
          metalness={0.96}
          roughness={0.18}
        />
        <meshStandardMaterial
          attach="material-1"
          color={palette.face}
          bumpMap={textures?.faceBump ?? null}
          bumpScale={0.025}
          emissive={palette.emissive}
          emissiveIntensity={0.08}
          metalness={0.93}
          roughness={0.2}
        />
        <meshStandardMaterial
          attach="material-2"
          color={palette.face}
          bumpMap={textures?.faceBump ?? null}
          bumpScale={0.025}
          emissive={palette.emissive}
          emissiveIntensity={0.08}
          metalness={0.93}
          roughness={0.2}
        />
      </mesh>

      {/* Beveled Outer Raised Rim (Front & Back) */}
      <mesh position={[0, 0, halfZ * 0.72]}>
        <torusGeometry args={[radius * 0.92, radius * 0.068, 16, 64]} />
        <meshStandardMaterial color={palette.rim} metalness={0.97} roughness={0.12} />
      </mesh>
      <mesh position={[0, 0, -halfZ * 0.72]}>
        <torusGeometry args={[radius * 0.92, radius * 0.068, 16, 64]} />
        <meshStandardMaterial color={palette.rim} metalness={0.97} roughness={0.12} />
      </mesh>

      {/* Crisp Embossed ₹ Emblem on Front Face */}
      <group position={[0, 0, halfZ + 0.008]}>
        <RupeeSymbol3D
          scale={radius * 0.78}
          color={palette.glyph}
          emissive={palette.emissive}
          emissiveIntensity={0.1}
          metalness={0.96}
          roughness={0.14}
          depth={0.055}
        />
      </group>

      {/* Crisp Embossed ₹ Emblem on Back Face */}
      <group position={[0, 0, -(halfZ + 0.008)]} rotation={[0, Math.PI, 0]}>
        <RupeeSymbol3D
          scale={radius * 0.78}
          color={palette.glyph}
          emissive={palette.emissive}
          emissiveIntensity={0.1}
          metalness={0.96}
          roughness={0.14}
          depth={0.055}
        />
      </group>
    </group>
  );
}
