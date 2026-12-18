const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    "Здравствуйте! Хочу узнать о защите поверхности PPF-плёнкой.",
    `Имя: ${data.get("name")}`,
    `Телефон: ${data.get("phone")}`,
    `Интересует: ${data.get("service")}`
  ].join("\\n");

  const whatsappUrl = `https://wa.me/77777540797?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  document.querySelector(".form-status").textContent = "Открылся WhatsApp с подготовленной заявкой.";
});