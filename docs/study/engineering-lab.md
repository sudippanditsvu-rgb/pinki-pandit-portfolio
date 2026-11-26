# Engineering Lab Architecture

The Engineering Lab keeps one Three.js scene and divides its interactions
among small ES modules. The scene entry point still owns scene construction,
lighting, geometry, resizing, and the single animation loop.

## Module Responsibilities

| Module | Responsibility |
|---|---|
| [`engineering-scene.js`](../../js/engineering-scene.js) | Builds the existing scene and motor, owns pointer rotation and resizing, and calls the modules from the existing animation loop. |
| [`motor-explorer.js`](../../js/engineering/motor-explorer.js) | Captures original component positions and updates the existing parts for exploded, closed, and reset states. |
| [`component-info.js`](../../js/engineering/component-info.js) | Defines model-only component information, creates projected labels, and selects existing meshes with a raycaster. |
| [`engineering-ui.js`](../../js/engineering/engineering-ui.js) | Connects the existing Explore/Reset buttons and shows or closes the component information panel. |

The files in `js/engineering/` are imported by `engineering-scene.js`. They
do not create a second renderer, scene, motor, or animation loop.

## How the Modules Communicate

The scene creates the component references from its existing meshes and
passes them to the explorer. The UI calls the explorer when a button is
pressed. Component selection returns descriptive data to the UI, which fills
the HTML panel using `textContent`.

```js
const motorExplorer = createMotorExplorer(
    motorComponents,
    function () {
        targetRotationX = 0.25;
        targetRotationY = -0.35;
    }
);

motorExplorer.update(delta, container.clientWidth);
```

The existing `animate()` function is still the only render loop. It passes
frame delta and container width to `motorExplorer`, then updates labels and
continues the existing shaft, energy-ring, particle, lighting, and motor
animations.

## Exploded View and Reset

`motor-explorer.js` stores each object's initial local position once. Its
`update()` method eases a progress value and calculates positions from that
baseline plus each component's configured offset. Repeated frames therefore
do not accumulate movement.

Reset closes the exploded view and invokes a callback to restore the motor's
pointer-rotation targets. It does not reset or recreate the camera or scene.

## Component Information and Selection

`component-info.js` contains descriptions of the parts represented in the
current model. A raycaster maps a click on an existing mesh (including a
child mesh inside a group) back to its component record. The selected
description appears in the panel in `index.html`.

The information is limited to the visual model and its Three.js geometry.
It does not claim electrical ratings, manufacturer details, or other
real-world motor specifications.

Labels are created once and projected from their component anchors through
the existing camera while the exploded view is open. The information panel
is HTML, layered over the stage, and becomes a bottom panel on narrow screens.

## Common Architecture Mistakes

- Creating another scene or `requestAnimationFrame` loop for a feature that
  can use the existing scene and loop.
- Registering both the old and new button handlers after moving behavior into
  a module.
- Letting the UI module mutate Three.js mesh positions directly instead of
  calling the explorer API.
- Treating model geometry descriptions as real motor specifications.

## What I Learned

I learned to pass existing scene objects into focused modules. This separates
view logic, component information, and DOM controls while preserving one
source of truth for the Three.js scene.
