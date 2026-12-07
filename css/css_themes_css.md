:root[data-theme="light"] {
    color-scheme: light;

    --background: #f6f3ec;
    --surface: #fffdf9;
    --surface-light: #ebe5d8;
    --surface-glass: rgba(255, 253, 249, 0.94);

    --primary: #0f766e;
    --secondary: #115e59;
    --accent: #d97706;
    --accent-glow: rgba(15, 118, 110, 0.25);

    --text-primary: #182226;
    --text-secondary: #37474f;
    --text-muted: #5c6f78;

    --border: rgba(15, 118, 110, 0.18);
    --border-strong: rgba(15, 118, 110, 0.36);
}

:root[data-theme="light"] .ambient-background {
    background:
        radial-gradient(circle at 14% 16%, rgba(15, 118, 110, 0.12), transparent 42%),
        radial-gradient(circle at 86% 78%, rgba(217, 119, 6, 0.12), transparent 44%),
        #f6f3ec;
}

:root[data-theme="light"] .background-grid {
    background-image:
        linear-gradient(rgba(15, 118, 110, 0.065) 1px, transparent 1px),
        linear-gradient(90deg, rgba(15, 118, 110, 0.065) 1px, transparent 1px);
}

:root[data-theme="light"] .eng-symbol {
    color: #0f766e;
    opacity: 0.3;
}

:root[data-theme="light"] .eng-symbol:nth-child(even) {
    color: #d97706;
}

:root[data-theme="light"] .header {
    background: rgba(246, 243, 236, 0.9);
    border-bottom-color: rgba(15, 118, 110, 0.16);
}

:root[data-theme="light"] .header.scrolled {
    background: rgba(255, 253, 249, 0.97);
    box-shadow: 0 8px 30px rgba(24, 34, 38, 0.06);
}

:root[data-theme="light"] .logo img {
    filter: hue-rotate(135deg) brightness(0.55) saturate(1.4);
}

:root[data-theme="light"] .nav-link {
    color: #37474f;
    font-weight: 600;
}

:root[data-theme="light"] .nav-link:hover,
:root[data-theme="light"] .nav-link.active {
    color: #0f766e;
}

