.hero {
    min-height: 100vh;
    padding: 145px 8% 45px !important;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;
    overflow: hidden;
}

.hero-container {
    width: 100%;
    max-width: 1500px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.08fr 0.92fr;
    align-items: center;
    gap: 45px;
}

.hero-content {
    position: relative;
    z-index: 5;
    max-width: 660px;
}

.hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    border-radius: 999px;
    background: rgba(124, 92, 230, 0.12);
    border: 1px solid var(--border-strong);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1.5px;
    color: var(--secondary);
    margin-bottom: 24px;
}

.status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 12px var(--accent);
    animation: statusPulse 2s infinite;
}

.mono-tag {
    color: var(--text-muted);
}

.kinetic-text {
    color: var(--text-primary);
    font-weight: 700;
}

.kinetic-cursor {
    color: var(--accent);
    animation: cursorBlink 0.9s infinite;
}

@keyframes cursorBlink {
    0%, 49% { opacity: 1; }
    50%, 100% { opacity: 0; }
}

@keyframes statusPulse {
    50% {
        opacity: 0.4;
        transform: scale(0.85);
    }
}

.hero-title {
    font-family: var(--font-heading);
    font-size: clamp(60px, 7.8vw, 108px);
    font-weight: 800;
    line-height: 0.94;
    letter-spacing: -4px;
    color: var(--text-primary);
    margin-bottom: 22px;
}

.hero-title span.gradient-shimmer {
    display: block;
    background: linear-gradient(
        110deg,
        #a78bfa 0%,
        #38bdf8 35%,
        #7655d9 70%,
        #e0d5ff 100%
    );
    background-size: 200% auto;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: textGradientFlow 6s linear infinite;
}

@keyframes textGradientFlow {
    to {
        background-position: 200% center;
    }
}

.hero-role {
    font-size: clamp(24px, 2.8vw, 36px);
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.symbol-pulse {
    display: inline-block;
    color: var(--accent);
    animation: symbolPulseAnim 2.5s ease-in-out infinite;
}

@keyframes symbolPulseAnim {
    0%, 100% { transform: scale(1) rotate(0deg); }
    50% { transform: scale(1.25) rotate(12deg); }
}

.hero-specialization {
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--secondary);
    margin-bottom: 22px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.spec-sym {
    display: inline-block;
    animation: spinSlow 10s linear infinite;
}

.hero-description {
    max-width: 540px;
    font-size: 15px;
    line-height: 1.85;
    color: var(--text-secondary);
    margin-bottom: 30px;
}

.hero-buttons {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
}

.btn-primary,
.btn-secondary {
    min-height: 50px;
    padding: 0 24px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    border-radius: 50px;
    font-size: 13px;
    font-weight: 600;
    transition: all 0.3s ease;
}

.btn-primary {
    color: #ffffff;
    background: linear-gradient(110deg, var(--primary), var(--secondary));
    border: 1px solid var(--secondary);
    box-shadow: 0 0 25px var(--accent-glow);
}

.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px var(--accent-glow);
}

.btn-icon-spin {
    display: inline-block;
    transition: transform 0.6s ease;
}

.btn-primary:hover .btn-icon-spin {
    transform: rotate(180deg);
}

.btn-secondary {
    color: var(--text-primary);
    background: var(--surface-glass);
    border: 1px solid var(--border-strong);
}

.btn-secondary:hover {
    background: rgba(118, 85, 217, 0.16);
    border-color: var(--secondary);
    transform: translateY(-3px);
}

.hero-visual {
    position: relative;
    width: 100%;
    max-width: 540px;
    height: 540px;
    margin: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    perspective: 1200px;
}

.hero-visual::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background: radial-gradient(
        circle at var(--light-x, 50%) var(--light-y, 50%),
        rgba(56, 189, 248, 0.25),
        rgba(118, 85, 217, 0.18) 25%,
        transparent 55%
    );
    opacity: 0;
    transition: opacity 0.25s ease;
}

.hero-visual.is-illuminated::before {
    opacity: 1;
}

.portrait-glow {
    position: absolute;
    z-index: 0;
    width: 360px;
    height: 360px;
    background: radial-gradient(circle, var(--primary), var(--accent));
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.24;
    animation: portraitGlow 5s ease-in-out infinite alternate;
}

@keyframes portraitGlow {
    from { transform: scale(0.85); opacity: 0.16; }
    to { transform: scale(1.12); opacity: 0.32; }
}

.portrait-arrival {
    position: relative;
    z-index: 3;
    animation: avatarWalkIn 1.2s cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

@keyframes avatarWalkIn {
    0% { opacity: 0; transform: translateY(25px); }
    100% { opacity: 1; transform: translateY(0); }
}

.portrait-card {
    position: relative;
    width: 225px;
    height: 495px;
    z-index: 3;
    overflow: visible;
    transform-style: preserve-3d;
    will-change: transform;
    transition: transform 0.15s ease-out;
}

.profile-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center center;
    filter:
        drop-shadow(0 0 2px var(--secondary))
        drop-shadow(0 16px 26px rgba(0, 0, 0, 0.35));
}

.orbit-track {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 520px;
    height: 320px;
    margin: -160px 0 0 -260px;
    pointer-events: none;
}

.orbit-track::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    border: 1px dashed rgba(167, 139, 250, 0.42);
    border-radius: 50%;
    animation: spinOrbitRing 28s linear infinite;
}

