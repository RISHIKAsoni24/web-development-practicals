document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const status = document.getElementById("formStatus");
    status.style.color = "#059669";
    status.style.marginTop = "10px";
    status.textContent = `Thank you, ${name}! Your message has been received.`;
    this.reset();
});