:root[data-theme="light"] .theme-toggle-cord {
    background: linear-gradient(180deg, rgba(15, 118, 110, 0.35), #0f766e);
}

:root[data-theme="light"] .theme-toggle-knob {
    border-color: #fef3c7;
    background: #d97706;
    box-shadow: 0 0 16px rgba(217, 119, 6, 0.55);
}

:root[data-theme="light"] .hero-eyebrow {
    background: rgba(15, 118, 110, 0.09);
    border-color: rgba(15, 118, 110, 0.3);
}

:root[data-theme="light"] .kinetic-text,
:root[data-theme="light"] .hero-title,
:root[data-theme="light"] .hero-role,
:root[data-theme="light"] h2,
:root[data-theme="light"] h3,
:root[data-theme="light"] h4 {
    color: #182226;
}

:root[data-theme="light"] .hero-title span.gradient-shimmer {
    background: linear-gradient(
        110deg,
        #0f766e 0%,
        #d97706 45%,
        #115e59 80%,
        #b45309 100%
    );
    background-size: 200% auto;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

:root[data-theme="light"] .hero-description,
:root[data-theme="light"] p,
:root[data-theme="light"] .about-description {
    color: #2f3e46;
}

:root[data-theme="light"] .floating-label,
:root[data-theme="light"] .hero-stats,
:root[data-theme="light"] .lab-telemetry-card,
:root[data-theme="light"] .highlight-item,
:root[data-theme="light"] .timeline-item,
:root[data-theme="light"] .expertise-card,
:root[data-theme="light"] .achievement-card,
:root[data-theme="light"] .contact-card-modern {
    background: rgba(255, 253, 249, 0.96);
    border-color: rgba(15, 118, 110, 0.22);
    box-shadow: 0 14px 36px rgba(24, 34, 38, 0.07);
}

:root[data-theme="light"] .label-icon {
    background: rgba(217, 119, 6, 0.14);
    color: #b45309;
}

:root[data-theme="light"] .floating-label strong,
:root[data-theme="light"] .responsibility-grid li,
:root[data-theme="light"] .telemetry-val {
    color: #182226;
}

:root[data-theme="light"] .floating-label small,
:root[data-theme="light"] .stat-label,
:root[data-theme="light"] .timeline-employer {
    color: #37474f;
    font-weight: 500;
}

:root[data-theme="light"] .stat-number {
    color: #0f766e;
}

:root[data-theme="light"] .kinetic-marquee {
    background: rgba(15, 118, 110, 0.06);
}

:root[data-theme="light"] .marquee-track span {
    color: #182226;
}

:root[data-theme="light"] .engineering-stage {
    background:
        radial-gradient(ellipse at center, rgba(15, 118, 110, 0.14), rgba(217, 119, 6, 0.08) 55%, transparent 80%),
        #eae6dc;
    border-color: rgba(15, 118, 110, 0.3);
    box-shadow: 0 24px 60px rgba(24, 34, 38, 0.09);
}

:root[data-theme="light"] .engineering-stage::before {
    background-image:
        linear-gradient(rgba(15, 118, 110, 0.09) 1px, transparent 1px),
        linear-gradient(90deg, rgba(15, 118, 110, 0.09) 1px, transparent 1px);
}

:root[data-theme="light"] .stage-label {
    color: #115e59;
}

:root[data-theme="light"] .stage-label-bottom {
    color: #37474f;
}

:root[data-theme="light"] .exploded-toggle,
:root[data-theme="light"] .reset-view {
    background: rgba(255, 253, 249, 0.96);
    color: #182226;
    border-color: rgba(15, 118, 110, 0.4);
    box-shadow: 0 8px 20px rgba(24, 34, 38, 0.08);
}

:root[data-theme="light"] .exploded-toggle:hover,
:root[data-theme="light"] .reset-view:hover {
    background: #0f766e;
    color: #ffffff;
}

:root[data-theme="light"] .component-label {
    background: rgba(255, 253, 249, 0.97);
    color: #182226;
    border-color: #d97706;
    box-shadow: 0 6px 16px rgba(24, 34, 38, 0.12);
}

:root[data-theme="light"] .component-info-panel,
:root[data-theme="light"] .component-panel {
    background: rgba(255, 253, 249, 0.98);
    color: #182226;
    border-color: rgba(15, 118, 110, 0.32);
    box-shadow: 0 18px 45px rgba(24, 34, 38, 0.12);
}

:root[data-theme="light"] .component-info-panel h3,
:root[data-theme="light"] .component-panel h3,
:root[data-theme="light"] .component-info-close {
    color: #182226;
}

:root[data-theme="light"] .component-info-panel p,
:root[data-theme="light"] .component-panel > p {
    color: #2f3e46;
}

:root[data-theme="light"] .component-row {
    background: #f6f3ec;
    border-color: rgba(15, 118, 110, 0.15);
    color: #182226;
}

:root[data-theme="light"] .role-badge,
:root[data-theme="light"] .edu-tag {
    background: rgba(15, 118, 110, 0.12);
    color: #115e59;
}

:root[data-theme="light"] .impact-badge {
    background: rgba(217, 119, 6, 0.14);
    color: #b45309;
}

:root[data-theme="light"] .skill-tags span {
    background: #f6f3ec;
    color: #115e59;
    font-weight: 600;
}

:root[data-theme="light"] .filter-chip {
    background: #fffdf9;
    color: #182226;
}

:root[data-theme="light"] .filter-chip.active,
:root[data-theme="light"] .filter-chip:hover {
    background: #0f766e;
    color: #ffffff;
}

:root[data-theme="light"] .footer {
    background: #fffdf9;
    border-top-color: rgba(15, 118, 110, 0.16);
}