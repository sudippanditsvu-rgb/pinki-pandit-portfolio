# Day 05 - Modular Engineering Lab Architecture

## Today's Objective

Organize the Engineering Lab into reusable JavaScript modules while keeping
the existing Three.js motor scene, animations, pointer interaction, and
responsive behavior.

## Topics to Learn

### 1. JavaScript Modular Architecture

**What it means:** Split a program into files with clear responsibilities.

**Why we use it:** Smaller modules are easier to understand, test, and change
without mixing rendering, user-interface, and component-information logic.

**How it works here:** The scene entry point creates the scene and passes its
existing motor component references to the explorer and information modules.

**Project code:**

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

**Common mistakes:** Creating duplicate scenes, adding a second animation
loop, or letting unrelated modules own the same event handler.

**What I learned:** A module boundary should follow a responsibility, not
simply split a file at an arbitrary line.

### 2. ES Modules

**What it means:** ES modules use `import` and `export` to connect JavaScript
files.

**Why we use it:** Modules make dependencies explicit and keep each feature's
public API small.

**How it works here:** `index.html` already loads the scene entry point with
`type="module"`. The new modules are imported using relative paths, so the
project does not need a bundler or another package.

**Project code:**

```js
import { createMotorExplorer } from "./engineering/motor-explorer.js";
import { createComponentInfo } from "./engineering/component-info.js";
```

**Common mistakes:** Omitting the `.js` extension from browser module paths,
using a path relative to the wrong file, or loading the page in a way that
blocks module requests.

**What I learned:** Native browser modules are sufficient for this static
site because its existing Three.js entry point is already a module.

### 3. Import and Export

**What it means:** An export makes a function or value available to other
modules; an import brings that named export into the current module.

**Why we use it:** Each module can expose only the operations other parts of
the application need.

**How it works here:** The explorer exports a factory function, and the
scene imports and calls it with existing component objects.

**Project code:**

```js
export function createMotorExplorer(components, onResetRotation) {
    // Explorer state and methods are created here.
}
```

```js
import { createMotorExplorer } from "./engineering/motor-explorer.js";
```

**Common mistakes:** Importing a name that is not exported, changing a named
export without updating its imports, or exporting internal state unnecessarily.

**What I learned:** A small named API makes it clear how the scene and its
feature modules communicate.

### 4. Separation of Concerns

**What it means:** Keep different kinds of work in the module responsible for
that work.

**Why we use it:** A UI change should not require rebuilding the motor, and
changing component descriptions should not alter the render loop.

**How it works here:** `motor-explorer.js` handles component positions;
`component-info.js` handles model descriptions, labels, and selection;
`engineering-ui.js` handles buttons and the information panel. The scene
continues to create and render the motor.

**Project code:**

```js
const engineeringUI = createEngineeringUI({
    explorer: motorExplorer,
    onLabelsVisibilityChange: function (visible) {
        componentInfo.setLabelsVisible(visible);
    }
});
```

**Common mistakes:** Putting DOM lookups in the scene-animation code or
allowing both the scene and UI module to respond to the same button click.

**What I learned:** Passing a small API between modules keeps ownership clear
and avoids duplicate behavior.

### 5. Three.js `Object3D`

**What it means:** `Object3D` is the base transformable object in Three.js.
Meshes and groups can be positioned in a parent-child hierarchy.

**Why we use it:** Groups let related meshes move together while keeping
their local positions.

**How it works here:** The cooling fins and shaft parts are already grouped.
The explorer receives those existing groups and meshes; it records their
original positions and changes only their positions.

**Project code:**

```js
const coolingFins = new THREE.Group();
motor.add(coolingFins);
coolingFins.add(fin);
```

**Common mistakes:** Confusing local and world coordinates, or adding offsets
to the current position every frame and causing the part to drift.

**What I learned:** Keeping the parent hierarchy and original local positions
intact allows the same scene objects to serve both assembled and exploded
views.

### 6. Event Listeners

**What it means:** An event listener runs a handler when a user action occurs.

**Why we use it:** It connects existing buttons and canvas input to the
feature modules without putting DOM event logic in the animation loop.

**How it works here:** `engineering-ui.js` owns the Explore and Reset button
listeners. `component-info.js` listens for canvas clicks to select a motor
component. The scene's existing pointer-move and pointer-leave listeners
continue to control motor rotation.

**Project code:**

```js
toggleButton.addEventListener("click", handleToggle);
resetButton.addEventListener("click", handleReset);
container.addEventListener("click", handleSelection);
```

**Common mistakes:** Registering listeners inside `animate()`, forgetting
which module owns a listener, or leaving both the old handler and a new
handler connected after refactoring.

**What I learned:** Moving an event handler means removing it from its old
location, not registering a second copy.

### 7. Component Interaction

**What it means:** Raycasting converts a pointer position into a query against
the scene's existing 3D objects.

**Why we use it:** It lets a visitor select a visible motor part and show
information about that part without adding duplicate meshes.

**How it works here:** The click coordinates are normalized relative to the
canvas container. A `THREE.Raycaster` intersects the selectable component
objects, including child meshes in groups. The selected ID looks up generic
model descriptions and geometry details.

**Project code:**

```js
raycaster.setFromCamera(pointer, camera);
const intersections = raycaster.intersectObjects(
    selectableObjects,
    true
);
```

**Common mistakes:** Calculating pointer coordinates relative to the window
instead of the canvas, failing to raycast recursively into groups, or claiming
real-world specifications that the model does not contain.

**What I learned:** The scene already contains the selectable objects; the
raycaster identifies them, while the UI presents their model-only information.

### 8. Resetting Animated Objects

**What it means:** Reset returns animated state to a known starting state.

**Why we use it:** A predictable reset lets visitors close the exploded view
and return the motor to its normal interaction state.

**How it works here:** The explorer stores each component's original position.
Reset closes the view and restores the pointer-rotation targets; the existing
animation loop eases positions back to their baseline.

**Project code:**

```js
function reset() {
    setExploded(false);
    onResetRotation();
}
```

**Common mistakes:** Storing the starting position after movement has begun,
setting positions from their current animated values, or forgetting to update
the button and panel state along with the 3D state.

**What I learned:** Reset should restore state through the same animation
path, rather than abruptly replacing the scene.

## Practical Learning

- The motor explorer updates existing objects using saved original positions.
- The UI communicates with Three.js through the explorer API.
- Component selection uses the existing meshes and displays model-only
  information in an HTML panel.
- Reset closes the exploded view and returns the rotation targets to their
  default values.

## Problems Encountered

No blocking problems occurred. The existing page already supported native ES
modules, so the implementation needed no bundler or added dependency. The
model contains no real-world electrical ratings or manufacturer details, so
the information panel describes only its visible Three.js representation.

## What I Learned

Browser checks confirmed that one canvas remains in use, component selection
opens the information panel, all five labels appear in the exploded view,
Reset returns the controls to the assembled state, and the mobile panel fits
inside the stage. No browser runtime errors occurred.

## GitHub Update

Commit message: `Day 5 - Modular Engineering Lab Architecture`

Push status: Pending
