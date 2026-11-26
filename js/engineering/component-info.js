import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

export const COMPONENT_INFO = Object.freeze({
    motorBody: Object.freeze({
        title: "Motor housing",
        description: "The central body of the portfolio's motor visualization.",
        technical: "Model geometry: CylinderGeometry. No real-world motor rating is specified."
    }),
    frontCover: Object.freeze({
        title: "Front cover",
        description: "The front-side cover represented in the motor visualization.",
        technical: "Model geometry: CylinderGeometry. No manufacturer specification is represented."
    }),
    rearCover: Object.freeze({
        title: "Rear cover",
        description: "The rear-side cover represented in the motor visualization.",
        technical: "Model geometry: CylinderGeometry. No manufacturer specification is represented."
    }),
    coolingFins: Object.freeze({
        title: "Cooling fins",
        description: "A grouped set of ring-shaped details around the motor body.",
        technical: "Model geometry: eleven TorusGeometry meshes in one Three.js Group."
    }),
    shaftGroup: Object.freeze({
        title: "Shaft assembly",
        description: "The central shaft and its end ring in the motor visualization.",
        technical: "Model geometry: CylinderGeometry shaft and TorusGeometry end ring."
    })
});

export function createComponentInfo(options) {
    const container = options.container;
    const camera = options.camera;
    const components = options.components;
    const onSelect = options.onSelect;

    if (!container || !camera || !Array.isArray(components) || !onSelect) {
        throw new Error("Component information requires a container, camera, components, and selection handler.");
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const componentByObject = new Map();

    const parts = components.map(function (component) {
        const details = COMPONENT_INFO[component.id];

        if (!details) {
            throw new Error("No component information found for " + component.id + ".");
        }

        componentByObject.set(component.object, component);

        const labelElement = document.createElement("span");
        labelElement.className = "component-label";
        labelElement.textContent = details.title;
        labelElement.setAttribute("aria-hidden", "true");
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
        components.forEach(function (component) {
            component.object.updateWorldMatrix(true, true);
        });
        raycaster.setFromCamera(pointer, camera);

        const intersections = raycaster.intersectObjects(
            selectableObjects,
            true
        );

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

        onSelect(null);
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
                Math.abs(labelPosition.x) < 0.98 &&
                Math.abs(labelPosition.y) < 0.98;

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
