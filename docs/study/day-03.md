# Day 3 - Three.js Engineering Lab

## What I Learned

Today I worked on a 3D section called the Engineering Lab. This section helped me understand how a website can show technical ideas visually instead of only describing them in text.

I learned how Three.js creates a 3D scene using a few main parts:

- A scene that acts like the 3D world.
- A camera that decides what the visitor can see.
- A renderer that draws the scene inside the HTML page.
- Lights and materials that give objects a metal, dark, or glowing appearance.

For this project, I used JavaScript and the Three.js library to create an interactive motor model. It is placed inside the `engineeringCanvas` area on the page.

## Building the Motor

At first, I learned that a complex 3D object is usually made from several smaller shapes. I built the motor from a cylindrical body, two covers, cooling fins, a shaft, and several glowing rings.

Each part needed a position, rotation, size, and material. For example:

- The main body is dark and metallic.
- The front cover and shaft use a silver material.
- The cooling fins use a darker metal color.
- Purple rings give the model an electrical and futuristic appearance.

I learned that using separate objects is important because it makes the assembly easier to understand and modify. This is similar to assembling real engineering components instead of thinking about the whole machine as one simple shape.

## Lighting and Visual Style

The scene uses ambient light, directional light, and purple and blue point lights. I learned that lighting changes the same shape from flat and unclear to detailed and realistic.

I also used the ACES Filmic tone mapping and adjusted the exposure. This helped the metallic surfaces and glowing highlights blend more naturally. The surrounding section uses a soft purple glow and a technical grid background, which makes it feel like a holographic engineering display.

## Making It Interactive

I added pointer interaction so the motor responds when the visitor moves the mouse across the canvas. JavaScript reads the pointer position and gradually changes the motor's rotation.

The animation loop continuously updates the model. It rotates the shaft, moves the energy rings, animates particles, and changes the brightness of the lights. I learned that a smooth animation should update small values over time instead of suddenly jumping to a new position.

I also added a `ResizeObserver` so the camera and renderer can adjust when the browser or stage size changes. This is important because the same 3D scene should work on both large desktop screens and smaller mobile screens.

## What I Found Difficult

Three.js was initially difficult because a 3D object has several settings at the same time. A simple mistake with position or rotation can make a shape appear in the wrong place. I had to understand coordinate direction and remember that a cylinder does not always face the direction I first expect.

It was also useful to learn the difference between creating objects and animating them. Creating the parts once is usually enough, while movement, lighting changes, and pointer response belong inside the animation loop.

## My Takeaway

Day 3 showed me how programming can combine engineering ideas with visual design. I learned that 3D work is not only about making an attractive model; it also needs good structure, responsive sizing, readable code, and smooth interaction.

I enjoyed turning a technical motor into an interactive experience. It helped me connect my electrical and manufacturing knowledge with web development in a practical way.