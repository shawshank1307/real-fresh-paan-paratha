import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { CuboidCollider, CylinderCollider, Physics, RigidBody, type RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';

interface HeroScene3DProps {
  runId: number;
  reducedMotion: boolean;
  layeredShadows?: boolean;
  physicsEnabled?: boolean;
  steamEnabled?: boolean;
  depthOfFieldEnabled?: boolean;
  onSequenceComplete?: () => void;
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function createSoftRadialShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 128, 128);
    const layers = [
      { r: 58, color: 'rgba(61, 41, 18, 0.14)' },
      { r: 44, color: 'rgba(45, 32, 16, 0.16)' },
      { r: 30, color: 'rgba(29, 26, 23, 0.2)' },
    ];
    for (const layer of layers) {
      const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, layer.r);
      grad.addColorStop(0, layer.color);
      grad.addColorStop(1, 'rgba(29, 26, 23, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(64, 64, layer.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSteamWispTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 64, 128);
    const drawLobe = (cx: number, cy: number, rx: number, ry: number, alpha: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
      grad.addColorStop(0, `rgba(255, 252, 245, ${alpha})`);
      grad.addColorStop(0.55, `rgba(255, 250, 238, ${alpha * 0.45})`);
      grad.addColorStop(1, 'rgba(255, 250, 238, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawLobe(30, 74, 16, 44, 0.44);
    drawLobe(36, 44, 14, 38, 0.34);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createButterMeltTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 128, 128);
    const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 58);
    grad.addColorStop(0, 'rgba(242, 178, 51, 0.92)');
    grad.addColorStop(0.42, 'rgba(235, 164, 36, 0.56)');
    grad.addColorStop(0.76, 'rgba(218, 140, 20, 0.2)');
    grad.addColorStop(1, 'rgba(218, 140, 20, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.2) {
      const r = 52 + Math.sin(a * 3) * 5 + Math.cos(a * 5) * 3;
      const x = 64 + Math.cos(a) * r;
      const y = 64 + Math.sin(a) * r;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSeededRand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Procedural golden fried samosa pastry texture + blistered bump map */
function createSamosaTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const rand = makeSeededRand(442145);

  const baseGrad = cCtx.createLinearGradient(0, 0, 0, size);
  baseGrad.addColorStop(0, '#E9B95C');
  baseGrad.addColorStop(0.65, '#DFA142');
  baseGrad.addColorStop(0.86, '#C88024');
  baseGrad.addColorStop(1, '#B36919');
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 220; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 2 + rand() * 7;

    const cGrad = cCtx.createRadialGradient(x, y, 0.5, x, y, r);
    const bright = rand() > 0.35;
    cGrad.addColorStop(0, bright ? 'rgba(248, 217, 134, 0.58)' : 'rgba(173, 98, 24, 0.44)');
    cGrad.addColorStop(0.75, bright ? 'rgba(218, 152, 56, 0.25)' : 'rgba(155, 84, 18, 0.2)');
    cGrad.addColorStop(1, 'rgba(220, 158, 60, 0)');
    cCtx.fillStyle = cGrad;
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    const bGrad = bCtx.createRadialGradient(x, y, 0.5, x, y, r);
    bGrad.addColorStop(0, bright ? 'rgba(240, 240, 240, 0.65)' : 'rgba(70, 70, 70, 0.45)');
    bGrad.addColorStop(1, 'rgba(128, 128, 128, 0)');
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  for (let i = 0; i < 95; i++) {
    const x = rand() * size;
    const y = rand() * size;
    cCtx.fillStyle = 'rgba(78, 44, 15, 0.58)';
    cCtx.beginPath();
    cCtx.ellipse(x, y, 1.3, 0.75, rand() * Math.PI, 0, Math.PI * 2);
    cCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  return { map, bumpMap };
}

/** Custom sculpted 3D Punjabi samosa geometry: pillowed rounded-tetrahedron pyramid + crimped rim */
function createProceduralSamosaGeometry(scale = 1): THREE.BufferGeometry {
  const segU = 36;
  const segV = 18;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const maxR = 0.34 * scale;
  const height = 0.48 * scale;

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const theta = u * Math.PI * 2;

      const triShape = 1 + 0.16 * Math.cos(3 * theta);
      const bellyCurve =
        v < 0.16
          ? Math.sin((v / 0.16) * (Math.PI / 2)) * 0.96
          : Math.pow(Math.max(0.02, 1 - (v - 0.16) / 0.84), 0.72);

      const crimpRidge = Math.exp(-Math.pow((v - 0.17) / 0.045, 2)) * 0.04 * scale;

      const r = maxR * triShape * bellyCurve + crimpRidge;
      const yBase = v * height - height * 0.34;
      const yDome = v < 0.12 ? -Math.cos((v / 0.12) * (Math.PI / 2)) * 0.045 * scale : 0;
      const y = yBase + yDome;

      const x = Math.cos(theta) * r + Math.sin(v * Math.PI) * 0.014 * scale;
      const z = Math.sin(theta) * r;

      positions.push(x, y, z);
      uvs.push(u * 2, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/** Procedural toasted tawa paratha whole-wheat + dark blister texture & bump map */
function createParathaTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const rand = makeSeededRand(918273);
  const cx = size / 2;
  const cy = size / 2;

  const baseGrad = cCtx.createRadialGradient(cx, cy, 18, cx, cy, size * 0.5);
  baseGrad.addColorStop(0, '#F1D497');
  baseGrad.addColorStop(0.65, '#E2BA75');
  baseGrad.addColorStop(0.92, '#CFA15A');
  baseGrad.addColorStop(1, '#BC8B46');
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let r = 36; r < 236; r += 26) {
    cCtx.strokeStyle = 'rgba(176, 118, 44, 0.16)';
    cCtx.lineWidth = 4;
    cCtx.beginPath();
    cCtx.arc(cx + (rand() - 0.5) * 6, cy + (rand() - 0.5) * 6, r, 0, Math.PI * 2);
    cCtx.stroke();

    bCtx.strokeStyle = 'rgba(195, 195, 195, 0.35)';
    bCtx.lineWidth = 3;
    bCtx.beginPath();
    bCtx.arc(cx, cy, r, 0, Math.PI * 2);
    bCtx.stroke();
  }

  for (let i = 0; i < 160; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * 215;
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist;
    const rx = 5 + rand() * 14;
    const ry = 4 + rand() * 10;
    const rot = rand() * Math.PI;
    const darkChar = rand() > 0.38;

    cCtx.save();
    cCtx.translate(x, y);
    cCtx.rotate(rot);
    const g = cCtx.createRadialGradient(0, 0, 1, 0, 0, rx);
    g.addColorStop(0, darkChar ? 'rgba(92, 46, 14, 0.82)' : 'rgba(164, 96, 30, 0.52)');
    g.addColorStop(0.55, darkChar ? 'rgba(138, 72, 22, 0.45)' : 'rgba(186, 118, 44, 0.25)');
    g.addColorStop(1, 'rgba(186, 118, 44, 0)');
    cCtx.fillStyle = g;
    cCtx.scale(1, ry / rx);
    cCtx.beginPath();
    cCtx.arc(0, 0, rx, 0, Math.PI * 2);
    cCtx.fill();
    cCtx.restore();

    const bg = bCtx.createRadialGradient(x, y, 1, x, y, rx);
    bg.addColorStop(0, 'rgba(235, 235, 235, 0.55)');
    bg.addColorStop(1, 'rgba(128, 128, 128, 0)');
    bCtx.fillStyle = bg;
    bCtx.beginPath();
    bCtx.arc(x, y, rx, 0, Math.PI * 2);
    bCtx.fill();
  }

  for (let i = 0; i < 85; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * 210;
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist;
    cCtx.fillStyle = 'rgba(54, 94, 34, 0.65)';
    cCtx.beginPath();
    cCtx.ellipse(x, y, 2.2, 1.1, rand() * Math.PI, 0, Math.PI * 2);
    cCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  return { map, bumpMap };
}

/** Custom organic puffed tawa paratha cylinder with wavy hand-pressed rim & puffed blisters */
function createProceduralParathaGeometry(): THREE.BufferGeometry {
  const geom = new THREE.CylinderGeometry(0.68, 0.66, 0.042, 48, 2, false);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const angle = Math.atan2(z, x);

    const wobble = 1 + Math.sin(angle * 3) * 0.035 + Math.cos(angle * 5) * 0.022;
    pos.setX(i, x * wobble);
    pos.setZ(i, z * wobble);

    const normalizedR = Math.min(1, r / 0.68);
    const puff =
      (Math.cos(normalizedR * Math.PI * 0.5) * 0.016 +
        Math.sin(r * 20) * 0.003 +
        Math.sin(x * 9) * Math.cos(z * 9) * 0.005) *
      (y > 0 ? 1 : -0.45);
    pos.setY(i, y + puff);
  }
  geom.computeVertexNormals();
  return geom;
}

/** Custom multi-lobed botanical coriander leaf geometry */
function createCorianderLeafGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.02);
  shape.bezierCurveTo(-0.07, 0.01, -0.095, 0.07, -0.055, 0.11);
  shape.bezierCurveTo(-0.045, 0.135, -0.02, 0.12, -0.012, 0.13);
  shape.bezierCurveTo(-0.018, 0.16, 0.018, 0.16, 0.012, 0.13);
  shape.bezierCurveTo(0.02, 0.12, 0.045, 0.135, 0.055, 0.11);
  shape.bezierCurveTo(0.095, 0.07, 0.07, 0.01, 0, -0.02);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.006,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geom.center();
  return geom;
}

/** Sculpted 3D Beveled Butter Pat */
function createButterPatGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const hw = 0.115;
  const hd = 0.095;
  const r = 0.018;
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.082,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geom.rotateX(Math.PI / 2);
  geom.center();
  return geom;
}

