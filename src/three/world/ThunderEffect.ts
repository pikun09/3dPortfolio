import * as THREE from "three";
import Experience from "../core/Experience";

export default class ThunderEffect {
  private experience: Experience;
  private scene: THREE.Scene;
  private lightningBolts: THREE.Line[] = [];
  private sparkParticles: THREE.Points[] = [];
  private ambientLight: THREE.AmbientLight;
  private pointLights: THREE.PointLight[] = [];
  private skyOverlay: HTMLDivElement | null = null;
  private isActive: boolean = false;
  private thunderIntensity: number = 0;
  private lastLightningTime: number = 0;
  private nextLightningDelay: number = 5000;

  constructor() {
    this.experience = Experience.getInstance();
    this.scene = this.experience.scene;

    // Get or create ambient light for thunder effect
    this.ambientLight =
      (this.scene.getObjectByName("thunderAmbient") as THREE.AmbientLight) ||
      new THREE.AmbientLight(0xffffff, 0);
    this.ambientLight.name = "thunderAmbient";

    if (!this.scene.getObjectByName("thunderAmbient")) {
      this.scene.add(this.ambientLight);
    }
  }

  private createSkyGlow() {
    if (this.skyOverlay) return; // Already exists

    this.skyOverlay = document.createElement("div");
    this.skyOverlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0);
      pointer-events: none;
      z-index: 499;
      transition: background 0.05s ease-out;
    `;
    document.body.appendChild(this.skyOverlay);
  }

  private updateSkyGlow(intensity: number) {
    if (!this.skyOverlay) this.createSkyGlow();

    // More natural glow - subtle white illumination
    const glowAlpha = Math.max(0, intensity * 0.15);
    this.skyOverlay!.style.background = `rgba(255, 255, 255, ${glowAlpha})`;
  }

  private createSparks(position: THREE.Vector3, count: number = 20) {
    // Create spark particles with emissive glow
    const sparks = [];
    const sparkGeometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    const velocities: number[] = [];

    for (let i = 0; i < count; i++) {
      // Emit sparks in all directions from impact point
      const angle = Math.random() * Math.PI * 2;
      const elevation = Math.random() * Math.PI;
      const speed = 2 + Math.random() * 5;

      positions.push(position.x, position.y, position.z);

      velocities.push(
        Math.sin(elevation) * Math.cos(angle) * speed,
        Math.cos(elevation) * speed,
        Math.sin(elevation) * Math.sin(angle) * speed,
      );
    }

    sparkGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(positions), 3),
    );
    sparkGeometry.setAttribute(
      "velocity",
      new THREE.BufferAttribute(new Float32Array(velocities), 3),
    );

    // Bright yellow-white sparks with glow
    const sparkMaterial = new THREE.PointsMaterial({
      color: 0xffff99,
      size: 0.4,
      sizeAttenuation: true,
      transparent: true,
      opacity: 1,
    });

    const sparkPoints = new THREE.Points(sparkGeometry, sparkMaterial);
    this.scene.add(sparkPoints);
    this.sparkParticles.push(sparkPoints);

    // Animate and remove sparks
    const startTime = Date.now();
    const sparkLifetime = 600; // milliseconds

    const animateSparkPoints = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / sparkLifetime;

      if (progress >= 1) {
        this.scene.remove(sparkPoints);
        sparkGeometry.dispose();
        sparkMaterial.dispose();
        const index = this.sparkParticles.indexOf(sparkPoints);
        if (index > -1) this.sparkParticles.splice(index, 1);
        return;
      }

      // Update positions
      const positions = sparkGeometry.attributes.position.array as Float32Array;
      const velocities = sparkGeometry.attributes.velocity
        .array as Float32Array;

      for (let i = 0; i < count; i++) {
        const baseI = i * 3;
        // Apply velocity
        positions[baseI] += velocities[baseI] * 0.016; // ~60fps frame time
        positions[baseI + 1] += velocities[baseI + 1] * 0.016;
        positions[baseI + 2] += velocities[baseI + 2] * 0.016;

        // Apply gravity
        velocities[baseI + 1] -= 0.5 * 0.016;
      }

      sparkGeometry.attributes.position.needsUpdate = true;

      // Fade out
      sparkMaterial.opacity = 1 - progress;

      requestAnimationFrame(animateSparkPoints);
    };

    animateSparkPoints();
  }

  private createLightningBolt(startPos: THREE.Vector3, endPos: THREE.Vector3) {
    const points: THREE.Vector3[] = [startPos];

    // Create jagged lightning path with more segments
    const segments = 15;
    for (let i = 1; i < segments; i++) {
      const t = i / segments;
      const pos = startPos.clone().lerp(endPos, t);

      // Add random deviation for jagged effect
      pos.x += (Math.random() - 0.5) * 4;
      pos.y += (Math.random() - 0.5) * 3;
      pos.z += (Math.random() - 0.5) * 3;

      points.push(pos);
    }
    points.push(endPos);

    // Main bright bolt
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: 0xffffff,
      linewidth: 4,
      transparent: true,
      opacity: 1,
    });

    const bolt = new THREE.Line(geometry, material);
    this.scene.add(bolt);
    this.lightningBolts.push(bolt);

    // Add secondary glow bolt (slightly offset blue color)
    const glowGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const glowMaterial = new THREE.LineBasicMaterial({
      color: 0x88ccff,
      linewidth: 2,
      transparent: true,
      opacity: 0.6,
    });
    const glowBolt = new THREE.Line(glowGeometry, glowMaterial);
    this.scene.add(glowBolt);
    this.lightningBolts.push(glowBolt);

    // Add dynamic point light at impact point for illumination
    const pointLight = new THREE.PointLight(0xffffff, 2, 100);
    pointLight.position.copy(endPos);
    this.scene.add(pointLight);
    this.pointLights.push(pointLight);

    // Create sparks at impact point for realistic effect
    this.createSparks(endPos, 15 + Math.floor(Math.random() * 15));

    // Remove bolts after short time
    const disposeTime = 80 + Math.random() * 50;
    setTimeout(() => {
      this.scene.remove(bolt);
      this.scene.remove(glowBolt);
      this.scene.remove(pointLight);
      (geometry as THREE.BufferGeometry).dispose();
      (material as THREE.LineBasicMaterial).dispose();
      (glowGeometry as THREE.BufferGeometry).dispose();
      (glowMaterial as THREE.LineBasicMaterial).dispose();

      const boltIndex = this.lightningBolts.indexOf(bolt);
      const glowIndex = this.lightningBolts.indexOf(glowBolt);
      const lightIndex = this.pointLights.indexOf(pointLight);

      if (boltIndex > -1) this.lightningBolts.splice(boltIndex, 1);
      if (glowIndex > -1) this.lightningBolts.splice(glowIndex, 1);
      if (lightIndex > -1) this.pointLights.splice(lightIndex, 1);
    }, disposeTime);
  }

  private strikeThunder() {
    const now = Date.now();
    if (now - this.lastLightningTime < 300) return; // Prevent too frequent strikes

    this.lastLightningTime = now;

    // Create multiple lightning bolts for intensity (more at higher intensity)
    const strikeCount = Math.floor(1 + this.thunderIntensity * 3);

    for (let i = 0; i < strikeCount; i++) {
      // Random positions in sky (higher up, wider spread for realistic sky effect)
      const startX = (Math.random() - 0.5) * 80;
      const startY = 25 + Math.random() * 50;
      const startZ = (Math.random() - 0.5) * 60;

      const endX = startX + (Math.random() - 0.5) * 15;
      const endY = -15 - Math.random() * 20;
      const endZ = startZ + (Math.random() - 0.5) * 15;

      this.createLightningBolt(
        new THREE.Vector3(startX, startY, startZ),
        new THREE.Vector3(endX, endY, endZ),
      );
    }

    // Intense scene illumination from lightning (like real sky lightning)
    const baseIntensity = 0.5;
    const strikeIntensity = baseIntensity + this.thunderIntensity * 0.8;
    this.ambientLight.intensity = strikeIntensity;

    // Sky glow effect (subtle, like real lightning illuminating the sky)
    this.updateSkyGlow(this.thunderIntensity);

    // Rapid fade back to normal
    setTimeout(() => {
      this.ambientLight.intensity = baseIntensity;
      this.updateSkyGlow(0);
    }, 150);

    // Schedule next strike with intensity-based frequency
    const minDelay = 1000 + (1 - this.thunderIntensity) * 3000; // More frequent with higher intensity
    const maxDelay = 4000 + (1 - this.thunderIntensity) * 4000;
    this.nextLightningDelay = minDelay + Math.random() * (maxDelay - minDelay);
  }

  update() {
    if (!this.isActive || this.thunderIntensity === 0) return;

    // Occasional random lightning
    if (Date.now() - this.lastLightningTime > this.nextLightningDelay) {
      this.strikeThunder();
    }
  }

  setIntensity(intensity: number) {
    // 0 = no thunder, 1 = intense thunderstorm
    this.thunderIntensity = Math.max(0, Math.min(1, intensity));
    this.isActive = this.thunderIntensity > 0;

    if (this.isActive && this.lastLightningTime === 0) {
      // First strike soon after activation
      this.nextLightningDelay = 500 + Math.random() * 2000;
    }
  }

  triggerStrike() {
    if (this.isActive) {
      this.strikeThunder();
    }
  }

  destroy() {
    // Dispose of all lightning bolts
    this.lightningBolts.forEach((bolt) => {
      if (bolt.geometry) (bolt.geometry as THREE.BufferGeometry).dispose();
      if (bolt.material) (bolt.material as THREE.LineBasicMaterial).dispose();
      this.scene.remove(bolt);
    });

    // Remove spark particles
    this.sparkParticles.forEach((spark) => {
      if (spark.geometry) spark.geometry.dispose();
      if (spark.material) {
        if (Array.isArray(spark.material)) {
          spark.material.forEach((m) => m.dispose());
        } else {
          (spark.material as THREE.Material).dispose();
        }
      }
      this.scene.remove(spark);
    });

    // Remove point lights
    this.pointLights.forEach((light) => {
      this.scene.remove(light);
    });

    // Remove sky overlay
    if (this.skyOverlay && this.skyOverlay.parentNode) {
      this.skyOverlay.parentNode.removeChild(this.skyOverlay);
    }

    this.lightningBolts = [];
    this.sparkParticles = [];
    this.pointLights = [];
    this.lastLightningTime = 0;
    this.skyOverlay = null;
  }
}
