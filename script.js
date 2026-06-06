// JavaScript is optional for the menu as CSS hover can handle it
// If you want to add toggle functionality for mobile
document.addEventListener("DOMContentLoaded", function () {
    const venueMenu = document.querySelector(".nav-links li");
    venueMenu.addEventListener("click", function () {
        this.querySelector(".dropdown").classList.toggle("show");
    });
});