interface SamosaBodyProps {
  scale?: number;
  startPos: [number, number, number];
  startRot: [number, number, number];
  delayMs: number;
  initialSpin?: [number, number, number];
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

const FallingSamosa: React.FC<SamosaBodyProps> = ({
  scale = 1,
  startPos,
  startRot,
  delayMs,
  initialSpin = [0.06, 0.1, -0.05],
  map,
  bumpMap,
}) => {
  const bodyRef = useRef<RapierRigidBody | null>(null);
  const [active, setActive] = useState(() => delayMs === 0);
  const geom = useMemo(() => createProceduralSamosaGeometry(scale), [scale]);

  useEffect(() => {
    if (delayMs === 0) return;
    const id = window.setTimeout(() => setActive(true), delayMs);
    return () => window.clearTimeout(id);
  }, [delayMs]);

  useEffect(() => {
    if (active && bodyRef.current) {
      bodyRef.current.setAngvel({ x: initialSpin[0], y: initialSpin[1], z: initialSpin[2] }, true);
    }
  }, [active, initialSpin]);

  useEffect(() => () => geom.dispose(), [geom]);

  if (!active) return null;

  return (
    <RigidBody
      ref={bodyRef}
      position={startPos}
      rotation={startRot}
      colliders={false}
      restitution={0.2}
      friction={0.88}
      linearDamping={0.85}
      angularDamping={1.8}
    >
      <CuboidCollider args={[0.25 * scale, 0.21 * scale, 0.25 * scale]} />
      <mesh geometry={geom} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={map}
          bumpMap={bumpMap}
          bumpScale={0.018}
          roughness={0.6}
          metalness={0}
          clearcoat={0.14}
          clearcoatRoughness={0.55}
        />
      </mesh>
    </RigidBody>
  );
};

const CorianderGarnishCluster: React.FC<{ leafGeom: THREE.BufferGeometry }> = ({ leafGeom }) => (
  <group>
    <mesh position={[0, -0.01, -0.04]} rotation={[1.25, 0, 0.2]} castShadow>
      <cylinderGeometry args={[0.008, 0.006, 0.14, 8]} />
      <meshStandardMaterial color="#3F7E2D" roughness={0.66} />
    </mesh>
    <mesh geometry={leafGeom} position={[0, 0.015, 0.05]} rotation={[-1.25, 0.08, 0]} scale={[1.15, 1.15, 1.15]} castShadow>
      <meshStandardMaterial color="#4D9437" roughness={0.58} side={THREE.DoubleSide} />
    </mesh>
    <mesh geometry={leafGeom} position={[-0.075, 0.01, -0.01]} rotation={[-1.3, 0.3, 0.72]} scale={[0.92, 0.92, 0.92]} castShadow>
      <meshStandardMaterial color="#5BA441" roughness={0.6} side={THREE.DoubleSide} />
    </mesh>
    <mesh geometry={leafGeom} position={[0.075, 0.01, -0.015]} rotation={[-1.28, -0.25, -0.68]} scale={[0.95, 0.95, 0.95]} castShadow>
      <meshStandardMaterial color="#468932" roughness={0.62} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

const FallingCoriander: React.FC<{
  startPos: [number, number, number];
  delayMs: number;
}> = ({ startPos, delayMs }) => {
  const bodyRef = useRef<RapierRigidBody | null>(null);
  const [active, setActive] = useState(false);
  const leafGeom = useMemo(() => createCorianderLeafGeometry(), []);

  useEffect(() => {
    const id = window.setTimeout(() => setActive(true), delayMs);
    return () => window.clearTimeout(id);
  }, [delayMs]);

  useEffect(() => {
    if (active && bodyRef.current) {
      bodyRef.current.setAngvel({ x: 0.1, y: 0.35, z: 0.15 }, true);
    }
  }, [active]);

  useEffect(() => () => leafGeom.dispose(), [leafGeom]);

  if (!active) return null;

  return (
    <RigidBody
      ref={bodyRef}
      position={startPos}
      rotation={[0.2, 0.3, -0.15]}
      colliders={false}
      restitution={0.06}
      friction={0.96}
      gravityScale={0.42}
      linearDamping={1.3}
      angularDamping={1.2}
    >
      <CuboidCollider args={[0.1, 0.03, 0.1]} />
      <CorianderGarnishCluster leafGeom={leafGeom} />
    </RigidBody>
  );
};

interface ParathaWithMeltingButterProps {
  tawaX: number;
  parathaDelayMs: number;
  butterDelayMs: number;
  parathaTextures: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture };
}

const ParathaWithMeltingButter: React.FC<ParathaWithMeltingButterProps> = ({
  tawaX,
  parathaDelayMs,
  butterDelayMs,
  parathaTextures,
}) => {
  const [parathaReady, setParathaReady] = useState(false);
  const [butterReady, setButterReady] = useState(false);
  const meltTex = useMemo(() => createButterMeltTexture(), []);
  const parathaGeom = useMemo(() => createProceduralParathaGeometry(), []);
  const butterGeom = useMemo(() => createButterPatGeometry(), []);

  const butterBodyRef = useRef<RapierRigidBody | null>(null);
  const butterVisualRef = useRef<THREE.Mesh | null>(null);
  const meltPuddleRef = useRef<THREE.Mesh | null>(null);
  const meltProgress = useRef(0);
  const landedAt = useRef<number | null>(null);

  useEffect(() => {
    const t1 = window.setTimeout(() => setParathaReady(true), parathaDelayMs);
    const t2 = window.setTimeout(() => setButterReady(true), butterDelayMs);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [parathaDelayMs, butterDelayMs]);

  useEffect(() => {
    return () => {
      parathaGeom.dispose();
      butterGeom.dispose();
      meltTex.dispose();
    };
  }, [parathaGeom, butterGeom, meltTex]);

  useFrame((state, delta) => {
    if (!butterReady || !butterBodyRef.current || !butterVisualRef.current || !meltPuddleRef.current) {
      return;
    }
    const pos = butterBodyRef.current.translation();
    if (pos.y < 0.34 && landedAt.current === null) {
      landedAt.current = state.clock.elapsedTime;
    }
    if (landedAt.current !== null && meltProgress.current < 1) {
      meltProgress.current = Math.min(1, meltProgress.current + delta * 0.6);
      const ease = 1 - Math.pow(1 - meltProgress.current, 3);
      butterVisualRef.current.scale.set(
        1 + ease * 0.25,
        Math.max(0.35, 1 - ease * 0.65),
        1 + ease * 0.25,
      );
      const puddleMat = meltPuddleRef.current.material as THREE.MeshPhysicalMaterial;
      puddleMat.opacity = ease * 0.88;
      meltPuddleRef.current.scale.setScalar(0.35 + ease * 0.72);
    }
  });

  return (
    <group>
      {parathaReady && (
        <RigidBody
          position={[tawaX, 2.3, 0.04]}
          rotation={[0.04, 0.25, 0.02]}
          colliders={false}
          restitution={0.08}
          friction={0.95}
          linearDamping={0.88}
          angularDamping={0.95}
        >
          <CylinderCollider args={[0.024, 0.66]} />
          <mesh geometry={parathaGeom} castShadow receiveShadow>
            <meshPhysicalMaterial
              map={parathaTextures.map}
              bumpMap={parathaTextures.bumpMap}
              bumpScale={0.015}
              roughness={0.68}
              metalness={0}
              clearcoat={0.12}
              clearcoatRoughness={0.5}
            />
          </mesh>
          <mesh
            ref={meltPuddleRef}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.042, 0]}
            scale={[0.35, 0.35, 0.35]}
          >
            <planeGeometry args={[0.65, 0.65]} />
            <meshPhysicalMaterial
              map={meltTex}
              color="#FFD166"
              roughness={0.08}
              metalness={0}
              clearcoat={1}
              clearcoatRoughness={0.08}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
        </RigidBody>
      )}

      {butterReady && (
        <RigidBody
          ref={butterBodyRef}
          position={[tawaX - 0.02, 2.15, 0.03]}
          rotation={[0.12, 0.38, 0.08]}
          colliders={false}
          restitution={0.06}
          friction={0.96}
          linearDamping={0.92}
          angularDamping={0.96}
        >
          <CuboidCollider args={[0.12, 0.055, 0.1]} />
          <mesh ref={butterVisualRef} geometry={butterGeom} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#F9DF74"
              roughness={0.24}
              clearcoat={0.8}
              clearcoatRoughness={0.14}
            />
          </mesh>
        </RigidBody>
      )}
    </group>
  );
};

