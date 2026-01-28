export default {
  // Performance
  pixelRatio: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1,
  
  // Camera
  camera: {
    fov: 50,
    near: 0.1,
    far: 100,
  },
  
  // Renderer
  renderer: {
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance' as WebGLPowerPreference,
  },
  
  // Scene states
  states: {
    HERO: { x: 0, y: 0, z: 6 },
    ABOUT: { x: 2, y: 0, z: 6 },
    PROJECTS: { x: 0, y: -1, z: 8 },
    SKILLS: { x: 0, y: 0, z: 7 },
    CONTACT: { x: 0, y: 0, z: 6 },
  },
  
  // Performance detection
  isLowEndDevice: () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return false; // Default to false on server-side
    }
    
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('webgl2');
    if (!gl) return true;
    
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      // Simple heuristic: mobile GPUs or integrated graphics
      return /mali|adreno|intel|power/i.test(renderer);
    }
    return false;
  },
};
