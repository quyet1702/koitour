import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/pages/IndexPage.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var IndexPage = ({ initialData }) => {
  const [data, setData] = (0, import_react.useState)(initialData);
  const [isRefreshing, setIsRefreshing] = (0, import_react.useState)(false);
  const handleRefresh = () => {
    setIsRefreshing(true);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "home__viewport", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "container-fluid home__container", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "home__panel", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__panelInner", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__topRow", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__brand", "aria-label": "KoiTour", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "home__mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "home__k", children: "K" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__brandText", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "home__title", children: "KoiTour" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__subtitle", children: "N\u1EC1n t\u1EA3ng qu\u1EA3n l\xFD \u0111\u1EB7t tour, h\u1EE3p \u0111\u1ED3ng v\xE0 l\u1ECBch tr\xECnh v\u1EDBi tr\u1EA3i nghi\u1EC7m m\u01B0\u1EE3t m\xE0 v\xE0 b\u1EA3o m\u1EADt." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", { className: "home__nav", "aria-label": "\u0110i\u1EC1u h\u01B0\u1EDBng", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "a",
          {
            className: "home__navLink",
            href: "login",
            "data-transition-link": true,
            "data-transition-nav-early-ms": "500",
            children: "\u0110\u0103ng nh\u1EADp"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "home__navLink", href: "register", "data-transition-link": true, children: "\u0110\u0103ng k\xFD" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__layout", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "home__hero", "aria-label": "Gi\u1EDBi thi\u1EC7u", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__eyebrow", children: "Ch\xE0o m\u1EEBng \u0111\u1EBFn v\u1EDBi KoiTour" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "home__headline", children: "Qu\u1EA3n l\xFD tour chuy\xEAn nghi\u1EC7p, t\u1EEB \u0111\u1EB7t ch\u1ED7 \u0111\u1EBFn h\u1EE3p \u0111\u1ED3ng" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__lead", children: "Theo d\xF5i l\u1ECBch tr\xECnh, l\u01B0u tr\u1EEF h\u1EE3p \u0111\u1ED3ng v\xE0 qu\u1EA3n l\xFD \u0111\u1EB7t tour trong m\u1ED9t giao di\u1EC7n tinh g\u1ECDn, d\u1EC5 d\xF9ng. B\u1EAFt \u0111\u1EA7u ngay \u0111\u1EC3 t\u1ED1i \u01B0u v\u1EADn h\xE0nh v\xE0 ch\u0103m s\xF3c kh\xE1ch h\xE0ng hi\u1EC7u qu\u1EA3 h\u01A1n." }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__ctaRow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "a",
            {
              className: "home__btnPrimary",
              href: "login",
              "data-transition-link": true,
              "data-transition-nav-early-ms": "500",
              children: "B\u1EAFt \u0111\u1EA7u"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "home__btnSecondary", href: "register", "data-transition-link": true, children: "T\u1EA1o t\xE0i kho\u1EA3n" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__stats", "aria-label": "\u0110i\u1EC3m n\u1ED5i b\u1EADt", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__stat", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__statNumber", children: "Nhanh" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__statLabel", children: "Lu\u1ED3ng thao t\xE1c t\u1ED1i \u01B0u" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__stat", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__statNumber", children: "R\xF5" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__statLabel", children: "Th\xF4ng tin t\u1EADp trung" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__stat", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__statNumber", children: "M\u01B0\u1EE3t" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__statLabel", children: "Chuy\u1EC3n trang tinh t\u1EBF" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "home__side", "aria-label": "B\u1EAFt \u0111\u1EA7u nhanh", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "home__sideTitle", children: "B\u1EAFt \u0111\u1EA7u nhanh" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { className: "home__sideList", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "home__sideItem", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "home__dot", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\u0110\u0103ng nh\u1EADp \u0111\u1EC3 qu\u1EA3n l\xFD \u0111\u1EB7t tour, theo d\xF5i tr\u1EA1ng th\xE1i v\xE0 th\xF4ng b\xE1o." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "home__sideItem", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "home__dot", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "T\u1EA1o t\xE0i kho\u1EA3n \u0111\u1EC3 l\u01B0u h\u1ED3 s\u01A1, l\u1ECBch s\u1EED \u0111\u1EB7t ch\u1ED7 v\xE0 th\xF4ng tin li\xEAn h\u1EC7." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "home__sideItem", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "home__dot", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kh\xF4i ph\u1EE5c truy c\u1EADp n\u1EBFu b\u1EA1n qu\xEAn m\u1EADt kh\u1EA9u ho\u1EB7c c\u1EA7n \u0111\u1EB7t l\u1EA1i nhanh." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__support", "aria-label": "Li\xEAn k\u1EBFt h\u1ED7 tr\u1EE3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "home__supportLink", href: "forgot-password", "data-transition-link": true, children: "Qu\xEAn m\u1EADt kh\u1EA9u?" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "home__footerText", "aria-hidden": "true", children: "\xB7" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "home__supportLink", href: "transition-demo", "data-transition-link": true, children: "Xem hi\u1EC7u \u1EE9ng" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "home__footer", "aria-label": "Ch\xE2n trang", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "home__footerText", children: "\xA9 KoiTour" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "home__footerLinks", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "home__footerLink", href: "login", "data-transition-link": true, children: "\u0110\u0103ng nh\u1EADp" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "home__footerLink", href: "register", "data-transition-link": true, children: "\u0110\u0103ng k\xFD" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "home__footerLink", href: "forgot-password", "data-transition-link": true, children: "Qu\xEAn m\u1EADt kh\u1EA9u" })
      ] })
    ] })
  ] }) }) }) });
};
IndexPage.pageTitle = "\u0110\u0103ng nh\u1EADp";
export {
  IndexPage
};
//# sourceMappingURL=IndexPage-5YTRGFTB.js.map
