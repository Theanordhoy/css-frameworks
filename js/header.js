const hamburgerButton = document.getElementById("mobile-menu");

hamburgerButton.addEventListener("click", function () {
  const navMenu = document.getElementById("nav-menu");
  navMenu.classList.toggle("hidden");
});
