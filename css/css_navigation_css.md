.header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    padding: 18px 8%;
    background: rgba(13, 16, 29, 0.82);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    transition: background-color 0.3s ease, border-color 0.3s ease;
}

.header.scrolled {
    background: rgba(13, 16, 29, 0.96);
    border-bottom-color: var(--border-strong);
}

.navbar {
    max-width: 1500px;
    margin: auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.logo {
    display: inline-flex;
    align-items: center;
    perspective: 500px;
}

.logo img {
    display: block;
    width: 112px;
    height: 42px;
    transform-style: preserve-3d;
    animation: logoFloat 4s ease-in-out infinite,
        logoShimmer 5s ease-in-out infinite;
    transition: transform 0.35s ease, filter 0.35s ease;
}

.logo:hover img {
    transform: translateY(-2px) rotateX(8deg) rotateY(-10deg) scale(1.06);
    filter: drop-shadow(0 8px 16px rgba(167, 139, 250, 0.45));
    animation-play-state: paused;
}

@keyframes logoFloat {
    0%, 100% { transform: translateY(0) rotateX(0deg) rotateY(-3deg); }
    50% { transform: translateY(-4px) rotateX(5deg) rotateY(5deg); }
}

@keyframes logoShimmer {
    0%, 100% { filter: drop-shadow(0 4px 7px rgba(8, 7, 18, 0.35)); }
    50% { filter: drop-shadow(0 8px 14px rgba(167, 139, 250, 0.42)); }
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 24px;
    list-style: none;
}

.nav-link {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    width: fit-content;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-secondary);
    transition: color 0.3s ease;
}

.nav-sym {
    font-size: 12px;
    color: var(--secondary);
    opacity: 0.85;
    transition: transform 0.25s ease, color 0.25s ease;
}

.nav-link:hover .nav-sym,
.nav-link.active .nav-sym {
    color: var(--accent);
    transform: scale(1.18);
}

.nav-link:hover,
.nav-link.active {
    color: var(--text-primary);
}

.nav-link::after {
    content: "";
    position: absolute;
    bottom: -6px;
    left: 0;
    width: 0;
    height: 2px;
    border-radius: 2px;
    background: linear-gradient(90deg, var(--secondary), var(--accent));
    transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
    width: 100%;
}

.nav-actions {
    display: flex;
    align-items: center;
    gap: 14px;
}

.nav-contact {
    padding: 11px 20px;
    border: 1px solid var(--border-strong);
    border-radius: 30px;
    color: var(--text-primary);
    font-size: 13px;
    font-weight: 500;
    background: rgba(124, 92, 230, 0.1);
    transition: all 0.3s ease;
}

.nav-contact span {
    color: var(--secondary);
    margin-left: 5px;
    display: inline-block;
    transition: transform 0.25s ease;
}

.nav-contact:hover {
    background: var(--primary);
    border-color: var(--primary);
    color: #ffffff;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px var(--accent-glow);
}

.nav-contact:hover span {
    color: #ffffff;
    transform: translate(2px, -2px);
}

/* LONGER HANGING PULL CORD WITH SWAYING CORD + DOT */
.theme-toggle {
    position: relative;
    align-self: flex-start;
    flex: 0 0 40px;
    width: 40px;
    height: 94px;
    margin: -18px 2px -38px;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: grab;
    touch-action: none;
    user-select: none;
    z-index: 1005;
}

.theme-toggle-pendulum {
    position: absolute;
    top: 0;
    left: 50%;
    width: 24px;
    height: 100%;
    margin-left: -12px;
    transform-origin: top center;
    animation: cordPendulumSway 3.2s ease-in-out infinite;
}

.theme-toggle.is-dragging .theme-toggle-pendulum {
    animation-play-state: paused;
}

.theme-toggle-cord {
    position: absolute;
    top: 0;
    left: 11px;
    width: 2.5px;
    height: calc(72px + var(--pull-distance, 0px));
    border-radius: 3px;
    background: linear-gradient(180deg, rgba(167, 139, 250, 0.35), var(--secondary));
    transition: height 0.16s ease;
}

.theme-toggle-knob {
    position: absolute;
    left: 4px;
    top: calc(70px + var(--pull-distance, 0px));
    width: 16px;
    height: 16px;
    border: 2.5px solid #e9d5ff;
    border-radius: 50%;
    background: var(--primary);
    box-shadow: 0 0 16px var(--accent-glow), 0 4px 10px rgba(0, 0, 0, 0.35);
    transition: top 0.16s ease, background-color 0.25s ease, transform 0.2s ease;
}

.theme-toggle:hover .theme-toggle-knob {
    transform: scale(1.15);
}

.theme-toggle.is-dragging {
    cursor: grabbing;
}

.theme-toggle.is-dragging .theme-toggle-cord,
.theme-toggle.is-dragging .theme-toggle-knob {
    transition: none;
}

@keyframes cordPendulumSway {
    0%, 100% {
        transform: rotate(-6.5deg);
    }
    50% {
        transform: rotate(6.5deg);
    }
}

.menu-toggle {
    display: none;
    background: transparent;
    border: none;
    padding: 5px;
}

.menu-toggle span {
    display: block;
    width: 25px;
    height: 2px;
    margin: 6px 0;
    background: var(--text-primary);
    transition: all 0.3s ease;
}

@media (max-width: 1050px) {
    .header {
        padding: 16px 5%;
    }

    .menu-toggle {
        display: block;
        z-index: 1002;
    }

    .nav-contact {
        display: none;
    }

    .nav-links {
        position: absolute;
        top: 68px;
        left: 0;
        width: 100%;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        padding: 16px 22px;
        background: var(--surface);
        backdrop-filter: blur(20px);
        border: 1px solid var(--border-strong);
        border-radius: 18px;
        box-shadow: 0 20px 45px rgba(0, 0, 0, 0.28);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s ease;
    }

    .nav-links.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    .nav-links li {
        width: 100%;
        padding: 4px 0;
    }

    .nav-link {
        display: inline-flex;
        width: fit-content;
        padding: 8px 2px;
        font-size: 14px;
    }

    .nav-link::after {
        bottom: 2px;
        height: 2px;
    }

    .menu-toggle.active span:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }

    .menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }

    .menu-toggle.active span:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }
}