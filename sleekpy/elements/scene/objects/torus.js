import { THREE } from "sleekpy-scene";

export default class Torus {
  create_geometry(...args) {
    return new THREE.TorusGeometry(...args);
  }
}
