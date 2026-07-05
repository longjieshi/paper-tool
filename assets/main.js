const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("is-open", !expanded);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    });
  });
}

document.querySelectorAll("[data-faq]").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (panel) panel.hidden = expanded;
  });
});

document.querySelectorAll("[data-placeholder-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const message = button.dataset.message || "购买渠道确定后替换为真实链接。";
    const originalLabel = button.dataset.originalLabel || button.textContent;
    button.dataset.originalLabel = originalLabel;
    button.setAttribute("aria-label", message);
    button.textContent = message;
    window.setTimeout(() => {
      button.textContent = originalLabel;
      button.removeAttribute("aria-label");
    }, 2600);
  });
});
