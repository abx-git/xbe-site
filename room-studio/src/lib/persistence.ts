import { SNAPSHOT_VERSION, type PlacedImage, type RoomRef, type SceneSnapshot } from '../types';

const STORAGE_KEY = 'room-studio-snapshot-v1';
const STORAGE_WARN_BYTES = 4 * 1024 * 1024;

export function createEmptySnapshot(room: RoomRef = { kind: 'procedural' }): SceneSnapshot {
  return { version: SNAPSHOT_VERSION, room, images: [] };
}

export function estimateSnapshotBytes(snapshot: SceneSnapshot): number {
  return new Blob([JSON.stringify(snapshot)]).size;
}

export function storageSizeWarning(snapshot: SceneSnapshot): string | null {
  const bytes = estimateSnapshotBytes(snapshot);
  if (bytes >= STORAGE_WARN_BYTES) {
    const mb = (bytes / (1024 * 1024)).toFixed(1);
    return `Speicher fast voll (${mb} MB). Weniger oder kleinere Bilder verwenden oder JSON exportieren.`;
  }
  return null;
}

export function loadFromLocalStorage(): SceneSnapshot | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return parseSnapshot(raw);
  } catch {
    return null;
  }
}

export function saveToLocalStorage(snapshot: SceneSnapshot): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}

export function clearLocalStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function parseSnapshot(json: string): SceneSnapshot {
  const data = JSON.parse(json) as unknown;
  if (!data || typeof data !== 'object') throw new Error('Ungültige Datei');
  const o = data as Record<string, unknown>;
  if (o.version !== SNAPSHOT_VERSION) {
    throw new Error(`Unbekannte Version: ${String(o.version)}`);
  }
  const room = o.room as RoomRef;
  if (!room || (room.kind !== 'procedural' && room.kind !== 'glb')) {
    throw new Error('Ungültige Raum-Konfiguration');
  }
  const images = o.images;
  if (!Array.isArray(images)) throw new Error('Bildliste fehlt');
  const parsed: PlacedImage[] = images.map((item, i) => validateImage(item, i));
  return { version: SNAPSHOT_VERSION, room, images: parsed };
}

function validateImage(item: unknown, index: number): PlacedImage {
  if (!item || typeof item !== 'object') throw new Error(`Bild ${index + 1} ungültig`);
  const img = item as Record<string, unknown>;
  const vec3 = (v: unknown, label: string): [number, number, number] => {
    if (!Array.isArray(v) || v.length !== 3) throw new Error(`${label} ungültig`);
    return [Number(v[0]), Number(v[1]), Number(v[2])];
  };
  return {
    id: String(img.id ?? crypto.randomUUID()),
    name: String(img.name ?? `Bild ${index + 1}`),
    dataUrl: String(img.dataUrl ?? ''),
    position: vec3(img.position, 'Position'),
    rotation: vec3(img.rotation, 'Rotation'),
    uniformScale:
      Number(
        img.uniformScale ??
          (Array.isArray(img.scale) ? img.scale[0] : undefined) ??
          1,
      ) || 1,
    planeWidth: Number(img.planeWidth ?? 1) || 1,
    planeHeight: Number(img.planeHeight ?? 1) || 1,
  };
}

export function downloadSnapshot(snapshot: SceneSnapshot, filename = 'room-studio.json'): void {
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function readSnapshotFile(file: File): Promise<SceneSnapshot> {
  const text = await file.text();
  return parseSnapshot(text);
}