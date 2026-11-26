# Troubleshooting the Portfolio

These checks refer to the current implementation in
[`js/engineering-scene.js`](../../js/engineering-scene.js),
[`js/engineering/`](../../js/engineering/),
[`index.html`](../../index.html), and
[`css/style.css`](../../css/style.css). Start with the browser console and
network panel when the scene does not load.

## Engineering Lab Checks

### The Three.js canvas does not appear

The scene script looks for an element with `id="engineeringCanvas"` and throws
an error if it is missing. Confirm that the HTML ID matches exactly. The
Three.js module is imported from jsDelivr, so also check the browser console
and network panel for a module-loading or network error.

### The scene looks stretched or has the wrong size

The `ResizeObserver` reads the canvas container's width and height, updates
`camera.aspect`, calls `camera.updateProjectionMatrix()`, and resizes the
renderer. Confirm the container has non-zero dimensions and that this observer
is present in the running script.

### Explore or Reset does not respond

`engineering-ui.js` checks for the `explodedToggle`, `resetMotorView`, and
component information panel elements. Check these IDs and the
`.exploded-toggle-label` class in the stage markup. When expanded, the Explore
button should have `aria-pressed="true"` and Reset View should be visible.

### Component clicks do not show information

`component-info.js` raycasts against the component objects passed from the
scene. Check that the selected object is in `motorComponents`, that its ID
exists in `COMPONENT_INFO`, and that the click lands on the canvas. Grouped
parts are resolved through their parent object.

### A component label is missing

Labels are displayed only while the exploded view is open. The render loop
projects each label anchor into camera space and hides labels outside the
visible bounds. Check the component's anchor and the camera framing before
changing the component geometry.

### The exploded parts do not return to their initial positions

Each component stores `originalPosition`, and every frame calculates its
position from that baseline and the current explosion progress. Avoid changing
that calculation to add offsets to the current position, because repeated
frame updates would accumulate movement.

## Git Checks

### Unexpected files are staged

Run `git status --short` and `git diff --cached` before committing. If a file
is staged by mistake, unstage only that file with `git restore --staged
<path>`; this keeps the working copy intact.

### Push is rejected

Check `git branch --show-current` and `git remote -v`. A rejected push can
mean the remote branch has commits not present locally. Review the repository
state and coordinate before integrating remote changes; do not force-push as
a first response.

## What I Learned

I learned to diagnose a visible problem by checking its dependencies first:
the matching DOM element, the browser error, the container dimensions, and
the actual Three.js state. For Git, I learned to inspect staged changes and
branch information before taking corrective action.
