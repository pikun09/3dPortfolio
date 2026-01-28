import * as THREE from "three";
import Experience from "../core/Experience";

export default class RainEffect {
  private experience: Experience;
  private raindropGroup: THREE.Group;
  private raindrops: THREE.Mesh[] = [];
  private dropCount: number = 100;
  private velocities: THREE.Vector3[] = [];
  private isVisible: boolean = true;

  constructor() {
    this.experience = Experience.getInstance();
    this.raindropGroup = new THREE.Group();
    this.experience.scene.add(this.raindropGroup);

    this.createRaindrops();
  }

  private createRaindrops() {
    const geometry = new THREE.CylinderGeometry(0.1, 0.03, 0.8, 8);

    for (let i = 0; i < this.dropCount; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: 0x4a90e2,
        transparent: true,
        opacity: 0.6,
        metalness: 0.8,
        roughness: 0.2,
        emissive: 0x2a60b2,
        emissiveIntensity: 0.3,
      });

      const raindrop = new THREE.Mesh(geometry, material);

      // Random position in view
      raindrop.position.x = (Math.random() - 0.5) * 40;
      raindrop.position.y = Math.random() * 30;
      raindrop.position.z = (Math.random() - 0.5) * 30;

      raindrop.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.3;

      this.raindropGroup.add(raindrop);
      this.raindrops.push(raindrop);

      // Random velocity
      this.velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.1,
          -0.2 - Math.random() * 0.15,
          (Math.random() - 0.5) * 0.05,
        ),
      );
    }
  }

  update() {
    if (!this.isVisible) return;

    this.raindrops.forEach((drop, index) => {
      const velocity = this.velocities[index];

      // Apply velocity
      drop.position.add(velocity);

      // Reset position if falls below
      if (drop.position.y < -15) {
        drop.position.y = 25;
        drop.position.x = (Math.random() - 0.5) * 40;
        drop.position.z = (Math.random() - 0.5) * 30;
      }

      // Slight horizontal drift
      drop.position.x += Math.sin(Date.now() * 0.0001 + index) * 0.01;

      // Tilt based on velocity
      drop.rotation.z = Math.atan2(velocity.x, -velocity.y);

      // Opacity variation
      const heightRatio = (drop.position.y + 15) / 40;
      (drop.material as THREE.MeshStandardMaterial).opacity = 0.6 * heightRatio;
    });
  }

  setVisibility(visible: boolean) {
    this.isVisible = visible;
    this.raindropGroup.visible = visible;
  }

  setIntensity(intensity: number) {
    // 0 = no rain, 1 = heavy rain
    this.raindrops.forEach((drop, index) => {
      const baseLuminance = 0.3;
      (drop.material as THREE.MeshStandardMaterial).emissiveIntensity =
        baseLuminance + intensity * 0.5;
    });

    // Adjust velocity based on intensity
    this.velocities.forEach((vel) => {
      vel.y = -0.2 - intensity * 0.15;
    });
  }

  destroy() {
    this.raindrops.forEach((drop) => {
      (drop.geometry as THREE.BufferGeometry).dispose();
      (drop.material as THREE.MeshStandardMaterial).dispose();
    });
    this.experience.scene.remove(this.raindropGroup);
    this.raindrops = [];
    this.velocities = [];
  }
}