interface SteamPlumeProps {
  origin: [number, number, number];
  startDelaySec: number;
  count: number;
  durationSec?: number;
}

const SteamPlume: React.FC<SteamPlumeProps> = ({
  origin,
  startDelaySec,
  count,
  durationSec = 4.0,
}) => {
  const spriteRefs = useRef<(THREE.Sprite | null)[]>([]);
  const steamTex = useMemo(() => createSteamWispTexture(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        phase: (idx / count) * 1.15,
        offsetX: Math.sin(idx * 2.17) * 0.22,
        offsetZ: Math.cos(idx * 1.73) * 0.18,
        speed: 0.38 + (idx % 3) * 0.1,
        baseW: 0.22 + (idx % 3) * 0.05,
        baseH: 0.52 + (idx % 3) * 0.12,
      })),
    [count],
  );

  useEffect(() => () => steamTex.dispose(), [steamTex]);

  useFrame((state) => {
    const localT = state.clock.elapsedTime - startDelaySec;
    if (localT < 0) {
      spriteRefs.current.forEach((sp) => {
        if (sp) sp.visible = false;
      });
      return;
    }

    const envelope =
      localT > durationSec
        ? Math.max(0, 1 - (localT - durationSec) / 1.4)
        : Math.min(1, localT / 0.55);

    seeds.forEach((s, i) => {
      const sp = spriteRefs.current[i];
      if (!sp) return;
      if (envelope <= 0.01) {
        sp.visible = false;
        return;
      }
      sp.visible = true;
      const cycle = ((localT * s.speed + s.phase) % 1.4) / 1.4;
      sp.position.set(
        origin[0] + s.offsetX + Math.sin(localT * 1.9 + i) * 0.06,
        origin[1] + cycle * 1.05,
        origin[2] + s.offsetZ + Math.cos(localT * 1.4 + i) * 0.05,
      );
      const grow = 0.7 + cycle * 0.9;
      sp.scale.set(s.baseW * grow, s.baseH * grow, 1);
      const mat = sp.material as THREE.SpriteMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.32 * envelope;
    });
  });

  return (
    <group>
      {seeds.map((_, idx) => (
        <sprite
          key={idx}
          ref={(el) => {
            spriteRefs.current[idx] = el;
          }}
          visible={false}
        >
          <spriteMaterial map={steamTex} transparent opacity={0} depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
};

const ServingVessels: React.FC<{ plateX: number; tawaX: number }> = ({ plateX, tawaX }) => {
  const plateGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.74, 0.01),
      new THREE.Vector2(0.89, 0.09),
      new THREE.Vector2(0.96, 0.17),
      new THREE.Vector2(0.94, 0.195),
      new THREE.Vector2(0.84, 0.11),
      new THREE.Vector2(0.69, 0.045),
      new THREE.Vector2(0, 0.04),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  useEffect(() => () => plateGeom.dispose(), [plateGeom]);

  return (
    <group>
      <group position={[plateX, 0, 0.06]}>
        <mesh geometry={plateGeom} castShadow receiveShadow>
          <meshStandardMaterial color="#1D1A17" roughness={0.58} metalness={0.08} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.174, 0]}>
          <ringGeometry args={[0.895, 0.925, 48]} />
          <meshStandardMaterial color="#F2B233" roughness={0.44} metalness={0.22} />
        </mesh>

        <RigidBody type="fixed" colliders={false}>
          <CylinderCollider args={[0.04, 0.88]} position={[0, 0.02, 0]} />
          {Array.from({ length: 10 }, (_, idx) => {
            const angle = (idx / 10) * Math.PI * 2;
            const r = 0.88;
            return (
              <CuboidCollider
                key={idx}
                args={[0.32, 0.34, 0.06]}
                position={[Math.sin(angle) * r, 0.25, Math.cos(angle) * r]}
                rotation={[0, angle, 0]}
              />
            );
          })}
        </RigidBody>
      </group>

      <group position={[tawaX, 0.01, 0.04]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[0.84, 0.79, 0.06, 48]} />
          <meshStandardMaterial color="#1D1A17" roughness={0.52} metalness={0.42} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.032, 0]}>
          <torusGeometry args={[0.82, 0.024, 12, 48]} />
          <meshStandardMaterial color="#27221E" roughness={0.44} metalness={0.48} />
        </mesh>
        <mesh position={[0.78, 0.04, -0.58]} rotation={[0, 0.64, 0.05]} castShadow>
          <boxGeometry args={[0.56, 0.036, 0.1]} />
          <meshStandardMaterial color="#1D1A17" roughness={0.58} metalness={0.52} />
        </mesh>

        <RigidBody type="fixed" colliders={false}>
          <CylinderCollider args={[0.04, 0.82]} position={[0, 0.025, 0]} />
        </RigidBody>
      </group>
    </group>
  );
};

