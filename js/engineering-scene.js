
/* ==================================================
   PINKI PANDIT PORTFOLIO
   DAY 5 - INTERACTIVE ENGINEERING EXPLORER

   Features:
   1. Procedural 3D electric motor
   2. Internal rotor visualization
   3. Animated central shaft
   4. Cooling fins
   5. Exploded view
   6. Floating particles
   7. Holographic circuit lines
   8. Pointer interaction
   9. Responsive rendering
================================================== */


/* ==================================================
   1. IMPORT THREE.JS
================================================== */

import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";


/* ==================================================
   2. DOM ELEMENTS
================================================== */

const container = document.getElementById(
    "engineeringCanvas"
);

const stage = document.querySelector(
    ".engineering-stage"
);

const exploreButton = document.getElementById(
    "explodedToggle"
);

const buttonText = document.getElementById(
    "explodedButtonText"
);

const resetButton = document.getElementById(
    "resetMotorView"
);

const componentPanel = document.getElementById(
    "componentPanel"
);

if (!container || !stage) {
    console.warn("Engineering Lab container not found.");
} else {

    initializeEngineeringLab();

}


/* ==================================================
   3. MAIN INITIALIZATION
================================================== */

function initializeEngineeringLab() {

    /* ---------------------------------------------
       SCENE
    --------------------------------------------- */

    const scene = new THREE.Scene();


    /* ---------------------------------------------
       CAMERA
    --------------------------------------------- */

    const camera = new THREE.PerspectiveCamera(
        40,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.set(0, 0, 8);


    /* ---------------------------------------------
       RENDERER
    --------------------------------------------- */

    let renderer;

    try {

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
        });

    } catch (error) {

        console.error("WebGL initialization failed:", error);

        container.innerHTML =
            "<p class='webgl-fallback'>Your browser could not initialize the 3D experience.</p>";

        return;

    }

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.5)
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 1.2;

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    container.appendChild(renderer.domElement);


    /* ==================================================
       4. LIGHTING
    ================================================== */

    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        1.3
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


    /* ==================================================
       5. MATERIALS
    ================================================== */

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


    const rotorMaterial = new THREE.MeshStandardMaterial({
        color: 0x67738a,
        metalness: 0.95,
        roughness: 0.24
    });


    /* ==================================================
       6. MOTOR ASSEMBLY
    ================================================== */

    const motor = new THREE.Group();

    scene.add(motor);


    /*
       Store each moving object's original
       and exploded positions.
    */

    const explodedParts = [];


    function registerExplodedPart(object, offset) {

        explodedParts.push({

            object: object,

            originalPosition: object.position.clone(),

            explodedPosition: object.position.clone().add(offset)

        });

    }


    /* ==================================================
       7. MAIN MOTOR HOUSING
    ================================================== */

    const housingMaterial = new THREE.MeshStandardMaterial({

        color: 0x242a3a,

        metalness: 0.85,

        roughness: 0.35,

        transparent: true,

        opacity: 1

    });


    const bodyGeometry = new THREE.CylinderGeometry(
        0.85,
        0.85,
        2.3,
        64
    );


    const motorBody = new THREE.Mesh(
        bodyGeometry,
        housingMaterial
    );

    motorBody.rotation.z = Math.PI / 2;

    motor.add(motorBody);


    /* ==================================================
       8. FRONT COVER
    ================================================== */

    const coverGeometry = new THREE.CylinderGeometry(
        0.88,
        0.88,
        0.16,
        64
    );


    const frontCover = new THREE.Mesh(
        coverGeometry,
        silverMaterial
    );

    frontCover.rotation.z = Math.PI / 2;

    frontCover.position.x = 1.2;

    motor.add(frontCover);

    registerExplodedPart(
        frontCover,
        new THREE.Vector3(0.9, 0, 0)
    );


    /* ==================================================
       9. REAR COVER
    ================================================== */

    const rearCover = new THREE.Mesh(
        coverGeometry,
        metalMaterial
    );

    rearCover.rotation.z = Math.PI / 2;

    rearCover.position.x = -1.2;

    motor.add(rearCover);

    registerExplodedPart(
        rearCover,
        new THREE.Vector3(-0.9, 0, 0)
    );


    /* ==================================================
       10. COOLING FINS
    ================================================== */

    const coolingFins = [];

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

        motor.add(fin);

        coolingFins.push(fin);

        const direction =
            fin.position.x >= 0 ? 1 : -1;

        registerExplodedPart(
            fin,
            new THREE.Vector3(direction * 0.3, 0, 0)
        );

    }


    /* ==================================================
       11. INTERNAL ROTOR
    ================================================== */

    const rotorGroup = new THREE.Group();

    motor.add(rotorGroup);


    const rotorGeometry = new THREE.CylinderGeometry(
        0.46,
        0.46,
        1.35,
        48
    );

    const rotorCore = new THREE.Mesh(
        rotorGeometry,
        rotorMaterial
    );

    rotorCore.rotation.z = Math.PI / 2;

    rotorGroup.add(rotorCore);


    /* Rotor bars */

    for (let i = 0; i < 10; i++) {

        const angle = (i / 10) * Math.PI * 2;

        const bar = new THREE.Mesh(

            new THREE.BoxGeometry(
                1.15,
                0.045,
                0.045
            ),

            silverMaterial

        );

        bar.position.y = Math.cos(angle) * 0.40;

        bar.position.z = Math.sin(angle) * 0.40;

        bar.rotation.x = -angle;

        rotorGroup.add(bar);

    }


    /* ==================================================
       12. CENTRAL SHAFT
    ================================================== */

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


    registerExplodedPart(
        shaftGroup,
        new THREE.Vector3(1.0, 0, 0)
    );


    /* ==================================================
       13. ENERGY RINGS
    ================================================== */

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


    /* ==================================================
       14. MOTOR INITIAL POSITION
    ================================================== */

    motor.scale.setScalar(1.05);

    motor.rotation.set(
        0.25,
        -0.35,
        -0.12
    );


    /* ==================================================
       15. FLOATING ELECTRICAL PARTICLES
    ================================================== */

    const particleCount = 120;

    const particlePositions = new Float32Array(
        particleCount * 3
    );


    for (let i = 0; i < particleCount; i++) {

        const i3 = i * 3;

        particlePositions[i3] =
            (Math.random() - 0.5) * 7;

        particlePositions[i3 + 1] =
            (Math.random() - 0.5) * 4;

        particlePositions[i3 + 2] =
            (Math.random() - 0.5) * 3;

    }


    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(
            particlePositions,
            3
        )

    );


    const particleMaterial = new THREE.PointsMaterial({

        color: 0xae91ff,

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


    /* ==================================================
       16. HOLOGRAPHIC CIRCUIT LINES
    ================================================== */

    const circuitGroup = new THREE.Group();

    scene.add(circuitGroup);


    const circuitMaterial = new THREE.LineBasicMaterial({

        color: 0x8865ff,

        transparent: true,

        opacity: 0.45

    });


    const circuitPaths = [

        [
            [-3.4, 1.5, -1.5],
            [-2.5, 1.5, -1.5],
            [-2.5, 0.8, -1.5],
            [-1.8, 0.8, -1.5]
        ],

        [
            [3.4, 1.4, -1.5],
            [2.5, 1.4, -1.5],
            [2.5, 0.7, -1.5],
            [1.8, 0.7, -1.5]
        ],

        [
            [-3.3, -1.5, -1.5],
            [-2.5, -1.5, -1.5],
            [-2.5, -0.9, -1.5],
            [-1.8, -0.9, -1.5]
        ],

        [
            [3.3, -1.5, -1.5],
            [2.5, -1.5, -1.5],
            [2.5, -0.9, -1.5],
            [1.8, -0.9, -1.5]
        ]

    ];


    const circuitNodes = [];


    circuitPaths.forEach(path => {

        const points = path.map(

            point => new THREE.Vector3(...point)

        );


        const geometry = new THREE.BufferGeometry()
            .setFromPoints(points);


        const line = new THREE.Line(
            geometry,
            circuitMaterial
        );

        circuitGroup.add(line);


        const endPoint = points[points.length - 1];

        const node = new THREE.Mesh(

            new THREE.SphereGeometry(
                0.045,
                12,
                12
            ),

            new THREE.MeshBasicMaterial({
                color: 0xbda6ff
            })

        );

        node.position.copy(endPoint);

        circuitGroup.add(node);

        circuitNodes.push(node);

    });


    /* ==================================================
       17. ENERGY FIELD
    ================================================== */

    const energyField = new THREE.Mesh(

        new THREE.TorusGeometry(
            2.15,
            0.009,
            8,
            120
        ),

        new THREE.MeshBasicMaterial({

            color: 0x8055ff,

            transparent: true,

            opacity: 0.35

        })

    );

    energyField.rotation.x = Math.PI / 2.4;

    energyField.position.z = -0.8;

    scene.add(energyField);


    /* ==================================================
       18. EXPLODED VIEW CONTROLLER
    ================================================== */

    let exploded = false;

    let explosionProgress = 0;

    let targetRingScale = 1;


    function setExplodedView(state) {

        exploded = state;

        if (exploreButton) {

            exploreButton.setAttribute(
                "aria-pressed",
                String(exploded)
            );

        }


        if (buttonText) {

            buttonText.textContent = exploded

                ? "Reset Motor Assembly"

                : "Explore Motor Components";

        }


        if (componentPanel) {

            componentPanel.hidden = !exploded;

        }

        if (resetButton) {

            resetButton.hidden = !exploded;

        }

        stage.classList.toggle(
            "is-exploded",
            exploded
        );

        targetRingScale = exploded ? 1.18 : 1;

    }


    if (exploreButton) {

        exploreButton.addEventListener(
            "click",
            function () {

                setExplodedView(!exploded);

            }
        );

    }

    if (resetButton) {

        resetButton.addEventListener(
            "click",
            function () {

                setExplodedView(false);

                targetRotationY = -0.35;

                targetRotationX = 0.25;

                motor.rotation.set(
                    0.25,
                    targetRotationY,
                    -0.12
                );

            }
        );

    }


    /* ==================================================
       19. POINTER INTERACTION
    ================================================== */

    let targetRotationY = -0.35;

    let targetRotationX = 0.25;


    const supportsFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;


    if (supportsFinePointer) {

        container.addEventListener(
            "pointermove",
            function (event) {

                const rect =
                    container.getBoundingClientRect();


                const mouseX =
                    ((event.clientX - rect.left) / rect.width) * 2 - 1;

                const mouseY =
                    ((event.clientY - rect.top) / rect.height) * 2 - 1;


                targetRotationY = -0.35 + mouseX * 0.45;

                targetRotationX = 0.25 + mouseY * 0.25;

            }
        );


        container.addEventListener(
            "pointerleave",
            function () {

                targetRotationY = -0.35;

                targetRotationX = 0.25;

            }
        );

    }


    /* ==================================================
       20. RESPONSIVE RESIZE
    ================================================== */

    function resizeScene() {

        const width = container.clientWidth;

        const height = container.clientHeight;

        if (!width || !height) return;


        camera.aspect = width / height;

        camera.updateProjectionMatrix();


        renderer.setSize(
            width,
            height
        );


        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio || 1, 1.5)
        );

    }


    let resizeObserver = null;

    if ("ResizeObserver" in window) {

        resizeObserver = new ResizeObserver(
            resizeScene
        );

        resizeObserver.observe(container);

    } else {

        window.addEventListener(
            "resize",
            resizeScene
        );

    }


    /* ==================================================
       21. MAIN ANIMATION LOOP
    ================================================== */

    const clock = new THREE.Clock();

    let animationFrame;


    function animate() {

        animationFrame = requestAnimationFrame(animate);


        const delta = Math.min(
            clock.getDelta(),
            0.05
        );

        const elapsed = clock.elapsedTime;


        /* ---------------------------------------------
           EXPLOSION INTERPOLATION
        --------------------------------------------- */

        const desiredProgress = exploded ? 1 : 0;

        explosionProgress = THREE.MathUtils.damp(

            explosionProgress,

            desiredProgress,

            6,

            delta

        );


        explodedParts.forEach(part => {

            part.object.position.lerpVectors(

                part.originalPosition,

                part.explodedPosition,

                explosionProgress

            );

        });


        /* ---------------------------------------------
           HOUSING TRANSPARENCY
        --------------------------------------------- */

        housingMaterial.opacity = THREE.MathUtils.lerp(

            1,

            0.22,

            explosionProgress

        );

        housingMaterial.depthWrite =
            explosionProgress < 0.1;


        /* ---------------------------------------------
           ENERGY RINGS
        --------------------------------------------- */

        const currentRingScale = THREE.MathUtils.damp(

            energyRings.scale.x,

            targetRingScale,

            5,

            delta

        );

        energyRings.scale.setScalar(currentRingScale);

        energyRings.position.z = THREE.MathUtils.damp(

            energyRings.position.z,

            exploded ? 0.25 : 0,

            5,

            delta

        );

        energyRings.rotation.x = Math.PI / 2;

        energyRings.rotation.z = elapsed * 0.15;


        /* ---------------------------------------------
           ROTATING SHAFT AND ROTOR
        --------------------------------------------- */

        shaftGroup.rotation.x = elapsed * 1.8;

        rotorGroup.rotation.x = elapsed * 0.7;


        /* ---------------------------------------------
           MOTOR POINTER ROTATION
        --------------------------------------------- */

        motor.rotation.y = THREE.MathUtils.damp(

            motor.rotation.y,

            targetRotationY,

            4,

            delta

        );


        motor.rotation.x = THREE.MathUtils.damp(

            motor.rotation.x,

            targetRotationX,

            4,

            delta

        );


        /* ---------------------------------------------
           PARTICLES
        --------------------------------------------- */

        electricalParticles.rotation.y =
            elapsed * 0.035;

        electricalParticles.rotation.x =
            Math.sin(elapsed * 0.2) * 0.08;


        /* ---------------------------------------------
           CIRCUIT LIGHT PULSE
        --------------------------------------------- */

        circuitMaterial.opacity =

            0.30 + Math.sin(elapsed * 1.8) * 0.15;


        /* ---------------------------------------------
           ENERGY FIELD
        --------------------------------------------- */

        energyField.rotation.z =
            elapsed * 0.12;

        energyField.material.opacity =

            0.25 + Math.sin(elapsed * 2) * 0.12;


        purpleLight.intensity =

            30 + Math.sin(elapsed * 1.5) * 8;


        /* ---------------------------------------------
           RENDER
        --------------------------------------------- */

        renderer.render(
            scene,
            camera
        );

    }


    animate();


    /* ==================================================
       22. CLEANUP
    ================================================== */

    window.addEventListener(
        "pagehide",
        function () {

            cancelAnimationFrame(animationFrame);

            if (resizeObserver) {

                resizeObserver.disconnect();

            } else {

                window.removeEventListener(
                    "resize",
                    resizeScene
                );

            }

            renderer.dispose();

            particleGeometry.dispose();

            particleMaterial.dispose();

        },
        { once: true }
    );


    console.log(
        "Pinki Engineering Explorer initialized successfully."
    );

}
