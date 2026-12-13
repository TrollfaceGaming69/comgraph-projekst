import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';

export function loadAssets() {
  return new Promise((resolve, reject) => {
    const manager = new THREE.LoadingManager();
    const textureLoader = new THREE.TextureLoader(manager);
    const gltfLoader = new GLTFLoader(manager);
    const cubeTextureLoader = new THREE.CubeTextureLoader(manager);
    const fontLoader = new FontLoader(manager);

    const assets = {};

    //Textures
    assets.waterNormal = textureLoader.load('assets/textures/water.jpg');
    assets.waterNormal.wrapS = THREE.RepeatWrapping;
    assets.waterNormal.wrapT = THREE.RepeatWrapping;
    assets.waterNormal.repeat.set(2, 2);

    assets.picnicMap = textureLoader.load('assets/textures/picnic_blanket.jpg');
    assets.picnicMap.wrapS = THREE.RepeatWrapping;
    assets.picnicMap.wrapT = THREE.RepeatWrapping;
    assets.picnicMap.repeat.set(3, 5);

    assets.woodNormal = textureLoader.load('assets/textures/wood.jpg');
    assets.woodNormal.wrapS = THREE.RepeatWrapping;
    assets.woodNormal.wrapT = THREE.RepeatWrapping;
    assets.woodNormal.repeat.set(1, 1);

    assets.sunMap = textureLoader.load('assets/textures/sun.jpg');
    assets.sunEmissiveMap = textureLoader.load('assets/textures/sun.jpg');

    //Skybox
    assets.skybox = cubeTextureLoader.load([
      'assets/sky/px.png',
      'assets/sky/nx.png',
      'assets/sky/py.png',
      'assets/sky/ny.png',
      'assets/sky/pz.png',
      'assets/sky/nz.png',
    ]);

    //GLTF Models
    gltfLoader.load('assets/objects/island.glb', (gltf) => {
      assets.island = gltf.scene;
    });

    gltfLoader.load('assets/objects/bread_one.glb', (gltf) => {
      assets.breadOne = gltf.scene;
    });

    gltfLoader.load('assets/objects/bread_two.glb', (gltf) => {
      assets.breadTwo = gltf.scene;
    });

    gltfLoader.load('assets/objects/dolphin.glb', (gltf) => {
      assets.dolphin = gltf.scene;
    });

    //Font
    fontLoader.load('assets/font/font.json', (font) => {
      assets.font = font;
    });

    //Manager callbacks
    manager.onLoad = () => {
      resolve(assets);
    };

    manager.onError = (url) => {
      reject(new Error(`Failed to load: ${url}`));
    };
  });
}


//Enables castShadow and receiveShadow
export function enableShadows(object) {
  object.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

export { TextGeometry };
