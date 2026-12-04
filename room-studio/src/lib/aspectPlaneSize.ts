const MAX_EDGE_METERS = 1.5;

/** Map pixel dimensions to plane size in meters, preserving aspect ratio. */
export function aspectPlaneSize(
  pixelWidth: number,
  pixelHeight: number,
  maxEdge = MAX_EDGE_METERS,
): { width: number; height: number } {
  if (pixelWidth <= 0 || pixelHeight <= 0) {
    return { width: maxEdge, height: maxEdge * 0.75 };
  }
  const aspect = pixelWidth / pixelHeight;
  if (aspect >= 1) {
    return { width: maxEdge, height: maxEdge / aspect };
  }
  return { width: maxEdge * aspect, height: maxEdge };
}

export function loadImageDimensions(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => reject(new Error('Bild konnte nicht geladen werden'));
    img.src = dataUrl;
  });
}