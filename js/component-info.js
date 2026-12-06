import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

export const COMPONENT_INFO = Object.freeze({
    motorBody: Object.freeze({
        title: "Motor Housing (Stator)",
        description: "Outer cast enclosure supporting laminated stator cores and three-phase electromagnetic windings.",
        technical: "Geometry: Hollow Stator Frame • Transparent Cutaway Mode in Exploded View"
    }),
    frontCover: Object.freeze({
        title: "Front End Bell",
        description: "Precision-machined drive-end shield housing the primary shaft bearing assembly.",
        technical: "Alignment: Concentric Bearing Seat • Drive-End Protection"
    }),
    rearCover: Object.freeze({
        title: "Rear End Cover",
        description: "Non-drive end housing shielding the cooling fan shroud and rear bearing journal.",
        technical: "Thermal Path: Rear Airflow Intake & Structural Cap"
    }),
    coolingFins: Object.freeze({
        title: "Radial Cooling Fins",
        description: "High-surface-area perimeter ribs engineered to dissipate stator thermal losses during continuous duty.",
        technical: "Array: 11 Radial Heat-Dissipation Rings"
    }),
    shaftGroup: Object.freeze({
        title: "Drive Shaft Assembly",
        description: "High-tensile steel rotor shaft transmitting mechanical torque to industrial drivetrains.",
        technical: "Dynamic Output: Synchronized Rotational Telemetry"
    })
});

export function createComponentInfo(options) {
    const container = options.container;
    const camera = options.camera;
    const components = options.components;
    const onSelect = options.onSelect;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const componentByObject = new Map();

    const parts = components.map(function (component) {
        const details = COMPONENT_INFO[component.id];
        componentByObject.set(component.object, component);

        const labelElement = document.createElement("button");
        labelElement.type = "button";
        labelElement.className = "component-label";
        labelElement.textContent = details.title;
        labelElement.addEventListener("click", function (e) {
            e.stopPropagation();
            onSelect({
                id: component.id,
                title: details.title,
                description: details.description,
                technical: details.technical
            });
        });
        container.appendChild(labelElement);

        return {
            component: component,
            details: details,
            labelElement: labelElement,
            worldAnchor: new THREE.Vector3()
        };
    });

    const selectableObjects = Array.from(componentByObject.keys());
    let labelsVisible = false;

    function findComponent(object) {
        let current = object;
        while (current && !componentByObject.has(current)) {
            current = current.parent;
        }
        return current ? componentByObject.get(current) : null;
    }

    function handleSelection(event) {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
        camera.updateMatrixWorld();
        raycaster.setFromCamera(pointer, camera);

        const intersections = raycaster.intersectObjects(selectableObjects, true);

        for (let i = 0; i < intersections.length; i++) {
            const component = findComponent(intersections[i].object);
            if (!component) continue;

            onSelect({
                id: component.id,
                title: COMPONENT_INFO[component.id].title,
                description: COMPONENT_INFO[component.id].description,
                technical: COMPONENT_INFO[component.id].technical
            });
            return;
        }
    }

    function setLabelsVisible(visible) {
        labelsVisible = Boolean(visible);
        parts.forEach(function (part) {
            part.labelElement.classList.toggle("is-visible", labelsVisible);
        });
    }

    function update() {
        if (!labelsVisible) return;

        parts.forEach(function (part) {
            const labelPosition = part.component.object.localToWorld(
                part.worldAnchor.copy(part.component.anchor)
            );
            labelPosition.project(camera);

            const isOnScreen =
                labelPosition.z > -1 &&
                labelPosition.z < 1 &&
                Math.abs(labelPosition.x) < 0.96 &&
                Math.abs(labelPosition.y) < 0.96;

            part.labelElement.style.display = isOnScreen ? "" : "none";
            part.labelElement.style.transform =
                "translate(-50%, -50%) translate(" +
                ((labelPosition.x * 0.5 + 0.5) * container.clientWidth) +
                "px, " +
                ((-labelPosition.y * 0.5 + 0.5) * container.clientHeight) +
                "px)";
        });
    }

    container.addEventListener("click", handleSelection);

    return {
        setLabelsVisible: setLabelsVisible,
        update: update,
        dispose: function () {
            container.removeEventListener("click", handleSelection);
            parts.forEach(function (part) {
                part.labelElement.remove();
            });
        }
    };
}