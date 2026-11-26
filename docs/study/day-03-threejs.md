# Day 03 - Three.js Engineering Lab

The project creates one interactive motor scene in
[`js/engineering-scene.js`](../../js/engineering-scene.js). The examples below
are shortened excerpts from that file; they show the current implementation,
not a second scene.

## 1. Three.js Scene Architecture

### What it means

A Three.js scene is a hierarchy of objects to render. The scene is the root
container; groups, meshes, lights, and effects are added to it or to other
objects beneath it.

### Why we use it

The hierarchy keeps the motor assembly organized separately from scene-wide
effects. It also lets a parent group move or rotate its children together.

### How this project uses it

The motor is a `Group` in the scene. The particles, circuit traces, and energy
field are also attached to the scene, so they are not children of the motor.

### Project code

```js
const scene = new THREE.Scene();

const motor = new THREE.Group();
scene.add(motor);
```

### Common mistakes

- Creating a second renderer or scene when a new interaction only needs to
  move existing objects.
- Adding an object to the wrong parent, then wondering why it does not follow
  the expected rotation.
- Referring to an object before it has been created.

### What I learned

I learned to think of the scene as a tree: each object's parent determines
which transforms it inherits.

## 2. Scene, Camera, and Renderer

### What it means

The scene holds the objects, the camera defines the view, and the renderer
draws that view into a canvas.

### Why we use it

All three are needed to turn 3D object data into pixels that a browser can
display. The camera controls perspective; the renderer handles WebGL drawing.

### How this project uses it

The project uses a perspective camera at `(0, 0, 8)`, with a 40-degree field
of view. A transparent, antialiased WebGL canvas is appended to the existing
`engineeringCanvas` element.

### Project code

```js
const camera = new THREE.PerspectiveCamera(
    40,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);
camera.position.set(0, 0, 8);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});
renderer.setSize(container.clientWidth, container.clientHeight);
container.appendChild(renderer.domElement);
```

### Common mistakes

- Using a zero width or height when calculating the camera aspect ratio.
- Forgetting `camera.updateProjectionMatrix()` after changing the aspect ratio.
- Creating a renderer but never appending its canvas to the page.
- Forgetting that the renderer uses WebGL and that its Three.js module is
  imported from a CDN.

### What I learned

I learned that the camera and renderer have different jobs: the camera defines
what is visible, while the renderer draws it.

## 3. Meshes, Geometry, and Materials

### What it means

Geometry defines an object's shape, a material defines its surface, and a
mesh combines the two into a renderable object.

### Why we use it

Separating shape from appearance makes it easier to reuse materials and build
larger objects from smaller parts.

### How this project uses it

The motor body is a cylinder mesh. Covers, fins, shaft parts, and rings use
other cylinder and torus geometries. Materials provide metallic, dark, silver,
and purple-emissive finishes; some materials are shared by multiple meshes.

### Project code

```js
const bodyGeometry = new THREE.CylinderGeometry(
    0.85, 0.85, 2.3, 64, 1, false
);

const motorBody = new THREE.Mesh(bodyGeometry, darkMaterial);
motorBody.rotation.z = Math.PI / 2;
motor.add(motorBody);
```

### Common mistakes

- Confusing geometry dimensions with world-space dimensions after rotation or
  scaling.
- Creating a geometry without assigning it to a mesh.
- Expecting a `MeshStandardMaterial` to look metallic without suitable scene
  lighting.
- Editing a shared material when the intention was to change only one mesh.

### What I learned

I learned that a detailed assembly can be built from simple shapes, and that
lighting and material settings work together to create its appearance.

## 4. Animation with `requestAnimationFrame`

### What it means

`requestAnimationFrame` asks the browser to call an animation function before
the next repaint. The function schedules itself again to keep the scene
updating.

### Why we use it

It synchronizes rendering with the browser's display cycle and gives the
project one place to update motion and render the scene.

### How this project uses it

`animate()` updates component positions, particles, lighting, and rotations,
then renders the scene. A `THREE.Clock` supplies elapsed time and frame delta.

