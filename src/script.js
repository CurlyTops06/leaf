const headerNav = document.querySelector("#mobile-menu");
const toggleMenu = document.querySelector(".toggle_menu");

toggleMenu.addEventListener("click", () => {
  console.log("click");
  headerNav.classList.toggle("open");
  headerNav.classList.toggle("hidden");
  toggleMenu.classList.toggle("open");
});
