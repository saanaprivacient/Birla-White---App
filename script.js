// UI-only script (no application functionality implemented as requested)
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".escalation-btn, .app-card");
  buttons.forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
    });
  });
});
