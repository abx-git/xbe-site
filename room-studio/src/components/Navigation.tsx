import { OrbitControls, PointerLockControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useKeyboardMovement } from '../hooks/useKeyboardMovement';
import { useSceneStore } from '../hooks/useSceneStore';
import { clampCameraPosition } from '../lib/cameraBounds';
import { ROOM_BOUNDS } from '../types';

const MOVE_SPEED = 4;

interface WalkControlsProps {
  active: boolean;
}

function WalkControls({ active }: WalkControlsProps) {
  const { camera } = useThree();
  const { forward, back, left, right } = useKeyboardMovement(active);
  const { transformDragging } = useSceneStore();
  const direction = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());

  useEffect(() => {
    const [x, y, z] = clampCameraPosition(camera.position.x, camera.position.y, camera.position.z);
    camera.position.set(x, y, z);
  }, [camera]);

  useFrame((_, delta) => {
    if (!active || transformDragging) return;

    const move = MOVE_SPEED * delta;
    camera.getWorldDirection(direction.current);
    direction.current.y = 0;
    direction.current.normalize();
    rightVec.current.crossVectors(direction.current, camera.up).normalize();

    if (forward.current) camera.position.addScaledVector(direction.current, move);
    if (back.current) camera.position.addScaledVector(direction.current, -move);
    if (left.current) camera.position.addScaledVector(rightVec.current, -move);
    if (right.current) camera.position.addScaledVector(rightVec.current, move);

    const [x, y, z] = clampCameraPosition(camera.position.x, camera.position.y, camera.position.z);
    camera.position.set(x, y, z);
  });

  return <PointerLockControls selector=".room-canvas" makeDefault />;
}

export function Navigation() {
  const { navigationMode } = useSceneStore();
  const walk = navigationMode === 'walk';

  if (walk) {
    return <WalkControls active={walk} />;
  }

  return (
    <OrbitControls
      makeDefault
      target={[0, ROOM_BOUNDS.eyeHeight * 0.5, 0]}
      maxPolarAngle={Math.PI * 0.85}
      minDistance={2}
      maxDistance={12}
    />
  );
}