import { useEffect, useState } from 'react';
import { Experience } from './components/Experience';
import { Sidebar } from './components/Sidebar';
import type { TransformMode } from './components/SelectedImageTransform';
import { SceneProvider, useSceneStore } from './hooks/useSceneStore';

function AppShell() {
  const [transformMode, setTransformMode] = useState<TransformMode>('translate');
  const { selectImage } = useSceneStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') selectImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectImage]);

  return (
    <div className="app">
      <Sidebar transformMode={transformMode} onTransformModeChange={setTransformMode} />
      <main className="app__viewport">
        <Experience transformMode={transformMode} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SceneProvider>
      <AppShell />
    </SceneProvider>
  );
}