// Show a message when the portfolio loads
window.addEventListener("load", function () {
    console.log("Portfolio website loaded successfully!");
});

// Smooth scroll for navigation links
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));

        section.scrollIntoView({
            behavior: "smooth"
        });
    });
});