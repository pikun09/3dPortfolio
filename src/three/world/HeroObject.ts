import * as THREE from "three";
import Experience from "../core/Experience";

export default class HeroObject {
  mesh: THREE.Mesh;
  geometry: THREE.TorusKnotGeometry;
  material: THREE.MeshStandardMaterial;
  time: number = 0;
  baseScale: number = 1.0;
  targetRotation: { x: number; y: number; z: number } = { x: 0, y: 0, z: 0 };
  private experience: Experience;

  constructor() {
    this.experience = Experience.getInstance();

    // Create Torus Knot with custom parameters
    this.geometry = new THREE.TorusKnotGeometry(1, 0.25, 180, 32);

    // Apply noise-based vertex displacement
    this.displaceVertices();

    this.material = new THREE.MeshStandardMaterial({
      metalness: 0.4,
      roughness: 0.2,
      color: 0x1a1a1a,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.position.set(0, 0, 0);
    this.experience.scene.add(this.mesh);

    // Setup lighting
    this.setupLights();
  }

  private displaceVertices() {
    const positions = this.geometry.attributes.position;
    const originalPositions = positions.array.slice();

    // Store original positions for animation
    (this.geometry as any).originalPositions = originalPositions;
  }

  private setupLights() {
    const scene = this.experience.scene;

    // Ambient light (very low)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    // Key light (45 degrees)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    // Rim light (back)
    const rimLight = new THREE.DirectionalLight(0x4a90e2, 0.8);
    rimLight.position.set(-5, 0, -5);
    scene.add(rimLight);
  }

  private animateVertices() {
    const positions = this.geometry.attributes.position;
    const originalPositions = (this.geometry as any).originalPositions;

    if (!originalPositions) return;

    for (let i = 0; i < positions.count; i++) {
      const i3 = i * 3;

      // Noise-based displacement
      const noise = Math.sin(this.time * 0.5 + i * 0.1) * 0.02;

      positions.setX(i, originalPositions[i3] + noise);
      positions.setY(i, originalPositions[i3 + 1] + noise * 0.5);
      positions.setZ(i, originalPositions[i3 + 2] + noise * 0.3);
    }

    positions.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }

  setState(state: string) {
    // Adjust material properties and rotation based on state
    if (state === "ABOUT") {
      this.material.roughness = 0.4;
      this.material.metalness = 0.2;
      this.material.emissiveIntensity = 0.05;
      this.targetRotation = { x: 0, y: 0, z: 0 }; // Stop rotation in ABOUT
    } else if (state === "PROJECTS") {
      this.material.emissiveIntensity = 0.1;
      this.targetRotation = { x: 0, y: 0.3, z: 0 };
    } else if (state === "CONTACT") {
      // SCENE 7: Dim lights for exit, return to original form
      this.material.roughness = 0.3;
      this.material.metalness = 0.3;
      this.material.emissiveIntensity = 0.02;
      this.targetRotation = { x: 0, y: 0, z: 0 };
    } else {
      this.material.roughness = 0.2;
      this.material.metalness = 0.4;
      this.material.emissiveIntensity = 0;
      this.targetRotation = { x: 0, y: 0, z: 0 };
    }
  }

  update() {
    this.time += 0.01;

    // Damped rotation using lerp (smooth easing)
    this.mesh.rotation.x +=
      (this.targetRotation.x - this.mesh.rotation.x) * 0.05;
    this.mesh.rotation.y +=
      (this.targetRotation.y - this.mesh.rotation.y) * 0.02;
    this.mesh.rotation.z +=
      (this.targetRotation.z - this.mesh.rotation.z) * 0.05;

    // Breathing animation (subtle 1.00 → 1.02 scale)
    const breath = Math.sin(this.time * 0.5) * 0.01;
    this.mesh.scale.set(
      this.baseScale + breath,
      this.baseScale + breath,
      this.baseScale + breath,
    );

    // Animate vertices
    this.animateVertices();
  }

  destroy() {
    this.geometry.dispose();
    this.material.dispose();
    this.experience.scene.remove(this.mesh);
  }
}
