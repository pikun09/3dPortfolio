import * as THREE from "three";
import Sizes from "./Sizes";
import Time from "./Time";
import Camera from "./Camera";
import Renderer from "./Renderer";
import Resources from "./Resources";
import World from "../world/World";
import EventEmitter from "../utils/EventEmitter";
import Config from "../utils/Config";

export default class Experience extends EventEmitter {
  static instance: Experience | null = null;
  canvas: HTMLCanvasElement | null = null;
  scene!: THREE.Scene;
  sizes!: Sizes;
  time!: Time;
  camera!: Camera;
  renderer: Renderer | null = null;
  resources!: Resources;
  world: World | null = null;
  isLowEndDevice!: boolean;

  constructor(canvas?: HTMLCanvasElement) {
    super();

    if (Experience.instance) {
      return Experience.instance;
    }
    Experience.instance = this;

    this.canvas = canvas || null;
    this.scene = new THREE.Scene();
    this.sizes = new Sizes();
    this.time = new Time();
    this.resources = new Resources();

    // Performance detection
    this.isLowEndDevice = Config.isLowEndDevice();

    if (this.isLowEndDevice) {
      console.log("Performance mode enabled");
    }

    // Initialize right away since we have no resources to load
    if (this.canvas) {
      this.camera = new Camera();
      this.renderer = new Renderer(this.canvas);
      this.world = new World();

      this.sizes.on("resize", () => this.resize());
      this.time.on("tick", () => this.update());
    }
  }

  static getInstance(): Experience {
    if (!Experience.instance) {
      throw new Error("Experience must be initialized first");
    }
    return Experience.instance;
  }

  resize() {
    if (this.camera) this.camera.resize();
    if (this.renderer) this.renderer.resize();
  }

  update() {
    if (this.camera) this.camera.update();
    if (this.world) this.world.update();
    if (this.renderer) this.renderer.update();
  }

  destroy() {
    this.sizes.destroy();
    this.time.destroy();
    if (this.camera) this.camera.destroy();
    if (this.renderer) this.renderer.destroy();
    if (this.world) this.world.destroy();
    Experience.instance = null;
  }
}
