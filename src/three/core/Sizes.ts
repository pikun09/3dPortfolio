import EventEmitter from "../utils/EventEmitter";

export default class Sizes extends EventEmitter {
  width: number = 0;
  height: number = 0;
  pixelRatio: number = 1;

  constructor() {
    super();

    if (typeof window !== "undefined") {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.pixelRatio = Math.min(window.devicePixelRatio, 2);

      window.addEventListener("resize", this.onResize);
    }
  }

  private onResize = () => {
    if (typeof window !== "undefined") {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.pixelRatio = Math.min(window.devicePixelRatio, 2);

      this.emit("resize");
    }
  };

  destroy() {
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.onResize);
    }
  }
}
