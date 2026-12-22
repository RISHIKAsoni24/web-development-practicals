// 1. Global Cursor Spotlight & Magnetic Hover Ring
const cursorRing = document.getElementById("cursorRing");

document.addEventListener("pointermove", (e) => {
    document.documentElement.style.setProperty("--cx", `${e.clientX}px`);
    document.documentElement.style.setProperty("--cy", `${e.clientY}px`);

    if (cursorRing) {
        cursorRing.style.left = `${e.clientX}px`;
        cursorRing.style.top = `${e.clientY}px`;
    }
});

// Expand cursor ring when hovering over interactive elements
const interactiveElements = document.querySelectorAll("a, button, input, textarea, .spotlight-card");
interactiveElements.forEach((el) => {
    el.addEventListener("pointerenter", () => cursorRing && cursorRing.classList.add("hover-active"));
    el.addEventListener("pointerleave", () => cursorRing && cursorRing.classList.remove("hover-active"));
});

// 2. Local Card Cursor Spotlight Tracking
document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--lx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--ly", `${e.clientY - rect.top}px`);
    });
});

// 3. Project Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        projectCards.forEach((card) => {
            const matches = filter === "all" || card.getAttribute("data-category") === filter;
            card.style.display = matches ? "block" : "none";
        });
    });
});

// 4. Interactive Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const msg = document.getElementById("senderMsg").value.trim();
    const feedback = document.getElementById("formFeedback");

    if (!name || !email.includes("@") || !msg) {
        feedback.style.color = "#fb7185";
        feedback.textContent = "Error: Please enter your name, a valid email, and a message.";
        return;
    }

    feedback.style.color = "#34d399";
    feedback.textContent = `Message transmitted! Thank you, ${name} — Rishika Soni will get back to you soon.`;
    this.reset();
});