function toggleMenu() {
  const navLinks = document.getElementById("nav-links");
  const overlay = document.getElementById("overlay");

  navLinks.classList.toggle("show");

  if (navLinks.classList.contains("show")) {
    overlay.style.display = "block";
  } else {
    overlay.style.display = "none";
  }
}

// Close menu when overlay is clicked
document.getElementById("overlay").addEventListener("click", () => {
  document.getElementById("nav-links").classList.remove("show");
  document.getElementById("overlay").style.display = "none";
});
