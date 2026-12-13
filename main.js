import * as THREE from 'three';
import { loadAssets, enableShadows, TextGeometry } from './loaders.js';
import { createCameraSystem } from './controls.js';


//Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);

//Scene
const scene = new THREE.Scene();

//Camera system
const cameraSystem = createCameraSystem(renderer);

//Resize handler
window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    cameraSystem.onResize();
});

//Camera switch (Space key)
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        cameraSystem.switchCamera();
    }
});

//assets loader
loadAssets().then((assets) => {

    //Skybox
    scene.background = assets.skybox;

    //Ambient Light
    const ambientLight = new THREE.AmbientLight(
        new THREE.Color(255 / 255, 243 / 255, 231 / 255),
        0.7
    );
    scene.add(ambientLight);

    //Sun Pivot 
    const sunPivot = new THREE.Object3D();
    sunPivot.position.set(0, 0, 0);
    scene.add(sunPivot);

    //Sun mesh
    const sunGeo = new THREE.SphereGeometry(1);
    const sunMat = new THREE.MeshStandardMaterial({
        map: assets.sunMap,
        emissiveMap: assets.sunEmissiveMap,
        emissive: new THREE.Color(0xf5a180),
        emissiveIntensity: 1,
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunMesh.position.set(0, 0, -13);
    sunPivot.add(sunMesh);

    //Sunlight
    const sunlight = new THREE.PointLight(0xfff698, 2, 400, 1);
    sunlight.castShadow = true;
    sunlight.shadow.mapSize.set(1024, 1024);
    sunlight.position.set(0, 0, -13);
    sunPivot.add(sunlight);

    //Sea 
    const seaGeo = new THREE.PlaneGeometry(35, 35);
    const seaMat = new THREE.MeshLambertMaterial({
        color: 0x10518d,
        normalMap: assets.waterNormal,
    });
    const sea = new THREE.Mesh(seaGeo, seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(0, -1.6, 0);
    sea.receiveShadow = true;
    scene.add(sea);

    //Sand Island
    const island = assets.island;
    island.scale.set(8, 8, 8);
    island.position.set(0, -2, 0);
    island.rotation.x = THREE.MathUtils.degToRad(-3.8);
    enableShadows(island);
    scene.add(island);

    //Picnic Blanket
    const blanketGeo = new THREE.PlaneGeometry(5, 5);
    const blanketMat = new THREE.MeshLambertMaterial({
        color: 0xf1b8ae,
        map: assets.picnicMap,
    });
    const blanket = new THREE.Mesh(blanketGeo, blanketMat);
    blanket.rotation.x = -Math.PI / 2;
    blanket.position.set(0, -1.1, 3);
    blanket.receiveShadow = true;
    blanket.castShadow = true;
    scene.add(blanket);

    //Button (Case and Actuator)
    const buttonCaseGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 20);
    const buttonCaseMat = new THREE.MeshLambertMaterial({ color: 0x353535 });
    const buttonCase = new THREE.Mesh(buttonCaseGeo, buttonCaseMat);
    buttonCase.position.set(2, -1, 1);
    buttonCase.receiveShadow = true;
    buttonCase.castShadow = true;
    scene.add(buttonCase);

    const buttonActGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.25, 20);
    const buttonActMat = new THREE.MeshLambertMaterial({ color: 0xbb1e1e });
    const buttonActuator = new THREE.Mesh(buttonActGeo, buttonActMat);
    buttonActuator.position.set(2, -1, 1);
    buttonActuator.receiveShadow = true;
    buttonActuator.castShadow = true;
    scene.add(buttonActuator);

    //Breads
    const croissant = assets.breadOne;
    croissant.scale.set(8, 8, 8);
    croissant.position.set(8.5, -3, 5);
    enableShadows(croissant);
    croissant.visible = true;
    scene.add(croissant);

    const sourBread = assets.breadTwo;
    sourBread.scale.set(3, 3, 3);
    sourBread.position.set(0, -2, 3);
    enableShadows(sourBread);
    sourBread.visible = false;
    scene.add(sourBread);

    //Button click function
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const buttonMeshes = [buttonCase, buttonActuator];

    window.addEventListener('click', (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, cameraSystem.activeCamera);
        const intersects = raycaster.intersectObjects(buttonMeshes);
        if (intersects.length > 0) {
            croissant.visible = !croissant.visible;
            sourBread.visible = !sourBread.visible;
        }
    });

    //Wooden Sign
    const woodNormal = assets.woodNormal;

    //Board
    const boardGeo = new THREE.BoxGeometry(3.4, 2, 0.2);
    const boardMat = new THREE.MeshLambertMaterial({
        color: 0xa77a40,
        normalMap: woodNormal,
    });
    const board = new THREE.Mesh(boardGeo, boardMat);
    board.position.set(3, 1, -2);
    board.rotation.y = THREE.MathUtils.degToRad(-25);
    board.receiveShadow = true;
    board.castShadow = true;
    scene.add(board);

    //Stick
    const stickGeo = new THREE.CylinderGeometry(0.1, 0.1, 3, 20);
    const stickMat = new THREE.MeshLambertMaterial({
        color: 0xa77a40,
        normalMap: woodNormal,
    });
    const stick = new THREE.Mesh(stickGeo, stickMat);
    stick.position.set(3, 0, -2);
    stick.receiveShadow = true;
    stick.castShadow = true;
    scene.add(stick);

    //Text on the sign
    const textGeo = new TextGeometry("Ambatukam's Beach Picnic", {
        font: assets.font,
        size: 0.3,
        depth: 0.05,
    });
    textGeo.computeBoundingBox();
    textGeo.center(); 
    const textMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const textMesh = new THREE.Mesh(textGeo, textMat);

    textMesh.position.set(0, 0, 0.11);
    textMesh.castShadow = true;
    textMesh.receiveShadow = true;

    board.add(textMesh);

    //Dolphin Pivot
    const dolphinPivot = new THREE.Object3D();
    dolphinPivot.position.set(0, -2, -10);
    scene.add(dolphinPivot);

    const dolphin = assets.dolphin;
    dolphin.scale.set(20, 20, 20);
    dolphin.position.set(0, 3, 0);
    enableShadows(dolphin);
    dolphinPivot.add(dolphin);

    //Animation loop
    function animate() {
        requestAnimationFrame(animate);

        //Dolphin orbit
        dolphinPivot.rotation.x -= 0.015;

        //Sun self-rotation and orbit
        sunMesh.rotation.x += 0.01;
        sunPivot.rotation.x += 0.0008;

        //OrbitControls update
        if (cameraSystem.isThirdPerson) {
            cameraSystem.controls.update();
        }

        renderer.render(scene, cameraSystem.activeCamera);
    }

    animate();
});
