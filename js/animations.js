document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach((item) => observer.observe(item));

  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const open = button.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".faq-item button").forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        other.querySelector("b").textContent = "+";
        const otherAnswer = other.closest(".faq-item").querySelector(".faq-answer");
        otherAnswer.hidden = true;
      });

      if (!open) {
        button.setAttribute("aria-expanded", "true");
        button.querySelector("b").textContent = "−";
        answer.hidden = false;
      }
    });
  });
});