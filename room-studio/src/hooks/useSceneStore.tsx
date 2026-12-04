import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { aspectPlaneSize, loadImageDimensions } from '../lib/aspectPlaneSize';
import {
  createEmptySnapshot,
  downloadSnapshot,
  loadFromLocalStorage,
  saveToLocalStorage,
  storageSizeWarning,
} from '../lib/persistence';
import { SNAPSHOT_VERSION, type NavigationMode, type PlacedImage, type SceneSnapshot } from '../types';

interface SceneContextValue {
  images: PlacedImage[];
  selectedId: string | null;
  navigationMode: NavigationMode;
  storageWarning: string | null;
  transformDragging: boolean;
  setNavigationMode: (mode: NavigationMode) => void;
  setTransformDragging: (dragging: boolean) => void;
  selectImage: (id: string | null) => void;
  addImageFromFile: (file: File) => Promise<void>;
  updateImage: (id: string, patch: Partial<PlacedImage>) => void;
  removeImage: (id: string) => void;
  duplicateImage: (id: string) => void;
  resetScene: () => void;
  exportSnapshot: () => void;
  importSnapshot: (snapshot: SceneSnapshot) => void;
  getSnapshot: () => SceneSnapshot;
}

const SceneContext = createContext<SceneContextValue | null>(null);

const AUTOSAVE_MS = 400;

export function SceneProvider({ children }: { children: ReactNode }) {
  const initial = loadFromLocalStorage();
  const [images, setImages] = useState<PlacedImage[]>(initial?.images ?? []);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [navigationMode, setNavigationMode] = useState<NavigationMode>('walk');
  const [transformDragging, setTransformDragging] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const buildSnapshot = useCallback(
    (list: PlacedImage[]): SceneSnapshot => ({
      ...createEmptySnapshot({ kind: 'procedural' }),
      images: list,
    }),
    [],
  );

  const persist = useCallback(
    (nextImages: PlacedImage[]) => {
      const snapshot = buildSnapshot(nextImages);
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        try {
          saveToLocalStorage(snapshot);
        } catch {
          /* localStorage quota */
        }
      }, AUTOSAVE_MS);
    },
    [buildSnapshot],
  );

  useEffect(() => {
    persist(images);
  }, [images, persist]);

  const storageWarning = useMemo(() => storageSizeWarning(buildSnapshot(images)), [images, buildSnapshot]);

  const addImageFromFile = useCallback(async (file: File) => {
    const dataUrl = await readFileAsDataUrl(file);
    const dims = await loadImageDimensions(dataUrl);
    const { width, height } = aspectPlaneSize(dims.width, dims.height);
    const id = crypto.randomUUID();
    setImages((prev) => {
      const n = prev.length;
      const x = ((n % 4) - 1.5) * 0.85;
      const z = (Math.floor(n / 4) - 0.5) * 0.7;
      const image: PlacedImage = {
      id,
      name: file.name,
      dataUrl,
      position: [x, height / 2 + 0.02, z],
      rotation: [0, 0, 0],
      uniformScale: 1,
      planeWidth: width,
      planeHeight: height,
    };
      return [...prev, image];
    });
    setSelectedId(id);
  }, []);

  const updateImage = useCallback((id: string, patch: Partial<PlacedImage>) => {
    setImages((prev) => prev.map((img) => (img.id === id ? { ...img, ...patch } : img)));
  }, []);

  const removeImage = useCallback((id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
    setSelectedId((cur) => (cur === id ? null : cur));
  }, []);

  const duplicateImage = useCallback((id: string) => {
    setImages((prev) => {
      const src = prev.find((img) => img.id === id);
      if (!src) return prev;
      const copy: PlacedImage = {
        ...src,
        id: crypto.randomUUID(),
        name: `${src.name} (Kopie)`,
        position: [src.position[0] + 0.3, src.position[1], src.position[2] + 0.3],
      };
      setSelectedId(copy.id);
      return [...prev, copy];
    });
  }, []);

  const resetScene = useCallback(() => {
    setImages([]);
    setSelectedId(null);
    persist([]);
  }, [persist]);

  const exportSnapshot = useCallback(() => {
    downloadSnapshot(buildSnapshot(images));
  }, [images, buildSnapshot]);

  const importSnapshot = useCallback((snapshot: SceneSnapshot) => {
    if (snapshot.version !== SNAPSHOT_VERSION) return;
    setImages(snapshot.images);
    setSelectedId(null);
  }, []);

  const value: SceneContextValue = {
    images,
    selectedId,
    navigationMode,
    storageWarning,
    transformDragging,
    setNavigationMode,
    setTransformDragging,
    selectImage: setSelectedId,
    addImageFromFile,
    updateImage,
    removeImage,
    duplicateImage,
    resetScene,
    exportSnapshot,
    importSnapshot,
    getSnapshot: () => buildSnapshot(images),
  };

  return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>;
}

export function useSceneStore(): SceneContextValue {
  const ctx = useContext(SceneContext);
  if (!ctx) throw new Error('useSceneStore outside SceneProvider');
  return ctx;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}