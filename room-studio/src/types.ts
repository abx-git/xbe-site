export const SNAPSHOT_VERSION = 'room-studio-snapshot-v1' as const;

export type NavigationMode = 'walk' | 'orbit';

export interface PlacedImage {
  id: string;
  name: string;
  dataUrl: string;
  position: [number, number, number];
  rotation: [number, number, number];
  /** Uniform scale factor applied to plane width/height */
  uniformScale: number;
  planeWidth: number;
  planeHeight: number;
}

export type RoomRef =
  | { kind: 'procedural' }
  | { kind: 'glb'; path: string };

export interface SceneSnapshot {
  version: typeof SNAPSHOT_VERSION;
  room: RoomRef;
  images: PlacedImage[];
}

export const ROOM_BOUNDS = {
  width: 6,
  height: 4,
  depth: 8,
  wallThickness: 0.1,
  eyeHeight: 1.6,
  /** Inset from walls so the camera does not clip */
  padding: 0.35,
} as const;