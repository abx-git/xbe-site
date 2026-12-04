import { useRef } from 'react';
import type { Mesh } from 'three';
import { useSceneStore } from '../hooks/useSceneStore';
import { Navigation } from './Navigation';
import { PlacedImageMesh } from './PlacedImageMesh';
import { Room } from './Room';
import { SelectedImageTransform, type TransformMode } from './SelectedImageTransform';

interface Props {
  transformMode: TransformMode;
}

export function SceneContent({ transformMode }: Props) {
  const { images, selectedId, selectImage } = useSceneStore();
  const selectedRef = useRef<Mesh | null>(null);
  const selected = images.find((img) => img.id === selectedId);

  return (
    <>
      <Room />
      {images.map((image) => {
        const isSelected = image.id === selectedId;
        return (
          <PlacedImageMesh
            key={image.id}
            image={image}
            selected={isSelected}
            onSelect={() => selectImage(image.id)}
            meshRef={isSelected ? selectedRef : undefined}
          />
        );
      })}
      {selected && <SelectedImageTransform image={selected} meshRef={selectedRef} mode={transformMode} />}
      <Navigation />
    </>
  );
}