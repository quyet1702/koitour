(() => {
  const transition = window.KoiTourPageTransition;

  const normalizeEmail = (value) => String(value ?? "").trim();

  const isValidEmail = (value) => {
    const v = normalizeEmail(value);
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  };

  const setAlert = (el, text) => {
    if (!(el instanceof HTMLElement)) return;
    if (!text) {
      el.classList.add("d-none");
      el.textContent = "";
      return;
    }
    el.textContent = text;
    el.classList.remove("d-none");
  };

  const getFeedbackEl = (input) => {
    if (!(input instanceof HTMLElement)) return null;
    const wrapper = input.closest(".forgot__field");
    if (!wrapper) return null;
    return wrapper.querySelector(".invalid-feedback");
  };

  const init = () => {
    const body = document.body;
    requestAnimationFrame(() => {
      body.classList.remove("is-preload");
    });

    transition?.preloadCloud?.();
    transition?.openIfNeeded?.();
    transition?.attachCloudTransitionLinks?.();

    const form = document.getElementById("forgot-form");
    if (!(form instanceof HTMLFormElement)) return;

    const email = form.querySelector("#email");
    const submitButton = form.querySelector("[data-submit]");
    const submitText = form.querySelector("[data-submit-text]");
    const spinner = form.querySelector(".forgot__spinner");
    const alertError = form.querySelector(".forgot__alert.alert-danger");
    const alertSuccess = form.querySelector(".forgot__alert--success");

    const shouldShowValidation = () => form.dataset.submitted === "1";

    const setFieldState = (el, valid, message) => {
      if (!(el instanceof HTMLInputElement)) return;
      const feedback = getFeedbackEl(el);

      el.setCustomValidity(valid ? "" : message);

      const show = shouldShowValidation();
      const invalid = show && !valid;
      const ok = show && valid;

      el.classList.toggle("is-invalid", invalid);
      el.classList.toggle("is-valid", ok);
      el.setAttribute("aria-invalid", invalid ? "true" : "false");

      if (feedback) {
        if (message && invalid) feedback.textContent = message;
      }
    };

    const validateEmail = () => {
      if (!(email instanceof HTMLInputElement)) return true;
      const v = normalizeEmail(email.value);
      const valid = v.length > 0 && isValidEmail(v);
      setFieldState(email, valid, v.length === 0 ? "Vui lòng nhập email." : "Email chưa đúng định dạng.");
      return valid;
    };

    if (email instanceof HTMLInputElement) {
      email.addEventListener("input", () => {
        validateEmail();
      });
      email.addEventListener("blur", () => {
        validateEmail();
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.dataset.submitted = "1";
      form.classList.add("was-validated");

      setAlert(alertSuccess, "");
      setAlert(alertError, "");

      const valid = validateEmail();
      if (!valid) {
        setAlert(alertError, "Vui lòng nhập email hợp lệ để tiếp tục.");
        if (email instanceof HTMLElement) email.focus({ preventScroll: true });
        return;
      }

      if (submitButton instanceof HTMLButtonElement) submitButton.disabled = true;
      if (spinner instanceof HTMLElement) spinner.classList.remove("d-none");
      if (submitText instanceof HTMLElement) submitText.textContent = "Đang gửi yêu cầu...";

      const delayMs = Number.parseInt(form.dataset.fakeDelayMs ?? "900", 10);
      const safeDelayMs = Number.isFinite(delayMs) ? Math.max(0, delayMs) : 900;

      await new Promise((r) => window.setTimeout(r, safeDelayMs));

      if (submitButton instanceof HTMLButtonElement) submitButton.disabled = false;
      if (spinner instanceof HTMLElement) spinner.classList.add("d-none");
      if (submitText instanceof HTMLElement) submitText.textContent = "Gửi liên kết đặt lại";

      if (email instanceof HTMLInputElement) {
        email.value = "";
        email.classList.remove("is-valid", "is-invalid");
        email.setCustomValidity("");
        email.setAttribute("aria-invalid", "false");
      }

      form.classList.remove("was-validated");
      form.dataset.submitted = "0";

      // Tránh lộ thông tin email có tồn tại hay không (best practice bảo mật).
      setAlert(
        alertSuccess,
        "Nếu email tồn tại trong hệ thống, bạn sẽ nhận được liên kết đặt lại mật khẩu trong vài phút."
      );
    });
  };

  window.KoiTourForgotPassword = {
    init,
    __test: {
      isValidEmail,
      normalizeEmail,
      setAlert,
    },
  };

  init();
})();
