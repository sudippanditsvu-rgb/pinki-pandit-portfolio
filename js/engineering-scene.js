
/* =========================================
   PINKI PORTFOLIO
   DAY 3 - THREE.JS ENGINEERING SCENE
========================================= */

import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";


/* =========================================
   1. INITIALIZE SCENE
========================================= */

const container = document.getElementById("engineeringCanvas");
const explodedToggle = document.getElementById("explodedToggle");
const resetMotorView = document.getElementById("resetMotorView");

if (!container) {
    throw new Error("Engineering canvas container not found.");
}

if (!explodedToggle || !resetMotorView) {
    throw new Error("Engineering Lab view controls not found.");
}

const explodedToggleLabel = explodedToggle.querySelector(
    ".exploded-toggle-label"
);

if (!explodedToggleLabel) {
    throw new Error("Exploded-view button label not found.");
}


const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    40,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(0, 0, 8);


/* =========================================
   2. RENDERER
========================================= */

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

container.appendChild(renderer.domElement);


/* =========================================
   3. LIGHTING SYSTEM
========================================= */

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);

scene.add(ambientLight);


const mainLight = new THREE.DirectionalLight(
    0xffffff,
    3
);

mainLight.position.set(4, 5, 6);
scene.add(mainLight);


const purpleLight = new THREE.PointLight(
    0x9065ff,
    35,
    12
);

purpleLight.position.set(-3, 1, 3);
scene.add(purpleLight);


const blueLight = new THREE.PointLight(
    0x527dff,
    20,
    10
);

blueLight.position.set(3, -2, -3);
scene.add(blueLight);


/* =========================================
   4. MATERIALS
========================================= */

const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x8992a5,
    metalness: 0.9,
    roughness: 0.27
});

const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x242a3a,
    metalness: 0.85,
    roughness: 0.35
});

const silverMaterial = new THREE.MeshStandardMaterial({
    color: 0xdce1ee,
    metalness: 0.95,
    roughness: 0.2
});

const purpleMaterial = new THREE.MeshStandardMaterial({
    color: 0x9568ff,
    emissive: 0x6830ff,
    emissiveIntensity: 2.5,
    metalness: 0.5,
    roughness: 0.2
});


/* =========================================
   5. MOTOR ASSEMBLY
========================================= */

const motor = new THREE.Group();

scene.add(motor);


/* MAIN MOTOR BODY */

const bodyGeometry = new THREE.CylinderGeometry(
    0.85,
    0.85,
    2.3,
    64,
    1,
    false
);

const motorBody = new THREE.Mesh(
    bodyGeometry,
    darkMaterial
);

motorBody.rotation.z = Math.PI / 2;

motor.add(motorBody);


/* FRONT COVER */

const frontGeometry = new THREE.CylinderGeometry(
    0.88,
    0.88,
    0.16,
    64
);

const frontCover = new THREE.Mesh(
    frontGeometry,
    silverMaterial
);

frontCover.rotation.z = Math.PI / 2;
frontCover.position.x = 1.2;

motor.add(frontCover);


/* REAR COVER */

const rearCover = new THREE.Mesh(
    frontGeometry,
    metalMaterial
);

rearCover.rotation.z = Math.PI / 2;
rearCover.position.x = -1.2;

motor.add(rearCover);


/* =========================================
   6. MOTOR COOLING FINS
========================================= */

const coolingFins = new THREE.Group();

motor.add(coolingFins);

for (let i = 0; i < 11; i++) {

    const finGeometry = new THREE.TorusGeometry(
        0.86,
        0.035,
        8,
        64
    );

    const fin = new THREE.Mesh(
        finGeometry,
        metalMaterial
    );

    fin.rotation.y = Math.PI / 2;

    fin.position.x = -0.95 + i * 0.19;

    coolingFins.add(fin);

}


/* =========================================
   7. CENTRAL SHAFT
========================================= */

const shaftGroup = new THREE.Group();

motor.add(shaftGroup);


const shaftGeometry = new THREE.CylinderGeometry(
    0.14,
    0.14,
    1.05,
    48
);

const shaft = new THREE.Mesh(
    shaftGeometry,
    silverMaterial
);

shaft.rotation.z = Math.PI / 2;
shaft.position.x = 1.7;

shaftGroup.add(shaft);


/* SHAFT END RING */

const shaftRing = new THREE.Mesh(
    new THREE.TorusGeometry(
        0.14,
        0.035,
        12,
        48
    ),
    purpleMaterial
);

shaftRing.rotation.y = Math.PI / 2;
shaftRing.position.x = 2.18;

shaftGroup.add(shaftRing);


