import * as THREE from "three";
import Config from "../utils/Config";
import Sizes from "./Sizes";
import Experience from "./Experience";

export default class Camera {
  instance: THREE.PerspectiveCamera;
  sizes: Sizes;
  currentState: string = "HERO";
  targetPosition: THREE.Vector3;
  currentPosition: THREE.Vector3;
  mouse: { x: number; y: number } = { x: 0, y: 0 };
  private experience: Experience;

  constructor() {
    this.experience = Experience.getInstance();
    this.sizes = this.experience.sizes;

    this.instance = new THREE.PerspectiveCamera(
      Config.camera.fov,
      this.sizes.width / this.sizes.height,
      Config.camera.near,
      Config.camera.far,
    );

    const state = Config.states.HERO;
    this.instance.position.set(state.x, state.y, state.z);
    this.targetPosition = new THREE.Vector3(state.x, state.y, state.z);
    this.currentPosition = this.instance.position.clone();

    this.setupEventListeners();
  }

  private setupEventListeners() {
    window.addEventListener("mousemove", (e) => {
      this.mouse.x = (e.clientX / this.sizes.width) * 2 - 1;
      this.mouse.y = -(e.clientY / this.sizes.height) * 2 + 1;
    });
  }

  setState(state: keyof typeof Config.states) {
    this.currentState = state;
    const target = Config.states[state];

    // Smooth easing to target position
    this.targetPosition.set(target.x, target.y, target.z);

    // SCENE 2: Lateral camera shift for About transition
    if (state === "ABOUT") {
      // Shift camera slightly right while keeping Z distance
      this.targetPosition.x = 2.5;
    } else if (state === "CONTACT") {
      // Pull back for exit
      this.targetPosition.z = 8;
    }
  }

  update() {
    // Smooth camera movement
    this.currentPosition.lerp(this.targetPosition, 0.05);

    // Subtle parallax on mouse move (only in HERO state)
    if (this.currentState === "HERO") {
      const parallaxX = this.mouse.x * 0.3;
      const parallaxY = this.mouse.y * 0.3;
      this.instance.position.set(
        this.currentPosition.x + parallaxX,
        this.currentPosition.y + parallaxY,
        this.currentPosition.z,
      );
    } else {
      this.instance.position.copy(this.currentPosition);
    }

    this.instance.lookAt(0, 0, 0);
  }

  resize() {
    this.instance.aspect = this.sizes.width / this.sizes.height;
    this.instance.updateProjectionMatrix();
  }

  destroy() {
    window.removeEventListener("mousemove", () => {});
  }
}
