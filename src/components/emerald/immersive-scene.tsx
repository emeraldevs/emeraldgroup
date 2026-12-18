import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, Line, Edges } from '@react-three/drei';
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { CompanyKind, Layer } from './experience-content';
const positions: [number, number, number][] = [[-3.2,0.3,0],[2.9,1,-1],[-2,-1.6,1.4],[2.3,-1.5,1.6],[0,2.8,-1.2],[0,-2,-2]];
function Biomedical({ layer, accent }: { layer: Layer; accent: string }) {
  const strands = useMemo(() => [1,-1].map(sign => Array.from({length:100},(_,i) => { const y = i/99*4.8-2.4; return new THREE.Vector3(Math.sin(y*2)*sign*.75,y,Math.cos(y*2)*sign*.75); })), []);
  return <group>
    {strands.map((points,i) => <Line key={i} points={points} color={accent} lineWidth={3} />)}
    {Array.from({length:22},(_,i) => { const y=i/21*4.8-2.4; const x=Math.sin(y*2)*.75,z=Math.cos(y*2)*.75; return <group key={i}><Line points={[[x,y,z],[-x,y,-z]]} color={accent} transparent opacity={.35} /><mesh position={[x,y,z]}><sphereGeometry args={[.065,8,8]}/><meshBasicMaterial color={accent}/></mesh></group>; })}
    <mesh><sphereGeometry args={[1.9,20,16]}/><meshBasicMaterial color={accent} wireframe transparent opacity={layer==='scale' ? .14 : .04}/></mesh>
    <mesh rotation={[0,0,Math.PI/2]}><torusGeometry args={[2.7,.012,4,100]}/><meshBasicMaterial color={accent} transparent opacity={.4}/></mesh>
    {positions.slice(0,3).map((pos,i) => <group key={i} position={pos}><mesh><octahedronGeometry args={[.33,0]}/><meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={layer==='connect' ? 1.2 : .3} metalness={.7} roughness={.25}/></mesh><Line points={[[0,0,0],[-pos[0],-pos[1],-pos[2]]]} color={accent} transparent opacity={layer==='connect' ? .65 : .12}/></group>)}
  </group>;
}
function Architecture({ layer, accent }: { layer: Layer; accent: string }) {
  const modules = useMemo(() => Array.from({length:18},(_,i) => { const angle=i/18*Math.PI*2; const radius=i%2 ? 2.5 : 1.8; return { pos: [Math.cos(angle)*radius,(i%3-1)*1.15,Math.sin(angle)*radius] as [number,number,number], height:.5+(i%4)*.26 }; }), []);
  return <group rotation={[.1, .5, 0]}>
    <mesh castShadow receiveShadow><boxGeometry args={[1.1,1.1,1.1]}/><meshPhysicalMaterial color={accent} emissive={accent} emissiveIntensity={.2} metalness={.85} roughness={.2}/><Edges color={accent}/></mesh>
    <mesh rotation={[.4,.3,.4]}><boxGeometry args={[1.6,1.6,1.6]}/><meshBasicMaterial color={accent} wireframe transparent opacity={.3}/></mesh>
    {modules.map(({pos,height},i) => <group key={i} position={pos}><mesh castShadow receiveShadow scale={[.55,height,.55]}><boxGeometry/><meshStandardMaterial color={i%3 ? '#122538' : accent} metalness={.65} roughness={.3} emissive={accent} emissiveIntensity={layer==='scale' ? .35 : .08}/><Edges color={accent}/></mesh><Line points={[[0,-height/2,0],[0,-height/2-.3,0],[-pos[0],-pos[1],-pos[2]]]} color={accent} transparent opacity={layer==='connect' ? .65 : .18}/></group>)}
    {[2.1,3.15].map((r,i) => <mesh key={r} rotation={[Math.PI/2,i*.3,0]} position={[0,-1.9+i*.1,0]}><torusGeometry args={[r,.008,4,100]}/><meshBasicMaterial color={accent} transparent opacity={.35}/></mesh>)}
  </group>;
}
function HolographicScan({ company, accent, paused }: { company: CompanyKind; accent: string; paused: boolean }) {
  const scan = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const time = useRef(0);
  useFrame((_, delta) => {
    if (!paused) time.current += Math.min(delta, 0.05);
    if (scan.current) {
      scan.current.position.y = -2 + ((time.current * 0.9) % 4);
      (scan.current.material as THREE.MeshBasicMaterial).opacity = 0.12 + Math.sin(time.current * 4) * 0.04;
    }
    if (rings.current) rings.current.rotation.z += paused ? 0 : Math.min(delta, 0.05) * 0.08;
  });
  return <>
    <mesh ref={scan} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[12, 12]} />
      <meshBasicMaterial color={accent} transparent opacity={0.12} depthWrite={false} />
    </mesh>
    <group ref={rings} position={[0, 0.1, 0]}>
      {[3.2, 3.75, 4.3].map((radius, i) => (
        <mesh key={radius} rotation={[Math.PI / 2, i * 0.18, i * 0.35]}>
          <torusGeometry args={[radius, 0.006, 4, 160]} />
          <meshBasicMaterial color={accent} transparent opacity={0.18 - i * 0.035} />
        </mesh>
      ))}
    </group>
    <mesh position={[0, 0, -4.8]} rotation={[0, 0, company === 'health' ? 0 : Math.PI / 4]}>
      <ringGeometry args={[3.5, 3.52, 128]} />
      <meshBasicMaterial color={accent} transparent opacity={0.12} side={THREE.DoubleSide} />
    </mesh>
  </>;
}
function World({ company, layer, paused, ready }: { company: CompanyKind; layer: Layer; paused: boolean; ready: () => void }) {
  const group=useRef<THREE.Group>(null);
  const particles=useRef<THREE.Points>(null);
  const hasRendered=useRef(false);
  const time=useRef(0);
  const accent=company==='health' ? '#6fffc9' : '#7acbff';
  const cloud=useMemo(() => {
    const geo=new THREE.BufferGeometry(); const data=new Float32Array(300*3);
    for(let i=0;i<300;i++){ data[i*3]=Math.sin(i*7.13)*6;data[i*3+1]=Math.cos(i*2.71)*4;data[i*3+2]=Math.sin(i*4.3)*5-2; }
    geo.setAttribute('position',new THREE.BufferAttribute(data,3));return geo;
  },[]);
  useFrame((state,delta) => {
    if(!hasRendered.current && state.scene.environment){ hasRendered.current=true;ready(); }
    const dt=Math.min(delta,.05);
    if(!paused){time.current+=dt;if(group.current){group.current.rotation.y+=dt*.045;group.current.rotation.x+=(state.pointer.y*.08-group.current.rotation.x)*dt*.8;group.current.position.x+=(state.pointer.x*.18-group.current.position.x)*dt*1.2;group.current.position.y=Math.sin(time.current*.6)*.1;}if(particles.current)particles.current.rotation.y+=dt*.012;}
    if(group.current){const target=layer==='scale' ? .9 : layer==='connect' ? 1.08 : 1;group.current.scale.lerp(new THREE.Vector3(target,target,target),1-Math.exp(-dt*4));}
  });
  return <>
    <color attach="background" args={[company==='health' ? '#051510' : '#060e1b']}/><fog attach="fog" args={[company==='health' ? '#051510' : '#060e1b',12,27]}/>
    <Environment resolution={64}><Lightformer color={accent} intensity={3} position={[4,4,3]} scale={[5,5,1]}/><Lightformer intensity={2} position={[-4,2,2]} scale={[4,6,1]}/></Environment>
    <directionalLight position={[4,6,5]} intensity={2} color={accent} castShadow shadow-mapSize={[512,512]} shadow-normalBias={.05} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-camera-near={.5} shadow-camera-far={20}/>
    <group ref={group}>{company==='health' ? <Biomedical layer={layer} accent={accent}/> : <Architecture layer={layer} accent={accent}/>}</group>
    <HolographicScan company={company} accent={accent} paused={paused} />
    <points ref={particles} geometry={cloud}><pointsMaterial size={.024} color={accent} transparent opacity={.45} depthWrite={false}/></points>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-2.75,0]} receiveShadow><circleGeometry args={[5,64]}/><meshStandardMaterial color={company==='health' ? '#0b241c' : '#0b1929'} metalness={.7} roughness={.3}/></mesh>
    <gridHelper args={[16,32,accent,accent]} position={[0,-2.72,0]} material-transparent material-opacity={.1}/>
    <OrbitControls makeDefault enablePan={false} minDistance={6} maxDistance={15} minPolarAngle={.4} maxPolarAngle={2} rotateSpeed={.4} zoomSpeed={.4} enableDamping dampingFactor={.08}/>
    <EffectComposer multisampling={0}><Bloom luminanceThreshold={1} intensity={.45} mipmapBlur/><ToneMapping mode={ToneMappingMode.ACES_FILMIC}/></EffectComposer>
  </>;
}
export default function ImmersiveScene({ company, layer, paused, reset, ready }: { company: CompanyKind; layer: Layer; paused: boolean; reset: number; ready: () => void }) {
  return <Canvas key={reset} shadows={{type:THREE.PCFShadowMap}} dpr={[1,1.5]} camera={{position:[0,1,10],fov:45,near:.1,far:30}} gl={{antialias:true}}><World company={company} layer={layer} paused={paused} ready={ready}/></Canvas>;
}