/* =========================================
   8. PURPLE ENERGY RINGS
========================================= */

const energyRings = new THREE.Group();

motor.add(energyRings);


for (let i = 0; i < 3; i++) {

    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(
            1.12 + i * 0.12,
            0.012,
            8,
            100
        ),
        purpleMaterial
    );

    ring.rotation.y = Math.PI / 2;

    energyRings.add(ring);

}

const motorComponents = [
    {
        object: motorBody,
        offset: new THREE.Vector3(0, 0, 0),
        anchor: new THREE.Vector3(0, 0.98, 0),
        label: "Motor housing"
    },
    {
        object: frontCover,
        offset: new THREE.Vector3(0.72, 0, 0),
        anchor: new THREE.Vector3(0, 1.02, 0),
        label: "Front cover"
    },
    {
        object: rearCover,
        offset: new THREE.Vector3(-0.72, 0, 0),
        anchor: new THREE.Vector3(0, 1.02, 0),
        label: "Rear cover"
    },
    {
        object: coolingFins,
        offset: new THREE.Vector3(0, 0.58, 0),
        anchor: new THREE.Vector3(0, 1.02, 0),
        label: "Cooling fins"
    },
    {
        object: shaftGroup,
        offset: new THREE.Vector3(0.72, 0, 0),
        anchor: new THREE.Vector3(1.45, 0.24, 0),
        label: "Shaft assembly"
    }
].map(function (component) {
    component.originalPosition = component.object.position.clone();
    component.worldAnchor = new THREE.Vector3();
    component.labelElement = document.createElement("span");
    component.labelElement.className = "component-label";
    component.labelElement.textContent = component.label;
    component.labelElement.setAttribute("aria-hidden", "true");
    container.appendChild(component.labelElement);
    return component;
});



/* =========================================
   9. MOTOR POSITION
========================================= */

motor.scale.setScalar(1.05);

motor.rotation.set(0.25, -0.35, -0.12);


/* =========================================
   13. FLOATING ELECTRICAL PARTICLES
========================================= */

const particleCount = 180;

const particlePositions = new Float32Array(
    particleCount * 3
);

for (let i = 0; i < particleCount; i++) {

    const i3 = i * 3;

    particlePositions[i3] = (Math.random() - 0.5) * 7;
    particlePositions[i3 + 1] = (Math.random() - 0.5) * 4;
    particlePositions[i3 + 2] = (Math.random() - 0.5) * 3;

}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(particlePositions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0xAE91FF,
    size: 0.035,
    transparent: true,
    opacity: 0.75,
    sizeAttenuation: true,
    depthWrite: false
});

const electricalParticles = new THREE.Points(
    particleGeometry,
    particleMaterial
);

scene.add(electricalParticles);


/* =========================================
   14. HOLOGRAPHIC CIRCUIT TRACES
========================================= */

const circuitGroup = new THREE.Group();

scene.add(circuitGroup);

const circuitMaterial = new THREE.LineBasicMaterial({
    color: 0x8865FF,
    transparent: true,
    opacity: 0.45,
    depthWrite: false
});

const circuitPoints = [
    [-3.4, 1.5, -1.5],
    [-2.5, 1.5, -1.5],
    [-2.5, 0.8, -1.5],
    [-1.8, 0.8, -1.5],

    [3.4, 1.4, -1.5],
    [2.5, 1.4, -1.5],
    [2.5, 0.7, -1.5],
    [1.8, 0.7, -1.5],

    [-3.3, -1.5, -1.5],
    [-2.5, -1.5, -1.5],
    [-2.5, -0.9, -1.5],
    [-1.8, -0.9, -1.5],

    [3.3, -1.5, -1.5],
    [2.5, -1.5, -1.5],
    [2.5, -0.9, -1.5],
    [1.8, -0.9, -1.5]
];

for (let i = 0; i < circuitPoints.length; i += 4) {

    const points = circuitPoints
        .slice(i, i + 4)
        .map(point => new THREE.Vector3(...point));

    const geometry = new THREE.BufferGeometry()
        .setFromPoints(points);

    const trace = new THREE.Line(
        geometry,
        circuitMaterial
    );

    circuitGroup.add(trace);

}


/* =========================================
   15. CIRCUIT CONNECTION NODES
========================================= */

const nodeGeometry = new THREE.SphereGeometry(
    0.045,
    12,
    12
);

const nodeMaterial = new THREE.MeshBasicMaterial({
    color: 0xBDA6FF
});

circuitPoints.forEach((point, index) => {

    if (index % 4 !== 3) return;

    const node = new THREE.Mesh(
        nodeGeometry,
        nodeMaterial
    );

    node.position.set(...point);

    circuitGroup.add(node);

});


