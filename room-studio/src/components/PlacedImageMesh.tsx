import { Edges, useTexture } from '@react-three/drei';
import { type ThreeEvent } from '@react-three/fiber';
import { useEffect } from 'react';
import type { Mesh } from 'three';
import type { PlacedImage } from '../types';

interface Props {
  image: PlacedImage;
  selected: boolean;
  onSelect: () => void;
  meshRef?: React.RefObject<Mesh | null>;
}

export function PlacedImageMesh({ image, selected, onSelect, meshRef }: Props) {
  const texture = useTexture(image.dataUrl);

  useEffect(() => {
    texture.colorSpace = 'srgb';
  }, [texture]);

  const w = image.planeWidth * image.uniformScale;
  const h = image.planeHeight * image.uniformScale;

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onSelect();
  };

  return (
    <mesh
      ref={meshRef}
      position={image.position}
      rotation={image.rotation}
      onPointerDown={handlePointerDown}
      userData={{ imageId: image.id }}
    >
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={texture} toneMapped={false} side={2} />
      {selected && <Edges color="#5e81ac" linewidth={2} />}
    </mesh>
  );
}