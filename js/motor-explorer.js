import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

export function createMotorExplorer(components, onResetRotation) {
    if (!Array.isArray(components) || components.length === 0) {
        throw new Error("Motor explorer requires at least one component.");
    }

    if (typeof onResetRotation !== "function") {
        throw new Error("Motor explorer requires a reset-rotation callback.");
    }

    const parts = components.map(function (component) {
        return {
            object: component.object,
            offset: component.offset,
            originalPosition: component.object.position.clone()
        };
    });

    let isExploded = false;
    let explosionProgress = 0;

    function setExploded(open) {
        isExploded = Boolean(open);
        return isExploded;
    }

    function toggle() {
        return setExploded(!isExploded);
    }

    function reset() {
        setExploded(false);
        onResetRotation();
    }

    function update(delta, containerWidth) {
        explosionProgress = THREE.MathUtils.damp(
            explosionProgress,
            isExploded ? 1 : 0,
            5,
            delta
        );

        const explosionScale = Math.min(1, Math.max(0.55, containerWidth / 520));

        parts.forEach(function (part) {
            part.object.position.copy(part.originalPosition)
                .addScaledVector(
                    part.offset,
                    explosionProgress * explosionScale
                );
        });
    }

    return {
        toggle: toggle,
        setExploded: setExploded,
        reset: reset,
        update: update,
        get isExploded() {
            return isExploded;
        }
    };
}