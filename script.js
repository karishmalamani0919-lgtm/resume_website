
// Mobile navigation menu

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (menuButton && navbar) {
        menuButton.addEventListener("click", function () {
            navbar.classList.toggle("show");
        });
    }

    // Automatically display current year

    const yearElements = document.querySelectorAll(".year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

});
