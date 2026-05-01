(() => {
  const body = document.body;
  requestAnimationFrame(() => {
    body.classList.remove("is-preload");
  });

  const transition = window.KoiTourPageTransition;
  transition?.preloadCloud?.();
  transition?.openIfNeeded?.();
  transition?.attachCloudTransitionLinks?.();

  const form = document.getElementById("login-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      form.classList.add("was-validated");

      const inputs = form.querySelectorAll("input");
      for (const input of inputs) {
        const valid = input.checkValidity();
        input.classList.toggle("is-invalid", !valid);
        input.classList.toggle("is-valid", valid);
      }
    });
  }

  const toggleButton = document.querySelector("[data-toggle-password]");
  const toggleLabel = document.querySelector("[data-toggle-password-text]");
  const passwordInput = document.getElementById("password");

  if (toggleButton && toggleLabel && passwordInput) {
    const sync = () => {
      const hidden = passwordInput.type === "password";
      toggleButton.setAttribute("aria-pressed", hidden ? "false" : "true");
      toggleButton.setAttribute("aria-label", hidden ? "Hiện mật khẩu" : "Ẩn mật khẩu");
      toggleLabel.textContent = hidden ? "Hiện" : "Ẩn";
    };

    toggleButton.addEventListener("click", () => {
      passwordInput.type = passwordInput.type === "password" ? "text" : "password";
      sync();
      passwordInput.focus({ preventScroll: true });
    });

    sync();
  }
})();
