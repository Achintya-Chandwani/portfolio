/* ══════════════════════════════════════
   EMAILJS INIT — replace with your keys
══════════════════════════════════════ */
(function () {
    if (typeof emailjs !== "undefined") {
        emailjs.init("YOUR_EMAILJS_PUBLIC_KEY");
    }
})();

/* ══════════════════════════════════════
   NAVBAR — HAMBURGER TOGGLE
══════════════════════════════════════ */
const menuIcon   = document.getElementById("menuIcon");
const navLinks   = document.getElementById("navLinks");
const navLinkEls = document.querySelectorAll(".nav-link");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuIcon.classList.toggle("open");
});

navLinkEls.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuIcon.classList.remove("open");
    });
});

/* ══════════════════════════════════════
   NAVBAR — SCROLL SHADOW
══════════════════════════════════════ */
window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 30) {
        navbar.style.boxShadow        = "0 4px 30px rgba(0,0,0,0.55)";
        navbar.style.borderBottomColor = "rgba(167,139,250,0.12)";
    } else {
        navbar.style.boxShadow        = "";
        navbar.style.borderBottomColor = "rgba(255,255,255,0.07)";
    }
});

/* ══════════════════════════════════════
   NAVBAR — ACTIVE LINK HIGHLIGHT on scroll
══════════════════════════════════════ */
(function () {
    const sections = document.querySelectorAll("section[id], div[id]");
    const links    = document.querySelectorAll(".nav-link");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    links.forEach((l) => l.classList.remove("active-link"));
                    const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
                    if (active) active.classList.add("active-link");
                }
            });
        },
        { threshold: 0.4 }
    );

    sections.forEach((s) => observer.observe(s));
})();

/* ══════════════════════════════════════
   HERO CANVAS — PARTICLE NETWORK
══════════════════════════════════════ */
(function () {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H;

    function resize() {
        W = canvas.width  = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const COUNT = Math.min(55, Math.floor((window.innerWidth * window.innerHeight) / 14000));
    const particles = [];

    class Star {
        constructor() { this.reset(); }
        reset() {
            this.x     = Math.random() * W;
            this.y     = Math.random() * H;
            this.vx    = (Math.random() - 0.5) * 0.35;
            this.vy    = (Math.random() - 0.5) * 0.35;
            this.r     = Math.random() * 1.2 + 0.4;
            this.op    = Math.random() * 0.5 + 0.15;
            this.pulse = Math.random() * Math.PI * 2;
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            this.pulse += 0.025;
            if (this.x < 0 || this.x > W) this.vx *= -1;
            if (this.y < 0 || this.y > H) this.vy *= -1;
        }
        draw() {
            const o = this.op + Math.sin(this.pulse) * 0.12;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(192,132,252,${o})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < COUNT; i++) particles.push(new Star());

    (function animate() {
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const d  = Math.sqrt(dx * dx + dy * dy);
                if (d < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(167,139,250,${0.1 * (1 - d / 120)})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    })();
})();

/* ══════════════════════════════════════
   AURORA MOUSE FOLLOW
══════════════════════════════════════ */
document.addEventListener("mousemove", (e) => {
    const el = document.getElementById("auroraFollow");
    if (el) {
        el.style.background =
            `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(167,139,250,0.06), transparent 50%)`;
    }
});

/* ══════════════════════════════════════
   TYPEWRITER EFFECT
══════════════════════════════════════ */
(function () {
    const el = document.getElementById("typewriterText");
    if (!el) return;

    const words = [
        "Competitive Programmer",
        "Problem Solver",
        "Frontend Developer",
        "DSA Enthusiast",
    ];
    let wordIdx  = 0;
    let charIdx  = 0;
    let deleting = false;
    const TYPE_SPEED   = 65;
    const DELETE_SPEED = 40;
    const PAUSE_DELAY  = 1800;

    function tick() {
        const word = words[wordIdx];
        if (!deleting) {
            el.textContent = word.slice(0, ++charIdx);
            if (charIdx === word.length) {
                deleting = true;
                setTimeout(tick, PAUSE_DELAY);
                return;
            }
        } else {
            el.textContent = word.slice(0, --charIdx);
            if (charIdx === 0) {
                deleting = false;
                wordIdx  = (wordIdx + 1) % words.length;
            }
        }
        setTimeout(tick, deleting ? DELETE_SPEED : TYPE_SPEED);
    }
    tick();
})();

/* ══════════════════════════════════════
   SCROLL-TRIGGERED AOS ANIMATIONS
══════════════════════════════════════ */
(function () {
    const elements = document.querySelectorAll("[data-aos]");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.dataset.aosDelay || "0", 10);
                    setTimeout(() => entry.target.classList.add("aos-animate"), delay);
                } else {
                    entry.target.classList.remove("aos-animate");
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
})();

/* ══════════════════════════════════════
   CONTACT FORM — EMAILJS
══════════════════════════════════════ */
const contactForm = document.getElementById("contactForm");
const sendBtn     = document.getElementById("sendBtn");
const formStatus  = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }

        sendBtn.disabled       = true;
        sendBtn.textContent    = "Sending...";
        formStatus.textContent = "";
        formStatus.className   = "form-status";

        await new Promise((r) => setTimeout(r, 900));

        if (typeof emailjs === "undefined") {
            sendBtn.disabled    = false;
            sendBtn.textContent = "Send Message →";
            formStatus.textContent = "⚠ EmailJS not configured. Add your keys to script.js.";
            formStatus.classList.add("error");
            return;
        }

        emailjs
            .send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
                from_name:  contactForm.from_name.value,
                from_email: contactForm.from_email.value,
                subject:    contactForm.subject.value,
                message:    contactForm.message.value,
            })
            .then(() => {
                formStatus.textContent = "✓ Message sent successfully!";
                formStatus.classList.add("success");
                contactForm.reset();
            })
            .catch(() => {
                formStatus.textContent = "✗ Something went wrong. Try again.";
                formStatus.classList.add("error");
            })
            .finally(() => {
                sendBtn.disabled    = false;
                sendBtn.textContent = "Send Message →";
            });
    });
}

/* ══════════════════════════════════════
   SMOOTH SCROLL — offset for fixed navbar
══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
        const target = document.querySelector(anchor.getAttribute("href"));
        if (target) {
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 70;
            window.scrollTo({ top, behavior: "smooth" });
        }
    });
});