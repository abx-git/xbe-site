import { useEffect, useRef } from 'react';

const KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

export function useKeyboardMovement(enabled: boolean) {
  const forward = useRef(false);
  const back = useRef(false);
  const left = useRef(false);
  const right = useRef(false);

  useEffect(() => {
    if (!enabled) {
      forward.current = false;
      back.current = false;
      left.current = false;
      right.current = false;
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (!KEYS.has(e.code)) return;
      if (e.code === 'KeyW' || e.code === 'ArrowUp') forward.current = true;
      if (e.code === 'KeyS' || e.code === 'ArrowDown') back.current = true;
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') left.current = true;
      if (e.code === 'KeyD' || e.code === 'ArrowRight') right.current = true;
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'KeyW' || e.code === 'ArrowUp') forward.current = false;
      if (e.code === 'KeyS' || e.code === 'ArrowDown') back.current = false;
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') left.current = false;
      if (e.code === 'KeyD' || e.code === 'ArrowRight') right.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [enabled]);

  return { forward, back, left, right };
}