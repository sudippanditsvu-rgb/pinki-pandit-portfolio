/* ==================================================
   PINKI PANDIT PORTFOLIO
   INTERACTIVE 3D INDUCTION MOTOR & COMPONENT RAYCASTER
================================================== */

import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
import { createMotorExplorer } from "./motor-explorer.js";
import { createComponentInfo } from "./component-info.js";
import { createEngineeringUI } from "./engineering-ui.js";

const container = document.getElementById("engineeringCanvas");
const stage = document.getElementById("engineeringStage");
const componentPanel = document.getElementById("componentPanel");

if (container && stage) {
    initializeEngineeringLab();
}

function initializeEngineeringLab() {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        40,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );
    camera.position.set(0, 0.3, 8.2);

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
        });
    } catch (error) {
        container.innerHTML =
            "<p class='webgl-fallback'>WebGL 3D view unavailable in this browser.</p>";
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    /* LIGHTING */
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));

    const mainLight = new THREE.DirectionalLight(0xffffff, 3.2);
    mainLight.position.set(4, 5, 6);
    scene.add(mainLight);

    const purpleLight = new THREE.PointLight(0x9065ff, 38, 14);
    purpleLight.position.set(-3.2, 1.5, 3);
    scene.add(purpleLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 28, 12);
    cyanLight.position.set(3.2, -1.8, 2.5);
    scene.add(cyanLight);

    /* MATERIALS */
    const metalMaterial = new THREE.MeshStandardMaterial({
        color: 0x8992a5,
        metalness: 0.9,
        roughness: 0.25
    });

    const silverMaterial = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.95,
        roughness: 0.18
    });

    const glowAccentMaterial = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 2.2,
        metalness: 0.5,
        roughness: 0.2
    });

    const rotorMaterial = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.95,
        roughness: 0.22
    });

    const housingMaterial = new THREE.MeshStandardMaterial({
        color: 0x1e2436,
        metalness: 0.85,
        roughness: 0.32,
        transparent: true,
        opacity: 1
    });

    /* MOTOR ASSEMBLY */
    const motor = new THREE.Group();
    scene.add(motor);

    /* 1. MOTOR BODY */
    const motorBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.85, 2.3, 64),
        housingMaterial
    );
    motorBody.rotation.z = Math.PI / 2;
    motor.add(motorBody);

    /* 2. FRONT COVER */
    const coverGeometry = new THREE.CylinderGeometry(0.88, 0.88, 0.16, 64);
    const frontCover = new THREE.Mesh(coverGeometry, silverMaterial);
    frontCover.rotation.z = Math.PI / 2;
    frontCover.position.x = 1.2;
    motor.add(frontCover);

    /* 3. REAR COVER */
    const rearCover = new THREE.Mesh(coverGeometry, metalMaterial);
    rearCover.rotation.z = Math.PI / 2;
    rearCover.position.x = -1.2;
    motor.add(rearCover);

    /* 4. COOLING FINS GROUP */
    const coolingFinsGroup = new THREE.Group();
    motor.add(coolingFinsGroup);

    for (let i = 0; i < 11; i++) {
        const fin = new THREE.Mesh(
            new THREE.TorusGeometry(0.86, 0.032, 8, 64),
            metalMaterial
        );
        fin.rotation.y = Math.PI / 2;
        fin.position.x = -0.95 + i * 0.19;
        coolingFinsGroup.add(fin);
    }

    /* 5. INTERNAL ROTOR */
    const rotorGroup = new THREE.Group();
    motor.add(rotorGroup);

    const rotorCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.46, 1.35, 48),
        rotorMaterial
    );
    rotorCore.rotation.z = Math.PI / 2;
    rotorGroup.add(rotorCore);

    for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2;
        const bar = new THREE.Mesh(
            new THREE.BoxGeometry(1.15, 0.045, 0.045),
            silverMaterial
        );
        bar.position.y = Math.cos(angle) * 0.4;
        bar.position.z = Math.sin(angle) * 0.4;
        bar.rotation.x = -angle;
        rotorGroup.add(bar);
    }

    /* 6. SHAFT GROUP */
    const shaftGroup = new THREE.Group();
    motor.add(shaftGroup);

    const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 1.15, 48),
        silverMaterial
    );
    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = 1.72;
    shaftGroup.add(shaft);

    const shaftRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.15, 0.035, 12, 48),
        glowAccentMaterial
    );
    shaftRing.rotation.y = Math.PI / 2;
    shaftRing.position.x = 2.24;
    shaftGroup.add(shaftRing);

    /* ENERGY RINGS */
    const energyRings = new THREE.Group();
    motor.add(energyRings);

    for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(1.15 + i * 0.12, 0.011, 8, 100),
            glowAccentMaterial
        );
        ring.rotation.y = Math.PI / 2;
        energyRings.add(ring);
    }

    motor.scale.setScalar(1.05);
    motor.rotation.set(0.24, -0.35, -0.1);

    /* FLOATING PARTICLES */
    const particleCount = 130;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        particlePositions[i3] = (Math.random() - 0.5) * 7.5;
        particlePositions[i3 + 1] = (Math.random() - 0.5) * 4.5;
        particlePositions[i3 + 2] = (Math.random() - 0.5) * 3.5;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    const electricalParticles = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({
            color: 0x38bdf8,
            size: 0.036,
            transparent: true,
            opacity: 0.7,
            depthWrite: false
        })
    );
    scene.add(electricalParticles);

    /* WIRE UP MODULAR EXPLORER, RAYCASTER & UI */
    const interactiveComponents = [
        {
            id: "motorBody",
            object: motorBody,
            offset: new THREE.Vector3(0, 0, 0),
            anchor: new THREE.Vector3(0, 0.95, 0)
        },
        {
            id: "frontCover",
            object: frontCover,
            offset: new THREE.Vector3(0.95, 0, 0),
            anchor: new THREE.Vector3(0, 0.95, 0)
        },
        {
            id: "rearCover",
            object: rearCover,
            offset: new THREE.Vector3(-0.95, 0, 0),
            anchor: new THREE.Vector3(0, 0.95, 0)
        },
        {
            id: "coolingFins",
            object: coolingFinsGroup,
            offset: new THREE.Vector3(0, 0.48, 0),
            anchor: new THREE.Vector3(0, 1.05, 0)
        },
        {
            id: "shaftGroup",
            object: shaftGroup,
            offset: new THREE.Vector3(1.25, 0, 0),
            anchor: new THREE.Vector3(1.9, 0.35, 0)
        }
    ];

    let targetRotationY = -0.35;
    let targetRotationX = 0.24;

    const explorer = createMotorExplorer(interactiveComponents, function () {
        targetRotationY = -0.35;
        targetRotationX = 0.24;
    });

    let uiController;
    const componentInfo = createComponentInfo({
        container: container,
        camera: camera,
        components: interactiveComponents,
        onSelect: function (info) {
            if (uiController) uiController.showComponentInfo(info);
        }
    });

    uiController = createEngineeringUI({
        explorer: explorer,
        onLabelsVisibilityChange: function (visible) {
            componentInfo.setLabelsVisible(visible);
            if (componentPanel) componentPanel.hidden = !visible;
            stage.classList.toggle("is-exploded", visible);
        }
    });

    /* DRAG TO ORBIT & POINTER HOVER */
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;

    container.addEventListener("pointerdown", function (event) {
        isDragging = true;
        prevPointerX = event.clientX;
        prevPointerY = event.clientY;
    });

    window.addEventListener("pointerup", function () {
        isDragging = false;
    });

    container.addEventListener("pointermove", function (event) {
        if (isDragging) {
            const dx = event.clientX - prevPointerX;
            const dy = event.clientY - prevPointerY;
            targetRotationY += dx * 0.008;
            targetRotationX = Math.max(-0.8, Math.min(0.8, targetRotationX + dy * 0.006));
            prevPointerX = event.clientX;
            prevPointerY = event.clientY;
        }
    });

    /* RESIZE */
    function resizeScene() {
        const width = container.clientWidth;
        const height = container.clientHeight;
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    }

    if ("ResizeObserver" in window) {
        new ResizeObserver(resizeScene).observe(container);
    } else {
        window.addEventListener("resize", resizeScene);
    }

    /* ANIMATION LOOP */
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        explorer.update(delta, container.clientWidth);

        const targetOpacity = explorer.isExploded ? 0.24 : 1;
        housingMaterial.opacity = THREE.MathUtils.lerp(housingMaterial.opacity, targetOpacity, 0.1);
        housingMaterial.depthWrite = housingMaterial.opacity > 0.5;

        const targetRingScale = explorer.isExploded ? 1.18 : 1;
        const currentScale = THREE.MathUtils.damp(energyRings.scale.x, targetRingScale, 5, delta);
        energyRings.scale.setScalar(currentScale);
        energyRings.rotation.x = Math.PI / 2;
        energyRings.rotation.z = elapsed * 0.2;

        shaftGroup.rotation.x = elapsed * 2.2;
        rotorGroup.rotation.x = elapsed * 0.9;

        motor.rotation.y = THREE.MathUtils.damp(motor.rotation.y, targetRotationY, 5, delta);
        motor.rotation.x = THREE.MathUtils.damp(motor.rotation.x, targetRotationX, 5, delta);

        electricalParticles.rotation.y = elapsed * 0.04;
        componentInfo.update();

        renderer.render(scene, camera);
    }

    animate();
}