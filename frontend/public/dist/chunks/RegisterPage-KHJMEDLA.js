import {
  register
} from "./chunk-CPGMUQA6.js";
import "./chunk-OJS5DHN5.js";
import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/pages/RegisterPage.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var RegisterPage = () => {
  const [fullName, setFullName] = (0, import_react.useState)("");
  const [email, setEmail] = (0, import_react.useState)("");
  const [phone, setPhone] = (0, import_react.useState)("");
  const [password, setPassword] = (0, import_react.useState)("");
  const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
  const [terms, setTerms] = (0, import_react.useState)(false);
  const [showPassword, setShowPassword] = (0, import_react.useState)(false);
  const [showConfirmPassword, setShowConfirmPassword] = (0, import_react.useState)(false);
  const [errors, setErrors] = (0, import_react.useState)({});
  const [formError, setFormError] = (0, import_react.useState)(null);
  const [success, setSuccess] = (0, import_react.useState)(null);
  const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
  const normalizedEmail = (0, import_react.useMemo)(() => email.trim().toLowerCase(), [email]);
  const normalizedPhone = (0, import_react.useMemo)(() => phone.trim(), [phone]);
  const validate = () => {
    const next = {};
    if (!fullName.trim())
      next.fullName = "Vui l\xF2ng nh\u1EADp h\u1ECD t\xEAn \u0111\u1EA7y \u0111\u1EE7.";
    const hasEmail = normalizedEmail.length > 0;
    const hasPhone = normalizedPhone.length > 0;
    if (!hasEmail && !hasPhone) {
      next.email = "Vui l\xF2ng nh\u1EADp email ho\u1EB7c s\u1ED1 \u0111i\u1EC7n tho\u1EA1i.";
      next.phone = "Vui l\xF2ng nh\u1EADp email ho\u1EB7c s\u1ED1 \u0111i\u1EC7n tho\u1EA1i.";
    }
    if (hasEmail) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);
      if (!ok)
        next.email = "Vui l\xF2ng nh\u1EADp email h\u1EE3p l\u1EC7.";
    }
    if (hasPhone) {
      const ok = /^(\+?84|0)\d{9,10}$/.test(normalizedPhone.replace(/\s+/g, ""));
      if (!ok)
        next.phone = "Vui l\xF2ng nh\u1EADp s\u1ED1 \u0111i\u1EC7n tho\u1EA1i h\u1EE3p l\u1EC7.";
    }
    if (!password) {
      next.password = "Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u.";
    } else if (password.length < 8) {
      next.password = "M\u1EADt kh\u1EA9u t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1.";
    }
    if (!confirmPassword) {
      next.confirmPassword = "Vui l\xF2ng x\xE1c nh\u1EADn m\u1EADt kh\u1EA9u.";
    } else if (confirmPassword !== password) {
      next.confirmPassword = "M\u1EADt kh\u1EA9u x\xE1c nh\u1EADn ch\u01B0a kh\u1EDBp.";
    }
    if (!terms)
      next.terms = "B\u1EA1n c\u1EA7n \u0111\u1ED3ng \xFD \u0111i\u1EC1u kho\u1EA3n \u0111\u1EC3 ti\u1EBFp t\u1EE5c.";
    return next;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting)
      return;
    setFormError(null);
    setSuccess(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0)
      return;
    setIsSubmitting(true);
    try {
      await register({
        email: normalizedEmail || void 0,
        phone: normalizedPhone || void 0,
        password,
        password_confirmation: confirmPassword
      });
      setSuccess("T\u1EA1o t\xE0i kho\u1EA3n th\xE0nh c\xF4ng. \u0110ang chuy\u1EC3n sang trang \u0111\u0103ng nh\u1EADp...");
      setTimeout(() => {
        window.location.assign("/login");
      }, 700);
    } catch (err) {
      const apiErr = err;
      const next = {};
      if (apiErr?.errors?.email?.[0])
        next.email = apiErr.errors.email[0];
      if (apiErr?.errors?.phone?.[0])
        next.phone = apiErr.errors.phone[0];
      if (apiErr?.errors?.password?.[0])
        next.password = apiErr.errors.password[0];
      setErrors(next);
      setFormError(apiErr?.message || "Kh\xF4ng th\u1EC3 \u0111\u0103ng k\xFD, vui l\xF2ng th\u1EED l\u1EA1i.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "register__viewport", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "container-fluid register__container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "register__panel", role: "region", "aria-label": "\u0110\u0103ng k\xFD", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "register__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "register__brand", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "register__k", children: "K" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "register__title", children: "\u0110\u0102NG K\xDD" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "register__subtitle", children: "T\u1EA1o t\xE0i kho\u1EA3n \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u h\xE0nh tr\xECnh c\xF9ng KoiTour" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { id: "register-form", className: "register__form needs-validation", noValidate: true, onSubmit: handleSubmit, children: [
      formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "alert alert-danger register__alert", role: "alert", "aria-live": "polite", children: formError }),
      success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "alert alert-success register__alert register__alert--success", role: "status", "aria-live": "polite", children: success }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "register__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "fullName", children: "H\u1ECD t\xEAn \u0111\u1EA7y \u0111\u1EE7" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            id: "fullName",
            name: "fullName",
            type: "text",
            autoComplete: "name",
            className: `form-control register__input${errors.fullName ? " is-invalid" : ""}`,
            placeholder: "H\u1ECD t\xEAn \u0111\u1EA7y \u0111\u1EE7",
            value: fullName,
            onChange: (e) => setFullName(e.target.value),
            disabled: isSubmitting
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.fullName || "Vui l\xF2ng nh\u1EADp h\u1ECD t\xEAn \u0111\u1EA7y \u0111\u1EE7." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "register__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "email", children: "Email" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            id: "email",
            name: "email",
            type: "email",
            inputMode: "email",
            autoComplete: "email",
            className: `form-control register__input${errors.email ? " is-invalid" : ""}`,
            placeholder: "Email (t\xF9y ch\u1ECDn)",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            disabled: isSubmitting
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.email || "Vui l\xF2ng nh\u1EADp email h\u1EE3p l\u1EC7." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "register__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "phone", children: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            id: "phone",
            name: "phone",
            type: "tel",
            inputMode: "tel",
            autoComplete: "tel",
            className: `form-control register__input${errors.phone ? " is-invalid" : ""}`,
            placeholder: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i (t\xF9y ch\u1ECDn)",
            value: phone,
            onChange: (e) => setPhone(e.target.value),
            disabled: isSubmitting
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.phone || "Vui l\xF2ng nh\u1EADp s\u1ED1 \u0111i\u1EC7n tho\u1EA1i h\u1EE3p l\u1EC7." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "register__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "password", children: "M\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "register__control", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              id: "password",
              name: "password",
              type: showPassword ? "text" : "password",
              autoComplete: "new-password",
              className: `form-control register__input register__input--password${errors.password ? " is-invalid" : ""}`,
              placeholder: "M\u1EADt kh\u1EA9u",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              disabled: isSubmitting
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "btn register__toggle",
              type: "button",
              "aria-label": showPassword ? "\u1EA8n m\u1EADt kh\u1EA9u" : "Hi\u1EC7n m\u1EADt kh\u1EA9u",
              "aria-pressed": showPassword,
              onClick: () => setShowPassword((v) => !v),
              disabled: isSubmitting,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "register__toggleText", children: showPassword ? "\u1EA8n" : "Hi\u1EC7n" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.password || "M\u1EADt kh\u1EA9u t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "register__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "confirmPassword", children: "X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "register__control", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              id: "confirmPassword",
              name: "confirmPassword",
              type: showConfirmPassword ? "text" : "password",
              autoComplete: "new-password",
              className: `form-control register__input register__input--password${errors.confirmPassword ? " is-invalid" : ""}`,
              placeholder: "X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u",
              value: confirmPassword,
              onChange: (e) => setConfirmPassword(e.target.value),
              disabled: isSubmitting
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "btn register__toggle",
              type: "button",
              "aria-label": showConfirmPassword ? "\u1EA8n m\u1EADt kh\u1EA9u" : "Hi\u1EC7n m\u1EADt kh\u1EA9u",
              "aria-pressed": showConfirmPassword,
              onClick: () => setShowConfirmPassword((v) => !v),
              disabled: isSubmitting,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "register__toggleText", children: showConfirmPassword ? "\u1EA8n" : "Hi\u1EC7n" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.confirmPassword || "M\u1EADt kh\u1EA9u x\xE1c nh\u1EADn ch\u01B0a kh\u1EDBp." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "form-check register__terms", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            className: `form-check-input register__check m-0${errors.terms ? " is-invalid" : ""}`,
            type: "checkbox",
            value: "1",
            id: "terms",
            name: "terms",
            checked: terms,
            onChange: (e) => setTerms(e.target.checked),
            disabled: isSubmitting
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "form-check-label register__checkLabel", htmlFor: "terms", children: [
          "T\xF4i \u0111\u1ED3ng \xFD v\u1EDBi ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "register__termsLink", href: "#", children: "\u0111i\u1EC1u kho\u1EA3n" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.terms || "B\u1EA1n c\u1EA7n \u0111\u1ED3ng \xFD \u0111i\u1EC1u kho\u1EA3n \u0111\u1EC3 ti\u1EBFp t\u1EE5c." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "submit", className: "btn register__submit", "data-submit": "", disabled: isSubmitting, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "register__submitText", "data-submit-text": "", children: isSubmitting ? "\u0110ang x\u1EED l\xFD..." : "T\u1EA1o t\xE0i kho\u1EA3n" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "span",
          {
            className: `spinner-border spinner-border-sm register__spinner${isSubmitting ? "" : " d-none"}`,
            "aria-hidden": true
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "register__footer", children: [
        "\u0110\xE3 c\xF3 t\xE0i kho\u1EA3n?",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "register__footerLink", href: "/login", "data-transition-link": "", children: "\u0110\u0103ng nh\u1EADp" })
      ] })
    ] })
  ] }) }) });
};
RegisterPage.pageTitle = "\u0110\u0103ng k\xFD";
export {
  RegisterPage
};
//# sourceMappingURL=RegisterPage-KHJMEDLA.js.map
