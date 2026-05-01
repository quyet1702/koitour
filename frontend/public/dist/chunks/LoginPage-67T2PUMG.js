import {
  createToken,
  login,
  loginEmail
} from "./chunk-CPGMUQA6.js";
import {
  apiRequest,
  clearAuthToken,
  isAuthenticated,
  setAuthToken
} from "./chunk-OJS5DHN5.js";
import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/pages/LoginPage.tsx
var import_react3 = __toESM(require_react(), 1);

// src/components/ui/Input.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var Input = import_react.default.forwardRef(function Input2({ className = "", ...props }, ref) {
  const mergedClassName = ["form-control", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref, className: mergedClassName, ...props });
});

// src/components/ui/Button.tsx
var import_react2 = __toESM(require_react(), 1);
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var Button = import_react2.default.forwardRef(function Button2({ className = "", ...props }, ref) {
  const mergedClassName = ["btn", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { ref, className: mergedClassName, ...props });
});

// src/pages/LoginPage.tsx
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var LoginPage = () => {
  const [identifier, setIdentifier] = (0, import_react3.useState)("");
  const [password, setPassword] = (0, import_react3.useState)("");
  const [remember, setRemember] = (0, import_react3.useState)(false);
  const [showPassword, setShowPassword] = (0, import_react3.useState)(false);
  const [errors, setErrors] = (0, import_react3.useState)({});
  const [formError, setFormError] = (0, import_react3.useState)(null);
  const [isSubmitting, setIsSubmitting] = (0, import_react3.useState)(false);
  const [isCheckingAuth, setIsCheckingAuth] = (0, import_react3.useState)(false);
  const normalizedIdentifier = (0, import_react3.useMemo)(() => identifier.trim(), [identifier]);
  const isEmail = (0, import_react3.useMemo)(() => normalizedIdentifier.includes("@"), [normalizedIdentifier]);
  (0, import_react3.useEffect)(() => {
    if (typeof window === "undefined")
      return;
    const raw = window.location.hash.startsWith("#") ? window.location.hash.slice(1) : window.location.hash;
    if (!raw)
      return;
    const params = new URLSearchParams(raw);
    const token = params.get("token");
    if (!token)
      return;
    const redirect = params.get("redirect") || "/dashboard";
    setAuthToken(token, remember ? "local" : "session");
    window.history.replaceState({}, "", "/login");
    window.location.assign(redirect);
  }, [remember]);
  (0, import_react3.useEffect)(() => {
    if (typeof window === "undefined")
      return;
    if (!isAuthenticated())
      return;
    let cancelled = false;
    setIsCheckingAuth(true);
    setFormError(null);
    apiRequest("/api/v1/auth/me", { method: "GET" }).then(() => {
      if (cancelled)
        return;
      window.location.assign("/dashboard");
    }).catch((err) => {
      if (cancelled)
        return;
      const apiErr = err;
      if (apiErr?.status === 401)
        clearAuthToken();
    }).finally(() => {
      if (cancelled)
        return;
      setIsCheckingAuth(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const validate = () => {
    const next = {};
    if (!normalizedIdentifier)
      next.identifier = "Vui l\xF2ng nh\u1EADp email ho\u1EB7c s\u1ED1 \u0111i\u1EC7n tho\u1EA1i.";
    if (!password)
      next.password = "Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u.";
    if (normalizedIdentifier && isEmail) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedIdentifier.toLowerCase());
      if (!ok)
        next.identifier = "Vui l\xF2ng nh\u1EADp email h\u1EE3p l\u1EC7.";
    }
    if (normalizedIdentifier && !isEmail) {
      const ok = /^(\+?84|0)\d{9,10}$/.test(normalizedIdentifier.replace(/\s+/g, ""));
      if (!ok)
        next.identifier = "Vui l\xF2ng nh\u1EADp s\u1ED1 \u0111i\u1EC7n tho\u1EA1i h\u1EE3p l\u1EC7.";
    }
    return next;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || isCheckingAuth)
      return;
    setFormError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0)
      return;
    setIsSubmitting(true);
    try {
      await apiRequest("/sanctum/csrf-cookie", { method: "GET", auth: false });
      if (isEmail) {
        await loginEmail({ email: normalizedIdentifier.toLowerCase(), password });
      } else {
        await login({ phone: normalizedIdentifier.replace(/\s+/g, ""), password });
      }
      const deviceName = typeof navigator !== "undefined" && navigator.userAgent ? navigator.userAgent.slice(0, 255) : "web";
      const tokenRes = await createToken({
        ...isEmail ? { email: normalizedIdentifier.toLowerCase() } : { phone: normalizedIdentifier.replace(/\s+/g, "") },
        password,
        device_name: deviceName
      });
      setAuthToken(tokenRes.data.token, remember ? "local" : "session");
      window.location.assign("/dashboard");
    } catch (err) {
      const apiErr = err;
      setFormError(apiErr?.message || "Kh\xF4ng th\u1EC3 \u0111\u0103ng nh\u1EADp, vui l\xF2ng th\u1EED l\u1EA1i.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleGoogleLogin = () => {
    const redirect = encodeURIComponent("/dashboard");
    window.location.assign(`/oauth/google?redirect=${redirect}`);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("section", { className: "login__viewport", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "container-fluid login__container", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "login__panel", role: "region", "aria-label": "\u0110\u0103ng nh\u1EADp", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "login__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "login__brand", "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "login__k", children: "K" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h1", { className: "login__title", children: "\u0110\u0102NG NH\u1EACP" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("form", { id: "login-form", className: "login__form needs-validation", method: "post", noValidate: true, onSubmit: handleSubmit, children: [
      formError && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "alert alert-danger login__alert", role: "alert", "aria-live": "polite", children: formError }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "login__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { className: "visually-hidden", htmlFor: "identifier", children: "Email ho\u1EB7c s\u1ED1 \u0111i\u1EC7n tho\u1EA1i" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Input,
          {
            id: "identifier",
            name: "identifier",
            type: "text",
            inputMode: "email",
            autoComplete: "username",
            className: `form-control login__input${errors.identifier ? " is-invalid" : ""}`,
            placeholder: "Email ho\u1EB7c s\u1ED1 \u0111i\u1EC7n tho\u1EA1i",
            value: identifier,
            onChange: (e) => setIdentifier(e.target.value),
            disabled: isSubmitting || isCheckingAuth
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "invalid-feedback", children: errors.identifier || "Vui l\xF2ng nh\u1EADp email ho\u1EB7c s\u1ED1 \u0111i\u1EC7n tho\u1EA1i." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "login__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { className: "visually-hidden", htmlFor: "password", children: "M\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "login__control", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            Input,
            {
              id: "password",
              name: "password",
              type: showPassword ? "text" : "password",
              autoComplete: "current-password",
              className: `form-control login__input login__input--password${errors.password ? " is-invalid" : ""}`,
              placeholder: "M\u1EADt kh\u1EA9u",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              disabled: isSubmitting || isCheckingAuth
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            Button,
            {
              className: "btn login__toggle",
              type: "button",
              "aria-label": showPassword ? "\u1EA8n m\u1EADt kh\u1EA9u" : "Hi\u1EC7n m\u1EADt kh\u1EA9u",
              "aria-pressed": showPassword,
              onClick: () => setShowPassword((v) => !v),
              disabled: isSubmitting || isCheckingAuth,
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "login__toggleText", children: showPassword ? "\u1EA8n" : "Hi\u1EC7n" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "invalid-feedback", children: errors.password || "Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "login__metaRow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "form-check login__remember", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "input",
            {
              className: "form-check-input login__check",
              type: "checkbox",
              value: "1",
              id: "remember",
              name: "remember",
              checked: remember,
              onChange: (e) => setRemember(e.target.checked),
              disabled: isSubmitting || isCheckingAuth
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { className: "form-check-label login__checkLabel", htmlFor: "remember", children: "Nh\u1EDB m\u1EADt kh\u1EA9u" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "a",
          {
            className: "login__forgot",
            href: "/forgot-password",
            "data-transition-link": "",
            "aria-label": "Qu\xEAn m\u1EADt kh\u1EA9u",
            children: "Qu\xEAn m\u1EADt kh\u1EA9u?"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "login__divider", role: "separator", "aria-label": "Ho\u1EB7c", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "login__dividerLine", "aria-hidden": true }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "login__dividerText", children: "Ho\u1EB7c" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "login__dividerLine", "aria-hidden": true })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "login__social", role: "group", "aria-label": "\u0110\u0103ng nh\u1EADp b\u1EB1ng t\xE0i kho\u1EA3n kh\xE1c", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Button,
          {
            type: "button",
            className: "login__socialBtn",
            "aria-label": "\u0110\u0103ng nh\u1EADp v\u1EDBi Google",
            onClick: handleGoogleLogin,
            disabled: isSubmitting || isCheckingAuth,
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("picture", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("source", { type: "image/webp", srcSet: "/public/assets/images/icon-google.webp" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "img",
                {
                  src: "/public/assets/images/icon-google.png",
                  width: "31",
                  height: "31",
                  loading: "lazy",
                  alt: ""
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          Button,
          {
            type: "button",
            className: "login__socialBtn",
            "aria-label": "\u0110\u0103ng nh\u1EADp v\u1EDBi Apple",
            disabled: isSubmitting || isCheckingAuth,
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("picture", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("source", { type: "image/webp", srcSet: "/public/assets/images/icon-apple.webp" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "img",
                {
                  src: "/public/assets/images/icon-apple.png",
                  width: "29",
                  height: "35",
                  loading: "lazy",
                  alt: ""
                }
              )
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Button, { type: "submit", className: "btn login__submit", "data-submit": "", disabled: isSubmitting || isCheckingAuth, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "login__submitText", "data-submit-text": "", children: isSubmitting ? "\u0110ang \u0111\u0103ng nh\u1EADp..." : isCheckingAuth ? "\u0110ang ki\u1EC3m tra \u0111\u0103ng nh\u1EADp..." : "\u0110\u0103ng nh\u1EADp" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "span",
          {
            className: `spinner-border spinner-border-sm login__spinner${isSubmitting || isCheckingAuth ? "" : " d-none"}`,
            "aria-hidden": true
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "login__footer", children: [
        "Ch\u01B0a c\xF3 t\xE0i kho\u1EA3n Focus? ",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "a",
          {
            className: "login__footerLink",
            href: "/register",
            "data-transition-link": "",
            "data-transition-nav-early-ms": "500",
            children: "\u0110\u0103ng k\xFD ngay"
          }
        )
      ] })
    ] })
  ] }) }) });
};
LoginPage.pageTitle = "\u0110\u0103ng nh\u1EADp";
export {
  LoginPage
};
//# sourceMappingURL=LoginPage-67T2PUMG.js.map
