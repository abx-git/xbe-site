import { ROOM_BOUNDS } from '../types';

const halfW = ROOM_BOUNDS.width / 2 - ROOM_BOUNDS.padding;
const halfD = ROOM_BOUNDS.depth / 2 - ROOM_BOUNDS.padding;

export function clampCameraPosition(x: number, _y: number, z: number): [number, number, number] {
  const cx = Math.max(-halfW, Math.min(halfW, x));
  const cy = ROOM_BOUNDS.eyeHeight;
  const cz = Math.max(-halfD, Math.min(halfD, z));
  return [cx, cy, cz];
}