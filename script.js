const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

const bookLinks = document.querySelectorAll(".card-actions a, .hero-card a");

bookLinks.forEach((link) => {
  link.addEventListener("click", () => {
    link.classList.add("clicked");
    setTimeout(() => link.classList.remove("clicked"), 180);
  });
});
