import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

// Each car part defined as a collection of Three.js primitives
// Car faces -Z (nose at front), Y is up, X is left/right
const PART_DEFS = {
  floor: {
    color: '#C0392B',
    meshes: [
      { type: 'box', args: [1.0, 0.08, 3.8], position: [0, 0, -0.1] },
    ],
  },
  sidepods: {
    color: '#1A5276',
    meshes: [
      { type: 'box', args: [0.32, 0.2, 1.2], position: [-0.66, 0.06, 0.15] },
      { type: 'box', args: [0.32, 0.2, 1.2], position: [0.66, 0.06, 0.15] },
    ],
  },
  bargeboards: {
    color: '#00B4D8',
    meshes: [
      { type: 'box', args: [0.04, 0.22, 0.7], position: [-0.5, 0.11, 0.1] },
      { type: 'box', args: [0.04, 0.22, 0.7], position: [0.5, 0.11, 0.1] },
    ],
  },
  engine_cover: {
    color: '#D5D5D5',
    meshes: [
      { type: 'box', args: [0.55, 0.32, 1.5], position: [0, 0.2, 0.15] },
    ],
  },
  cockpit: {
    color: '#154360',
    meshes: [
      { type: 'box', args: [0.36, 0.35, 0.5], position: [0, 0.42, 0.08] },
    ],
  },
  halo: {
    color: '#FFD700',
    meshes: [
      // Half-torus arch spanning cockpit width, rotation makes it a top-half arch in XY plane
      { type: 'torus', args: [0.28, 0.04, 6, 24, Math.PI], position: [0, 0.65, 0.08], rotation: [0, 0, Math.PI / 2] },
      // Base connection bar
      { type: 'box', args: [0.56, 0.04, 0.04], position: [0, 0.37, 0.08] },
    ],
  },
  nose: {
    color: '#FF6B00',
    meshes: [
      { type: 'box', args: [0.24, 0.09, 0.38], position: [0, 0.04, -1.45] },
      { type: 'box', args: [0.16, 0.08, 0.78], position: [0, 0.04, -1.84] },
    ],
  },
  front_wing: {
    color: '#FF9500',
    meshes: [
      { type: 'box', args: [1.65, 0.055, 0.2], position: [0, -0.04, -2.12] },
      { type: 'box', args: [1.5, 0.045, 0.16], position: [0, 0.06, -2.1] },
      { type: 'box', args: [0.055, 0.2, 0.26], position: [-0.82, 0.06, -2.1] },
      { type: 'box', args: [0.055, 0.2, 0.26], position: [0.82, 0.06, -2.1] },
    ],
  },
  rear_wing: {
    color: '#FF6B00',
    meshes: [
      { type: 'box', args: [1.1, 0.065, 0.2], position: [0, 0.72, 1.62] },
      { type: 'box', args: [1.0, 0.055, 0.16], position: [0, 0.6, 1.6] },
      { type: 'box', args: [0.08, 0.35, 0.08], position: [0, 0.44, 1.58] },
      { type: 'box', args: [0.055, 0.42, 0.28], position: [-0.55, 0.57, 1.6] },
      { type: 'box', args: [0.055, 0.42, 0.28], position: [0.55, 0.57, 1.6] },
    ],
  },
  wheels: {
    color: '#2C3E50',
    meshes: [
      { type: 'cylinder', args: [0.22, 0.22, 0.24, 16], position: [-0.72, 0, -1.1], rotation: [0, 0, Math.PI / 2] },
      { type: 'cylinder', args: [0.22, 0.22, 0.24, 16], position: [0.72, 0, -1.1], rotation: [0, 0, Math.PI / 2] },
      { type: 'cylinder', args: [0.22, 0.22, 0.24, 16], position: [-0.72, 0, 1.1], rotation: [0, 0, Math.PI / 2] },
      { type: 'cylinder', args: [0.22, 0.22, 0.24, 16], position: [0.72, 0, 1.1], rotation: [0, 0, Math.PI / 2] },
    ],
  },
  tyres: {
    color: '#E8C547',
    meshes: [
      { type: 'cylinder', args: [0.32, 0.32, 0.28, 20], position: [-0.72, 0, -1.1], rotation: [0, 0, Math.PI / 2] },
      { type: 'cylinder', args: [0.32, 0.32, 0.28, 20], position: [0.72, 0, -1.1], rotation: [0, 0, Math.PI / 2] },
      { type: 'cylinder', args: [0.32, 0.32, 0.28, 20], position: [-0.72, 0, 1.1], rotation: [0, 0, Math.PI / 2] },
      { type: 'cylinder', args: [0.32, 0.32, 0.28, 20], position: [0.72, 0, 1.1], rotation: [0, 0, Math.PI / 2] },
    ],
  },
}

const PART_IDS = Object.keys(PART_DEFS)

function CarPart({ partId, unlocked, highlighted }) {
  const { color, meshes } = PART_DEFS[partId]
  return (
    <group>
      {meshes.map((mesh, i) => (
        <mesh key={i} position={mesh.position} rotation={mesh.rotation ?? [0, 0, 0]}>
          {mesh.type === 'box' && <boxGeometry args={mesh.args} />}
          {mesh.type === 'cylinder' && <cylinderGeometry args={mesh.args} />}
          {mesh.type === 'torus' && <torusGeometry args={mesh.args} />}
          <meshStandardMaterial
            color={unlocked ? color : '#1e293b'}
            opacity={unlocked ? 1 : 0.22}
            transparent={!unlocked}
            emissive={highlighted && unlocked ? color : '#000000'}
            emissiveIntensity={highlighted && unlocked ? 0.45 : 0}
            roughness={0.5}
            metalness={unlocked ? 0.35 : 0.05}
          />
        </mesh>
      ))}
    </group>
  )
}

function CarScene({ unlockedIds, highlightId, allUnlocked }) {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 8, 5]} intensity={1.2} />
      <directionalLight position={[-4, -1, -4]} intensity={0.3} color="#6699ff" />
      {allUnlocked && (
        <pointLight position={[0, 2, 0]} intensity={0.6} color="#FF6B00" distance={6} />
      )}
      <OrbitControls
        target={[0, 0.3, 0]}
        enablePan={false}
        minDistance={3}
        maxDistance={9}
        maxPolarAngle={Math.PI * 0.82}
      />
      {PART_IDS.map(id => (
        <CarPart
          key={id}
          partId={id}
          unlocked={unlockedIds.includes(id)}
          highlighted={highlightId === id}
        />
      ))}
      <gridHelper args={[8, 14, '#1a2234', '#1a2234']} position={[0, -0.36, 0]} />
    </>
  )
}

export default function CarModel3D({ unlockedIds, highlightId, allUnlocked }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        camera={{ position: [3, 2.5, 4.5], fov: 45 }}
        gl={{ antialias: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <CarScene
            unlockedIds={unlockedIds}
            highlightId={highlightId}
            allUnlocked={allUnlocked}
          />
        </Suspense>
      </Canvas>
      <div style={{
        position: 'absolute',
        bottom: 8,
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: 10,
        color: 'rgba(255,255,255,0.25)',
        pointerEvents: 'none',
        letterSpacing: '0.08em',
        whiteSpace: 'nowrap',
        fontFamily: 'monospace',
      }}>
        DRAG TO ROTATE · SCROLL TO ZOOM
      </div>
    </div>
  )
}
