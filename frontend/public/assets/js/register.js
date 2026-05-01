(() => {
  const body = document.body;
  requestAnimationFrame(() => {
    body.classList.remove("is-preload");
  });

  const transition = window.KoiTourPageTransition;
  transition?.preloadCloud?.();
  transition?.openIfNeeded?.();
  transition?.attachCloudTransitionLinks?.();

  const toggles = document.querySelectorAll("[data-toggle-password]");
  for (const toggleButton of toggles) {
    if (!(toggleButton instanceof HTMLButtonElement)) continue;
    const target = toggleButton.getAttribute("data-toggle-target");
    if (!target) continue;

    const passwordInput = document.querySelector(target);
    if (!(passwordInput instanceof HTMLInputElement)) continue;

    const toggleLabel =
      toggleButton.querySelector("[data-toggle-password-text]") ?? toggleButton;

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

  const form = document.getElementById("register-form");
  if (!(form instanceof HTMLFormElement)) return;

  const fullName = form.querySelector("#fullName");
  const email = form.querySelector("#email");
  const phone = form.querySelector("#phone");
  const password = form.querySelector("#password");
  const confirmPassword = form.querySelector("#confirmPassword");
  const terms = form.querySelector("#terms");
  const submitButton = form.querySelector("[data-submit]");
  const submitText = form.querySelector("[data-submit-text]");
  const spinner = form.querySelector(".register__spinner");
  const alertError = form.querySelector(".register__alert.alert-danger");
  const alertSuccess = form.querySelector(".register__alert--success");

  const fields = [fullName, email, phone, password, confirmPassword, terms].filter(
    (x) => x instanceof HTMLElement
  );

  const getFeedbackEl = (input) => {
    if (!(input instanceof HTMLElement)) return null;
    const wrapper = input.closest(".register__field, .register__control, .register__terms");
    if (!wrapper) return null;
    return wrapper.querySelector(".invalid-feedback");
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

  const normalizePhone = (value) => {
    let v = String(value ?? "").trim().replace(/[\s.-]/g, "");
    if (v.startsWith("+84")) v = `0${v.slice(3)}`;
    else if (v.startsWith("84")) v = `0${v.slice(2)}`;
    v = v.replace(/\D/g, "");
    return v;
  };

  const isValidVNPhone = (value) => {
    const v = normalizePhone(value);
    return /^(0)(3|5|7|8|9)\d{8}$/.test(v);
  };

  const isStrongPassword = (value) => {
    const v = String(value ?? "");
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/.test(v);
  };

  const isValidEmail = (value) => {
    const v = String(value ?? "").trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  };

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

  const validateFullName = () => {
    if (!(fullName instanceof HTMLInputElement)) return true;
    const v = fullName.value.trim();
    const valid = v.length > 0;
    setFieldState(fullName, valid, "Vui lòng nhập họ tên đầy đủ.");
    return valid;
  };

  const validateEmail = () => {
    if (!(email instanceof HTMLInputElement)) return true;
    const v = email.value.trim();
    const valid = v.length > 0 && isValidEmail(v);
    setFieldState(email, valid, v.length === 0 ? "Vui lòng nhập email." : "Email chưa đúng định dạng.");
    return valid;
  };

  const validatePhone = () => {
    if (!(phone instanceof HTMLInputElement)) return true;
    const v = phone.value.trim();
    const valid = v.length > 0 && isValidVNPhone(v);
    setFieldState(
      phone,
      valid,
      v.length === 0 ? "Vui lòng nhập số điện thoại." : "Số điện thoại Việt Nam chưa hợp lệ."
    );
    return valid;
  };

  const validatePassword = () => {
    if (!(password instanceof HTMLInputElement)) return true;
    const v = password.value;
    const valid = v.length > 0 && isStrongPassword(v);
    setFieldState(
      password,
      valid,
      v.length === 0
        ? "Vui lòng nhập mật khẩu."
        : "Mật khẩu tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt."
    );
    return valid;
  };

  const validateConfirmPassword = () => {
    if (!(confirmPassword instanceof HTMLInputElement)) return true;
    if (!(password instanceof HTMLInputElement)) return true;
    const v = confirmPassword.value;
    const valid = v.length > 0 && v === password.value;
    setFieldState(
      confirmPassword,
      valid,
      v.length === 0 ? "Vui lòng xác nhận mật khẩu." : "Mật khẩu xác nhận chưa khớp."
    );
    return valid;
  };

  const validateTerms = () => {
    if (!(terms instanceof HTMLInputElement)) return true;
    const valid = terms.checked;
    setFieldState(terms, valid, "Bạn cần đồng ý điều khoản để tiếp tục.");
    return valid;
  };

  const validateAll = () => {
    const a = validateFullName();
    const b = validateEmail();
    const c = validatePhone();
    const d = validatePassword();
    const e = validateConfirmPassword();
    const f = validateTerms();
    return a && b && c && d && e && f;
  };

  for (const field of fields) {
    if (!(field instanceof HTMLInputElement)) continue;

    const eventName = field.type === "checkbox" ? "change" : "input";
    field.addEventListener(eventName, () => {
      if (field === phone) validatePhone();
      if (field === email) validateEmail();
      if (field === fullName) validateFullName();
      if (field === password) {
        validatePassword();
        validateConfirmPassword();
      }
      if (field === confirmPassword) validateConfirmPassword();
      if (field === terms) validateTerms();
    });

    field.addEventListener("blur", () => {
      if (field === phone) validatePhone();
      if (field === email) validateEmail();
      if (field === fullName) validateFullName();
      if (field === password) {
        validatePassword();
        validateConfirmPassword();
      }
      if (field === confirmPassword) validateConfirmPassword();
      if (field === terms) validateTerms();
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    form.dataset.submitted = "1";
    form.classList.add("was-validated");

    setAlert(alertSuccess, "");
    setAlert(alertError, "");

    const valid = validateAll();
    if (!valid) {
      setAlert(alertError, "Vui lòng kiểm tra lại thông tin đăng ký.");
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus({ preventScroll: true });
      return;
    }

    if (submitButton instanceof HTMLButtonElement) submitButton.disabled = true;
    if (spinner instanceof HTMLElement) spinner.classList.remove("d-none");
    if (submitText instanceof HTMLElement) submitText.textContent = "Đang tạo tài khoản...";

    await new Promise((r) => window.setTimeout(r, 900));

    if (submitButton instanceof HTMLButtonElement) submitButton.disabled = false;
    if (spinner instanceof HTMLElement) spinner.classList.add("d-none");
    if (submitText instanceof HTMLElement) submitText.textContent = "Tạo tài khoản";

    form.reset();
    form.classList.remove("was-validated");
    form.dataset.submitted = "0";
    for (const field of fields) {
      if (!(field instanceof HTMLInputElement)) continue;
      field.classList.remove("is-valid", "is-invalid");
      field.setCustomValidity("");
    }

    setAlert(alertSuccess, "Đăng ký thành công. Bạn có thể đăng nhập ngay.");
  });
})();
