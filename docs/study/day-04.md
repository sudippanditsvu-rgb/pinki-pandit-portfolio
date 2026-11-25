# Day 4 - About Section

## What I Learned

Today I added the About section to the portfolio. This section gave me a chance to present my engineering background in a more personal and structured way, rather than only showing my name and profession in the hero section.

I learned that good portfolio content should explain not only what someone studied, but also what kind of work they can do and what they care about professionally.

The About section is divided into two sides:

- A visual card on the left that highlights my electrical engineering and automotive manufacturing background.
- A written section on the right that explains my experience, interests, and main strengths.

## Using a Two-Column Layout

I used CSS Grid to place the visual and the text side by side. The `.about-container` has two columns, with the engineering card on the left and the content on the right.

I also added a gap between the columns so the layout feels organized instead of crowded. When the screen becomes narrow, the media query changes the layout to one column. This keeps the About section readable on tablets and mobile phones.

## Designing the Engineering Card

The left side contains a glass-style card with an electrical engineering icon, a short description, and a purple accent line. I used a gradient background, border, backdrop blur, and shadow to give it depth.

Around the card, I created two circular orbit elements. These use a simple keyframe animation that continuously rotates them. I learned that decorative animation can support the main message without interfering with the content.

## Structuring the Personal Information

In the text area, I used an eyebrow label, a heading, and two short paragraphs. The paragraphs explain my professional experience and my interest in solving manufacturing problems.

I also added three highlights:

1. Production Operations
2. Continuous Improvement
3. Team Leadership

Each highlight has a number, a title, and a short description. This format makes the information easier to scan. I learned that dividing a section into small points can help visitors understand my skills quickly.

## Animation and User Experience

The section uses the `reveal` class and JavaScript with `IntersectionObserver`. This means the section can appear when it enters the viewport instead of being visible only at a fixed animation time.

I found this approach useful because it gives the page a smooth progression while the visitor scrolls. It also avoids continuously animating every section at once.

The final About button takes the visitor to the Experience section. This helps connect one part of the portfolio to another and gives users a clear next step.

## Responsive Design

On smaller screens, the two-column layout becomes a single column. I also changed the size of the visual and the card for mobile displays.

From this part of the project, I learned that desktop designs cannot simply be copied onto a small screen. Padding, card size, font size, and the spacing between sections all need to be checked carefully.

## What I Found Difficult

It took time to balance the visual card and the written content. If the card is too large or decorative elements overlap the text, the section becomes confusing. I learned to adjust spacing and column widths instead of relying only on font size or color.

I also had to think more carefully about wording. A portfolio should sound confident, but it should still describe real experience and skills honestly.

## My Takeaway

Day 4 helped me understand how to present personal experience as part of a professional interface. I practiced CSS Grid, responsive design, card styling, decorative animations, and scroll reveal effects.

The About section now gives visitors a clear introduction to my engineering background and connects that information to my production, improvement, and leadership experience.