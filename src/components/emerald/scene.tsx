import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useRef, useState, useEffect, useMemo } from 'react';
import { EffectComposer, Bloom, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import * as THREE from 'three';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from './language';
function MineralRing({ radius, thickness, accent }: { radius: number; thickness: number; accent: string }) {
  const geometry = useMemo(() => {
    const ring = new THREE.TorusGeometry(radius, thickness, 6, 80);
    const positions = ring.getAttribute('position');
    const colors = new Float32Array(positions.count * 3);
    const base = new THREE.Color(accent);
    for (let i = 0; i < positions.count; i++) {
      const variation = 0.68 + 0.32 * Math.sin(positions.getX(i) * 3 + positions.getY(i) * 2);
      colors[i * 3] = base.r * variation;
      colors[i * 3 + 1] = base.g * variation;
      colors[i * 3 + 2] = base.b * variation;
    }
    ring.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return ring;
  }, [radius, thickness, accent]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} castShadow receiveShadow><meshStandardMaterial vertexColors metalness={0.9} roughness={0.22} /></mesh>;
}
function Sculpture({ paused, variant, ready }: { paused: boolean; variant: 'group' | 'health' | 'systems'; ready: () => void }) {
  const group = useRef<THREE.Group>(null);
  const rendered = useRef(false);
  const accent = variant === 'systems' ? '#90b7ef' : '#7cebb6';
  useFrame((state, delta) => {
    if (!rendered.current) { rendered.current = true; ready(); }
    if (!paused && group.current) {
      group.current.rotation.y += Math.min(delta, 0.05) * 0.07;
      group.current.rotation.x = 0.2 + state.pointer.y * 0.07;
    }
  });
  return <>
    <Environment resolution={128}>
      <Lightformer color={accent} intensity={5} position={[3, 2, 3]} scale={[4, 6, 1]} />
      <Lightformer color="#ffffff" intensity={4} position={[-3, 4, 2]} scale={[2, 6, 1]} />
      <Lightformer color={accent} intensity={3} position={[0, -3, -2]} scale={[6, 2, 1]} />
    </Environment>
    <directionalLight position={[4, 6, 5]} intensity={3} color={accent} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.03} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-camera-near={0.5} shadow-camera-far={20} />
    <fog attach="fog" args={['#07130f', 9, 20]} />
    <group ref={group} rotation={[0.2, -0.35, -0.35]}>
      <mesh rotation={[0.1, 0.3, 0.5]} castShadow receiveShadow><icosahedronGeometry args={[1.05, 0]} /><meshPhysicalMaterial color={accent} metalness={0.75} roughness={0.13} clearcoat={1} /></mesh>
      {[1.65, 2.05, 2.45].map((radius, index) => <group key={radius} rotation={[index * 0.5 + 0.5, index * 0.6 + 0.2, 0]}>
        <MineralRing radius={radius} thickness={index === 0 ? 0.12 : 0.055} accent={accent} />
        <mesh rotation={[0, 0, 0.05]}><torusGeometry args={[radius + 0.13, 0.009, 4, 80]} /><meshBasicMaterial color={accent} transparent opacity={0.5} /></mesh>
      </group>)}
      <mesh rotation={[0, 0, Math.PI / 4]}><torusGeometry args={[2.8, 0.006, 4, 100]} /><meshBasicMaterial color={accent} transparent opacity={0.18} /></mesh>
    </group>
  </>;
}
export default function Scene({ variant = 'group' }: { variant?: 'group' | 'health' | 'systems' }) {
  const { t } = useLanguage();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  return <div className={`scene scene-${variant}`} {...(ready ? { 'data-scene-ready': 'true' } : {})}>
    <div className="scene-aura" />
    <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 0, 7.8], fov: 46, near: 0.1, far: 25 }} gl={{ alpha: true, antialias: true }}>
      <Sculpture paused={paused} variant={variant} ready={() => setReady(true)} />
      <EffectComposer multisampling={0}><Bloom luminanceThreshold={1.2} intensity={0.15} mipmapBlur /><ToneMapping mode={ToneMappingMode.ACES_FILMIC} /></EffectComposer>
    </Canvas>
    <button className="motion-control" aria-label={paused ? t.resume : t.pause} onClick={() => setPaused(!paused)}>{paused ? <Play size={13} /> : <Pause size={13} />}</button>
  </div>;
}
