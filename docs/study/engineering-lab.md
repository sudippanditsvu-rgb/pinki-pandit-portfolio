# Engineering Lab: Exploded View

This guide explains the interactive motor assembly in
[`js/engineering-scene.js`](../../js/engineering-scene.js). The scene reuses
the meshes already created for the motor; it does not create another scene or
duplicate the motor for the exploded view.

## 6. Exploded-View Animation

### What it means

An exploded view moves parts of an assembly away from their normal positions
so their relationship is easier to inspect. In this project the parts are
existing Three.js objects, not separate copies.

### Why we use it

The motor is made from multiple shapes. Temporarily separating the covers,
cooling fins, and shaft assembly helps visitors identify those parts while
keeping the normal assembled view available.

### How this project uses it

Each component records its initial position and a local offset. The button
changes the open/closed state; the animation loop eases `explosionProgress`
toward that state using frame delta. The component position is recalculated
from its original position every frame, so the offset does not accumulate.

The offset is scaled down for a narrow canvas. When the view is open, labels
are positioned by transforming each component's local anchor into world
space and then projecting it through the camera. Labels outside the view are
hidden.

### Project code

```js
{
    object: frontCover,
    offset: new THREE.Vector3(0.72, 0, 0),
    anchor: new THREE.Vector3(0, 1.02, 0),
    label: "Front cover"
}
```

```js
explosionProgress = THREE.MathUtils.damp(
    explosionProgress,
    isExploded ? 1 : 0,
    5,
    delta
);

component.object.position.copy(component.originalPosition)
    .addScaledVector(
        component.offset,
        explosionProgress * explosionScale
    );
```

### Common mistakes

- Adding the offset to the current position every frame. That makes the part
  drift farther away instead of moving between two stable positions.
- Capturing the “original” position after animation has already moved a part.
- Treating a child's local offset as a world-space direction after its parent
  has been rotated.
- Creating replacement meshes for the exploded view, which can duplicate
  visible parts and use extra GPU resources.

### What I learned

I learned to store a stable starting position and animate a progress value
between the assembled and separated states. This makes opening and closing
smooth and reversible.

## Controls and Labels

The Explore button toggles the exploded state and updates its accessible
pressed state and label. Reset View closes the assembly and returns the
pointer-rotation targets to their default values. It does not create a new
camera or scene.

Component labels are ordinary `span` elements attached to the existing canvas
container. They are created once, then repositioned during rendering while
the exploded view is open.

### Project code

```js
explodedToggle.addEventListener("click", function () {
    setExplodedView(!isExploded);
});

resetMotorView.addEventListener("click", function () {
    targetRotationX = 0.25;
    targetRotationY = -0.35;
    setExplodedView(false);
});
```

### Common mistakes

- Forgetting to keep the button's visible text and `aria-pressed` state in
  sync with the actual view.
- Updating labels in screen coordinates without projecting their 3D anchor
  through the active camera.
- Showing labels for parts that are outside the visible camera bounds.

### What I learned

I learned that a useful 3D control includes both the visual animation and
clear interface feedback, including labels and accessible button state.
