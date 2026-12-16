
/* =========================================
   DIPESH TIMILSINA - PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       TYPING ANIMATION
    ===================================== */

    const words = [
        "BIM Graduate",
        "Web Developer",
        "Aspiring IT Professional",
        "Building Digital Experiences"
    ];

    const typing = document.getElementById("typing");

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        if (!typing) return;

        const current = words[wordIndex];

        if (!deleting) {

            typing.textContent = current.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === current.length) {

                deleting = true;

                setTimeout(typeEffect, 1700);
                return;

            }

        } else {

            typing.textContent = current.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {

                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;

            }

        }

        setTimeout(typeEffect, deleting ? 35 : 85);

    }

    typeEffect();


    /* =====================================
       DARK / LIGHT MODE
    ===================================== */

    const themeButton = document.getElementById("theme-toggle");

    const themeIcon = themeButton?.querySelector("i");

    function setTheme(theme) {

        const isLight = theme === "light";

        document.body.classList.toggle("light", isLight);

        if (themeIcon) {

            themeIcon.className = isLight
                ? "fa-solid fa-sun"
                : "fa-solid fa-moon";

        }

        themeButton?.setAttribute(
            "aria-label",
            isLight ? "Switch to dark mode" : "Switch to light mode"
        );

        const themeMeta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (themeMeta) {
            themeMeta.setAttribute(
                "content",
                isLight ? "#f5f8fc" : "#0b1220"
            );
        }

    }

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    setTheme(savedTheme);

    themeButton?.addEventListener("click", () => {

        const newTheme = document.body.classList.contains("light")
            ? "dark"
            : "light";

        setTheme(newTheme);

        try {
            localStorage.setItem("portfolio-theme", newTheme);
        } catch (error) {
            // Theme still works if storage is unavailable.
        }

    });


    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const hamburger = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    function closeMenu() {

        navLinks?.classList.remove("active");
        hamburger?.classList.remove("active");

        hamburger?.setAttribute("aria-expanded", "false");
        hamburger?.setAttribute("aria-label", "Open navigation menu");

    }

    hamburger?.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        hamburger.classList.toggle("active", isOpen);

        hamburger.setAttribute("aria-expanded", String(isOpen));

        hamburger.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("click", (event) => {

        if (
            navLinks?.classList.contains("active") &&
            !event.target.closest(".navbar")
        ) {
            closeMenu();
        }

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    /* =====================================
       SCROLL REVEAL
    ===================================== */

    const sections = document.querySelectorAll(".section");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.08
            }
        );

        sections.forEach(section => {
            revealObserver.observe(section);
        });

    } else {

        sections.forEach(section => {
            section.classList.add("show");
        });

    }


    /* =====================================
       ACTIVE NAVIGATION
    ===================================== */

    const navItems = document.querySelectorAll(".nav-links a");

    const pageSections = document.querySelectorAll(
        "section[id]"
    );

    if ("IntersectionObserver" in window) {

        const navigationObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navItems.forEach(link => {

                            const isActive =
                                link.getAttribute("href") === "#" + currentId;

                            link.classList.toggle("active", isActive);

                        });

                    }

                });

            },
            {
                rootMargin: "-25% 0px -65% 0px"
            }
        );

        pageSections.forEach(section => {
            navigationObserver.observe(section);
        });

    }


    /* =====================================
       PROFILE IMAGE 3D TILT
    ===================================== */

    const profileCard = document.querySelector(".image-circle");

    const supportsFinePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (profileCard && supportsFinePointer.matches) {

        profileCard.addEventListener("mousemove", (event) => {

            const rect = profileCard.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 12;

            const rotateX = ((rect.height / 2 - y) / rect.height) * 12;

            profileCard.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });

        profileCard.addEventListener("mouseleave", () => {

            profileCard.style.transform =
                "rotateX(0deg) rotateY(0deg)";

        });

    }


    /* =====================================
       NAVBAR SCROLL EFFECT
    ===================================== */

    const header = document.querySelector(".site-header");

    function updateHeader() {

        if (!header) return;

        header.style.boxShadow = window.scrollY > 40
            ? "0 15px 40px rgba(0,0,0,0.35)"
            : "";

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =====================================
       CONTACT FORM
    ===================================== */

    const contactForm = document.getElementById("contact-form");

    contactForm?.addEventListener("submit", (event) => {

        event.preventDefault();

        alert(
            "Thank you for your interest! The contact form is not connected to a messaging service yet. Please contact me through my social links."
        );

    });


    /* =====================================
       CONSOLE MESSAGE
    ===================================== */

    console.log(
        "%cWelcome to Dipesh's Portfolio 🚀",
        "color:#38bdf8;font-size:20px;font-weight:bold;"
    );

});
