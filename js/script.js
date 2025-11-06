const links = document.querySelectorAll(".sidebar nav a");
const pages = document.querySelectorAll(".page");

links.forEach(link => {
  link.addEventListener("click", () => {
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    pages.forEach(page => page.classList.add("hidden"));
    document.querySelector(link.getAttribute("href")).classList.remove("hidden");
  });
});