### Project code

```js
function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    shaftGroup.rotation.x = elapsed * 1.8;
    energyRings.rotation.x = elapsed * 0.15;

    renderer.render(scene, camera);
}

animate();
```

### Common mistakes

- Forgetting to call `requestAnimationFrame` again, which stops the loop.
- Calling it more than once for the same loop and doing duplicate work.
- Putting event-listener registration inside `animate()`, which would add
  listeners every frame.
- Using a fixed per-frame movement amount when movement should be time-based.

### What I learned

I learned to create scene objects once, then update their transforms in the
animation loop instead of rebuilding them on every frame.

## 5. `Object3D` Groups and Component Positioning

### What it means

`THREE.Group` is an `Object3D` parent that can contain other objects. A child's
position is relative to its parent, and parent transforms are inherited.

### Why we use it

Groups make related parts easier to manage. Moving a group can separate a
whole component assembly without changing the positions of every mesh inside
it.

### How this project uses it

Cooling fins are children of `coolingFins`, while the shaft and its end ring
are children of `shaftGroup`. Both groups are children of `motor`.

### Project code

```js
const coolingFins = new THREE.Group();
motor.add(coolingFins);

fin.position.x = -0.95 + i * 0.19;
coolingFins.add(fin);

const shaftGroup = new THREE.Group();
motor.add(shaftGroup);
shaftGroup.add(shaft);
shaftGroup.add(shaftRing);
```

### Common mistakes

- Forgetting that child positions are local to the parent rather than global.
- Applying the same offset to both a parent and its children unintentionally.
- Reparenting objects under a parent with a non-zero transform without
  accounting for the changed coordinate space.

### What I learned

I learned to group parts by how they should move together and to keep the
assembly's local positions distinct from its parent transform.

## 7. Pointer Interaction and Event Listeners

### What it means

An event listener runs a function in response to an input event. Pointer
events provide a common interface for mouse, touch, and pen input.

### Why we use it

Pointer input lets the visitor influence the motor's orientation without
rebuilding the model or taking over the browser's normal rendering loop.

### How this project uses it

The canvas container listens for `pointermove` and `pointerleave`. Pointer
coordinates are normalized relative to the container and used as target
rotations. `animate()` eases the motor toward those targets.

### Project code

```js
container.addEventListener("pointermove", function (event) {
    const rect = container.getBoundingClientRect();
    const mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const mouseY = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    targetRotationY = -0.35 + mouseX * 0.45;
    targetRotationX = 0.25 + mouseY * 0.25;
});

container.addEventListener("pointerleave", function () {
    targetRotationY = -0.35;
    targetRotationX = 0.25;
});
```

### Common mistakes

- Measuring pointer coordinates against the window instead of the interactive
  container.
- Forgetting to subtract the container's left and top offsets.
- Rotating immediately to each pointer position, which can feel abrupt.
- Registering listeners repeatedly rather than once during scene setup.

### What I learned

I learned to separate input from motion: the event updates a target, and the
animation loop creates the smooth transition.

## 8. Responsive 3D Rendering

### What it means

Responsive rendering updates the camera and drawing surface when the available
container size changes.

### Why we use it

The canvas must match its container, and the camera aspect ratio must match
the canvas to avoid a distorted or incorrectly framed view.

### How this project uses it

A `ResizeObserver` reads the container dimensions, updates the camera aspect
ratio and projection matrix, then resizes the renderer. The renderer's pixel
ratio is capped at 2. CSS separately changes the stage height on narrow
screens; the exploded component offsets also scale with container width.

### Project code

```js
const resizeObserver = new ResizeObserver(function () {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
});

resizeObserver.observe(container);
```

### Common mistakes

- Updating renderer size but not the camera aspect and projection matrix.
- Dividing by a zero height while a container is hidden or not laid out.
- Using an unnecessarily high pixel ratio, which can increase GPU workload.
- Watching the window only when the element itself can change size for other
  reasons.

### What I learned

I learned to size the renderer from the element that owns the canvas and to
update the camera whenever that element changes size.
