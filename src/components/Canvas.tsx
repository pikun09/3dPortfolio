'use client';

import { useEffect, useRef } from 'react';
import Experience from '@/three/core/Experience';

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const experienceRef = useRef<Experience | null>(null);

  useEffect(() => {
    if (!canvasRef.current || experienceRef.current) return;

    // Initialize Experience
    experienceRef.current = new Experience(canvasRef.current);

    return () => {
      if (experienceRef.current) {
        experienceRef.current.destroy();
        experienceRef.current = null;
      }
    };
  }, []);

  return (
    <canvas
      id="canvas"
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
}
