// Contact form alert
function sendMessage(e) {
    e.preventDefault();
    alert("Message sent successfully!");
}

// Scroll animation
const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    faders.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
});