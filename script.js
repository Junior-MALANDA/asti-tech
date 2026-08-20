/* =========================================================
   ASTI — JAVASCRIPT PRINCIPAL
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. ANIMATION AU DÉFILEMENT
    ===================================================== */

    const animatedElements = document.querySelectorAll(
        ".about, .statistics, .services, .why, .how, .realisations, .testimonials, .contact, footer, .service-card, .why-card, .step, .testimonial, .realisation-card"
    );

    const scrollObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("scroll-show");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    animatedElements.forEach((element) => {

        element.classList.add("scroll-hidden");

        scrollObserver.observe(element);

    });


    /* =====================================================
       2. ANIMATION DU HERO
    ===================================================== */

    const heroContent = document.querySelector(".hero-content");
    const heroImage = document.querySelector(".hero-image");

    if (heroContent) {
        heroContent.classList.add("hero-animation");
    }

    if (heroImage) {
        heroImage.classList.add("hero-image-animation");
    }


    /* =====================================================
       3. ANIMATION DES ICÔNES ASTI
    ===================================================== */

    const officeIcons = document.querySelectorAll(".office-icon");

    officeIcons.forEach((icon, index) => {

        icon.style.animationDelay = `${index * 0.15}s`;

    });


    /* =====================================================
       4. EFFET DES BOUTONS
    ===================================================== */

    const buttons = document.querySelectorAll(
        ".btn, .nav-button"
    );

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            button.classList.add("button-clicked");

            setTimeout(() => {

                button.classList.remove("button-clicked");

            }, 250);

        });

    });


    /* =====================================================
       5. NAVIGATION FLUIDE
    ===================================================== */

    const navigationLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    navigationLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") {
                return;
            }

            const target = document.querySelector(targetID);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =====================================================
       6. PARALLAXE DE L'ORDINATEUR
       
       IMPORTANT :
       On conserve la rotation CSS de -3deg.
    ===================================================== */

    const hero = document.querySelector(".hero");
    const computer = document.querySelector(".computer");

    if (hero && computer && window.matchMedia("(min-width: 951px)").matches) {

        hero.addEventListener("mousemove", (event) => {

            const rect = hero.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) /
                rect.width - 0.5;

            const y =
                (event.clientY - rect.top) /
                rect.height - 0.5;

            computer.style.transform =
                `translate(${x * 8}px, ${y * 8}px) rotate(-3deg)`;

        });

        hero.addEventListener("mouseleave", () => {

            computer.style.transform =
                "translate(0, 0) rotate(-3deg)";

        });

    }


    /* =====================================================
       7. ANIMATION DES ETAPES
    ===================================================== */

    const steps = document.querySelectorAll(".step");

    steps.forEach((step) => {

        step.addEventListener("mouseenter", () => {

            steps.forEach((otherStep) => {

                otherStep.classList.remove("step-active");

            });

            step.classList.add("step-active");

        });

    });


    /* =====================================================
       8. COMPTEURS DES STATISTIQUES
    ===================================================== */

    const statistics = document.querySelectorAll(
        ".stat strong"
    );

    function animateCounter(element) {

        const original = element.textContent.trim();

        let target;

        if (original.includes("7j/7")) {
            target = 7;
        } else {
            target = parseInt(
                original.replace(/\D/g, ""),
                10
            );
        }

        if (isNaN(target)) {
            return;
        }

        let suffix = "";

        if (original.includes("%")) {
            suffix = "%";
        } else if (original.includes("+")) {
            suffix = "+";
        } else if (original.includes("j/7")) {
            suffix = "j/7";
        }

        const duration = 1400;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const current = Math.floor(
                progress * target
            );

            element.textContent =
                current + suffix;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                element.textContent =
                    target + suffix;

            }

        }

        requestAnimationFrame(updateCounter);
    }


    const statisticsObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.7
            }
        );


    statistics.forEach((stat) => {

        statisticsObserver.observe(stat);

    });


    /* =====================================================
       9. ANNEE AUTOMATIQUE
    ===================================================== */

    const copyright =
        document.querySelector(".copyright");

    if (copyright) {

        copyright.textContent =
            `©️ ${new Date().getFullYear()} ASTI — Tous droits réservés.`;

    }


    /* =====================================================
       10. MESSAGE CONSOLE
    ===================================================== */

    console.log(
        "ASTI — Site chargé avec succès 🚀"
    );

});


/* =========================================================
   11. ENVOI WHATSAPP
   Nom + besoin
========================================================= */

function envoyerWhatsApp() {

    const nomElement =
        document.getElementById("nom");

    const besoinElement =
        document.getElementById("besoin");

    if (!nomElement || !besoinElement) {

        console.error(
            "Les champs nom ou besoin sont introuvables."
        );

        return;

    }

    const nom =
        nomElement.value.trim();

    const besoin =
        besoinElement.value.trim();


    if (nom === "" || besoin === "") {

        alert(
            "Veuillez remplir tous les champs."
        );

        return;

    }


    const numero =
        "242065735981";


    const message =
        `Bonjour ASTI 👋

Je m'appelle ${nom}.

J'aimerais avoir des informations concernant :
${besoin}

Merci.`;


    const url =
        `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;


    window.open(url, "_blank");

}