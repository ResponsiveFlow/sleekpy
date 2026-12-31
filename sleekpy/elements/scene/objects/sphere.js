import { THREE } from "sleekpy-scene";

export default class Sphere {
  create_geometry(...args) {
    return new THREE.SphereGeometry(...args);
  }
}
