import { useRef, useState } from 'react';
import { clearLocalStorage, readSnapshotFile } from '../lib/persistence';
import { useSceneStore } from '../hooks/useSceneStore';
import type { TransformMode } from './SelectedImageTransform';

interface Props {
  transformMode: TransformMode;
  onTransformModeChange: (mode: TransformMode) => void;
}

export function Sidebar({ transformMode, onTransformModeChange }: Props) {
  const {
    images,
    selectedId,
    navigationMode,
    storageWarning,
    setNavigationMode,
    selectImage,
    addImageFromFile,
    removeImage,
    duplicateImage,
    resetScene,
    exportSnapshot,
    importSnapshot,
  } = useSceneStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadError(null);
    try {
      await addImageFromFile(file);
    } catch {
      setUploadError('Upload fehlgeschlagen.');
    }
  };

  const onImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setImportError(null);
    try {
      const snapshot = await readSnapshotFile(file);
      importSnapshot(snapshot);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : 'Import fehlgeschlagen');
    }
  };

  const handleReset = () => {
    if (!window.confirm('Alle Bilder entfernen und lokalen Speicher leeren?')) return;
    clearLocalStorage();
    resetScene();
  };

  return (
    <aside className="sidebar" aria-label="Steuerung">
      <header className="sidebar__header">
        <h1>Room Studio</h1>
        <p className="sidebar__hint">3D-Raum mit Bildplatzierung</p>
      </header>

      <section className="sidebar__section">
        <h2>Navigation</h2>
        <div role="group" aria-label="Navigationsmodus" className="btn-group">
          <button
            type="button"
            className={navigationMode === 'walk' ? 'active' : ''}
            onClick={() => setNavigationMode('walk')}
          >
            Laufen
          </button>
          <button
            type="button"
            className={navigationMode === 'orbit' ? 'active' : ''}
            onClick={() => setNavigationMode('orbit')}
          >
            Orbit
          </button>
        </div>
        {navigationMode === 'walk' ? (
          <p className="sidebar__hint">
            In die Szene klicken, dann WASD und Maus. Esc beendet die Mausfänger.
          </p>
        ) : (
          <p className="sidebar__hint">Ziehen zum Drehen, Scrollen zum Zoomen.</p>
        )}
      </section>

      <section className="sidebar__section">
        <h2>Bilder</h2>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/*"
          hidden
          onChange={onUpload}
        />
        <button type="button" className="btn btn--primary" onClick={() => fileInputRef.current?.click()}>
          Bild hochladen
        </button>
        {uploadError && <p className="sidebar__error">{uploadError}</p>}
        <ul className="image-list">
          {images.map((img) => (
            <li key={img.id}>
              <button
                type="button"
                className={`image-list__item${selectedId === img.id ? ' selected' : ''}`}
                onClick={() => selectImage(img.id)}
              >
                <img src={img.dataUrl} alt="" width={40} height={40} />
                <span className="image-list__name">{img.name}</span>
              </button>
            </li>
          ))}
        </ul>
        {images.length === 0 && <p className="sidebar__hint">Noch keine Bilder platziert.</p>}
      </section>

      {selectedId && (
        <section className="sidebar__section">
          <h2>Aktives Bild</h2>
          <div role="group" aria-label="Transformationsmodus" className="btn-group">
            {(['translate', 'rotate', 'scale'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className={transformMode === mode ? 'active' : ''}
                onClick={() => onTransformModeChange(mode)}
              >
                {mode === 'translate' ? 'Verschieben' : mode === 'rotate' ? 'Drehen' : 'Größe'}
              </button>
            ))}
          </div>
          <div className="btn-row">
            <button type="button" className="btn" onClick={() => duplicateImage(selectedId)}>
              Duplizieren
            </button>
            <button type="button" className="btn btn--danger" onClick={() => removeImage(selectedId)}>
              Löschen
            </button>
          </div>
        </section>
      )}

      <section className="sidebar__section">
        <h2>Speichern</h2>
        <p className="sidebar__hint">Automatisch im Browser (localStorage).</p>
        {storageWarning && <p className="sidebar__warn">{storageWarning}</p>}
        <button type="button" className="btn" onClick={exportSnapshot}>
          JSON exportieren
        </button>
        <input ref={importInputRef} type="file" accept="application/json,.json" hidden onChange={onImport} />
        <button type="button" className="btn" onClick={() => importInputRef.current?.click()}>
          JSON importieren
        </button>
        {importError && <p className="sidebar__error">{importError}</p>}
        <button type="button" className="btn btn--danger" onClick={handleReset}>
          Szene zurücksetzen
        </button>
      </section>
    </aside>
  );
}