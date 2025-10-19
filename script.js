// Select the hamburger icon and the navigation links
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

// When the hamburger is clicked, toggle the visibility of the menu
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});
