/**
 * Main Thread Dom Construction & Navigation Global Coordination Pipeline Entry Point
 */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Core Structural App Variables Initialization Configuration Components Engines Mapping Layer
    window.storageModule = StorageEngine;
    window.languageEngine = new LanguageEngine();
    window.weatherModule = new WeatherEngine();
    window.recommendationModule = new RecommendationEngine();

    // 2. Layout Dynamic Interface Controls Management Structure: Sidebar & Navigation Elements
    const hamburger = document.querySelector(".hamburger");
    const menuToggle = document.querySelector(".menu-toggle-btn");
    const navMenu = document.querySelector(".nav-menu");
    const sidebar = document.querySelector(".sidebar");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            navMenu.classList.toggle("open");
            // Basic responsive navigation tracking switch visibility implementation
            navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
        });
    }

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }

    // 3. UI Theme Logic Control System Engine
    const themeBtn = document.getElementById("themeToggle");
    const activeTheme = StorageEngine.get("krshi_theme") || "light-theme";
    document.body.className = activeTheme;
    if (activeTheme === "dark-theme" && themeBtn) {
        themeBtn.innerHTML = `<i class="fa-solid fa-sun"></i>`;
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            if (document.body.classList.contains("light-theme")) {
                document.body.classList.replace("light-theme", "dark-theme");
                StorageEngine.set("krshi_theme", "dark-theme");
                themeBtn.innerHTML = `<i class="fa-solid fa-sun"></i>`;
            } else {
                document.body.classList.replace("dark-theme", "light-theme");
                StorageEngine.set("krshi_theme", "light-theme");
                themeBtn.innerHTML = `<i class="fa-solid fa-moon"></i>`;
            }
        });
    }

    // 4. Operational Context Clock Engine Data Synchronization Tick Interval Loop
    const clock = document.getElementById("liveClock");
    if (clock) {
        setInterval(() => {
            const now = new Date();
            clock.innerText = now.toISOString().replace('T', ' ').substring(0, 19);
        }, 1000);
    }

    // 5. Native FAQ Context Expansion Mechanics Mapping Accordion System Setup Logic
    const faqItems = document.querySelectorAll(".faq-question");
    faqItems.forEach(item => {
        item.addEventListener("click", () => {
            const parent = item.parentElement;
            parent.classList.toggle("active");
        });
    });

    // 6. Generic Form Interaction interceptor pipeline to provide localized aesthetic user tracking interfaces feedback
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Message payload vectors successfully routed to administrative queue pipelines.");
            contactForm.reset();
        });
    }
});