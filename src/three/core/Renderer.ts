import * as THREE from 'three';
import Sizes from './Sizes';
import Camera from './Camera';
import Experience from './Experience';
import Config from '../utils/Config';

export default class Renderer {
  instance: THREE.WebGLRenderer;
  canvas: HTMLCanvasElement;
  sizes: Sizes;
  camera: Camera;
  scene: THREE.Scene;
  private experience: Experience;

  constructor(canvas: HTMLCanvasElement) {
    this.experience = Experience.getInstance();
    this.canvas = canvas;
    this.sizes = this.experience.sizes;
    this.camera = this.experience.camera;
    this.scene = this.experience.scene;

    this.instance = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: Config.renderer.antialias,
      alpha: Config.renderer.alpha,
      powerPreference: Config.renderer.powerPreference,
    });

    this.instance.setSize(this.sizes.width, this.sizes.height);
    this.instance.setPixelRatio(Config.pixelRatio);
    this.instance.setClearColor(0x000000, 0);
    this.instance.outputColorSpace = THREE.SRGBColorSpace;
    this.instance.toneMapping = THREE.ACESFilmicToneMapping;
    this.instance.toneMappingExposure = 1.2;
  }

  resize() {
    this.instance.setSize(this.sizes.width, this.sizes.height);
    this.instance.setPixelRatio(Config.pixelRatio);
  }

  update() {
    this.instance.render(this.scene, this.camera.instance);
  }

  destroy() {
    this.instance.dispose();
  }
}
