import * as THREE from "three";
import Experience from "../core/Experience";

export default class SkillsObject {
  group!: THREE.Group;
  core!: THREE.Mesh;
  nodes: THREE.Mesh[] = [];
  connections: THREE.Line[] = [];
  private experience: Experience;
  private time: number = 0;

  constructor() {
    this.experience = Experience.getInstance();
    this.group = new THREE.Group();
    this.experience.scene.add(this.group);

    this.createCore();
    this.createNodes();
    this.createConnections();

    this.group.visible = false;
  }

  private createCore() {
    const geometry = new THREE.IcosahedronGeometry(0.3, 1);
    const material = new THREE.MeshStandardMaterial({
      metalness: 0.6,
      roughness: 0.1,
      color: 0x2a2a2a,
      emissive: 0x4a90e2,
      emissiveIntensity: 0.2,
    });

    this.core = new THREE.Mesh(geometry, material);
    this.group.add(this.core);
  }

  private createNodes() {
    const nodeCount = 8;
    const radius = 2;

    for (let i = 0; i < nodeCount; i++) {
      const geometry = new THREE.OctahedronGeometry(0.15, 0);
      const material = new THREE.MeshStandardMaterial({
        metalness: 0.5,
        roughness: 0.3,
        color: 0x1a1a1a,
        emissive: 0x4a90e2,
        emissiveIntensity: 0,
      });

      const node = new THREE.Mesh(geometry, material);

      const angle = (i / nodeCount) * Math.PI * 2;
      const phi = (i / nodeCount) * Math.PI;

      node.position.set(
        radius * Math.sin(phi) * Math.cos(angle),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(angle),
      );

      node.userData.index = i;
      node.userData.basePosition = node.position.clone();
      this.nodes.push(node);
      this.group.add(node);
    }
  }

  private createConnections() {
    // Connect nodes to core
    this.nodes.forEach((node) => {
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        node.position.clone(),
      ]);

      const material = new THREE.LineBasicMaterial({
        color: 0x4a90e2,
        opacity: 0.2,
        transparent: true,
      });

      const line = new THREE.Line(geometry, material);
      this.connections.push(line);
      this.group.add(line);
    });
  }

  reveal() {
    this.group.visible = true;
  }

  hide() {
    this.group.visible = false;
  }

  highlightNode(index: number) {
    if (index >= 0 && index < this.nodes.length) {
      const node = this.nodes[index];
      const material = node.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.8;
      material.emissive.setHex(0x4a90e2);

      // Brighten connection
      if (this.connections[index]) {
        const lineMaterial = this.connections[index]
          .material as THREE.LineBasicMaterial;
        lineMaterial.opacity = 0.8;
        lineMaterial.linewidth = 2;
      }

      // Dim other nodes
      this.nodes.forEach((n, i) => {
        if (i !== index) {
          const mat = n.material as THREE.MeshStandardMaterial;
          mat.emissiveIntensity = 0.1;
        }
      });
    }
  }

  clearHighlight() {
    this.nodes.forEach((node) => {
      const material = node.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0;
    });

    this.connections.forEach((line) => {
      const material = line.material as THREE.LineBasicMaterial;
      material.opacity = 0.2;
    });
  }

  update() {
    this.time += 0.01;

    // Core rotation
    this.core.rotation.y += 0.003;
    this.core.rotation.x = Math.sin(this.time * 0.5) * 0.1;

    // Nodes orbit around core
    this.nodes.forEach((node, i) => {
      const basePos = node.userData.basePosition;
      const angle = this.time * 0.2 + (i / this.nodes.length) * Math.PI * 2;

      node.position.x =
        basePos.x * Math.cos(angle) - basePos.z * Math.sin(angle);
      node.position.z =
        basePos.x * Math.sin(angle) + basePos.z * Math.cos(angle);

      // Subtle pulse
      const scale = 1 + Math.sin(this.time * 2 + i) * 0.1;
      node.scale.set(scale, scale, scale);

      // Update connection
      if (this.connections[i]) {
        const geometry = this.connections[i].geometry as THREE.BufferGeometry;
        const positions = geometry.attributes.position;
        positions.setXYZ(1, node.position.x, node.position.y, node.position.z);
        positions.needsUpdate = true;
      }
    });
  }

  destroy() {
    this.core.geometry.dispose();
    (this.core.material as THREE.Material).dispose();

    this.nodes.forEach((node) => {
      node.geometry.dispose();
      (node.material as THREE.Material).dispose();
    });

    this.connections.forEach((line) => {
      line.geometry.dispose();
      (line.material as THREE.Material).dispose();
    });

    this.experience.scene.remove(this.group);
  }
}
