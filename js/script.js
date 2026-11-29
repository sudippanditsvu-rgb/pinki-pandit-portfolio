
/* =========================================
   PINKI PANDIT - PORTFOLIO
   NAVIGATION AND INTERACTION
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const themeToggle = document.getElementById("themeToggle");
    const navLinks = document.getElementById("navLinks");
    const backToTop = document.getElementById("backToTop");
    const heroSection = document.getElementById("home");
    const navItems = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        navItems.forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
                menuToggle.focus();
            }
        });

        document.addEventListener("click", function (event) {
            if (
                navLinks.classList.contains("active") &&
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 1000) closeMenu();
        });
    }

    function updateHeader() {
        if (header) header.classList.toggle("scrolled", window.scrollY > 20);
    }

    function updateBackToTop() {
        if (!backToTop || !heroSection) return;

        const isVisible = heroSection.getBoundingClientRect().bottom <= 0;
        backToTop.classList.toggle("is-visible", isVisible);
        backToTop.setAttribute("aria-hidden", String(!isVisible));
        backToTop.tabIndex = isVisible ? 0 : -1;
    }

    function setActiveLink(sectionId) {
        navItems.forEach(function (link) {
            const isActive = link.getAttribute("href") === "#" + sectionId;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            const visible = entries
                .filter(function (entry) { return entry.isIntersecting; })
                .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });

            if (visible.length) setActiveLink(visible[0].target.id);
        }, {
            rootMargin: "-25% 0px -55% 0px",
            threshold: [0.01, 0.25, 0.5]
        });

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    updateHeader();
    updateBackToTop();
    window.addEventListener("scroll", function () {
        updateHeader();
        updateBackToTop();
    }, { passive: true });

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });
        });
    }

    if (themeToggle) {
        const savedTheme = localStorage.getItem("pinki-theme");
        const initialTheme = savedTheme === "light" ? "light" : "dark";

        function setTheme(theme) {
            const isLight = theme === "light";

            document.documentElement.dataset.theme = theme;
            themeToggle.setAttribute("aria-pressed", String(isLight));
            themeToggle.setAttribute(
                "aria-label",
                isLight ? "Switch to dark theme" : "Switch to light theme"
            );
            localStorage.setItem("pinki-theme", theme);
        }

        let activePointerId = null;
        let pointerStartY = 0;
        let pointerDragged = false;
        let suppressClick = false;
        let pullAnimationTimeout;

        function getNextTheme() {
            return document.documentElement.dataset.theme === "light" ? "dark" : "light";
        }

        function setPullDistance(distance) {
            themeToggle.style.setProperty("--pull-distance", distance + "px");
        }

        function animatePull() {
            setPullDistance(24);
            setTheme(getNextTheme());

            window.clearTimeout(pullAnimationTimeout);
            pullAnimationTimeout = window.setTimeout(function () {
                setPullDistance(0);
            }, 180);
        }

        setTheme(initialTheme);

        themeToggle.addEventListener("pointerdown", function (event) {
            if (event.button !== 0) return;

            window.clearTimeout(pullAnimationTimeout);
            activePointerId = event.pointerId;
            pointerStartY = event.clientY;
            pointerDragged = false;
            suppressClick = false;
            setPullDistance(0);
            themeToggle.classList.add("is-dragging");
            themeToggle.setPointerCapture(event.pointerId);
        });

        themeToggle.addEventListener("pointermove", function (event) {
            if (event.pointerId !== activePointerId) return;

            const distance = Math.max(0, Math.min(event.clientY - pointerStartY, 36));
            setPullDistance(distance);
            if (distance >= 18) pointerDragged = true;
        });

        function finishPull(event) {
            if (event.pointerId !== activePointerId) return;

            const shouldToggle = pointerDragged;
            activePointerId = null;
            pointerDragged = false;
            themeToggle.classList.remove("is-dragging");
            setPullDistance(0);

            if (shouldToggle) {
                setTheme(getNextTheme());
                suppressClick = true;
                event.preventDefault();
            }
        }

        themeToggle.addEventListener("pointerup", finishPull);
        themeToggle.addEventListener("pointercancel", function (event) {
            if (event.pointerId !== activePointerId) return;

            activePointerId = null;
            pointerDragged = false;
            themeToggle.classList.remove("is-dragging");
            setPullDistance(0);
        });

        themeToggle.addEventListener("click", function (event) {
            if (suppressClick && event.detail !== 0) {
                event.preventDefault();
                suppressClick = false;
                return;
            }

            suppressClick = false;
            animatePull();
        });
    }

    // =====================================
    // 3D PORTRAIT INTERACTION
    // =====================================

    const heroVisual = document.querySelector(".hero-visual");
    const portraitCard = document.querySelector(".portrait-card");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const supportsFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;


    if (
        heroVisual &&
        portraitCard &&
        !reduceMotion &&
        supportsFinePointer
    ) {

        heroVisual.addEventListener("pointermove", function (event) {
            const visualRect = heroVisual.getBoundingClientRect();
            const cardRect = portraitCard.getBoundingClientRect();
            const mouseX = event.clientX - cardRect.left;
            const mouseY = event.clientY - cardRect.top;

            const centerX = cardRect.width / 2;
            const centerY = cardRect.height / 2;

            const rotateX = ((mouseY - centerY) / centerY) * -8;
            const rotateY = ((mouseX - centerX) / centerX) * 8;

            portraitCard.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            heroVisual.style.setProperty(
                "--light-x",
                `${((event.clientX - visualRect.left) / visualRect.width) * 100}%`
            );

            heroVisual.style.setProperty(
                "--light-y",
                `${((event.clientY - visualRect.top) / visualRect.height) * 100}%`
            );
            heroVisual.classList.add("is-illuminated");

            portraitCard.style.setProperty(
                "--mouse-x",
                `${(mouseX / cardRect.width) * 100}%`
            );

            portraitCard.style.setProperty(
                "--mouse-y",
                `${(mouseY / cardRect.height) * 100}%`
            );

        });


        heroVisual.addEventListener("pointerleave", function () {
            portraitCard.style.transform = "rotateX(0deg) rotateY(0deg)";
            heroVisual.classList.remove("is-illuminated");
        });

    }



    // =====================================
    // SCROLL REVEAL
    // =====================================

    const revealElements = document.querySelectorAll(
        "main section.reveal"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (section) {

            section.classList.add("reveal");

            revealObserver.observe(section);

        });

    } else {

        revealElements.forEach(function (section) {

            section.classList.add("visible");

        });

    }

    document.querySelectorAll(".profile-image, .about-profile-image")
        .forEach(function (image) {
            function showImageFallback() {
                image.hidden = true;

                const imageFrame = image.closest(
                    ".portrait-card, .about-portrait"
                );

                if (imageFrame) {
                    imageFrame.classList.add("image-unavailable");
                }
            }

            image.addEventListener("error", showImageFallback);

            if (image.complete && image.naturalWidth === 0) {
                showImageFallback();
            }
        });

});
