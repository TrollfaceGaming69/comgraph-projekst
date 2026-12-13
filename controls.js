import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createCameraSystem(renderer) {
  const aspect = window.innerWidth / window.innerHeight;

  //Third Person Camera (default)
  const thirdPerson = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
  thirdPerson.position.set(0, 1, -9);
  thirdPerson.lookAt(0, 0, 13);

  //Scenic View Camera
  const scenic = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
  scenic.position.set(0, 1, 10);
  scenic.lookAt(0, 0, -13);

  //OrbitControls (only for third person camera)
  const controls = new OrbitControls(thirdPerson, renderer.domElement);
  controls.target.set(0, 0, 13);
  controls.update();

  let activeCamera = thirdPerson;
  let isThirdPerson = true;

  function switchCamera() {
    isThirdPerson = !isThirdPerson;
    if (isThirdPerson) {
      activeCamera = thirdPerson;
      controls.enabled = true;
    } else {
      activeCamera = scenic;
      controls.enabled = false;
    }
    return activeCamera;
  }

  function onResize() {
    const newAspect = window.innerWidth / window.innerHeight;
    thirdPerson.aspect = newAspect;
    thirdPerson.updateProjectionMatrix();
    scenic.aspect = newAspect;
    scenic.updateProjectionMatrix();
  }

  return {
    thirdPerson,
    scenic,
    controls,
    get activeCamera() { return activeCamera; },
    get isThirdPerson() { return isThirdPerson; },
    switchCamera,
    onResize,
  };
}


