import EventEmitter from '../utils/EventEmitter';
import * as THREE from 'three';

export default class Resources extends EventEmitter {
  items: { [key: string]: any } = {};
  toLoad: number = 0;
  loaded: number = 0;

  constructor() {
    super();
    // For now, no external resources
    // This can be extended for textures, models, etc.
    this.setLoaded();
  }

  private setLoaded() {
    this.loaded = this.toLoad;
    this.emit('ready');
  }
}
