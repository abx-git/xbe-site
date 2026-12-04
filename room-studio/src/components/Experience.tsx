import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { useSceneStore } from '../hooks/useSceneStore';
import { ROOM_BOUNDS } from '../types';
import { SceneContent } from './SceneContent';
import type { TransformMode } from './SelectedImageTransform';

interface Props {
  transformMode: TransformMode;
}

function SceneLoader() {
  return (
    <mesh>
      <boxGeometry args={[0.25, 0.25, 0.25]} />
      <meshBasicMaterial color="#5e81ac" wireframe />
    </mesh>
  );
}

export function Experience({ transformMode }: Props) {
  const { selectImage } = useSceneStore();

  return (
    <Canvas
      className="room-canvas"
      camera={{ position: [0, ROOM_BOUNDS.eyeHeight, 3.5], fov: 60, near: 0.1, far: 50 }}
      onPointerMissed={() => selectImage(null)}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#1a1a1e']} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 2]} intensity={1.35} castShadow />
      <hemisphereLight args={['#f0f0f8', '#5a5a60', 0.35]} />
      <Suspense fallback={<SceneLoader />}>
        <SceneContent transformMode={transformMode} />
      </Suspense>
    </Canvas>
  );
}