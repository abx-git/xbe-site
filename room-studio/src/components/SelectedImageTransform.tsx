import { TransformControls } from '@react-three/drei';
import { useEffect } from 'react';
import type { Mesh, Object3D } from 'three';
import { useSceneStore } from '../hooks/useSceneStore';
import type { PlacedImage } from '../types';

export type TransformMode = 'translate' | 'rotate' | 'scale';

interface Props {
  image: PlacedImage;
  meshRef: React.RefObject<Mesh | null>;
  mode: TransformMode;
}

export function SelectedImageTransform({ image, meshRef, mode }: Props) {
  const { updateImage, setTransformDragging } = useSceneStore();

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.position.set(...image.position);
    mesh.rotation.set(...image.rotation);
    mesh.scale.setScalar(image.uniformScale);
  }, [image.id, image.position, image.rotation, image.uniformScale, meshRef]);

  const syncFromMesh = () => {
    const mesh = meshRef.current;
    if (!mesh) return;
    let uniformScale = image.uniformScale;
    if (mode === 'scale') {
      const factor = Math.max(mesh.scale.x, mesh.scale.y, mesh.scale.z);
      uniformScale = Math.max(0.05, image.uniformScale * factor);
      mesh.scale.set(1, 1, 1);
    }
    updateImage(image.id, {
      position: [mesh.position.x, mesh.position.y, mesh.position.z],
      rotation: [mesh.rotation.x, mesh.rotation.y, mesh.rotation.z],
      uniformScale,
    });
  };

  return (
    <TransformControls
      object={meshRef as React.RefObject<Object3D>}
      mode={mode}
      size={0.75}
      onMouseDown={() => setTransformDragging(true)}
      onMouseUp={() => {
        setTransformDragging(false);
        syncFromMesh();
      }}
      onObjectChange={syncFromMesh}
    />
  );
}