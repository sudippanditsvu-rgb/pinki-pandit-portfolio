# Day 04 - About and Professional Experience

The populated Day 04 section in [`index.html`](../../index.html) is the About
section. It introduces Pinki's engineering background and highlights
production operations, continuous improvement, and team leadership.

## About Section Layout

### What it means

A content section combines semantic HTML structure with CSS layout rules.
The HTML describes the content; CSS determines how that content is arranged
and presented at different screen sizes.

### Why we use it

A clear section helps visitors scan a professional profile, understand its
main themes, and find a next step without reading one uninterrupted block of
text.

### How this project uses it

The section uses a visual engineering card beside written content. The
written side contains a heading, descriptions, three highlights, and a link
to the Experience section. CSS Grid places the two columns on wider screens
and changes them to one column at widths up to 850 pixels.

### Project code

```html
<section class="about-section reveal" id="about">
    <div class="about-container">
        <div class="about-visual">
            <div class="about-card">
                <h3>Engineering</h3>
                <p>Electrical Engineering<br>Automotive Manufacturing</p>
            </div>
        </div>
        <div class="about-content">
            <h2>Engineering with <span>Purpose &amp; Precision.</span></h2>
            <div class="about-highlights">
                <div class="highlight-item">
                    <span class="highlight-number">01</span>
                    <div>
                        <h4>Production Operations</h4>
                        <p>Planning and shop-floor coordination</p>
                    </div>
                </div>
            </div>
            <a href="#experience" class="about-button">
                Explore My Experience
            </a>
        </div>
    </div>
</section>
```

```css
.about-container {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    align-items: center;
    gap: 90px;
}

@media (max-width: 850px) {
    .about-container {
        grid-template-columns: 1fr;
        gap: 50px;
    }
}
```

### Common mistakes

- Making a two-column layout too narrow for its text or decorative card.
- Relying on color alone to communicate the section's hierarchy.
- Forgetting to check the layout at the breakpoint where columns stack.
- Writing a link whose target ID does not exist in the page.

### What I learned

I learned to use semantic sections and responsive layout together: the content
order stays understandable while the visual arrangement changes with screen
width.