const CameraRig: React.FC<{ isTouch: boolean }> = ({ isTouch }) => {
  const basePos = useMemo(() => new THREE.Vector3(0.04, 2.95, 4.05), []);

  useFrame((state) => {
    const cam = state.camera;
    if (isTouch) {
      cam.lookAt(0.02, 0.14, 0.04);
      return;
    }
    const targetX = basePos.x + state.pointer.x * 0.12;
    const targetY = basePos.y + state.pointer.y * 0.09;
    cam.position.x += (targetX - cam.position.x) * 0.04;
    cam.position.y += (targetY - cam.position.y) * 0.04;
    cam.lookAt(0.02, 0.14, 0.04);
  });

  return null;
};

/** Effect 20: Alpha-preserving slight background Depth of Field for desktop hero 3D scene */
const HeroDepthOfFieldPass: React.FC = () => {
  const { gl, scene, camera, size } = useThree();

  const resources = useMemo(() => {
    const width = Math.max(1, Math.floor(size.width));
    const height = Math.max(1, Math.floor(size.height));
    const depthTex = new THREE.DepthTexture(width, height);
    depthTex.format = THREE.DepthFormat;
    depthTex.type = THREE.UnsignedShortType;

    const rt = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      depthBuffer: true,
      depthTexture: depthTex,
    });

    const fsScene = new THREE.Scene();
    const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        tDiffuse: { value: rt.texture },
        tDepth: { value: depthTex },
        uTexel: { value: new THREE.Vector2(1 / width, 1 / height) },
        uNear: { value: (camera as THREE.PerspectiveCamera).near },
        uFar: { value: (camera as THREE.PerspectiveCamera).far },
        uFocusDist: { value: 4.55 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        #include <packing>
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        uniform sampler2D tDepth;
        uniform vec2 uTexel;
        uniform float uNear;
        uniform float uFar;
        uniform float uFocusDist;

        void main() {
          vec4 center = texture2D(tDiffuse, vUv);
          float rawDepth = texture2D(tDepth, vUv).x;
          float viewZ = perspectiveDepthToViewZ(rawDepth, uNear, uFar);
          float dist = -viewZ;

          float backBlur = rawDepth >= 0.9999
            ? 1.0
            : smoothstep(uFocusDist + 0.25, uFocusDist + 1.55, dist);
          float radius = backBlur * 2.4;

          if (radius <= 0.15) {
            gl_FragColor = center;
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            return;
          }

          vec2 offsets[4];
          offsets[0] = vec2( 0.85,  0.52);
          offsets[1] = vec2(-0.52,  0.85);
          offsets[2] = vec2( 0.52, -0.85);
          offsets[3] = vec2(-0.85, -0.52);

          vec3 rgbSum = center.rgb * center.a * 1.2;
          float aWeight = center.a * 1.2;
          float alphaSum = center.a * 1.2;
          float count = 1.2;

          for (int i = 0; i < 4; i++) {
            vec2 uv1 = vUv + offsets[i] * uTexel * radius;
            vec4 s = texture2D(tDiffuse, uv1);
            rgbSum += s.rgb * s.a;
            aWeight += s.a;
            alphaSum += s.a;
            count += 1.0;
          }

          vec3 outRgb = aWeight > 0.0001 ? rgbSum / aWeight : center.rgb;
          float outAlpha = alphaSum / count;

          gl_FragColor = vec4(outRgb, outAlpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
    fsScene.add(quad);

    return { rt, depthTex, fsScene, fsCam, mat, quad };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, camera]);

  useEffect(() => {
    const w = Math.max(1, Math.floor(size.width));
    const h = Math.max(1, Math.floor(size.height));
    resources.rt.setSize(w, h);
    resources.mat.uniforms.uTexel.value.set(1 / w, 1 / h);
  }, [size.width, size.height, resources]);

  useEffect(() => {
    return () => {
      resources.rt.dispose();
      resources.depthTex.dispose();
      resources.quad.geometry.dispose();
      resources.mat.dispose();
    };
  }, [resources]);

  useFrame(() => {
    const prevTarget = gl.getRenderTarget();
    gl.setRenderTarget(resources.rt);
    gl.setClearColor(0xfbf5e8, 0);
    gl.clear();
    gl.render(scene, camera);

    gl.setRenderTarget(prevTarget);
    gl.setClearColor(0x000000, 0);
    gl.clear();
    gl.render(resources.fsScene, resources.fsCam);
  }, 1);

  return null;
};

const Static3DPlateContents: React.FC<{
  plateX: number;
  tawaX: number;
  samosaTextures: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture };
  parathaTextures: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture };
}> = ({ plateX, tawaX, samosaTextures, parathaTextures }) => {
  const samosaGeom1 = useMemo(() => createProceduralSamosaGeometry(1.02), []);
  const samosaGeom2 = useMemo(() => createProceduralSamosaGeometry(0.92), []);
  const samosaGeom3 = useMemo(() => createProceduralSamosaGeometry(0.96), []);
  const leafGeom = useMemo(() => createCorianderLeafGeometry(), []);
  const parathaGeom = useMemo(() => createProceduralParathaGeometry(), []);
  const butterGeom = useMemo(() => createButterPatGeometry(), []);

  useEffect(() => {
    return () => {
      samosaGeom1.dispose();
      samosaGeom2.dispose();
      samosaGeom3.dispose();
      leafGeom.dispose();
      parathaGeom.dispose();
      butterGeom.dispose();
    };
  }, [samosaGeom1, samosaGeom2, samosaGeom3, leafGeom, parathaGeom, butterGeom]);

  return (
    <group>
      <ServingVessels plateX={plateX} tawaX={tawaX} />
      <mesh
        geometry={samosaGeom1}
        position={[plateX + 0.04, 0.24, 0.24]}
        rotation={[0.45, 0.35, -0.25]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={samosaTextures.map}
          bumpMap={samosaTextures.bumpMap}
          bumpScale={0.018}
          roughness={0.6}
          clearcoat={0.14}
        />
      </mesh>
      <mesh
        geometry={samosaGeom2}
        position={[plateX - 0.32, 0.22, -0.14]}
        rotation={[-0.3, -0.6, 0.35]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={samosaTextures.map}
          bumpMap={samosaTextures.bumpMap}
          bumpScale={0.018}
          roughness={0.6}
          clearcoat={0.14}
        />
      </mesh>
      <mesh
        geometry={samosaGeom3}
        position={[plateX + 0.32, 0.22, -0.16]}
        rotation={[0.25, 1.2, 0.35]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={samosaTextures.map}
          bumpMap={samosaTextures.bumpMap}
          bumpScale={0.018}
          roughness={0.6}
          clearcoat={0.14}
        />
      </mesh>
      <group position={[plateX - 0.08, 0.36, 0.22]}>
        <CorianderGarnishCluster leafGeom={leafGeom} />
      </group>
      <mesh
        geometry={parathaGeom}
        position={[tawaX, 0.08, 0.04]}
        rotation={[0.04, 0.25, 0.02]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={parathaTextures.map}
          bumpMap={parathaTextures.bumpMap}
          bumpScale={0.015}
          roughness={0.68}
          clearcoat={0.12}
        />
      </mesh>
      <mesh
        geometry={butterGeom}
        position={[tawaX - 0.02, 0.14, 0.04]}
        rotation={[0.1, 0.38, 0.05]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial color="#F9DF74" roughness={0.24} clearcoat={0.8} />
      </mesh>
    </group>
  );
};

const HeroStageInner: React.FC<{
  runId: number;
  isWeakDevice: boolean;
  layeredShadows: boolean;
  physicsEnabled: boolean;
  steamEnabled: boolean;
  depthOfFieldEnabled: boolean;
  onSequenceComplete?: () => void;
}> = ({
  runId,
  isWeakDevice,
  layeredShadows,
  physicsEnabled,
  steamEnabled,
  depthOfFieldEnabled,
  onSequenceComplete,
}) => {
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  const steamCount = isWeakDevice ? 6 : 10;
  const plateX = -0.86;
  const tawaX = 0.94;

  const radialShadowTex = useMemo(() => createSoftRadialShadowTexture(), []);
  const samosaTextures = useMemo(() => createSamosaTextures(), []);
  const parathaTextures = useMemo(() => createParathaTextures(), []);

  useEffect(() => {
    return () => {
      radialShadowTex.dispose();
      samosaTextures.map.dispose();
      samosaTextures.bumpMap.dispose();
      parathaTextures.map.dispose();
      parathaTextures.bumpMap.dispose();
    };
  }, [radialShadowTex, samosaTextures, parathaTextures]);

  useEffect(() => {
    if (!onSequenceComplete) return;
    const t = window.setTimeout(onSequenceComplete, 3600);
    return () => window.clearTimeout(t);
  }, [runId, onSequenceComplete]);

  return (
    <>
      <CameraRig isTouch={isTouch} />
      <ambientLight intensity={0.62} color="#FFF3DC" />
      <directionalLight
        position={[2.2, 5.2, 3.4]}
        intensity={1.58}
        color="#FFF6E2"
        castShadow
        shadow-mapSize-width={isWeakDevice ? 512 : 1024}
        shadow-mapSize-height={isWeakDevice ? 512 : 1024}
        shadow-camera-near={0.5}
        shadow-camera-far={15}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-1.4, 2.8, 3.6]} intensity={0.95} color="#FFEDCA" />
      <spotLight
        position={[-2.8, 3.2, -2.0]}
        intensity={14}
        angle={0.62}
        penumbra={0.85}
        color="#F2B233"
      />
      <pointLight position={[0.9, 1.3, 1.7]} intensity={2.1} color="#FFD791" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <shadowMaterial transparent opacity={0.28} color="#5A452A" />
      </mesh>

      {layeredShadows && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[plateX + 0.04, -0.015, 0.09]}>
            <planeGeometry args={[2.35, 2.25]} />
            <meshBasicMaterial map={radialShadowTex} transparent depthWrite={false} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[tawaX + 0.04, -0.012, 0.07]}>
            <planeGeometry args={[2.15, 2.05]} />
            <meshBasicMaterial map={radialShadowTex} transparent depthWrite={false} />
          </mesh>
        </>
      )}

      {physicsEnabled ? (
        <Physics key={runId} gravity={[0, -14, 0]}>
          <ServingVessels plateX={plateX} tawaX={tawaX} />

          <FallingSamosa
            scale={1.04}
            startPos={[plateX + 0.02, 1.85, 0.24]}
            startRot={[0.35, 0.25, -0.18]}
            delayMs={60}
            initialSpin={[0.08, 0.14, -0.06]}
            map={samosaTextures.map}
            bumpMap={samosaTextures.bumpMap}
          />
          <FallingSamosa
            scale={0.94}
            startPos={[plateX - 0.34, 2.08, -0.15]}
            startRot={[-0.45, -0.65, 0.3]}
            delayMs={220}
            initialSpin={[-0.08, 0.16, 0.09]}
            map={samosaTextures.map}
            bumpMap={samosaTextures.bumpMap}
          />
          <FallingSamosa
            scale={0.97}
            startPos={[plateX + 0.32, 2.25, -0.18]}
            startRot={[0.3, 1.25, 0.4]}
            delayMs={380}
            initialSpin={[0.09, -0.14, 0.08]}
            map={samosaTextures.map}
            bumpMap={samosaTextures.bumpMap}
          />

          <FallingCoriander startPos={[plateX - 0.1, 2.05, 0.28]} delayMs={820} />

          <ParathaWithMeltingButter
            tawaX={tawaX}
            parathaDelayMs={1280}
            butterDelayMs={1800}
            parathaTextures={parathaTextures}
          />
        </Physics>
      ) : (
        <Static3DPlateContents
          plateX={plateX}
          tawaX={tawaX}
          samosaTextures={samosaTextures}
          parathaTextures={parathaTextures}
        />
      )}

      {steamEnabled && (
        <>
          <SteamPlume origin={[plateX, 0.3, 0.06]} startDelaySec={0.6} count={steamCount} />
          <SteamPlume origin={[tawaX, 0.22, 0.04]} startDelaySec={1.65} count={steamCount} />
        </>
      )}

      {depthOfFieldEnabled && <HeroDepthOfFieldPass />}
    </>
  );
};

