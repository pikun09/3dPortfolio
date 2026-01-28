import * as THREE from "three";
import Experience from "../core/Experience";

export default class ProjectsObject {
  group: THREE.Group;
  segments: THREE.Mesh[] = [];
  private experience: Experience;
  private hoveredIndex: number = -1;
  private time: number = 0;
  private isRevealed: boolean = false;

  constructor() {
    this.experience = Experience.getInstance();
    this.group = new THREE.Group();
    this.experience.scene.add(this.group);

    this.createSegments();
  }

  private createSegments() {
    // Create 5 segments that morph from unified object
    const segmentCount = 5;
    const baseGeometry = new THREE.TorusKnotGeometry(1, 0.25, 180, 32);

    for (let i = 0; i < segmentCount; i++) {
      const geometry = baseGeometry.clone();
      const material = new THREE.MeshStandardMaterial({
        metalness: 0.4,
        roughness: 0.2,
        color: 0x1a1a1a,
        emissive: 0x000000,
        emissiveIntensity: 0,
      });

      const mesh = new THREE.Mesh(geometry, material);

      // Start at center (unified position)
      mesh.position.set(0, 0, 0);

      mesh.userData.index = i;
      mesh.userData.centerPosition = new THREE.Vector3(0, 0, 0);

      // Calculate spread position
      const angle = (i / segmentCount) * Math.PI * 2;
      const spreadRadius = 1.8;
      mesh.userData.spreadPosition = new THREE.Vector3(
        Math.cos(angle) * spreadRadius,
        Math.sin(angle) * spreadRadius,
        Math.sin(angle * 2) * 0.3,
      );

      this.segments.push(mesh);
      this.group.add(mesh);
    }

    this.group.visible = false;
  }

  reveal() {
    this.isRevealed = true;
    this.group.visible = true;
  }

  hide() {
    this.isRevealed = false;
    this.group.visible = false;
  }

  highlightSegment(index: number) {
    this.hoveredIndex = index;
    this.segments.forEach((segment, i) => {
      const material = segment.material as THREE.MeshStandardMaterial;
      if (i === index) {
        // Highlight: brighten and glow
        material.emissive.setHex(0x4a90e2);
        material.emissiveIntensity = 0.6;
        material.metalness = 0.8;
        material.roughness = 0.1;
      } else {
        // Dim others
        material.emissive.setHex(0x000000);
        material.emissiveIntensity = 0;
        material.metalness = 0.4;
        material.roughness = 0.3;
        material.opacity = 0.4;
        material.transparent = true;
      }
    });
  }

  clearHighlight() {
    this.hoveredIndex = -1;
    this.segments.forEach((segment) => {
      const material = segment.material as THREE.MeshStandardMaterial;
      material.emissive.setHex(0x000000);
      material.emissiveIntensity = 0;
      material.metalness = 0.4;
      material.roughness = 0.2;
      material.opacity = 1;
      material.transparent = false;
    });
  }

  update() {
    this.time += 0.01;

    // Morph segments between center and spread positions
    this.segments.forEach((segment) => {
      const target = this.isRevealed
        ? segment.userData.spreadPosition
        : segment.userData.centerPosition;
      segment.position.lerp(target, 0.08); // Smooth morphing

      // Rotation based on hover state
      if (
        this.hoveredIndex >= 0 &&
        this.hoveredIndex !== segment.userData.index
      ) {
        // Rotate away from highlighted segment
        const centerPos = segment.position;
        segment.rotation.y += 0.001;
      } else {
        // Gentle rotation
        segment.rotation.y += 0.002;
      }

      segment.rotation.x =
        Math.sin(this.time * 0.3 + segment.userData.index) * 0.08;
    });
  }

  destroy() {
    this.segments.forEach((segment) => {
      segment.geometry.dispose();
      (segment.material as THREE.Material).dispose();
    });
    this.experience.scene.remove(this.group);
  }
}
