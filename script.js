// Mobile menu: show or hide the links when the Menu button is clicked
const menuButton = document.getElementById("menubutton");
const navLinks = document.getElementById("navlinks");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});