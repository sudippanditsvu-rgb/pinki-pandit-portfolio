@media (max-width: 1100px) {
    section {
        padding-inline: 5%;
    }

    .hero-container {
        gap: 32px;
    }
}

@media (max-width: 950px) {
    .hero {
        padding: 132px 5% 40px !important;
        min-height: auto;
    }

    .hero-container {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 36px;
    }

    .hero-content {
        margin: auto;
        max-width: 100%;
    }

    .hero-eyebrow {
        justify-content: center;
        flex-wrap: wrap;
        font-size: 10px;
    }

    .hero-role,
    .hero-specialization,
    .hero-buttons {
        justify-content: center;
    }

    .hero-description {
        margin-inline: auto;
    }

    .hero-visual {
        height: auto;
        max-width: 100%;
        flex-direction: column;
        gap: 20px;
        padding-top: 8px;
    }

    .portrait-card {
        width: 195px;
        height: 410px;
        margin: 0 auto;
    }

    .orbit-track {
        display: none;
    }

    .hero-badges-dock {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        width: 100%;
        max-width: 460px;
        margin: 4px auto 0;
        position: relative;
        z-index: 6;
    }

    .hero-badges-dock .floating-label {
        position: static;
        inset: auto;
        animation: none;
        width: 100%;
        white-space: normal;
        text-align: left;
        justify-content: flex-start;
        padding: 11px 12px;
    }

    .lab-header-flex {
        flex-direction: column;
        align-items: flex-start;
    }

    .lab-telemetry-card {
        width: 100%;
        min-width: 0;
    }

    .hero-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 640px) {
    section {
        padding: 68px 5%;
    }

    .hero {
        padding: 124px 5% 36px !important;
    }

    .navbar {
        gap: 8px;
    }

    .logo img {
        width: 96px;
        height: 36px;
    }

    .hero-title {
        font-size: clamp(46px, 13.5vw, 66px);
        letter-spacing: -2px;
        line-height: 0.98;
    }

    .hero-specialization {
        font-size: 11.5px;
        letter-spacing: 1.4px;
    }

    .hero-buttons {
        flex-direction: column;
        width: 100%;
    }

    .btn-primary,
    .btn-secondary {
        width: 100%;
    }

    .portrait-card {
        width: 175px;
        height: 365px;
    }

    .hero-badges-dock {
        grid-template-columns: 1fr;
        max-width: 320px;
    }

    .floating-label strong {
        font-size: 12px;
    }

    .floating-label small {
        font-size: 10px;
    }

    .hero-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        border-radius: 16px;
    }

    .stat-item {
        padding: 16px 8px;
    }

    .stat-item:nth-child(2)::after {
        display: none;
    }

    .stat-item:nth-child(-n + 2) {
        border-bottom: 1px solid var(--border);
    }

    .stat-number {
        font-size: 17px;
    }

    .engineering-lab {
        padding: 68px 5% !important;
    }

    .engineering-stage {
        height: 410px;
        border-radius: 20px;
    }

    .stage-label-top {
        top: 14px;
        left: 14px;
        font-size: 9px;
    }

    .stage-controls {
        bottom: 14px;
        width: calc(100% - 24px);
        flex-wrap: wrap;
    }

    .exploded-toggle,
    .reset-view {
        padding: 10px 14px;
        font-size: 11px;
    }

    .component-info-panel {
        top: auto;
        bottom: 66px;
        left: 12px;
        right: 12px;
        width: auto;
        padding: 16px;
    }

    .component-label {
        font-size: 9px;
        padding: 4px 7px;
    }

    .about-section {
        padding: 68px 5% !important;
    }

    .about-visual {
        min-height: 290px;
    }

    .about-portrait {
        width: 240px;
    }

    .orbit-one {
        width: 280px;
        height: 280px;
    }

    .orbit-two {
        width: 315px;
        height: 315px;
    }

    .career-timeline::before {
        left: 8px;
    }

    .timeline-item {
        margin-left: 26px;
        padding: 18px;
    }

    .timeline-item::before {
        left: -24px;
        width: 10px;
        height: 10px;
    }

    .contact-card-modern {
        padding: 22px;
    }
}