# Portfolio Redesign Notes

## CSS Architecture

The website keeps `css/style.css` as the central entry point. It imports the
base, layout, navigation, section, animation and responsive modules in a
consistent order.

## Privacy

Public source code must not depend on confidential workplace or personal
media. Private folders and media extensions are protected in `.gitignore`.
Resume and personal image files already committed can be untracked while
remaining available locally.

## Responsive Layout

Sections use flexible containers, CSS Grid, Flexbox, `clamp()` and
`minmax()`. The engineering canvas retains its percentage-based dimensions,
while overflow-prone timeline and achievement content stack at smaller widths.

## Accessibility

Navigation controls use ARIA state attributes. Motion is disabled under
`prefers-reduced-motion`, and unavailable profile media falls back to a
designed text placeholder.
