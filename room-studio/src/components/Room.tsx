import { ROOM_BOUNDS } from '../types';

const { width, height, depth, wallThickness } = ROOM_BOUNDS;

const floorMat = '#6b6b72';
const wallMat = '#f2f2f4';
const ceilingMat = '#e4e4e8';

export function Room() {
  const hw = width / 2;
  const hd = depth / 2;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={floorMat} roughness={0.9} />
      </mesh>

      <mesh position={[0, height, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={ceilingMat} roughness={0.95} side={2} />
      </mesh>

      <mesh position={[0, height / 2, -hd]} receiveShadow>
        <boxGeometry args={[width, height, wallThickness]} />
        <meshStandardMaterial color={wallMat} roughness={0.85} />
      </mesh>
      <mesh position={[0, height / 2, hd]} receiveShadow>
        <boxGeometry args={[width, height, wallThickness]} />
        <meshStandardMaterial color={wallMat} roughness={0.85} />
      </mesh>
      <mesh position={[-hw, height / 2, 0]} receiveShadow>
        <boxGeometry args={[wallThickness, height, depth]} />
        <meshStandardMaterial color={wallMat} roughness={0.85} />
      </mesh>
      <mesh position={[hw, height / 2, 0]} receiveShadow>
        <boxGeometry args={[wallThickness, height, depth]} />
        <meshStandardMaterial color={wallMat} roughness={0.85} />
      </mesh>
    </group>
  );
}