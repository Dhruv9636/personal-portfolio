
// ═══════════════════════════════════════
// NAVBAR - Scroll Effect & Mobile Toggle
// ═══════════════════════════════════════
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// ═══════════════════════════════════════
// TYPING EFFECT
// ═══════════════════════════════════════
const typingTexts = [
    "stunning websites",
    "responsive web apps",
    "modern UIs",
    "pixel-perfect designs",
    "React applications",
    "Next.js projects"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typingText');

function typeEffect() {
    const currentText = typingTexts[textIndex];

    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentText.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// ═══════════════════════════════════════
// SCROLL ANIMATIONS
// ═══════════════════════════════════════
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            const skillBar = entry.target.querySelector('.skill-bar');
            if (skillBar) {
                const width = skillBar.getAttribute('data-width');
                setTimeout(() => {
                    skillBar.style.width = width + '%';
                }, 300);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ═══════════════════════════════════════
// SMOOTH SCROLL
// ═══════════════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = target.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ═══════════════════════════════════════
// CONTACT FORM
// ═══════════════════════════════════════

const contactForm = document.getElementById("contactForm");
const contactMsg = document.getElementById("contactMsg");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json"
            }
        });

        if (response.ok) {
            contactMsg.className = "msg-box msg-success";
            contactMsg.textContent =
                "✅ Message sent successfully! I'll get back to you soon.";

            contactForm.reset();
        } else {
            contactMsg.className = "msg-box msg-error";
            contactMsg.textContent =
                "❌ Something went wrong. Please try again.";
        }
    } catch (error) {
        contactMsg.className = "msg-box msg-error";
        contactMsg.textContent =
            "❌ Network error. Please try again.";
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message 🚀";

    setTimeout(() => {
        contactMsg.className = "hide";
    }, 5000);
});



// ═══════════════════════════════════════
// ACTIVE NAV LINK HIGHLIGHT
// ═══════════════════════════════════════
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + current) {
            link.style.color = 'var(--accent-blue)';
        }
    });
});
