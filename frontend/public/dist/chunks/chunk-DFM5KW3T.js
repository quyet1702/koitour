import {
  Button,
  Input
} from "./chunk-KJ4DU2T7.js";
import {
  requestPasswordReset
} from "./chunk-7J2CV67M.js";
import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/pages/ForgotPasswordPage.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function normalizeEmail(value) {
  return value.trim().toLowerCase();
}
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(value));
}
function extractTurnstileSiteKey(initialData) {
  if (!initialData || typeof initialData !== "object")
    return null;
  const v = initialData;
  if (!v.turnstileSiteKey || typeof v.turnstileSiteKey !== "string")
    return null;
  const trimmed = v.turnstileSiteKey.trim();
  return trimmed ? trimmed : null;
}
var DEFAULT_SUCCESS_MESSAGE = "N\u1EBFu email t\u1ED3n t\u1EA1i trong h\u1EC7 th\u1ED1ng, ch\xFAng t\xF4i \u0111\xE3 g\u1EEDi h\u01B0\u1EDBng d\u1EABn \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u. Vui l\xF2ng ki\u1EC3m tra h\u1ED9p th\u01B0 \u0111\u1EBFn (v\xE0 th\u01B0 m\u1EE5c spam).";
var ForgotPasswordPage = ({ initialData }) => {
  const [email, setEmail] = (0, import_react.useState)("");
  const [errors, setErrors] = (0, import_react.useState)({});
  const [formError, setFormError] = (0, import_react.useState)(null);
  const [success, setSuccess] = (0, import_react.useState)(null);
  const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
  const captchaContainerRef = (0, import_react.useRef)(null);
  const captchaWidgetIdRef = (0, import_react.useRef)(null);
  const [captchaToken, setCaptchaToken] = (0, import_react.useState)("");
  const [captchaLoadError, setCaptchaLoadError] = (0, import_react.useState)(null);
  const normalizedEmail = (0, import_react.useMemo)(() => normalizeEmail(email), [email]);
  const siteKey = (0, import_react.useMemo)(() => extractTurnstileSiteKey(initialData), [initialData]);
  (0, import_react.useEffect)(() => {
    if (typeof window === "undefined")
      return;
    if (siteKey)
      return;
    setCaptchaToken("");
    setCaptchaLoadError("Captcha ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5u h\xECnh. Vui l\xF2ng li\xEAn h\u1EC7 qu\u1EA3n tr\u1ECB vi\xEAn ho\u1EB7c th\u1EED l\u1EA1i sau.");
  }, [siteKey]);
  (0, import_react.useEffect)(() => {
    if (typeof window === "undefined")
      return;
    if (!siteKey)
      return;
    if (!captchaContainerRef.current)
      return;
    setCaptchaLoadError(null);
    let cancelled = false;
    let attempts = 0;
    const renderWidget = () => {
      if (cancelled)
        return;
      attempts += 1;
      if (!captchaContainerRef.current)
        return;
      const api = window.turnstile;
      if (!api || typeof api.render !== "function") {
        if (attempts >= 80) {
          setCaptchaLoadError("Kh\xF4ng th\u1EC3 t\u1EA3i captcha. Vui l\xF2ng th\u1EED t\u1EA3i l\u1EA1i trang.");
          return;
        }
        setTimeout(renderWidget, 100);
        return;
      }
      if (captchaWidgetIdRef.current) {
        try {
          api.remove(captchaWidgetIdRef.current);
        } catch {
        }
      }
      const id = api.render(captchaContainerRef.current, {
        sitekey: siteKey,
        size: "flexible",
        callback: (token) => {
          if (cancelled)
            return;
          setCaptchaToken(typeof token === "string" ? token : "");
          setErrors((prev) => ({ ...prev, captcha: void 0 }));
        },
        "expired-callback": () => {
          if (cancelled)
            return;
          setCaptchaToken("");
        },
        "error-callback": () => {
          if (cancelled)
            return;
          setCaptchaToken("");
          setCaptchaLoadError("Captcha g\u1EB7p l\u1ED7i. Vui l\xF2ng th\u1EED l\u1EA1i.");
        }
      });
      captchaWidgetIdRef.current = id;
    };
    renderWidget();
    return () => {
      cancelled = true;
      const api = window.turnstile;
      const widgetId = captchaWidgetIdRef.current;
      captchaWidgetIdRef.current = null;
      if (api && widgetId && typeof api.remove === "function") {
        try {
          api.remove(widgetId);
        } catch {
        }
      }
    };
  }, [siteKey]);
  const validate = () => {
    const next = {};
    if (!normalizedEmail)
      next.email = "Vui l\xF2ng nh\u1EADp email.";
    if (normalizedEmail && !isValidEmail(normalizedEmail))
      next.email = "Vui l\xF2ng nh\u1EADp email h\u1EE3p l\u1EC7.";
    if (!siteKey)
      next.captcha = "Captcha ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5u h\xECnh.";
    if (siteKey && !captchaToken)
      next.captcha = "Vui l\xF2ng x\xE1c nh\u1EADn captcha.";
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
      const res = await requestPasswordReset({ email: normalizedEmail, captcha_token: captchaToken });
      setSuccess(res?.message && String(res.message).trim() || DEFAULT_SUCCESS_MESSAGE);
      const api = typeof window !== "undefined" ? window.turnstile : void 0;
      if (api && typeof api.reset === "function") {
        try {
          api.reset(captchaWidgetIdRef.current ?? void 0);
        } catch {
        }
      }
      setCaptchaToken("");
    } catch (err) {
      const apiErr = err;
      if (apiErr?.status === 422) {
        setFormError("Kh\xF4ng th\u1EC3 x\xE1c minh captcha. Vui l\xF2ng th\u1EED l\u1EA1i.");
        setCaptchaToken("");
      } else if (apiErr?.status === 429) {
        setFormError("B\u1EA1n thao t\xE1c qu\xE1 nhanh. Vui l\xF2ng th\u1EED l\u1EA1i sau.");
        setCaptchaToken("");
      } else {
        setFormError(apiErr?.message || "Kh\xF4ng th\u1EC3 g\u1EEDi y\xEAu c\u1EA7u, vui l\xF2ng th\u1EED l\u1EA1i.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "login__viewport", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "container-fluid login__container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "login__panel", role: "region", "aria-label": "Qu\xEAn m\u1EADt kh\u1EA9u", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "login__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "login__brand", "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "login__k", children: "K" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "login__title", children: "QU\xCAN M\u1EACT KH\u1EA8U" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "login__subtitle", children: "Nh\u1EADp email \u0111\u1EC3 nh\u1EADn li\xEAn k\u1EBFt \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u" })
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
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { "aria-live": "polite", "aria-atomic": "true", children: captchaLoadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "alert alert-warning login__alert", role: "status", children: captchaLoadError }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `login__captcha${errors.captcha ? " is-invalid" : ""}`, ref: captchaContainerRef }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "invalid-feedback d-block", children: errors.captcha || "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { type: "submit", className: "btn login__submit", "data-submit": "", disabled: isSubmitting, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "login__submitText", "data-submit-text": "", children: isSubmitting ? "\u0110ang g\u1EEDi..." : "G\u1EEDi li\xEAn k\u1EBFt \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `spinner-border spinner-border-sm login__spinner${isSubmitting ? "" : " d-none"}`, "aria-hidden": true })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "login__footer", children: [
        "\u0110\xE3 nh\u1EDB m\u1EADt kh\u1EA9u?",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "login__footerLink", href: "/login", "data-transition-link": "", children: "\u0110\u0103ng nh\u1EADp" })
      ] })
    ] })
  ] }) }) });
};
ForgotPasswordPage.pageTitle = "Qu\xEAn m\u1EADt kh\u1EA9u";

export {
  normalizeEmail,
  isValidEmail,
  ForgotPasswordPage
};
//# sourceMappingURL=chunk-DFM5KW3T.js.map
