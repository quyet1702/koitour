import {
  isValidEmail,
  normalizeEmail
} from "./chunk-DFM5KW3T.js";
import {
  Button,
  Input
} from "./chunk-KJ4DU2T7.js";
import {
  resetPassword
} from "./chunk-7J2CV67M.js";
import "./chunk-OJS5DHN5.js";
import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/pages/ResetPasswordPage.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function isValidPassword(value) {
  return value.length >= 8;
}
var ResetPasswordPage = () => {
  const [email, setEmail] = (0, import_react.useState)("");
  const [token, setToken] = (0, import_react.useState)("");
  const [password, setPassword] = (0, import_react.useState)("");
  const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
  const [errors, setErrors] = (0, import_react.useState)({});
  const [formError, setFormError] = (0, import_react.useState)(null);
  const [success, setSuccess] = (0, import_react.useState)(null);
  const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (typeof window === "undefined")
      return;
    const params = new URLSearchParams(window.location.search);
    const e = params.get("email") || "";
    const t = params.get("token") || "";
    setEmail(e);
    setToken(t);
  }, []);
  const normalizedEmail = (0, import_react.useMemo)(() => normalizeEmail(email), [email]);
  const validate = () => {
    const next = {};
    if (!normalizedEmail)
      next.email = "Thi\u1EBFu email.";
    if (normalizedEmail && !isValidEmail(normalizedEmail))
      next.email = "Email kh\xF4ng h\u1EE3p l\u1EC7.";
    if (!token.trim())
      next.token = "Thi\u1EBFu m\xE3 \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u.";
    if (!password)
      next.password = "Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u m\u1EDBi.";
    if (password && !isValidPassword(password))
      next.password = "M\u1EADt kh\u1EA9u t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1.";
    if (!confirmPassword)
      next.confirmPassword = "Vui l\xF2ng x\xE1c nh\u1EADn m\u1EADt kh\u1EA9u.";
    if (confirmPassword && confirmPassword !== password)
      next.confirmPassword = "M\u1EADt kh\u1EA9u x\xE1c nh\u1EADn ch\u01B0a kh\u1EDBp.";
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
      const res = await resetPassword({
        email: normalizedEmail,
        token: token.trim(),
        password,
        password_confirmation: confirmPassword
      });
      setSuccess(res?.message && String(res.message).trim() || "\u0110\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u th\xE0nh c\xF4ng. \u0110ang chuy\u1EC3n v\u1EC1 trang \u0111\u0103ng nh\u1EADp...");
      setTimeout(() => {
        window.location.assign("/login");
      }, 700);
    } catch (err) {
      const apiErr = err;
      if (apiErr?.status === 422) {
        setFormError("Li\xEAn k\u1EBFt \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c \u0111\xE3 h\u1EBFt h\u1EA1n.");
      } else if (apiErr?.status === 429) {
        setFormError("B\u1EA1n thao t\xE1c qu\xE1 nhanh. Vui l\xF2ng th\u1EED l\u1EA1i sau.");
      } else {
        setFormError(apiErr?.message || "Kh\xF4ng th\u1EC3 \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u, vui l\xF2ng th\u1EED l\u1EA1i.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "login__viewport", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "container-fluid login__container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "login__panel", role: "region", "aria-label": "\u0110\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "login__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "login__brand", "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "login__k", children: "K" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "login__title", children: "\u0110\u1EB6T L\u1EA0I M\u1EACT KH\u1EA8U" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", { id: "login-form", className: "login__form needs-validation", method: "post", noValidate: true, onSubmit: handleSubmit, children: [
      formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "alert alert-danger login__alert", role: "alert", "aria-live": "polite", children: formError }),
      success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "alert alert-success login__alert", role: "status", "aria-live": "polite", children: success }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "login__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "email", children: "Email" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          Input,
          {
            id: "email",
            name: "email",
            type: "email",
            inputMode: "email",
            autoComplete: "email",
            className: `form-control login__input${errors.email ? " is-invalid" : ""}`,
            placeholder: "Email",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            disabled: isSubmitting
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.email || "Vui l\xF2ng nh\u1EADp email h\u1EE3p l\u1EC7." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "login__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "token", children: "M\xE3 \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          Input,
          {
            id: "token",
            name: "token",
            type: "text",
            autoComplete: "one-time-code",
            className: `form-control login__input${errors.token ? " is-invalid" : ""}`,
            placeholder: "M\xE3 \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u",
            value: token,
            onChange: (e) => setToken(e.target.value),
            disabled: isSubmitting
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.token || "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "login__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "password", children: "M\u1EADt kh\u1EA9u m\u1EDBi" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          Input,
          {
            id: "password",
            name: "password",
            type: "password",
            autoComplete: "new-password",
            className: `form-control login__input${errors.password ? " is-invalid" : ""}`,
            placeholder: "M\u1EADt kh\u1EA9u m\u1EDBi",
            value: password,
            onChange: (e) => setPassword(e.target.value),
            disabled: isSubmitting
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.password || "M\u1EADt kh\u1EA9u t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "login__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "confirmPassword", children: "X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          Input,
          {
            id: "confirmPassword",
            name: "confirmPassword",
            type: "password",
            autoComplete: "new-password",
            className: `form-control login__input${errors.confirmPassword ? " is-invalid" : ""}`,
            placeholder: "X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u",
            value: confirmPassword,
            onChange: (e) => setConfirmPassword(e.target.value),
            disabled: isSubmitting
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback", children: errors.confirmPassword || "M\u1EADt kh\u1EA9u x\xE1c nh\u1EADn ch\u01B0a kh\u1EDBp." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { type: "submit", className: "btn login__submit", "data-submit": "", disabled: isSubmitting, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "login__submitText", "data-submit-text": "", children: isSubmitting ? "\u0110ang c\u1EADp nh\u1EADt..." : "C\u1EADp nh\u1EADt m\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `spinner-border spinner-border-sm login__spinner${isSubmitting ? "" : " d-none"}`, "aria-hidden": true })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "login__footer", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "login__footerLink", href: "/login", "data-transition-link": "", children: "Quay l\u1EA1i \u0111\u0103ng nh\u1EADp" }) })
    ] })
  ] }) }) });
};
ResetPasswordPage.pageTitle = "\u0110\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u";
export {
  ResetPasswordPage,
  isValidPassword
};
//# sourceMappingURL=ResetPasswordPage-6CAT7THB.js.map