const StaticHeroFallback: React.FC<{ layeredShadows: boolean }> = ({ layeredShadows }) => (
  <div
    className={`grid grid-cols-2 gap-3 rounded-xl border border-[#8C7A5B]/55 bg-[#F6E7C8] p-3 ${
      layeredShadows ? 'effect-layered-shadow' : ''
    }`}
  >
    <figure className={`m-0 overflow-hidden rounded-lg border border-[#8C7A5B]/45 ${layeredShadows ? 'effect-photo-shadow' : ''}`}>
      <img
        src="./assets/dishes/samosa-plate-poster.jpg"
        alt="Fresh crisp samosas with coriander garnish on a serving plate"
        className="aspect-[4/3] h-full w-full object-cover"
      />
    </figure>
    <figure className={`m-0 overflow-hidden rounded-lg border border-[#8C7A5B]/45 ${layeredShadows ? 'effect-photo-shadow' : ''}`}>
      <img
        src="./assets/dishes/paratha-plate-butter.jpg"
        alt="Hot stuffed paratha topped with melting butter, raita and curry"
        className="aspect-[4/3] h-full w-full object-cover"
      />
    </figure>
  </div>
);

export const HeroScene3D: React.FC<HeroScene3DProps> = ({
  runId,
  reducedMotion,
  layeredShadows = true,
  physicsEnabled = true,
  steamEnabled = true,
  depthOfFieldEnabled = true,
  onSequenceComplete,
}) => {
  const isWeakDevice = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const cores = navigator.hardwareConcurrency ?? 8;
    return cores <= 4 || window.innerWidth < 768;
  }, []);

  if (reducedMotion) {
    return <StaticHeroFallback layeredShadows={layeredShadows} />;
  }

  return (
    <SceneErrorBoundary fallback={<StaticHeroFallback layeredShadows={layeredShadows} />}>
      <div className="relative h-[235px] w-full sm:h-[340px] lg:h-[450px]">
        <Suspense fallback={<StaticHeroFallback layeredShadows={layeredShadows} />}>
          <Canvas
            shadows="percentage"
            dpr={isWeakDevice ? [1, 1.25] : [1, 2]}
            camera={{ position: [0.04, 2.95, 4.05], fov: 34, near: 0.1, far: 30 }}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            aria-label="Interactive 3D plate where custom sculpted samosas and a hot buttered paratha land and steam"
          >
            <HeroStageInner
              runId={runId}
              isWeakDevice={isWeakDevice}
              layeredShadows={layeredShadows}
              physicsEnabled={physicsEnabled}
              steamEnabled={steamEnabled}
              depthOfFieldEnabled={depthOfFieldEnabled}
              onSequenceComplete={onSequenceComplete}
            />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
};
