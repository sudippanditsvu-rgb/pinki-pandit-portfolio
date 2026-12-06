/* =========================================
   PINKI PANDIT - INTELLIGENT PORTFOLIO
   KINETIC TEXT, ORBIT MOTION, AOS & FILTERS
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

    /* -------------------------------------
       1. KINETIC ROLE TYPEWRITER
    ------------------------------------- */
    const kineticElement = document.getElementById("kineticRoleText");
    const roles = [
        "ELECTRICAL ENGINEER",
        "ACTING SUPERVISOR // FAURECIA",
        "LEAN & TPM SPECIALIST",
        "WELDING & QUALITY LEADER"
    ];

    if (kineticElement) {
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = false;

        function typeLoop() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                charIndex--;
                kineticElement.textContent = currentRole.substring(0, charIndex);
            } else {
                charIndex++;
                kineticElement.textContent = currentRole.substring(0, charIndex);
            }

            let delay = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentRole.length) {
                delay = 1900;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 320;
            }

            window.setTimeout(typeLoop, delay);
        }

        window.setTimeout(typeLoop, 1800);
    }

    /* -------------------------------------
       2. INTERACTIVE EXPERTISE FILTERING
    ------------------------------------- */
    const filterChips = document.querySelectorAll(".filter-chip");
    const expertiseCards = document.querySelectorAll(".expertise-card");

    filterChips.forEach(function (chip) {
        chip.addEventListener("click", function () {
            const selected = chip.dataset.filter;

            filterChips.forEach(function (btn) {
                btn.classList.remove("active");
            });
            chip.classList.add("active");

            expertiseCards.forEach(function (card) {
                const matches = selected === "all" || card.dataset.category === selected;
                card.classList.toggle("is-hidden", !matches);
            });
        });
    });

    /* -------------------------------------
       3. NAVIGATION & SCROLL SPY
    ------------------------------------- */
    function closeMenu() {
        if (!menuToggle || !navLinks) return;
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");
            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navItems.forEach(function (link) {
            link.addEventListener("click", closeMenu);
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
            threshold: [0.05, 0.3]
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
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* -------------------------------------
       4. THEME PULL CORD INTERACTION
    ------------------------------------- */
    if (themeToggle) {
        const savedTheme = localStorage.getItem("pinki-theme");
        const initialTheme = savedTheme === "light" ? "light" : "dark";

        function setTheme(theme) {
            const isLight = theme === "light";
            document.documentElement.dataset.theme = theme;
            themeToggle.setAttribute("aria-pressed", String(isLight));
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
            themeToggle.classList.add("is-dragging");
            themeToggle.setPointerCapture(event.pointerId);
        });

        themeToggle.addEventListener("pointermove", function (event) {
            if (event.pointerId !== activePointerId) return;
            const distance = Math.max(0, Math.min(event.clientY - pointerStartY, 36));
            setPullDistance(distance);
            if (distance >= 18) pointerDragged = true;
        });

        themeToggle.addEventListener("pointerup", function (event) {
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

    /* -------------------------------------
       5. 3D PORTRAIT TILT & SPOTLIGHT
    ------------------------------------- */
    const heroVisual = document.querySelector(".hero-visual");
    const portraitCard = document.querySelector(".portrait-card");
    const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (heroVisual && portraitCard && supportsFinePointer) {
        heroVisual.addEventListener("pointermove", function (event) {
            const visualRect = heroVisual.getBoundingClientRect();
            const cardRect = portraitCard.getBoundingClientRect();
            const mouseX = event.clientX - cardRect.left;
            const mouseY = event.clientY - cardRect.top;

            const centerX = cardRect.width / 2;
            const centerY = cardRect.height / 2;

            const rotateX = ((mouseY - centerY) / centerY) * -9;
            const rotateY = ((mouseX - centerX) / centerX) * 9;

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
        });

        heroVisual.addEventListener("pointerleave", function () {
            portraitCard.style.transform = "rotateX(0deg) rotateY(0deg)";
            heroVisual.classList.remove("is-illuminated");
        });
    }

    /* -------------------------------------
       6. AOS STAGGERED SCROLL REVEAL & FALLBACK
    ------------------------------------- */
    const revealElements = document.querySelectorAll("main section.reveal");
    const aosElements = document.querySelectorAll("[data-aos]");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        revealElements.forEach(function (section) {
            revealObserver.observe(section);
        });

        const aosObserver = new IntersectionObserver(function (entries, observer) {
            let batchIndex = 0;
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const delay = Math.min(batchIndex * 90, 450);
                    batchIndex++;
                    window.setTimeout(function () {
                        entry.target.classList.add("aos-in");
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        aosElements.forEach(function (el) {
            aosObserver.observe(el);
        });
    } else {
        revealElements.forEach(function (s) { s.classList.add("visible"); });
        aosElements.forEach(function (el) { el.classList.add("aos-in"); });
    }

    document.querySelectorAll(".profile-image, .about-profile-image")
        .forEach(function (image) {
            function showImageFallback() {
                image.hidden = true;
                const imageFrame = image.closest(".portrait-card, .about-portrait");
                if (imageFrame) imageFrame.classList.add("image-unavailable");
            }

            image.addEventListener("error", showImageFallback);
            if (image.complete && image.naturalWidth === 0) showImageFallback();
        });
});