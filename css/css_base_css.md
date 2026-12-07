* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    overflow-x: clip;
}

:root {
    color-scheme: dark;

    --background: #0d101d;
    --surface: #161a2c;
    --surface-light: #1f253d;
    --surface-glass: rgba(22, 26, 44, 0.82);

    --primary: #7c5ce6;
    --secondary: #a78bfa;
    --accent: #38bdf8;
    --accent-glow: rgba(124, 92, 230, 0.35);

    --text-primary: #f5f3fa;
    --text-secondary: #a6a9ba;
    --text-muted: #7c8096;

    --border: rgba(167, 139, 250, 0.18);
    --border-strong: rgba(167, 139, 250, 0.38);

    --font-heading: 'Outfit', sans-serif;
    --font-body: 'DM Sans', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;

    --section-spacing: 110px;
}

body {
    font-family: var(--font-body);
    background-color: var(--background);
    color: var(--text-primary);
    min-width: 320px;
    width: 100%;
    overflow-x: clip;
    position: relative;
    min-height: 100vh;
    transition: background-color 0.35s ease, color 0.35s ease;
}

img,
svg,
canvas,
video {
    max-width: 100%;
}

[hidden] {
    display: none !important;
}

h1, h2, h3, h4 {
    font-family: var(--font-heading);
    font-weight: 600;
    color: var(--text-primary);
}

p {
    color: var(--text-secondary);
    line-height: 1.8;
}

a {
    text-decoration: none;
    color: inherit;
}

button {
    font-family: inherit;
    cursor: pointer;
}

::selection {
    background: var(--primary);
    color: #ffffff;
}

::-webkit-scrollbar {
    width: 8px;
}

::-webkit-scrollbar-track {
    background: var(--background);
}

::-webkit-scrollbar-thumb {
    background: var(--primary);
    border-radius: 20px;
}

.ambient-background {
    position: fixed;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    background: var(--background);
}

header,
main,
footer {
    position: relative;
    z-index: 1;
}

.ambient-glow {
    position: absolute;
    width: 520px;
    height: 520px;
    border-radius: 50%;
    filter: blur(130px);
    opacity: 0.16;
    animation: ambientFloat 15s ease-in-out infinite alternate;
}

.glow-one {
    background: #7655d9;
    top: -220px;
    left: -150px;
}

.glow-two {
    background: #38bdf8;
    right: -200px;
    bottom: -220px;
    opacity: 0.12;
    animation-delay: 3s;
}

.glow-three {
    background: #9333ea;
    top: 40%;
    left: 45%;
    width: 360px;
    height: 360px;
    opacity: 0.08;
    animation-delay: 6s;
}

.background-grid {
    position: absolute;
    inset: 0;
    background-image:
        linear-gradient(rgba(167, 139, 250, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(167, 139, 250, 0.04) 1px, transparent 1px);
    background-size: 56px 56px;
}

.engineering-symbols-layer {
    position: absolute;
    inset: 0;
    overflow: hidden;
}

.eng-symbol {
    position: absolute;
    font-family: var(--font-mono);
    font-size: clamp(18px, 2vw, 28px);
    color: var(--secondary);
    opacity: 0.3;
    user-select: none;
    will-change: transform;
    animation: symbolDriftSlow 20s ease-in-out infinite alternate;
}

.sym-1  { top: 10%; left: 5%;   animation-duration: 18s; color: var(--accent); }
.sym-2  { top: 15%; right: 7%;  animation-duration: 23s; }
.sym-3  { top: 24%; left: 16%;  animation-duration: 21s; animation-delay: 1.2s; }
.sym-4  { top: 30%; right: 14%; animation-duration: 25s; animation-delay: 2s; color: var(--accent); }
.sym-5  { top: 42%; left: 6%;   animation-duration: 22s; animation-delay: 3s; }
.sym-6  { top: 48%; right: 8%;  animation-duration: 24s; animation-delay: 1s; }
.sym-7  { top: 60%; left: 12%;  animation-duration: 19s; animation-delay: 3.5s; color: var(--accent); }
.sym-8  { top: 68%; right: 11%; animation-duration: 22s; animation-delay: 2.4s; }
.sym-9  { top: 80%; left: 8%;   animation-duration: 26s; }
.sym-10 { top: 86%; right: 10%; animation-duration: 20s; animation-delay: 3s; color: var(--accent); }
.sym-11 { top: 18%; left: 48%;  animation-duration: 27s; opacity: 0.24; }
.sym-12 { top: 36%; left: 30%;  animation-duration: 21s; opacity: 0.26; color: var(--accent); }
.sym-13 { top: 54%; left: 52%;  animation-duration: 24s; opacity: 0.22; }
.sym-14 { top: 72%; left: 34%;  animation-duration: 20s; opacity: 0.25; }
.sym-15 { top: 22%; right: 32%; animation-duration: 23s; opacity: 0.24; }
.sym-16 { top: 64%; right: 36%; animation-duration: 25s; opacity: 0.26; color: var(--accent); }

@keyframes symbolDriftSlow {
    0% {
        transform: translate3d(0, 0, 0) rotate(0deg);
    }
    50% {
        transform: translate3d(16px, -22px, 0) rotate(14deg);
    }
    100% {
        transform: translate3d(-14px, 20px, 0) rotate(-12deg);
    }
}

@keyframes ambientFloat {
    from {
        transform: translate(0, 0) scale(1);
    }
    to {
        transform: translate(65px, 45px) scale(1.12);
    }
}

@media (max-width: 768px) {
    .eng-symbol {
        font-size: 18px;
        opacity: 0.36;
    }

    .sym-1  { top: 12%; left: 6%; }
    .sym-2  { top: 16%; right: 8%; }
    .sym-3  { top: 27%; left: 10%; }
    .sym-4  { top: 33%; right: 9%; }
    .sym-5  { top: 46%; left: 7%; }
    .sym-6  { top: 52%; right: 7%; }
    .sym-11 { top: 20%; left: 46%; opacity: 0.28; }
    .sym-12 { top: 39%; left: 42%; opacity: 0.3; }
}