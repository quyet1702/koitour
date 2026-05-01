import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/pages/LoginPage.tsx
var import_react2 = __toESM(require_react(), 1);

// src/components/ui/Input.jsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var Input = import_react.default.forwardRef(function Input2({ className = "", ...props }, ref) {
  const mergedClassName = ["form-control", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref, className: mergedClassName, ...props });
});
Input.displayName = "Input";

// src/pages/LoginPage.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var LoginPage = ({ initialData }) => {
  const [data, setData] = (0, import_react2.useState)(initialData);
  const [isRefreshing, setIsRefreshing] = (0, import_react2.useState)(false);
  const handleRefresh = () => {
    setIsRefreshing(true);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("section", { className: "login__viewport", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "container-fluid login__container", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "login__panel", role: "region", "aria-label": "\u0110\u0103ng nh\u1EADp", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "login__header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "login__brand", "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "login__k", children: "K" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "login__title", children: "\u0110\u0102NG NH\u1EACP" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("form", { id: "login-form", className: "login__form needs-validation", method: "post", noValidate: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "div",
        {
          className: "alert alert-danger login__alert d-none",
          role: "alert",
          "aria-live": "polite"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "login__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "visually-hidden", htmlFor: "phone", children: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            id: "phone",
            name: "phone",
            type: "tel",
            inputMode: "tel",
            autoComplete: "tel",
            className: "form-control login__input",
            placeholder: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i",
            required: true
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "invalid-feedback", children: "Vui l\xF2ng nh\u1EADp s\u1ED1 \u0111i\u1EC7n tho\u1EA1i." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "login__field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "visually-hidden", htmlFor: "password", children: "M\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "login__control", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            Input,
            {
              id: "password",
              name: "password",
              type: "password",
              autoComplete: "current-password",
              className: "form-control login__input login__input--password",
              placeholder: "M\u1EADt kh\u1EA9u",
              required: true
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              className: "btn login__toggle",
              type: "button",
              "data-toggle-password": "",
              "aria-label": "Hi\u1EC7n m\u1EADt kh\u1EA9u",
              "aria-pressed": false,
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "login__toggleText", "data-toggle-password-text": "", children: "Hi\u1EC7n" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "invalid-feedback", children: "Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "login__metaRow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "form-check login__remember", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              className: "form-check-input login__check",
              type: "checkbox",
              value: "1",
              id: "remember",
              name: "remember"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "form-check-label login__checkLabel", htmlFor: "remember", children: "Nh\u1EDB m\u1EADt kh\u1EA9u" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "a",
          {
            className: "login__forgot",
            href: "forgot-password.html",
            "data-transition-link": "",
            "aria-label": "Qu\xEAn m\u1EADt kh\u1EA9u",
            children: "Qu\xEAn m\u1EADt kh\u1EA9u?"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "login__divider", role: "separator", "aria-label": "Ho\u1EB7c", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "login__dividerLine", "aria-hidden": true }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "login__dividerText", children: "Ho\u1EB7c" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "login__dividerLine", "aria-hidden": true })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "login__social", role: "group", "aria-label": "\u0110\u0103ng nh\u1EADp b\u1EB1ng t\xE0i kho\u1EA3n kh\xE1c", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "login__socialBtn",
            "aria-label": "\u0110\u0103ng nh\u1EADp v\u1EDBi Google",
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("picture", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("source", { type: "image/webp", srcSet: "/public/assets/images/icon-google.webp" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "login__socialBtn",
            "aria-label": "\u0110\u0103ng nh\u1EADp v\u1EDBi Apple",
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("picture", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("source", { type: "image/webp", srcSet: "/public/assets/images/icon-apple.webp" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { type: "submit", className: "btn login__submit", "data-submit": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "login__submitText", "data-submit-text": "", children: "\u0110\u0103ng nh\u1EADp" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "span",
          {
            className: "spinner-border spinner-border-sm login__spinner d-none",
            "aria-hidden": true
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "login__footer", children: [
        "Ch\u01B0a c\xF3 t\xE0i kho\u1EA3n Focus? ",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
//# sourceMappingURL=LoginPage-V54L66HD.js.map