.orbit-production {
    width: 390px;
    height: 520px;
    margin: -260px 0 0 -195px;
}

.orbit-production::before {
    border-color: rgba(56, 189, 248, 0.48);
    animation-direction: reverse;
}

@keyframes spinOrbitRing {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

.orbit-track .floating-label {
    top: 50%;
    left: 50%;
    will-change: transform;
}

.orbit-experience .floating-label {
    animation:
        orbitCardExperience 11s linear infinite,
        orbitDepthExperience 11s steps(1, end) infinite;
}

.orbit-production .floating-label {
    animation:
        orbitCardProduction 14s linear infinite,
        orbitDepthProduction 14s steps(1, end) infinite;
}

@keyframes orbitDepthExperience {
    0%, 49.9%, 100% { z-index: 1; opacity: 0.85; }
    50%, 99.9% { z-index: 5; opacity: 1; }
}

@keyframes orbitDepthProduction {
    0%, 24.9%, 75.1%, 100% { z-index: 5; opacity: 1; }
    25%, 75% { z-index: 1; opacity: 0.85; }
}

@keyframes orbitCardExperience {
    0%, 100% { transform: translate(-50%, -50%) translate(-260px, 0) scale(0.92); }
    12.5% { transform: translate(-50%, -50%) translate(-184px, -113px) scale(0.88); }
    25% { transform: translate(-50%, -50%) translate(0, -160px) scale(0.85); }
    37.5% { transform: translate(-50%, -50%) translate(184px, -113px) scale(0.88); }
    50% { transform: translate(-50%, -50%) translate(260px, 0) scale(0.96); }
    62.5% { transform: translate(-50%, -50%) translate(184px, 113px) scale(1.03); }
    75% { transform: translate(-50%, -50%) translate(0, 160px) scale(1.06); }
    87.5% { transform: translate(-50%, -50%) translate(-184px, 113px) scale(1.02); }
}

@keyframes orbitCardProduction {
    0%, 100% { transform: translate(-50%, -50%) translate(0, 260px) scale(1.05); }
    12.5% { transform: translate(-50%, -50%) translate(-138px, 184px) scale(1.01); }
    25% { transform: translate(-50%, -50%) translate(-195px, 0) scale(0.92); }
    37.5% { transform: translate(-50%, -50%) translate(-138px, -184px) scale(0.87); }
    50% { transform: translate(-50%, -50%) translate(0, -260px) scale(0.84); }
    62.5% { transform: translate(-50%, -50%) translate(138px, -184px) scale(0.87); }
    75% { transform: translate(-50%, -50%) translate(195px, 0) scale(0.95); }
    87.5% { transform: translate(-50%, -50%) translate(138px, 184px) scale(1.02); }
}

.hero-badges-dock {
    position: static;
}

.floating-label {
    position: absolute;
    z-index: 5;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: var(--surface-glass);
    border: 1px solid var(--border-strong);
    border-radius: 14px;
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
    white-space: nowrap;
}

.floating-label strong {
    display: block;
    font-family: var(--font-heading);
    font-size: 13px;
    color: var(--text-primary);
}

.floating-label small {
    display: block;
    font-size: 10px;
    color: var(--text-secondary);
}

.label-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    background: rgba(124, 92, 230, 0.16);
    border-radius: 10px;
    color: var(--secondary);
    font-size: 16px;
}

.label-top {
    top: 32px;
    right: -18px;
    animation: floatingCard 4s ease-in-out infinite;
}

.label-bottom {
    bottom: 36px;
    left: -18px;
    animation: floatingCard 4s ease-in-out 1.5s infinite;
}

@keyframes floatingCard {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

.kinetic-marquee {
    width: 100%;
    max-width: 1500px;
    margin: 45px auto 0;
    overflow: hidden;
    padding: 14px 0;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: rgba(124, 92, 230, 0.05);
    mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
}

.marquee-track {
    display: flex;
    width: max-content;
    gap: 28px;
    animation: marqueeScroll 28s linear infinite;
}

.marquee-track:hover {
    animation-play-state: paused;
}

.marquee-track span {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1.5px;
    color: var(--text-secondary);
    white-space: nowrap;
}

.marquee-track .marquee-sep {
    color: var(--accent);
}

@keyframes marqueeScroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
}

.hero-stats {
    width: 100%;
    max-width: 1500px;
    margin: 28px auto 0;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background: var(--surface-glass);
    border: 1px solid var(--border-strong);
    border-radius: 20px;
    backdrop-filter: blur(18px);
}

.stat-item {
    padding: 20px 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    position: relative;
    transition: transform 0.25s ease;
}

.stat-item:hover {
    transform: translateY(-3px);
}

.stat-sym {
    font-size: 14px;
    color: var(--accent);
    margin-bottom: 4px;
}

.stat-item:not(:last-child)::after {
    content: "";
    position: absolute;
    right: 0;
    top: 25%;
    height: 50%;
    width: 1px;
    background: var(--border);
}

.stat-number {
    font-family: var(--font-heading);
    font-size: clamp(20px, 2.2vw, 28px);
    font-weight: 700;
    color: var(--secondary);
    margin-bottom: 4px;
}

.stat-label {
    font-size: 11px;
    color: var(--text-secondary);
    letter-spacing: 0.4px;
}