// Footer current year
const currentYearEl = document.getElementById("currentYear");
if (currentYearEl) currentYearEl.textContent = new Date().getFullYear();

// Navbar scroll effect
window.addEventListener("scroll", function () {
    const navbar = document.getElementById("navbar");
    const scrollTop = document.getElementById("scrollTop");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
        scrollTop.classList.add("active");
    } else {
        navbar.classList.remove("scrolled");
        scrollTop.classList.remove("active");
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: "smooth",
            });

            // Close mobile menu if open
            const navbarCollapse = document.querySelector(".navbar-collapse");
            if (navbarCollapse.classList.contains("show")) {
                navbarCollapse.classList.remove("show");
            }
        }
    });
});

// Animated counters
const animateCounters = () => {
    const counters = document.querySelectorAll(".stat-number");
    const speed = 200;

    counters.forEach((counter) => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(animateCounters, 20);
        } else {
            counter.innerText = target + (target === 24 ? "h" : "+");
        }
    });
};

// Trigger counters when section is in view
const observerOptions = {
    threshold: 0.5,
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsSection = document.querySelector(".stats-section");
if (statsSection) {
    observer.observe(statsSection);
}

// Form validation and submission
const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
        e.stopPropagation();
        contactForm.classList.add("was-validated");
        return;
    }

    // Show loading state
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual EmailJS or backend integration)
    setTimeout(() => {
        submitBtn.classList.remove("loading");
        submitBtn.disabled = false;
        formSuccess.classList.remove("d-none");
        contactForm.reset();
        contactForm.classList.remove("was-validated");

        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.classList.add("d-none");
        }, 5000);
    }, 2000);
});

// Phone mask
const telefoneInput = document.getElementById("telefone");
telefoneInput.addEventListener("input", function (e) {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 11) {
        value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
        value = value.replace(/(\d)(\d{4})$/, "$1-$2");
        e.target.value = value;
    }
});

// Add animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll(
        ".service-card, .testimonial-card",
    );

    elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
};

// Initialize elements with opacity 0
document
    .querySelectorAll(".service-card, .testimonial-card")
    .forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);