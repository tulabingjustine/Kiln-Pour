// ===== 1. HEADER ===== //
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");
if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
}

// ===== 5. NOTIFY SECTION ===== //
const notifyForm = document.querySelector("#notify-form");
const emailInput = document.querySelector("#email");
const notifyMessage = document.querySelector("[data-notify-message]");

if (notifyForm && emailInput && notifyMessage) {
  notifyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (email.length <= 3 || !email.includes("@") || !email.includes(".")) {
      notifyMessage.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
    }

    notifyMessage.textContent = "Thanks — you're on the list for batch release notes.";
    notifyForm.reset();
  });
}