/* =========================================
   16. HOLOGRAPHIC ENERGY FIELD
========================================= */

const energyField = new THREE.Mesh(

    new THREE.TorusGeometry(
        2.15,
        0.009,
        8,
        120
    ),

    new THREE.MeshBasicMaterial({
        color: 0x8055FF,
        transparent: true,
        opacity: 0.35
    })

);

energyField.rotation.x = Math.PI / 2.4;
energyField.position.z = -0.8;

scene.add(energyField);



/* =========================================
   10. MOUSE INTERACTION
========================================= */

let targetRotationY = motor.rotation.y;
let targetRotationX = motor.rotation.x;

container.addEventListener("pointermove", function (event) {

    const rect = container.getBoundingClientRect();

    const mouseX =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    const mouseY =
        ((event.clientY - rect.top) / rect.height) * 2 - 1;

    targetRotationY = -0.35 + mouseX * 0.45;
    targetRotationX = 0.25 + mouseY * 0.25;

});


container.addEventListener("pointerleave", function () {

    targetRotationY = -0.35;
    targetRotationX = 0.25;

});

let isExploded = false;
let explosionProgress = 0;

function setExplodedView(open) {
    isExploded = open;
    explodedToggle.setAttribute("aria-pressed", String(open));
    explodedToggle.setAttribute(
        "aria-label",
        open ? "Close exploded view" : "Explore motor components"
    );
    explodedToggleLabel.textContent = open
        ? "Close Exploded View"
        : "Explore Motor Components";
    resetMotorView.hidden = !open;

    motorComponents.forEach(function (component) {
        component.labelElement.classList.toggle("is-visible", open);
    });
}

explodedToggle.addEventListener("click", function () {
    setExplodedView(!isExploded);
});

resetMotorView.addEventListener("click", function () {
    targetRotationX = 0.25;
    targetRotationY = -0.35;
    setExplodedView(false);
});


/* =========================================
   11. RESPONSIVE RESIZE
========================================= */

const resizeObserver = new ResizeObserver(function () {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

});

resizeObserver.observe(container);


/* =========================================
   12. ANIMATION LOOP
========================================= */

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    explosionProgress = THREE.MathUtils.damp(
        explosionProgress,
        isExploded ? 1 : 0,
        5,
        delta
    );

    const explosionScale = Math.min(1, container.clientWidth / 500);

    motorComponents.forEach(function (component) {
        component.object.position.copy(component.originalPosition)
            .addScaledVector(
                component.offset,
                explosionProgress * explosionScale
            );
    });

    motor.updateMatrixWorld(true);

    motorComponents.forEach(function (component) {
        if (!isExploded) return;

        const labelPosition = component.object.localToWorld(
            component.worldAnchor.copy(component.anchor)
        );
        labelPosition.project(camera);

        const isOnScreen =
            labelPosition.z > -1 &&
            labelPosition.z < 1 &&
            Math.abs(labelPosition.x) < 0.98 &&
            Math.abs(labelPosition.y) < 0.98;

        component.labelElement.style.display = isOnScreen ? "" : "none";
        component.labelElement.style.transform =
            "translate(-50%, -50%) translate(" +
            ((labelPosition.x * 0.5 + 0.5) * container.clientWidth) +
            "px, " +
            ((-labelPosition.y * 0.5 + 0.5) * container.clientHeight) +
            "px)";
    });


    // FLOATING PARTICLE ANIMATION

    electricalParticles.rotation.y = elapsed * 0.035;
    electricalParticles.rotation.x =
        Math.sin(elapsed * 0.2) * 0.08;


    // CIRCUIT LIGHT PULSE

    circuitMaterial.opacity =
        0.30 + Math.sin(elapsed * 1.8) * 0.15;


    // ENERGY FIELD ROTATION

    energyField.rotation.z = elapsed * 0.12;

    energyField.material.opacity =
        0.25 + Math.sin(elapsed * 2) * 0.12;


    // Smooth motor interaction

    motor.rotation.y +=
        (targetRotationY - motor.rotation.y) * 0.04;

    motor.rotation.x +=
        (targetRotationX - motor.rotation.x) * 0.04;


    // Central shaft rotation

    shaftGroup.rotation.x = elapsed * 1.8;


    // Energy ring animation

    energyRings.rotation.x = elapsed * 0.15;

    energyRings.rotation.z = Math.sin(elapsed * 0.5) * 0.08;


    // Dynamic purple lighting

    purpleLight.intensity =
        30 + Math.sin(elapsed * 1.5) * 8;


    renderer.render(scene, camera);

}

animate();

console.log("Pinki Engineering 3D Scene Initialized");
