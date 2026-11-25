# Day 2 - Hero Section and User Interface

## What I Learned

Today I built the main hero section and the core navigation experience for the portfolio.

The hero is divided into two main areas:

- The left side presents the name, professional roles, a short description, and action buttons.
- The right side presents the profile image and floating engineering information cards.

I also learned how to use semantic HTML for navigation and the hero. The `<header>`, `<nav>`, `<main>`, and `<section>` elements make the page easier to understand for both people and assistive technologies. Meaningful elements such as headings, links, and buttons also provide clearer navigation than visually styled `<div>` elements alone.

## CSS and Layout

I used CSS Flexbox and CSS Grid to arrange the interface:

- `.hero-container` organizes the hero content and profile image.
- `.hero-buttons` places the primary and secondary calls to action.
- `.hero-stats` presents key achievements in a compact information row.
- Media queries adjust these layouts for tablets and mobile devices.

I also practiced using reusable custom properties for colors and typography. This keeps the dark theme consistent and makes light-theme overrides easier to maintain.

## Navigation and Interactivity

The navigation includes:

- Section links that help users move around the portfolio.
- A "Let's Connect" call to action.
- A theme toggle.
- A mobile menu toggle.

JavaScript opens and closes the mobile menu, updates its accessibility attributes, and closes the menu when a user chooses a link or clicks outside the navigation. I learned that interactive controls should explain their state using attributes such as `aria-expanded` and `aria-pressed`.

The hero also uses pointer movement to create a subtle illumination effect around the profile visual. The effect is progressive: the page still works normally when JavaScript or pointer support is unavailable.

## Responsive Design

The desktop layout highlights the full hero and profile, while smaller layouts stack content and enlarge touch targets. The navigation changes into a mobile menu, and the profile statistics wrap or rearrange instead of being squeezed into the available width.

This showed me that responsive design is not only about making elements smaller. It requires checking readability, spacing, visual hierarchy, interactions, and accessibility at every screen size.

## My Takeaway

Day 2 taught me that a strong first screen needs both visual polish and clear structure. Semantic HTML provides the foundation, CSS creates the visual hierarchy and layout, and JavaScript adds accessible interactions. Good UI work keeps these layers separate so the portfolio remains understandable and easier to improve.