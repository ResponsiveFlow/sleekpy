import { THREE } from "sleekpy-scene";

export default class Plane {
  create_geometry(...args) {
    return new THREE.PlaneGeometry(...args);
  }
}
